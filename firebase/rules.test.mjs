import { test, before, after } from "node:test";
import { readFileSync } from "node:fs";
import {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails,
} from "@firebase/rules-unit-testing";

let env;

const message = (email, text = "halo") => ({
  text,
  sender: "Pengguna",
  senderEmail: email,
  timestamp: Date.now(),
});

before(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-medicalist",
    database: { rules: readFileSync("database.rules.json", "utf8") },
    firestore: { rules: readFileSync("firestore.rules", "utf8") },
  });
});

after(async () => {
  await env.cleanup();
});

const guest = () => env.unauthenticatedContext();
const user = (uid = "u1", email = "u1@example.com") =>
  env.authenticatedContext(uid, { email });
const admin = () =>
  env.authenticatedContext("adm", { email: "adm@example.com", admin: true });

test("katalog: tamu ditolak, pengguna hanya membaca, admin menulis", async () => {
  await assertFails(guest().database().ref("obat").get());
  await assertSucceeds(user().database().ref("obat").get());
  await assertFails(user().database().ref("obat/o1").set({ nama: "Paracetamol" }));
  await assertSucceeds(admin().database().ref("obat/o1").set({ nama: "Paracetamol" }));
});

test("chat: pengguna dapat mengirim dengan email sendiri, bukan email orang lain", async () => {
  await assertSucceeds(
    user().database().ref("chats/a1").push(message("u1@example.com"))
  );
  await assertFails(
    user().database().ref("chats/a1").push(message("orang.lain@example.com"))
  );
  await assertFails(
    user().database().ref("chats/a1").push(message("u1@example.com", ""))
  );
});

test("chat: pengguna tidak dapat menghapus atau menimpa, admin dapat menghapus", async () => {
  await env.withSecurityRulesDisabled(async (ctx) => {
    await ctx.database().ref("chats/a2/m1").set(message("u1@example.com"));
  });
  await assertFails(user().database().ref("chats/a2").remove());
  await assertFails(
    user().database().ref("chats/a2/m1").set(message("u1@example.com", "ubah"))
  );
  await assertSucceeds(admin().database().ref("chats/a2").remove());
});

test("chat: admin boleh membalas dengan email pengirim bebas", async () => {
  await assertSucceeds(
    admin().database().ref("chats/a1").push(message("admin@example.com", "balasan"))
  );
});

test("pengaturan dan aktivitas: hanya admin", async () => {
  await assertFails(user().database().ref("settings/general").get());
  await assertFails(user().database().ref("userActivity").get());
  await assertSucceeds(admin().database().ref("settings/general").get());
  await assertSucceeds(
    admin().database().ref("settings/general").set({ nama: "Apotek" })
  );
  await assertFails(guest().database().ref("settings/general").get());
});

test("favorit: pengguna masuk dapat membaca dan menulis, tamu tidak", async () => {
  await assertSucceeds(user().database().ref("favorit/f1").set({ nama: "Obat" }));
  await assertFails(guest().database().ref("favorit").get());
});

test("jalur lain ditolak secara bawaan", async () => {
  await assertFails(user().database().ref("tidak-ada").set(1));
  await assertFails(admin().database().ref("tidak-ada").set(1));
});

test("firestore users: pemilik saja, dengan kolom yang diizinkan", async () => {
  const doc = (ctx, uid) => ctx.firestore().collection("users").doc(uid);
  const profil = { name: "A", phone: "08", email: "u1@example.com" };
  await assertSucceeds(doc(user(), "u1").set(profil));
  await assertSucceeds(doc(user(), "u1").get());
  await assertFails(doc(user(), "u1").set({ ...profil, role: "admin" }));
  await assertFails(doc(user("u2", "u2@example.com"), "u1").get());
  await assertFails(doc(user("u2", "u2@example.com"), "u1").set(profil));
  await assertSucceeds(doc(admin(), "u1").get());
  await assertFails(doc(guest(), "u1").get());
  await assertFails(doc(user(), "u1").delete());
});

test("firestore: koleksi lama admin ditolak untuk semua", async () => {
  await assertFails(admin().firestore().collection("admin").get());
  await assertFails(user().firestore().collection("admin").get());
  await assertFails(guest().firestore().collection("admin").get());
});

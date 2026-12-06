// Memberi atau mencabut klaim `admin` pada akun Firebase Authentication.
//
// Pemakaian:
//   node scripts/set-admin-claim.mjs <path-service-account.json> <email> [--revoke]
//
// Berkas service account diunduh dari Firebase Console > Project settings >
// Service accounts. Simpan di luar repositori dan jangan pernah di-commit.
import { readFileSync } from "node:fs";
import { initializeApp, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";

const [keyPath, email, flag] = process.argv.slice(2);

if (!keyPath || !email) {
  console.error(
    "Pemakaian: node scripts/set-admin-claim.mjs <service-account.json> <email> [--revoke]"
  );
  process.exit(1);
}

const serviceAccount = JSON.parse(readFileSync(keyPath, "utf8"));
initializeApp({ credential: cert(serviceAccount) });

const auth = getAuth();
const user = await auth.getUserByEmail(email);
const makeAdmin = flag !== "--revoke";

await auth.setCustomUserClaims(user.uid, makeAdmin ? { admin: true } : {});
console.log(
  `${makeAdmin ? "Klaim admin diberikan ke" : "Klaim admin dicabut dari"} ${email} (${user.uid}).`
);
console.log("Pengguna perlu keluar lalu masuk lagi agar token baru berlaku.");

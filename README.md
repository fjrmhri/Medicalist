# Medicalist

Template aplikasi apotek: aplikasi mobile untuk pasien dan dasbor web untuk admin, keduanya memakai satu proyek Firebase. Berawal dari tugas kuliah, kini dirapikan sebagai dasar aplikasi apotek yang bisa disesuaikan.

| Aplikasi | Folder | Teknologi | Fungsi |
| --- | --- | --- | --- |
| Mobile | [`apps/mobile`](apps/mobile) | Expo 52, React Native 0.76, React Navigation | Katalog obat, alat kesehatan, penyakit, apotek terdekat, favorit, chat dengan admin |
| Admin | [`apps/admin`](apps/admin) | Next.js 15, Bootstrap | Kelola data penyakit, obat, alat, apotek, balas chat pasien, pengaturan sistem |

Kedua aplikasi berdiri sendiri, masing-masing dengan `package.json` dan `package-lock.json` sendiri. Repositori ini bukan npm workspace karena Metro (Expo) dan Next.js lebih stabil dengan pohon dependensi terpisah.

## Menjalankan

Dasbor admin (Node.js 20 atau 22):

```bash
cd apps/admin
npm ci
npm run dev        # http://localhost:3000
```

Aplikasi mobile:

```bash
cd apps/mobile
npm ci
npm run start      # buka lewat Expo Go, emulator, atau tekan w untuk web
```

## Firebase

Kedua aplikasi memakai satu proyek Firebase (Authentication, Realtime Database, dan Firestore). Konfigurasi dibaca dari variabel lingkungan:

| Aplikasi | Berkas | Awalan variabel |
| --- | --- | --- |
| Admin | `apps/admin/.env.local` (salin dari `.env.example`) | `NEXT_PUBLIC_FIREBASE_*` |
| Mobile | `apps/mobile/.env` (salin dari `.env.example`) | `EXPO_PUBLIC_FIREBASE_*` |

Aplikasi berhenti dengan pesan jelas jika ada nilai yang kosong. Nilai konfigurasi web Firebase bukan rahasia (keamanan data bergantung pada aturan di bawah), tetapi tetap dipisahkan agar template mudah dipakai ulang.

### Menyiapkan proyek Firebase

1. Aktifkan **Authentication** (Email/Password), **Realtime Database**, dan **Firestore**.
2. Pasang aturan keamanan dari folder [`firebase`](firebase) lewat Firebase CLI: `firebase deploy --only database,firestore` (jalankan dari akar repositori setelah `firebase use <id-proyek>`).
3. Buat akun admin di Authentication, lalu beri klaim admin:

   ```bash
   cd apps/admin
   node scripts/set-admin-claim.mjs /jalur/aman/service-account.json admin@contoh.id
   ```

   Berkas service account diunduh dari Firebase Console (Project settings, Service accounts). Simpan di luar repositori. Pengguna perlu keluar lalu masuk lagi agar klaim berlaku.
4. Hapus koleksi lama `admin` di Firestore (berisi username dan password teks biasa dari versi sebelumnya). Aturan baru sudah menolak semua akses ke koleksi itu.

### Aturan keamanan

- Katalog (`obat`, `alat`, `penyakit`, `apotek`): pengguna masuk boleh membaca, hanya admin yang menulis.
- Chat: pengguna masuk boleh mengirim pesan dengan email akunnya sendiri; tidak boleh menimpa atau menghapus. Hanya admin yang boleh menghapus percakapan.
- `settings` dan `userActivity`: hanya admin.
- Firestore `users/{uid}`: hanya pemilik (admin boleh membaca), dengan kolom `name`, `phone`, `email`.

Aturan diuji otomatis dengan emulator Firebase di CI (`firebase/rules.test.mjs`).

## Status dan keterbatasan yang diketahui

- Chat masih berupa satu thread per apotek yang dapat dibaca semua pengguna masuk (termasuk email pengirim lain). Perlu perubahan model data (thread per pengguna) sebelum dipakai dengan pelanggan nyata.
- Daftar favorit di Realtime Database masih global (`/favorit`), bukan per pengguna.
- Aplikasi mobile masih memakai Expo SDK 52; `npm audit` melaporkan banyak temuan pada rantai dependensinya, dan penyelesaiannya membutuhkan peningkatan SDK.

## CI

GitHub Actions membangun dasbor admin (`next build`), mengekspor aplikasi mobile ke web (`expo export --platform web`), dan menguji aturan keamanan Firebase dengan emulator pada setiap push dan pull request. Build memakai nilai konfigurasi Firebase placeholder.

## Lisensi

[MIT](LICENSE).

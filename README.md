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

Kedua aplikasi saat ini membaca konfigurasi Firebase yang tertulis langsung di kode:

- Mobile: `apps/mobile/src/screens/firebaseConfig.js`
- Admin: `apps/admin/lib/firebase.js`

Untuk memakai proyek Firebase sendiri, ganti nilai pada kedua berkas itu. Layanan yang dipakai: Authentication, Firestore, dan Realtime Database.

## Status dan keterbatasan yang diketahui

- Login admin masih membandingkan username dan password dengan koleksi Firestore `admin` di sisi klien. Ini tidak aman dan akan diganti dengan Firebase Authentication. Jangan dipakai untuk data nyata sebelum diganti.
- Konfigurasi Firebase belum dipindahkan ke variabel lingkungan dan belum ada berkas aturan keamanan (Firestore dan Realtime Database) di repositori.
- Aplikasi mobile masih memakai Expo SDK 52; `npm audit` melaporkan banyak temuan pada rantai dependensinya, dan penyelesaiannya membutuhkan peningkatan SDK.
- Belum ada berkas lisensi.

## CI

GitHub Actions membangun dasbor admin (`next build`) dan mengekspor aplikasi mobile ke web (`expo export --platform web`) pada setiap push dan pull request.

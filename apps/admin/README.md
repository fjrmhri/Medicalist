<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15.1.0-black?style=for-the-badge&logo=next.js" alt="Next.js"/>
  <img src="https://img.shields.io/badge/Firebase-11.1.0-FFCA28?style=for-the-badge&logo=firebase" alt="Firebase"/>
  <img src="https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=for-the-badge&logo=bootstrap" alt="Bootstrap"/>
</p>

# MedicaList Admin Dashboard

Bagian dari monorepo Medicalist; lihat [README akar](../../README.md) untuk gambaran keseluruhan.

Dashboard admin berbasis Next.js untuk mengelola data kesehatan (penyakit, obat, alat, apotek) serta percakapan pasien secara real-time. Proyek ini menggunakan Firebase sebagai backend sehingga pembaruan data langsung tercermin di antarmuka.

## Fitur Utama
- **Autentikasi admin**: Firebase Authentication dengan klaim `admin`; halaman dashboard dijaga di sisi klien dan data dilindungi aturan keamanan Firebase.
- **CRUD terpusat**: Komponen ResourceManager memudahkan tambah/ubah/hapus data penyakit, obat, alat, dan apotek.
- **Monitoring aktivitas**: Ringkasan metrik dan aktivitas terbaru pengguna pada halaman dashboard.
- **Chat real-time**: Balas pesan pasien dan kelola percakapan dengan Realtime Database.
- **Pengaturan sistem**: Perbarui identitas organisasi, kontak, dan preferensi tampilan dengan sinkronisasi langsung.

## Prasyarat
- Node.js 20 atau 22 dan npm
- Akun Firebase dengan Realtime Database serta Firestore aktif

## Cara Instalasi & Menjalankan
1. **Instal dependensi**
   ```bash
   npm install
   ```
2. **Jalankan mode pengembangan**
   ```bash
   npm run dev
   ```
   Aplikasi tersedia di `http://localhost:3000`.
3. **Build & jalankan produksi**
   ```bash
   npm run build
   npm start
   ```

## Konfigurasi Lingkungan
- Salin `.env.example` menjadi `.env.local` lalu isi nilai `NEXT_PUBLIC_FIREBASE_*` dari proyek Firebase Anda.
- Login memakai Firebase Authentication (email dan password). Akun harus memiliki klaim `admin`; lihat langkah di [README akar](../../README.md#menyiapkan-proyek-firebase).

## Struktur Direktori Singkat
```
components/
  layout/       // Kerangka layout admin
  resources/    // ResourceManager untuk operasi CRUD
  ui/           // Komponen UI umum (Modal, EmptyState)
lib/            // Inisialisasi Firebase dan penjaga akses admin
scripts/        // set-admin-claim.mjs untuk memberi klaim admin
pages/          // Halaman Next.js (Dashboard, Login, Chat, dll.)
styles/         // CSS Modules per fitur
```

## Lisensi
Repositori ini belum menyertakan berkas lisensi. Tentukan lisensi sebelum distribusi lebih lanjut.

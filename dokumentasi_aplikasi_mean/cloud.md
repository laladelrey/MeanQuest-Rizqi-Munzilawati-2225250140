# Rencana Cloud dan Deployment

## 1. Tujuan
Mempublikasikan aplikasi web agar dapat diakses melalui tautan di browser smartphone Android dan perangkat lain.

## 2. Rekomendasi MVP
Gunakan hosting statis seperti **GitHub Pages** apabila aplikasi hanya terdiri dari HTML, CSS, dan JavaScript serta tidak membutuhkan backend.

Alasan:
- cocok untuk situs statis;
- dapat diakses melalui URL publik;
- mendukung alur publikasi dari repositori GitHub;
- tidak membutuhkan server aplikasi untuk fitur MVP.

Pilihan hosting ini merupakan rekomendasi awal, bukan akun atau layanan yang sudah dibuat.

## 3. Komponen
- **Source code:** repositori GitHub.
- **Hosting:** GitHub Pages atau layanan hosting statis setara.
- **Domain:** gunakan alamat bawaan hosting terlebih dahulu; domain khusus opsional.
- **HTTPS:** gunakan HTTPS dari penyedia hosting.
- **Backend/database:** belum diperlukan pada MVP.

## 4. Alur deployment
1. Buat repositori proyek.
2. Masukkan berkas aplikasi ke repositori.
3. Uji aplikasi secara lokal.
4. Push versi yang siap dipublikasikan.
5. Aktifkan fitur Pages pada pengaturan repositori.
6. Pilih sumber publikasi sesuai struktur proyek.
7. Tunggu proses build/deployment selesai.
8. Buka URL publik pada Android dan desktop.
9. Uji kembali navigasi, input, dan tampilan.

## 5. Pengujian setelah publikasi
- Buka tautan menggunakan Chrome Android.
- Periksa halaman beranda dan semua menu.
- Uji latihan dan pembahasan.
- Periksa apakah aset CSS/JavaScript berhasil dimuat.
- Uji koneksi lambat dan muat ulang halaman.
- Pastikan tidak ada tautan yang mengarah ke berkas lokal komputer.

## 6. Batasan
Hosting statis tidak menyediakan database atau API backend dengan sendirinya. Jika kelak diperlukan akun, penyimpanan nilai daring, atau sinkronisasi data, arsitektur cloud perlu ditinjau ulang. Jangan menyimpan rahasia/API key di JavaScript frontend.

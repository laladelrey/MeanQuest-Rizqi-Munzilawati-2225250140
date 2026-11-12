# Keputusan Teknologi

## 1. Keputusan awal
| Bagian | Pilihan awal | Alasan |
|---|---|---|
| Struktur halaman | HTML | Sederhana dan didukung browser. |
| Tampilan | CSS responsif | Mengatur layout untuk layar smartphone dan desktop. |
| Interaksi | JavaScript | Menangani navigasi, input, perhitungan, dan umpan balik. |
| Penyimpanan MVP | State di browser selama sesi | Belum ada kebutuhan akun atau sinkronisasi. |
| Version control | Git dan GitHub | Menyimpan riwayat perubahan dan memudahkan deployment. |
| Hosting | GitHub Pages atau hosting statis setara | Sesuai untuk frontend statis. |

## 2. Mengapa belum memakai backend?
Fitur MVP berisi materi, contoh, dan latihan yang dapat diproses di browser. Login, penyimpanan lintas perangkat, dashboard guru, dan sinkronisasi belum menjadi kebutuhan yang disepakati. Menambahkan backend sejak awal akan menambah kompleksitas tanpa kebutuhan yang sudah terbukti.

## 3. Mengapa mobile-first?
Pengguna menyatakan aplikasi akan diakses dengan baik melalui smartphone, khususnya Android. Karena itu, rancangan dimulai dari layar ponsel, kemudian disesuaikan untuk tablet dan desktop.

## 4. Hal yang masih terbuka
- Apakah aplikasi perlu dipasang seperti aplikasi (PWA)?
- Apakah hasil latihan perlu tersimpan setelah browser ditutup?
- Apakah guru membutuhkan akses untuk mengelola soal?
- Apakah ada kebutuhan aksesibilitas khusus?
- Apakah akan digunakan framework frontend? Untuk MVP, HTML/CSS/JavaScript murni cukup; framework dapat dipertimbangkan jika skala dan kompleksitas bertambah.

## 5. Aturan perubahan keputusan
Setiap perubahan teknologi harus dicatat bersama alasan, dampak terhadap fitur, dan kebutuhan pengguna yang mendasarinya.

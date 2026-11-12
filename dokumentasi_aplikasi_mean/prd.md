# Product Requirements Document (PRD)
## 1. Informasi produk
- **Nama sementara:** Belajar Mean
- **Jenis:** Aplikasi pembelajaran berbasis web responsif
- **Pengguna utama:** Siswa SMP yang sedang mempelajari mean pada statistika
- **Perangkat prioritas:** Smartphone Android
- **Tahap:** Perencanaan awal

## 2. Latar belakang
Wawancara awal terhadap informan S01 menunjukkan bahwa siswa mengingat prosedur umum mean, yaitu menjumlahkan data lalu membaginya. Namun, pada soal berbentuk cerita, siswa menyatakan perlu membaca kalimat untuk memahami informasi yang diberikan. Siswa juga menyebut penjelasan ulang sebagai bantuan yang dibutuhkan dan mengharapkan bantuan yang disertai penjelasan, bukan jawaban langsung.

Temuan tersebut menjadi masukan awal untuk merancang media belajar yang menyajikan konsep dan prosedur secara bertahap serta membantu siswa memahami soal cerita.

## 3. Masalah yang ingin dibantu
1. Siswa dapat mengingat rumus tetapi belum tentu memahami informasi dalam soal cerita.
2. Kalimat soal cerita dapat membutuhkan pembacaan ulang.
3. Siswa membutuhkan penjelasan yang dapat diulang sesuai kecepatannya.
4. Siswa perlu memperoleh pembahasan agar mengetahui alasan di balik jawaban.

Catatan: masalah di atas merupakan kebutuhan desain yang diturunkan dari satu wawancara awal, bukan klaim bahwa semua siswa SMP mengalami masalah yang sama.

## 4. Tujuan produk
- Menyediakan penjelasan materi mean yang ringkas dan bertahap.
- Membantu siswa mengidentifikasi data yang diketahui pada soal.
- Membimbing siswa memahami proses penjumlahan data dan pembagian dengan banyaknya data.
- Memberikan latihan dengan konteks yang bervariasi.
- Memberikan umpan balik berupa penjelasan, bukan hanya benar atau salah.

## 5. Pengguna dan kebutuhan
### Pengguna utama
Siswa SMP yang sedang belajar mean.

### Kebutuhan pengguna
- Bahasa sederhana dan instruksi jelas.
- Rumus mudah ditemukan saat belajar.
- Contoh pengerjaan langkah demi langkah.
- Soal cerita yang dapat diurai menjadi informasi penting.
- Latihan mandiri dan pembahasan.
- Tampilan nyaman pada layar ponsel.

## 6. Ruang lingkup MVP
### Termasuk
- Beranda dan navigasi utama.
- Materi pengertian dan rumus mean.
- Contoh penyelesaian bertahap.
- Panduan memahami soal cerita.
- Latihan interaktif dan umpan balik pembahasan.
- Ringkasan hasil latihan pada sesi berjalan.

### Belum termasuk
- Login dan akun pengguna.
- Penyimpanan nilai lintas perangkat.
- Dashboard guru.
- Kelas virtual atau komunikasi antarpengguna.
- AI chatbot atau tutor AI.
- Backend dan basis data daring.

Fitur di luar MVP dapat dipertimbangkan setelah kebutuhan pengguna divalidasi.

## 7. Alur pengguna utama
1. Pengguna membuka aplikasi.
2. Pengguna memilih menu Materi.
3. Pengguna membaca pengertian dan rumus mean.
4. Pengguna mengikuti contoh langkah demi langkah.
5. Pengguna membuka Latihan.
6. Pengguna membaca soal dan mengidentifikasi data penting.
7. Pengguna memasukkan jawaban.
8. Aplikasi menampilkan hasil dan pembahasan.
9. Pengguna dapat mengulang materi atau mencoba soal lain.

## 8. Kriteria keberhasilan awal
- Halaman dapat dibuka dan digunakan pada smartphone Android.
- Navigasi utama berfungsi.
- Rumus dan contoh tampil terbaca tanpa perlu memperbesar layar.
- Pengguna dapat menyelesaikan latihan dan melihat pembahasan.
- Tidak ada elemen utama yang terpotong pada ukuran layar ponsel yang diuji.

Keberhasilan pembelajaran belum boleh disimpulkan hanya dari aplikasi berjalan. Hal tersebut memerlukan uji pengguna dan instrumen evaluasi yang sesuai.

## 9. Asumsi dan hal yang perlu divalidasi
- Materi dan tingkat bahasa akan disesuaikan dengan kurikulum/kelas sasaran setelah dikonfirmasi.
- Bentuk soal, jumlah latihan, dan tingkat kesulitan perlu ditinjau oleh dosen/guru matematika.
- Wawancara tambahan diperlukan, terutama dengan siswa yang mengalami kesulitan mean.
- Istilah “jumlah hasilnya” pada jawaban S01 belum jelas apakah merujuk pada banyak data atau jumlah nilai; rumus dan penjelasan aplikasi harus menggunakan istilah matematis yang tepat.

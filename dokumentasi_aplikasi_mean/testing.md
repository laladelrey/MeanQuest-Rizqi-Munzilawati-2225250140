# Rencana Pengujian

## 1. Tujuan
Memastikan fungsi pembelajaran berjalan benar dan aplikasi dapat digunakan dengan nyaman pada smartphone Android.

## 2. Pengujian fungsional
| ID | Skenario | Hasil yang diharapkan |
|---|---|---|
| T-01 | Membuka URL aplikasi | Beranda tampil tanpa error. |
| T-02 | Memilih menu Materi | Halaman materi mean terbuka. |
| T-03 | Membuka penjelasan rumus | Rumus dan keterangan tampil benar. |
| T-04 | Membuka contoh | Soal dan langkah penyelesaian tampil berurutan. |
| T-05 | Mengirim jawaban numerik benar | Aplikasi menampilkan hasil benar dan pembahasan. |
| T-06 | Mengirim jawaban numerik salah | Aplikasi memberi umpan balik dan cara penyelesaian. |
| T-07 | Mengirim input kosong | Aplikasi meminta pengguna mengisi jawaban. |
| T-08 | Mengirim input bukan angka | Aplikasi menolak atau memberi pesan validasi. |
| T-09 | Kembali ke materi dari latihan | Navigasi kembali berfungsi. |
| T-10 | Memuat ulang halaman | Aplikasi tetap dapat dibuka dan tidak rusak. |

## 3. Pengujian perhitungan
Gunakan data uji yang hasilnya dapat dihitung manual. Contoh:
- Data: 4, 6, 8. Jumlah = 18, banyak data = 3, mean = 6.
- Data: 5, 7. Jumlah = 12, banyak data = 2, mean = 6.
- Data: 2, 3, 4, 5. Jumlah = 14, banyak data = 4, mean = 3,5.
- Data kosong: aplikasi harus menolak perhitungan.
- Input berisi teks: aplikasi harus memberi pesan validasi.

## 4. Pengujian tampilan Android
- Tidak ada scroll horizontal yang tidak diperlukan.
- Teks dapat dibaca tanpa zoom.
- Tombol dapat disentuh dengan mudah.
- Input tidak tertutup elemen tetap.
- Halaman tetap rapi pada orientasi potret.
- Navigasi tidak bertumpuk dengan konten.

## 5. Pengujian pengguna
Minta beberapa calon pengguna mencoba:
1. menemukan rumus mean;
2. mengikuti satu contoh;
3. menyelesaikan soal cerita;
4. menjelaskan kembali langkah yang digunakan;
5. menyampaikan bagian yang membingungkan.

Catat keberhasilan tugas, kesalahan, pertanyaan, dan komentar. Jangan menyimpulkan efektivitas pembelajaran hanya dari pendapat satu pengguna.

# Rancangan Arsitektur Aplikasi

## 1. Pendekatan awal
Untuk MVP, gunakan aplikasi web frontend sederhana. Halaman disusun menggunakan HTML, tampilan menggunakan CSS responsif, dan interaksi menggunakan JavaScript.

Rancangan ini dipilih agar:
- dapat dibuka melalui browser Android;
- tidak memerlukan instalasi dari Play Store;
- mudah dipublikasikan sebagai situs statis;
- ruang lingkup implementasi awal tetap terkontrol.

## 2. Gambaran komponen
- **Presentation layer:** halaman, navigasi, tombol, teks, dan formulir.
- **Learning content:** materi, contoh, soal, dan pembahasan.
- **Learning logic:** pemeriksaan input dan perhitungan mean.
- **Session state:** skor/kemajuan sementara selama halaman digunakan.

Pada MVP, konten dapat disimpan sebagai data lokal dalam berkas JavaScript. Backend belum diperlukan selama tidak ada login, sinkronisasi, atau penyimpanan terpusat.

## 3. Struktur folder yang disarankan
```text
belajar-mean/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── app.js
│   │   ├── materi.js
│   │   └── latihan.js
│   └── images/
├── docs/
│   ├── README.md
│   ├── prd.md
│   ├── analisis_wawancara.md
│   ├── desain.md
│   ├── fitur.md
│   ├── arsitektur.md
│   ├── cloud.md
│   ├── roadmap.md
│   ├── testing.md
│   └── keputusan_teknologi.md
└── README.md
```

## 4. Alur perhitungan
1. Ambil kumpulan data numerik.
2. Pastikan data valid dan tidak kosong.
3. Hitung jumlah seluruh nilai.
4. Hitung banyaknya data.
5. Hitung mean dengan membagi jumlah seluruh nilai dengan banyaknya data.
6. Tampilkan hasil dan pembahasan.

## 5. Pertimbangan keamanan dan privasi
- Jangan meminta nama lengkap atau data pribadi siswa jika tidak diperlukan.
- Jangan mengumpulkan jawaban pengguna ke server pada MVP.
- Validasi input di sisi browser.
- Jika kelak ada penyimpanan daring, tentukan kebijakan data dan persetujuan yang sesuai, khususnya karena pengguna sasaran adalah anak sekolah.

## 6. Pengembangan berikutnya
PWA, penyimpanan lokal, backend, akun, dan analitik hanya dipertimbangkan setelah kebutuhan nyata teridentifikasi dan manfaatnya diuji.

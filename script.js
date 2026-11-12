/* =========================================================
   MEANQUEST - SCRIPT.JS
   ========================================================= */


/* =========================================================
   1. DATA LATIHAN DASAR
   ========================================================= */

const soalBenar = new Set();

const pembahasan = {
  jawaban1:
    "Pembahasan: 2 + 4 + 6 = 12. Banyak data = 3. Mean = 12 ÷ 3 = 4.",

  jawaban2:
    "Pembahasan: 5 + 7 + 9 = 21. Banyak data = 3. Mean = 21 ÷ 3 = 7.",

  jawaban3:
    "Pembahasan: 6 + 8 + 10 + 12 = 36. Banyak data = 4. Mean = 36 ÷ 4 = 9.",

  jawaban4:
    "Pembahasan: 70 + 80 + 90 = 240. Banyak data = 3. Mean = 240 ÷ 3 = 80.",

  jawaban5:
    "Pembahasan: 5 + 6 + 7 + 8 + 10 = 36. Banyak data = 5. Mean = 36 ÷ 5 = 7,2."
};


/* =========================================================
   2. ELEMENT LATIHAN DASAR
   ========================================================= */

const tombolJawaban =
  document.querySelectorAll(".cek-jawaban");

const skorElement =
  document.getElementById("skor");

const pesanSkor =
  document.getElementById("pesan-skor");

const tombolUlangi =
  document.getElementById("ulangi-latihan");


/* =========================================================
   3. PROGRESS BELAJAR
   ========================================================= */

let progressLevel = 1;


/*
  Level progress:

  Level 1 = Materi       = 25%
  Level 2 = Contoh       = 50%
  Level 3 = Latihan      = 75%
  Level 4 = Tantangan    = 100%
*/

function updateProgress(level) {

  progressLevel = level;

  const progressBar =
    document.getElementById("progress-bar");

  const progressText =
    document.getElementById("progress-text");

  const progressSteps =
    document.querySelectorAll(".progress-step");

  let persen = 25;

  if (level === 1) {
    persen = 25;
  } else if (level === 2) {
    persen = 50;
  } else if (level === 3) {
    persen = 75;
  } else if (level >= 4) {
    persen = 100;
  }

  progressBar.style.width = persen + "%";

  progressText.textContent =
    persen + "%";


  progressSteps.forEach(function(step, index) {

    step.classList.remove("active");
    step.classList.remove("completed");

    const nomor = index + 1;

    if (nomor < level) {

      step.classList.add("completed");

    } else if (nomor === level) {

      step.classList.add("active");

    }

  });
}


/* =========================================================
   4. NAVIGASI PROGRESS
   ========================================================= */

const linkMateri =
  document.querySelector('a[href="#materi"]');

const linkContoh =
  document.querySelector('a[href="#contoh"]');

const linkLatihan =
  document.querySelector('a[href="#latihan"]');


if (linkMateri) {

  linkMateri.addEventListener("click", function() {

    updateProgress(1);

  });

}


if (linkContoh) {

  linkContoh.addEventListener("click", function() {

    updateProgress(2);

  });

}


if (linkLatihan) {

  linkLatihan.addEventListener("click", function() {

    updateProgress(3);

  });

}


/* =========================================================
   5. UPDATE SKOR
   ========================================================= */

function updateSkor() {

  skorElement.textContent =
    soalBenar.size + " / 5";


  if (soalBenar.size === 0) {

    pesanSkor.textContent =
      "Yuk mulai mengerjakan!";

  }

  else if (soalBenar.size < 3) {

    pesanSkor.textContent =
      "Terus berlatih, kamu pasti bisa! 💪";

  }

  else if (soalBenar.size < 5) {

    pesanSkor.textContent =
      "Bagus! Tinggal sedikit lagi! 🔥";

  }

  else {

    pesanSkor.textContent =
      "🎉 Semua jawaban benar! Hebat!";

    updateProgress(3);

  }

}


/* =========================================================
   6. CEK JAWABAN LATIHAN DASAR
   ========================================================= */

tombolJawaban.forEach(function(tombol) {

  tombol.addEventListener("click", function() {

    const target =
      tombol.dataset.target;

    const jawabanBenar =
      Number(tombol.dataset.benar);

    const tempatHasil =
      document.getElementById(
        tombol.dataset.hasil
      );

    const input =
      document.getElementById(target);


    /* =========================
       CEK INPUT KOSONG
       ========================= */

    if (input.value.trim() === "") {

      tempatHasil.textContent =
        "⚠️ Silakan isi jawaban terlebih dahulu.";

      tempatHasil.style.color =
        "#b45309";

      input.focus();

      return;
    }


    /* =========================
       AMBIL JAWABAN
       ========================= */

    const jawabanPengguna =
      Number(input.value);


    /* =========================
       CEK APAKAH ANGKA
       ========================= */

    if (!Number.isFinite(jawabanPengguna)) {

      tempatHasil.textContent =
        "⚠️ Masukkan jawaban berupa angka.";

      tempatHasil.style.color =
        "#b45309";

      return;
    }


    /* =========================
       JAWABAN BENAR
       ========================= */

    if (
      jawabanPengguna === jawabanBenar
    ) {

      soalBenar.add(target);

      tempatHasil.textContent =
        "✅ Benar! Hebat! Jawaban kamu tepat. " +
        pembahasan[target];

      tempatHasil.style.color =
        "#15803d";

    }


    /* =========================
       JAWABAN SALAH
       ========================= */

    else {

      soalBenar.delete(target);

      tempatHasil.textContent =
        "❌ Belum tepat. Yuk pelajari pembahasannya! " +
        pembahasan[target];

      tempatHasil.style.color =
        "#dc2626";

    }


    updateSkor();

  });

});


/* =========================================================
   7. TOMBOL ULANGI LATIHAN
   ========================================================= */

if (tombolUlangi) {

  tombolUlangi.addEventListener(
    "click",
    function() {

      soalBenar.clear();

      updateSkor();


      for (let i = 1; i <= 5; i++) {

        const input =
          document.getElementById(
            "jawaban" + i
          );

        const hasil =
          document.getElementById(
            "hasil" + i
          );


        if (input) {

          input.value = "";

        }


        if (hasil) {

          hasil.textContent = "";

        }

      }


      document
        .getElementById("latihan")
        .scrollIntoView({
          behavior: "smooth"
        });

    }
  );

}


/* =========================================================
   8. INFORMASI PENTING
   ========================================================= */

const tombolInformasi =
  document.getElementById(
    "btn-informasi"
  );

const informasiPenting =
  document.getElementById(
    "informasi-penting"
  );


if (
  tombolInformasi &&
  informasiPenting
) {

  tombolInformasi.addEventListener(
    "click",
    function() {

      informasiPenting.classList.toggle(
        "hidden"
      );


      if (
        informasiPenting.classList.contains(
          "hidden"
        )
      ) {

        tombolInformasi.textContent =
          "🔎 Tampilkan Informasi Penting";

      }

      else {

        tombolInformasi.textContent =
          "🔎 Sembunyikan Informasi";

      }

    }
  );

}


/* =========================================================
   9. HINT
   ========================================================= */

const tombolHint =
  document.querySelectorAll(
    ".btn-hint"
  );


tombolHint.forEach(function(tombol) {

  tombol.addEventListener(
    "click",
    function() {

      const idHint =
        tombol.dataset.hint;

      const hint =
        document.getElementById(
          idHint
        );


      if (!hint) {
        return;
      }


      hint.classList.toggle(
        "hidden"
      );


      if (
        hint.classList.contains(
          "hidden"
        )
      ) {

        tombol.textContent =
          idHint === "hint1"
            ? "💡 Hint 1"
            : "💡 Hint 2";

      }

      else {

        tombol.textContent =
          idHint === "hint1"
            ? "💡 Sembunyikan Hint 1"
            : "💡 Sembunyikan Hint 2";

      }

    }
  );

});


/* =========================================================
   10. TANTANGAN - LANGKAH 1
   JUMLAH SELURUH DATA
   ========================================================= */

const cekJumlah =
  document.getElementById(
    "cek-jumlah"
  );

const inputJumlah =
  document.getElementById(
    "jumlah-data"
  );

const hasilJumlah =
  document.getElementById(
    "hasil-jumlah"
  );


if (
  cekJumlah &&
  inputJumlah &&
  hasilJumlah
) {

  cekJumlah.addEventListener(
    "click",
    function() {

      if (
        inputJumlah.value.trim() === ""
      ) {

        hasilJumlah.textContent =
          "⚠️ Masukkan jawaban terlebih dahulu.";

        hasilJumlah.style.color =
          "#b45309";

        return;
      }


      const jawaban =
        Number(inputJumlah.value);


      if (jawaban === 15) {

        hasilJumlah.textContent =
          "✅ Benar! 2 + 3 + 4 + 3 + 3 = 15.";

        hasilJumlah.style.color =
          "#15803d";

      }

      else {

        hasilJumlah.textContent =
          "❌ Belum tepat. Coba jumlahkan semua angka pada soal.";

        hasilJumlah.style.color =
          "#dc2626";

      }

    }
  );

}


/* =========================================================
   11. TANTANGAN - LANGKAH 2
   BANYAK DATA
   ========================================================= */

const cekBanyakData =
  document.getElementById(
    "cek-banyak-data"
  );

const inputBanyakData =
  document.getElementById(
    "banyak-data"
  );

const hasilBanyakData =
  document.getElementById(
    "hasil-banyak-data"
  );


if (
  cekBanyakData &&
  inputBanyakData &&
  hasilBanyakData
) {

  cekBanyakData.addEventListener(
    "click",
    function() {

      if (
        inputBanyakData.value.trim() === ""
      ) {

        hasilBanyakData.textContent =
          "⚠️ Masukkan jawaban terlebih dahulu.";

        hasilBanyakData.style.color =
          "#b45309";

        return;
      }


      const jawaban =
        Number(inputBanyakData.value);


      if (jawaban === 5) {

        hasilBanyakData.textContent =
          "✅ Benar! Ada 5 data, yaitu 2, 3, 4, 3, dan 3.";

        hasilBanyakData.style.color =
          "#15803d";

      }

      else {

        hasilBanyakData.textContent =
          "❌ Belum tepat. Hitung berapa angka yang ada pada data.";

        hasilBanyakData.style.color =
          "#dc2626";

      }

    }
  );

}


/* =========================================================
   12. TANTANGAN - LANGKAH 3
   HITUNG MEAN
   ========================================================= */

const cekMean =
  document.getElementById(
    "cek-mean"
  );

const inputMean =
  document.getElementById(
    "hasil-mean"
  );

const hasilMeanPesan =
  document.getElementById(
    "hasil-mean-pesan"
  );

const challengeSelesai =
  document.getElementById(
    "challenge-selesai"
  );


if (
  cekMean &&
  inputMean &&
  hasilMeanPesan
) {

  cekMean.addEventListener(
    "click",
    function() {

      if (
        inputMean.value.trim() === ""
      ) {

        hasilMeanPesan.textContent =
          "⚠️ Masukkan hasil mean terlebih dahulu.";

        hasilMeanPesan.style.color =
          "#b45309";

        return;
      }


      const jawaban =
        Number(inputMean.value);


      if (jawaban === 3) {

        hasilMeanPesan.textContent =
          "✅ Benar! Mean = 15 ÷ 5 = 3.";

        hasilMeanPesan.style.color =
          "#15803d";


        /* =========================
           TANTANGAN SELESAI
           ========================= */

        if (challengeSelesai) {

          challengeSelesai.classList.remove(
            "hidden"
          );

        }


        /* =========================
           PROGRESS 100%
           ========================= */

        updateProgress(4);


        /*
          Setelah berhasil,
          halaman diarahkan sedikit
          ke bagian hasil.
        */

        if (challengeSelesai) {

          setTimeout(function() {

            challengeSelesai.scrollIntoView({
              behavior: "smooth",
              block: "center"
            });

          }, 300);

        }

      }

      else {

        hasilMeanPesan.textContent =
          "❌ Belum tepat. Gunakan rumus Mean = Jumlah Data ÷ Banyak Data.";

        hasilMeanPesan.style.color =
          "#dc2626";

      }

    }
  );

}


/* =========================================================
   13. REFLEKSI
   ========================================================= */

const tombolRefleksi =
  document.querySelectorAll(
    ".reflection-btn"
  );

const hasilRefleksi =
  document.getElementById(
    "hasil-refleksi"
  );


tombolRefleksi.forEach(function(tombol) {

  tombol.addEventListener(
    "click",
    function() {

      const pilihan =
        tombol.dataset.choice;


      if (pilihan === "ya") {

        hasilRefleksi.textContent =
          "✅ Tepat! Hasil 3 buku per hari masuk akal karena nilai rata-rata berada di antara data terkecil (2) dan data terbesar (4).";

        hasilRefleksi.style.color =
          "#15803d";

      }

      else {

        hasilRefleksi.textContent =
          "💡 Coba perhatikan kembali datanya. Mean = 3 masih berada di antara 2 dan 4, sehingga hasil tersebut masuk akal.";

        hasilRefleksi.style.color =
          "#b45309";

      }

    }
  );

});


/* =========================================================
   14. PROGRESS AWAL
   ========================================================= */

updateProgress(1);


/* =========================================================
   15. SELESAI
   ========================================================= */

console.log(
  "MeanQuest berhasil dijalankan."
);
updateProgress(1);

console.log("MeanQuest siap digunakan.");

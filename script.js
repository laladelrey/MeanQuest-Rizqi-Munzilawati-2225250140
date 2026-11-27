/* =========================================================
   MEANQUEST - SCRIPT.JS
   PENGEMBANGAN RMT + 4 INDIKATOR + AI SCAFFOLDING
   ========================================================= */


/* =========================================================
   1. PROGRESS BELAJAR
   ========================================================= */

let progressLevel = 1;

function updateProgress(level) {

  progressLevel = level;

  const progressBar =
    document.querySelector(".progress-fill");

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
  } else {
    persen = 100;
  }

  if (progressBar) {
    progressBar.style.width = persen + "%";
  }

  if (progressText) {
    progressText.textContent = persen + "%";
  }

  progressSteps.forEach(function (step, index) {

    step.classList.remove("active");
    step.classList.remove("completed");

    const nomor = index + 1;

    if (nomor < level) {
      step.classList.add("completed");
    }

    if (nomor === level) {
      step.classList.add("active");
    }

  });
}


/* =========================================================
   2. DATA 4 INDIKATOR
   ========================================================= */

const indikatorMeanQuest = [

  {
    id: 1,

    nama:
      "Mathematical Reasoning",

    konteks:
      "Memilih Wakil Lomba",

    tujuan:
      "Siswa menggunakan hubungan antar data untuk membandingkan pilihan dan memberikan alasan matematis.",

    soal:
      "Raka dan Dimas akan dipilih sebagai wakil lomba matematika. Nilai latihan Raka adalah 70, 80, 90, 80, dan 80. Nilai latihan Dimas adalah 75, 75, 80, 80, dan 90. Berdasarkan mean, siapa yang lebih layak dipilih?",

    task:
      "Tentukan informasi apa saja yang perlu digunakan untuk membandingkan Raka dan Dimas.",

    planning:
      "Bagaimana cara menggunakan mean untuk membandingkan kedua calon?",

    solving:
      "Hitung mean nilai Raka dan mean nilai Dimas.",

    reflection:
      "Apakah keputusanmu sesuai dengan hasil perhitungan mean? Jelaskan alasan matematisnya.",

    bantuan:
      [
        "Coba tentukan terlebih dahulu data apa yang akan dibandingkan.",
        "Untuk membandingkan kedua calon, kamu dapat menghitung mean masing-masing.",
        "Setelah memperoleh kedua mean, bandingkan hasilnya.",
        "Jangan hanya menyebutkan nama. Jelaskan alasan matematis berdasarkan hasil mean."
      ]

  },


  {
    id: 2,

    nama:
      "Formulating Situations Mathematically",

    konteks:
      "Target Tabungan",

    tujuan:
      "Siswa mengidentifikasi informasi yang relevan dan membentuk model matematika dari situasi sehari-hari.",

    soal:
      "Sinta ingin mengetahui rata-rata uang yang dapat ia tabung selama lima hari. Uang yang ditabung adalah Rp10.000, Rp15.000, Rp20.000, Rp15.000, dan Rp20.000. Tentukan model matematika yang dapat digunakan untuk memperoleh rata-rata tabungan Sinta.",

    task:
      "Informasi apa saja yang diketahui dan apa yang ingin dicari?",

    planning:
      "Besaran apa yang perlu kamu tentukan sebelum menghitung rata-rata?",

    solving:
      "Bentuk hubungan matematika antara jumlah seluruh tabungan, banyak hari, dan rata-rata tabungan.",

    reflection:
      "Jelaskan arti hasil rata-rata tersebut dalam konteks tabungan Sinta.",

    bantuan:
      [
        "Cari tahu dahulu apa yang diketahui dari masalah.",
        "Perhatikan bahwa data menunjukkan jumlah tabungan selama beberapa hari.",
        "Untuk membentuk model, hubungkan jumlah seluruh tabungan dengan banyak hari.",
        "Gunakan hubungan Mean = Jumlah seluruh data ÷ Banyak data."
      ]

  },


  {
    id: 3,

    nama:
      "Employing Mathematical Concepts, Facts, and Procedures",

    konteks:
      "Nilai Dua Kelas",

    tujuan:
      "Siswa memilih dan menggunakan konsep, rumus, operasi, serta prosedur mean secara benar dan berurutan.",

    soal:
      "Kelas A memperoleh nilai 70, 80, 80, 90, dan 80. Kelas B memperoleh nilai 75, 75, 85, 85, dan 80. Tentukan mean masing-masing kelas dan bandingkan hasilnya.",

    task:
      "Data apa saja yang harus dihitung untuk memperoleh mean kedua kelas?",

    planning:
      "Tuliskan urutan langkah yang akan kamu gunakan untuk menghitung mean.",

    solving:
      "Hitung mean Kelas A dan Kelas B menggunakan rumus mean.",

    reflection:
      "Setelah memperoleh hasil, kelas mana yang memiliki mean lebih tinggi? Jelaskan.",

    bantuan:
      [
        "Mulailah dengan menjumlahkan seluruh nilai pada satu kelas.",
        "Setelah itu tentukan banyak data.",
        "Gunakan rumus Mean = Jumlah Data ÷ Banyak Data.",
        "Lakukan prosedur yang sama untuk kelas kedua.",
        "Bandingkan kedua hasil mean."
      ]

  },


  {
    id: 4,

    nama:
      "Interpreting, Applying, and Evaluating Mathematical Outcomes",

    konteks:
      "Uang Saku Mingguan",

    tujuan:
      "Siswa menginterpretasikan hasil mean, menerapkannya pada konteks, dan mengevaluasi kewajaran suatu kesimpulan.",

    soal:
      "Uang saku Andi selama lima hari adalah Rp10.000, Rp15.000, Rp20.000, Rp15.000, dan Rp20.000. Andi mengatakan bahwa rata-rata uang sakunya adalah Rp20.000 per hari. Apakah pernyataan Andi benar? Jelaskan.",

    task:
      "Apa yang perlu diperiksa untuk menentukan apakah pernyataan Andi benar?",

    planning:
      "Bagaimana cara mengetahui rata-rata uang saku Andi?",

    solving:
      "Hitung mean uang saku Andi.",

    reflection:
      "Bandingkan hasil perhitunganmu dengan pernyataan Andi. Apakah pernyataan tersebut masuk akal?",

    bantuan:
      [
        "Jangan langsung menerima pernyataan Andi. Periksa datanya.",
        "Jumlahkan seluruh uang saku selama lima hari.",
        "Bagi jumlah tersebut dengan banyak hari.",
        "Bandingkan hasil mean dengan Rp20.000.",
        "Gunakan hasil perhitungan untuk menilai apakah pernyataan Andi benar."
      ]

  }

];


/* =========================================================
   3. STYLE TAMBAHAN
   Dibuat melalui JavaScript agar HTML lama tidak perlu
   dirombak besar-besaran.
   ========================================================= */

function tambahkanStyleRMT() {

  if (document.getElementById("meanquest-rmt-style")) {
    return;
  }

  const style =
    document.createElement("style");

  style.id =
    "meanquest-rmt-style";

  style.textContent = `

    .rmt-wrapper {
      margin-top: 45px;
    }

    .rmt-intro {
      background: linear-gradient(
        135deg,
        #f0f7ff,
        #ffffff
      );
      border: 1px solid #dbeafe;
      border-radius: 22px;
      padding: 28px;
      margin-bottom: 28px;
    }

    .rmt-intro h2 {
      margin-top: 0;
    }

    .rmt-intro p {
      line-height: 1.8;
    }

    .indicator-card {
      background: white;
      border-radius: 22px;
      padding: 28px;
      margin-bottom: 30px;
      border: 1px solid #e5e7eb;
      box-shadow: 0 8px 25px rgba(0,0,0,0.05);
    }

    .indicator-badge {
      display: inline-block;
      padding: 7px 13px;
      border-radius: 999px;
      background: #eaf2ff;
      color: #244b78;
      font-size: 0.8rem;
      font-weight: 700;
      margin-bottom: 12px;
    }

    .indicator-card h3 {
      margin-top: 8px;
      margin-bottom: 8px;
    }

    .indicator-context {
      font-weight: 700;
      margin-bottom: 20px;
    }

    .rmt-stage {
      margin-top: 20px;
      padding: 20px;
      border-radius: 16px;
      background: #f8fafc;
      border-left: 4px solid #94a3b8;
    }

    .rmt-stage h4 {
      margin-top: 0;
    }

    .rmt-stage p {
      line-height: 1.7;
    }

    .rmt-input {
      width: 100%;
      min-height: 80px;
      box-sizing: border-box;
      padding: 12px;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      resize: vertical;
      font-family: inherit;
      margin-top: 10px;
    }

    .rmt-button {
      margin-top: 12px;
      border: none;
      border-radius: 10px;
      padding: 10px 18px;
      cursor: pointer;
      font-weight: 700;
    }

    .rmt-feedback {
      margin-top: 12px;
      padding: 13px;
      border-radius: 12px;
      line-height: 1.6;
    }

    .ai-box {
      margin-top: 18px;
      background: #f3f0ff;
      border: 1px solid #ddd6fe;
      border-radius: 16px;
      padding: 18px;
    }

    .ai-box strong {
      display: block;
      margin-bottom: 7px;
    }

    .rmt-progress {
      height: 10px;
      background: #e5e7eb;
      border-radius: 999px;
      overflow: hidden;
      margin: 18px 0;
    }

    .rmt-progress-fill {
      height: 100%;
      width: 0%;
      transition: width 0.4s ease;
    }

    .rmt-complete {
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      padding: 22px;
      border-radius: 18px;
      margin-top: 25px;
    }

    @media (max-width: 600px) {
      .indicator-card {
        padding: 20px;
      }

      .rmt-stage {
        padding: 16px;
      }

      .rmt-input {
        min-height: 100px;
      }
    }

  `;

  document.head.appendChild(style);
}


/* =========================================================
   4. FUNGSI MEMBUAT ELEMEN
   ========================================================= */

function buatElemen(tag, className, text) {

  const el =
    document.createElement(tag);

  if (className) {
    el.className = className;
  }

  if (text !== undefined) {
    el.textContent = text;
  }

  return el;
}


/* =========================================================
   5. AI MEDIATOR
   ========================================================= */

function buatAIBox(indikator, tahap) {

  const box =
    buatElemen(
      "div",
      "ai-box"
    );

  const judul =
    buatElemen(
      "strong",
      "",
      "🤖 AI MeanQuest"
    );

  const isi =
    buatElemen(
      "p",
      "",
      indikator.bantuan[tahap]
    );

  box.appendChild(judul);
  box.appendChild(isi);

  return box;
}


/* =========================================================
   6. MEMBUAT SATU INDIKATOR
   ========================================================= */

function buatIndikator(indikator) {

  const card =
    buatElemen(
      "article",
      "indicator-card"
    );


  /* HEADER */

  const badge =
    buatElemen(
      "span",
      "indicator-badge",
      "INDIKATOR " + indikator.id
    );

  const title =
    buatElemen(
      "h3",
      "",
      indikator.nama
    );

  const konteks =
    buatElemen(
      "p",
      "indicator-context",
      "Konteks: " + indikator.konteks
    );

  const tujuan =
    buatElemen(
      "p",
      "",
      indikator.tujuan
    );


  card.appendChild(badge);
  card.appendChild(title);
  card.appendChild(konteks);
  card.appendChild(tujuan);


  /* PROGRESS */

  const progress =
    buatElemen(
      "div",
      "rmt-progress"
    );

  const progressFill =
    buatElemen(
      "div",
      "rmt-progress-fill"
    );

  progressFill.style.width =
    "25%";

  progress.appendChild(progressFill);

  card.appendChild(progress);


  /* =====================================================
     TAHAP 1 - TASK ANALYSIS
     ===================================================== */

  const tahap1 =
    buatElemen(
      "div",
      "rmt-stage"
    );

  tahap1.appendChild(
    buatElemen(
      "h4",
      "",
      "① Task Analysis"
    )
  );

  tahap1.appendChild(
    buatElemen(
      "p",
      "",
      indikator.soal
    )
  );

  tahap1.appendChild(
    buatElemen(
      "p",
      "",
      indikator.task
    )
  );

  const input1 =
    document.createElement("textarea");

  input1.className =
    "rmt-input";

  input1.placeholder =
    "Tuliskan jawabanmu di sini...";

  tahap1.appendChild(input1);

  const tombol1 =
    buatElemen(
      "button",
      "rmt-button",
      "Periksa Pemahamanku"
    );

  tahap1.appendChild(tombol1);

  card.appendChild(tahap1);


  /* =====================================================
     TAHAP 2 - PLANNING
     ===================================================== */

  const tahap2 =
    buatElemen(
      "div",
      "rmt-stage"
    );

  tahap2.appendChild(
    buatElemen(
      "h4",
      "",
      "② Planning of Action"
    )
  );

  tahap2.appendChild(
    buatElemen(
      "p",
      "",
      indikator.planning
    )
  );

  const input2 =
    document.createElement("textarea");

  input2.className =
    "rmt-input";

  input2.placeholder =
    "Tuliskan rencana langkahmu...";

  tahap2.appendChild(input2);

  const tombol2 =
    buatElemen(
      "button",
      "rmt-button",
      "Periksa Rencanaku"
    );

  tahap2.appendChild(tombol2);

  card.appendChild(tahap2);


  /* =====================================================
     TAHAP 3 - SOLVING
     ===================================================== */

  const tahap3 =
    buatElemen(
      "div",
      "rmt-stage"
    );

  tahap3.appendChild(
    buatElemen(
      "h4",
      "",
      "③ Solving"
    )
  );

  tahap3.appendChild(
    buatElemen(
      "p",
      "",
      indikator.solving
    )
  );

  const input3 =
    document.createElement("textarea");

  input3.className =
    "rmt-input";

  input3.placeholder =
    "Tuliskan proses perhitunganmu...";

  tahap3.appendChild(input3);

  const tombol3 =
    buatElemen(
      "button",
      "rmt-button",
      "Periksa Penyelesaianku"
    );

  tahap3.appendChild(tombol3);

  card.appendChild(tahap3);


  /* =====================================================
     TAHAP 4 - REFLECTION
     ===================================================== */

  const tahap4 =
    buatElemen(
      "div",
      "rmt-stage"
    );

  tahap4.appendChild(
    buatElemen(
      "h4",
      "",
      "④ Reflection"
    )
  );

  tahap4.appendChild(
    buatElemen(
      "p",
      "",
      indikator.reflection
    )
  );

  const input4 =
    document.createElement("textarea");

  input4.className =
    "rmt-input";

  input4.placeholder =
    "Tuliskan kesimpulan dan pemeriksaanmu...";

  tahap4.appendChild(input4);

  const tombol4 =
    buatElemen(
      "button",
      "rmt-button",
      "Refleksikan Jawabanku"
    );

  tahap4.appendChild(tombol4);

  card.appendChild(tahap4);


  /* =====================================================
     FEEDBACK AREA
     ===================================================== */

  const feedback =
    buatElemen(
      "div",
      "rmt-feedback"
    );

  feedback.style.display =
    "none";

  card.appendChild(feedback);


  /* =====================================================
     FUNGSI FEEDBACK
     ===================================================== */

  function tampilFeedback(tahap, input) {

    if (input.value.trim() === "") {

      feedback.style.display =
        "block";

      feedback.textContent =
        "⚠️ Coba tuliskan jawabanmu terlebih dahulu.";

      return;

    }


    feedback.style.display =
      "block";

    feedback.textContent =
      "✅ Jawabanmu sudah dicatat. Sekarang lanjutkan dengan memeriksa kembali proses berpikirmu.";

    progressFill.style.width =
      tahap * 25 + "%";


    /* AI muncul setelah siswa mencoba */

    const ai =
      buatAIBox(
        indikator,
        tahap - 1
      );

    feedback.innerHTML = "";

    feedback.appendChild(
      buatElemen(
        "strong",
        "",
        "💭 Feedback"
      )
    );

    feedback.appendChild(
      buatElemen(
        "p",
        "",
        "Kamu sudah mencoba tahap ini. Perhatikan kembali langkahmu sebelum melanjutkan."
      )
    );

    feedback.appendChild(ai);


    if (tahap === 4) {

      feedback.appendChild(
        buatElemen(
          "p",
          "",
          "🎉 Kamu telah menyelesaikan seluruh tahapan RMT untuk indikator ini."
        )
      );

    }

  }


  tombol1.addEventListener(
    "click",
    function () {
      tampilFeedback(1, input1);
    }
  );

  tombol2.addEventListener(
    "click",
    function () {
      tampilFeedback(2, input2);
    }
  );

  tombol3.addEventListener(
    "click",
    function () {
      tampilFeedback(3, input3);
    }
  );

  tombol4.addEventListener(
    "click",
    function () {
      tampilFeedback(4, input4);
    }
  );


  return card;
}


/* =========================================================
   7. MEMBUAT BAGIAN RMT
   ========================================================= */

function buatBagianRMT() {

  if (
    document.getElementById(
      "rmt-meanquest"
    )
  ) {
    return;
  }


  const section =
    buatElemen(
      "section",
      "section rmt-wrapper"
    );

  section.id =
    "rmt-meanquest";


  /* HEADER */

  const heading =
    buatElemen(
      "div",
      "section-heading"
    );

  heading.innerHTML = `
    <span class="label">RIGOROUS MATHEMATICAL THINKING</span>

    <h2>MeanQuest Reasoning Challenge</h2>

    <p>
      Sekarang kamu tidak hanya menghitung mean.
      Kamu akan menganalisis masalah, menyusun rencana,
      menyelesaikan masalah, dan mengevaluasi hasil.
    </p>
  `;

  section.appendChild(heading);


  /* INTRO */

  const intro =
    buatElemen(
      "div",
      "rmt-intro"
    );

  intro.innerHTML = `
    <h2>🧠 Belajar dengan RMT</h2>

    <p>
      Pada bagian ini, kamu akan menyelesaikan masalah
      melalui empat tahapan berpikir:
      <strong>Task Analysis</strong>,
      <strong>Planning of Action</strong>,
      <strong>Solving</strong>, dan
      <strong>Reflection</strong>.
    </p>

    <p>
      Jika mengalami kesulitan, AI MeanQuest tidak langsung
      memberikan jawaban. AI akan memberikan pertanyaan
      pengarah agar kamu dapat menemukan langkah penyelesaian
      sendiri.
    </p>
  `;

  section.appendChild(intro);


  /* EMPAT INDIKATOR */

  indikatorMeanQuest.forEach(
    function (indikator) {

      section.appendChild(
        buatIndikator(indikator)
      );

    }
  );


  /* SELESAI */

  const selesai =
    buatElemen(
      "div",
      "rmt-complete"
    );

  selesai.innerHTML = `
    <h3>🎉 MeanQuest Reasoning Challenge Selesai</h3>

    <p>
      Kamu telah melewati empat konteks masalah
      yang melatih penalaran, pemodelan,
      penggunaan prosedur matematika,
      serta interpretasi dan evaluasi hasil.
    </p>

    <p>
      Ingat: dalam matematika, mendapatkan jawaban
      bukan satu-satunya tujuan. Yang penting adalah
      memahami <strong>mengapa</strong> langkah tersebut
      digunakan dan apakah hasilnya masuk akal.
    </p>
  `;

  section.appendChild(selesai);


  /* MASUKKAN SETELAH CHALLENGE LAMA */

  const challenge =
    document.querySelector(
      ".challenge-section"
    );

  if (challenge) {

    challenge.parentNode.insertBefore(
      section,
      challenge.nextSibling
    );

  }

  else {

    const latihan =
      document.getElementById(
        "latihan"
      );

    if (latihan) {
      latihan.appendChild(section);
    }

  }

}


/* =========================================================
   8. NAVIGASI KE RMT
   ========================================================= */

function buatLinkRMT() {

  const nav =
    document.querySelector(".nav-links");

  if (!nav) {
    return;
  }

  if (
    nav.querySelector(
      'a[href="#rmt-meanquest"]'
    )
  ) {
    return;
  }

  const li =
    document.createElement("li");

  const a =
    document.createElement("a");

  a.href =
    "#rmt-meanquest";

  a.textContent =
    "RMT Challenge";

  li.appendChild(a);
  nav.appendChild(li);

}


/* =========================================================
   9. JALANKAN PENGEMBANGAN
   ========================================================= */

document.addEventListener(
  "DOMContentLoaded",
  function () {

    updateProgress(1);

    console.log(
      "MeanQuest berhasil dijalankan."
    );

  }
);
/* =========================================================
   AI TUTOR MEANQUEST - BIMBINGAN BERTAHAP
   ========================================================= */

function mulaiAITutor() {
  const chatContent = document.getElementById("ai-chat-content");
  const userInput = document.getElementById("ai-user-input");
  const sendButton = document.getElementById("ai-send-button");

  if (!chatContent || !userInput || !sendButton) return;

  let tahapTutor = 0;

  const tahapan = [
    {
      pertanyaan:
        "Kita mulai dari tahap 1: Memahami Masalah. Perhatikan data nilai berikut: 70, 80, 75, 90, dan 85. Menurutmu, informasi apa yang diketahui dan apa yang perlu kita cari?",
      kataKunci: ["nilai", "data", "rata-rata", "mean"],
      petunjuk:
        "Coba perhatikan lima angka yang diberikan. Apa yang ditunjukkan oleh angka-angka tersebut? Dan hasil apa yang ingin kita cari?"
    },
    {
      pertanyaan:
        "Bagus! Sekarang tahap 2: Menyusun Strategi. Rumus mean adalah jumlah seluruh data dibagi banyaknya data. Bagaimana cara kita menuliskan rumus tersebut untuk soal ini?",
      kataKunci: ["jumlah", "dibagi", "5", "mean", "rata-rata"],
      petunjuk:
        "Ingat kembali rumus mean: jumlah seluruh nilai dibagi banyaknya nilai. Dalam soal ini ada berapa data?"
    },
    {
      pertanyaan:
        "Sekarang tahap 3: Menyelesaikan Masalah. Coba jumlahkan seluruh nilai berikut: 70 + 80 + 75 + 90 + 85. Berapa hasil penjumlahannya?",
      jawaban: ["400"],
      petunjuk:
        "Coba jumlahkan secara bertahap: 70 + 80 terlebih dahulu, kemudian tambahkan 75, 90, dan 85."
    },
    {
      pertanyaan:
        "Hebat! Jumlah seluruh nilainya adalah 400. Sekarang bagi hasil tersebut dengan banyaknya data, yaitu 5. Berapa hasilnya?",
      jawaban: ["80"],
      petunjuk:
        "Gunakan hasil penjumlahan 400, lalu hitung 400 ÷ 5. Coba kerjakan sekali lagi, ya!"
    },
    {
      pertanyaan:
        "Tahap 4: Refleksi. Kita sudah memperoleh mean sebesar 80. Menurutmu, apa arti nilai rata-rata 80 tersebut dalam kumpulan data tadi?",
      kataKunci: ["rata-rata", "mean", "nilai", "80"],
      petunjuk:
        "Pikirkan makna rata-rata. Apa yang dapat kita simpulkan dari lima nilai tersebut jika nilai rata-ratanya 80?"
    }
  ];

  function tambahPesan(teks, jenis) {
    const pesan = document.createElement("div");
    pesan.className =
      jenis === "user" ? "user-message" : "ai-message";

    if (jenis === "ai") {
      const label = document.createElement("div");
      label.className = "ai-message-label";
      label.textContent = "AI Tutor";
      pesan.appendChild(label);
    }

    const isi = document.createElement("p");
    isi.textContent = teks;
    pesan.appendChild(isi);

    chatContent.appendChild(pesan);
    chatContent.scrollTop = chatContent.scrollHeight;
  }

  function tampilkanTahap() {
    tambahPesan(
      tahapan[tahapTutor].pertanyaan,
      "ai"
    );
  }

  function prosesJawaban(jawaban) {
    const teks = jawaban.toLowerCase().trim();
    const tahap = tahapan[tahapTutor];

    if (
      teks.includes("bantuan") ||
      teks.includes("petunjuk") ||
      teks.includes("tidak tahu") ||
      teks.includes("gak tahu") ||
      teks.includes("nggak tahu")
    ) {
      tambahPesan(tahap.petunjuk, "ai");
      return;
    }

    let benar = false;

    if (tahap.jawaban) {
      benar = tahap.jawaban.some(
        nilai => teks.replace(/[.,\s]/g, "") === nilai
      );
    } else {
      benar = tahap.kataKunci.some(
        kata => teks.includes(kata)
      );
    }

    if (!benar) {
      tambahPesan(
        "Belum tepat, tetapi tidak apa-apa! 😊 " +
        tahap.petunjuk +
        " Coba pikirkan kembali, ya.",
        "ai"
      );
      return;
    }

    if (tahapTutor < tahapan.length - 1) {
      tambahPesan(
        "Bagus! Jawabanmu sudah sesuai dengan tahap ini. " +
        "Sekarang kita lanjut ke tahap berikutnya.",
        "ai"
      );

      tahapTutor++;
      tampilkanTahap();
    } else {
      tambahPesan(
        "Luar biasa! 🎉 Kamu sudah menyelesaikan empat tahap " +
        "pembelajaran RMT. Dari soal ini, kita memahami masalah, " +
        "menyusun strategi, melakukan perhitungan, dan merefleksikan " +
        "hasil. Jadi, mean dari data 70, 80, 75, 90, dan 85 adalah 80. " +
        "Terus berlatih, ya!",
        "ai"
      );

      tahapTutor = 0;
    }
  }

  function kirimPesan() {
    const jawaban = userInput.value.trim();

    if (!jawaban) return;

    tambahPesan(jawaban, "user");
    userInput.value = "";

    prosesJawaban(jawaban);
  }

  sendButton.addEventListener("click", kirimPesan);

  userInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      kirimPesan();
    }
  });

  tampilkanTahap();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mulaiAITutor);
} else {
  mulaiAITutor();
}
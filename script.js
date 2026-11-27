/* =========================================================
   MEANQUEST - SCRIPT.JS
   Manajemen Cognitive Load + RMT + Mathematical Literacy + AI Tutor
========================================================= */

// 1. PROGRESS BELAJAR
const labelTahapProgress = [
  "25% — Tahap 1: Kenali Konsep",
  "50% — Tahap 2: Latihan Dasar",
  "75% — Tahap 3: Berpikir RMT",
  "100% — Tahap 4: Literasi & Refleksi"
];

function updateProgress(level) {
  const fill = document.getElementById("progress-fill");
  const text = document.getElementById("progress-text");
  const steps = document.querySelectorAll(".progress-step");

  if (fill) fill.style.width = `${level * 25}%`;
  if (text) text.textContent = labelTahapProgress[level - 1] || "";

  steps.forEach((step, idx) => {
    step.classList.remove("active", "completed");
    if (idx + 1 < level) step.classList.add("completed");
    if (idx + 1 === level) step.classList.add("active");
  });
}

// 2. TAB MATERI (MENGURANGI COGNITIVE LOAD)
function bukaTabMateri(index, btn) {
  document.querySelectorAll(".tab-btn").forEach(el => el.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach(el => el.classList.remove("active"));

  if (btn) btn.classList.add("active");
  const panel = document.getElementById(`materi-panel-${index}`);
  if (panel) panel.classList.add("active");
}

// 3. CONTOH SOAL BERTAHAP (1 PER 1)
const daftarContoh = [
  {
    nomor: "CONTOH 01",
    judul: "Rata-Rata Nilai Ujian",
    soal: "Nilai lima siswa adalah 70, 80, 90, 60, dan 100. Tentukan mean dari data tersebut.",
    langkah: [
      "Jumlahkan seluruh data: 70 + 80 + 90 + 60 + 100 = 400",
      "Hitung banyaknya data: n = 5",
      "Hitung mean: x̄ = 400 ÷ 5 = 80"
    ]
  },
  {
    nomor: "CONTOH 02",
    judul: "Rata-Rata Pengeluaran Harian",
    soal: "Pengeluaran seseorang selama 4 hari adalah Rp10.000, Rp15.000, Rp20.000, dan Rp15.000. Berapa rata-rata pengeluarannya?",
    langkah: [
      "Jumlah pengeluaran: 10.000 + 15.000 + 20.000 + 15.000 = 60.000",
      "Banyak hari: n = 4",
      "Mean pengeluaran: 60.000 ÷ 4 = Rp15.000 per hari"
    ]
  },
  {
    nomor: "CONTOH 03",
    judul: "Mean dengan Hasil Desimal",
    soal: "Suhu ruangan selama 4 hari tercatat 28°C, 29°C, 30°C, dan 31°C. Tentukan suhu rata-ratanya.",
    langkah: [
      "Jumlah data: 28 + 29 + 30 + 31 = 118",
      "Banyak data: n = 4",
      "Mean suhu: 118 ÷ 4 = 29,5°C"
    ]
  },
  {
    nomor: "CONTOH 04",
    judul: "Mencari Nilai yang Belum Diketahui",
    soal: "Rata-rata 5 nilai adalah 80. Empat nilai yang diketahui adalah 70, 85, 75, dan 90. Tentukan nilai kelima.",
    langkah: [
      "Total nilai yang dibutuhkan: 80 × 5 = 400",
      "Jumlah 4 nilai diketahui: 70 + 85 + 75 + 90 = 320",
      "Nilai kelima: 400 − 320 = 80"
    ]
  }
];

function renderContoh(index = 0) {
  const tabs = document.getElementById("contoh-tabs");
  const display = document.getElementById("contoh-display");
  if (!tabs || !display) return;

  tabs.innerHTML = daftarContoh
    .map((item, i) => `<button type="button" class="step-pill ${i === index ? "active" : ""}" onclick="renderContoh(${i})">${item.nomor}</button>`)
    .join("");

  const c = daftarContoh[index];
  display.innerHTML = `
    <span class="example-number">${c.nomor}</span>
    <h3>${c.judul}</h3>
    <p>${c.soal}</p>
    <div class="answer-box">
      ${c.langkah.map((l, idx) => `<p><strong>Langkah ${idx + 1}:</strong> ${l}</p>`).join("")}
    </div>
  `;
}

// 4. MINI QUIZ & CHALLENGE
const soalKuis = [
  { id: 1, tanya: "Mean dari 4, 6, dan 8 adalah ...", kunci: 6 },
  { id: 2, tanya: "Mean dari 5, 10, 15, dan 20 adalah ...", kunci: 12.5 },
  { id: 3, tanya: "Jumlah data 100 dan banyak data 5. Berapa mean-nya?", kunci: 20 },
  { id: 4, tanya: "Mean dari 60, 70, 80, dan 90 adalah ...", kunci: 75 },
  { id: 5, tanya: "Jika mean 4 data adalah 15, berapa jumlah seluruh datanya?", kunci: 60 },
  { id: 6, tanya: "Nilai rata-rata 3 siswa adalah 80. Jumlah seluruh nilainya adalah ...", kunci: 240 }
];

const statusTerjawab = {};

function renderKuis() {
  const container = document.getElementById("daftar-kuis");
  if (!container) return;

  container.innerHTML = soalKuis
    .map(
      s => `
      <article class="quiz-card">
        <h3>Soal ${s.id}</h3>
        <p>${s.tanya}</p>
        <input class="quiz-input" type="number" step="any" id="jawaban-${s.id}" placeholder="Masukkan jawaban">
        <button type="button" class="cek-jawaban" onclick="cekJawaban(${s.id}, ${s.kunci})">Periksa Jawaban</button>
        <p class="hasil-jawaban" id="hasil-${s.id}"></p>
      </article>`
    )
    .join("");
}

function cekJawaban(nomor, kunci) {
  const input = document.getElementById(`jawaban-${nomor}`);
  const hasil = document.getElementById(`hasil-${nomor}`);
  if (!input || !hasil) return;

  const nilai = parseFloat(input.value);
  if (Number.isNaN(nilai)) {
    hasil.textContent = "⚠️ Masukkan angka terlebih dahulu.";
    hasil.style.color = "#c98a1e";
    return;
  }

  const benar = Math.abs(nilai - kunci) < 0.01;
  statusTerjawab[nomor] = benar;

  if (benar) {
    hasil.textContent = "✅ Tepat! Jawabanmu benar.";
    hasil.style.color = "#276e65";
  } else {
    hasil.textContent = "❌ Belum tepat. Ingat: Mean = Jumlah data ÷ Banyak data.";
    hasil.style.color = "#b84a39";
  }

  perbaruiSkor();
}

function perbaruiSkor() {
  const totalTerjawab = Object.keys(statusTerjawab).length;
  const totalBenar = Object.values(statusTerjawab).filter(Boolean).length;

  const skorEl = document.getElementById("skor");
  const jumlahEl = document.getElementById("jumlah-terjawab");
  if (skorEl) skorEl.textContent = totalBenar * 10;
  if (jumlahEl) jumlahEl.textContent = `${totalTerjawab} dari ${soalKuis.length} soal dijawab`;
  if (totalTerjawab >= 3) updateProgress(2);
}

function ulangiLatihan() {
  Object.keys(statusTerjawab).forEach(k => delete statusTerjawab[k]);
  renderKuis();
  perbaruiSkor();
  const tantanganInput = document.getElementById("jawaban-tantangan");
  const tantanganHasil = document.getElementById("hasil-tantangan");
  if (tantanganInput) tantanganInput.value = "";
  if (tantanganHasil) tantanganHasil.textContent = "";
}

function cekTantangan() {
  const input = document.getElementById("jawaban-tantangan");
  const hasil = document.getElementById("hasil-tantangan");
  if (!input || !hasil) return;

  const nilai = parseFloat(input.value);
  if (Number.isNaN(nilai)) {
    hasil.textContent = "⚠️ Masukkan selisih kenaikan rata-ratanya terlebih dahulu.";
    hasil.style.color = "#c98a1e";
    return;
  }

  // Mean awal 4 siswa = 90.000/4 = 22.500. Mean baru 5 siswa = 200.000/5 = 40.000. Kenaikan = 17.500.
  if (Math.abs(nilai - 17500) < 1) {
    hasil.textContent = "✅ Tepat! Rata-rata awal Rp22.500 naik menjadi Rp40.000 (naik Rp17.500) hanya karena satu nilai ekstrem.";
    hasil.style.color = "#276e65";
  } else {
    hasil.textContent = "💡 Petunjuk: Hitung rata-rata 4 siswa dulu (90.000 ÷ 4), lalu bandingkan dengan rata-rata 5 siswa (200.000 ÷ 5).";
    hasil.style.color = "#3b6998";
  }
}

// 5. AKTIVITAS RMT (5 AKTIVITAS — FOKUS PEMODELAN & PENALARAN)
const dataRMT = [
  {
    judul: "01. Pemilihan Wakil Olimpiade",
    indikator: "Mathematical Reasoning",
    konteks: "Dina memperoleh nilai tes 78, 82, 80, 85, 75. Eka memperoleh 90, 60, 95, 65, 80. Temanmu memilih Eka karena nilai tertingginya 95.",
    chips: ["Dina: 78, 82, 80, 85, 75", "Eka: 90, 60, 95, 65, 80"],
    tahapan: [
      { nama: "Task Analysis", tanya: "Informasi apa yang diketahui dan keputusan apa yang harus diambil?", hint: "Identifikasi kelima nilai masing-masing siswa dan syarat pemilihan wakil lomba." },
      { nama: "Planning", tanya: "Bagaimana membandingkan konsistensi performa Dina dan Eka secara adil?", hint: "Hitung mean kelima tes masing-masing siswa, bukan hanya melihat satu nilai tertinggi." },
      { nama: "Solving", tanya: "Hitung mean nilai Dina dan Eka, lalu tentukan siapa yang layak dipilih.", hint: "Jumlahkan nilai masing-masing lalu bagi 5 (Dina: 400 ÷ 5, Eka: 390 ÷ 5)." },
      { nama: "Reflection", tanya: "Mengapa nilai tertinggi tunggal bisa menyesatkan dalam pengambilan keputusan?", hint: "Bandingkan kestabilan nilai Dina terhadap nilai ekstrem rendah Eka (60 dan 65)." }
    ]
  },
  {
    judul: "02. Target Tabungan 5 Hari",
    indikator: "Formulating Situations Mathematically",
    konteks: "Rina menabung Senin Rp12.000, Selasa Rp15.000, Rabu Rp9.000, Kamis Rp14.000. Ia ingin rata-rata 5 hari (Senin–Jumat) menjadi Rp14.000/hari.",
    chips: ["Senin–Kamis: 12rb, 15rb, 9rb, 14rb", "Target Mean 5 hari: Rp14.000"],
    tahapan: [
      { nama: "Task Analysis", tanya: "Berapa total hari menabung dan apa nilai yang belum diketahui?", hint: "Periode menabung adalah 5 hari, dengan tabungan hari Jumat sebagai nilai yang dicari." },
      { nama: "Planning", tanya: "Tuliskan persamaan matematika dengan memisalkan tabungan Jumat = x.", hint: "Gunakan model: (12.000 + 15.000 + 9.000 + 14.000 + x) ÷ 5 = 14.000." },
      { nama: "Solving", tanya: "Selesaikan persamaan untuk menemukan nilai x.", hint: "Total target 5 hari = 14.000 × 5 = 70.000, lalu kurangi jumlah tabungan 4 hari." },
      { nama: "Reflection", tanya: "Bagaimana cara membuktikan bahwa jawabanmu sudah benar?", hint: "Masukkan kembali nilai x ke rumus rata-rata 5 hari dan pastikan hasilnya Rp14.000." }
    ]
  },
  {
    judul: "03. Mean Gabungan Dua Kelas",
    indikator: "Employing Mathematical Procedures",
    konteks: "Kelas 7A berisi 30 siswa dengan mean 78. Kelas 7B berisi 20 siswa dengan mean 83.",
    chips: ["7A: n = 30, x̄ = 78", "7B: n = 20, x̄ = 83"],
    tahapan: [
      { nama: "Task Analysis", tanya: "Mengapa jumlah siswa di setiap kelas penting diketahui?", hint: "Karena jumlah siswa (bobot) kedua kelas tidak sama (30 dan 20)." },
      { nama: "Planning", tanya: "Langkah apa yang harus dilakukan sebelum membagi dengan total siswa?", hint: "Cari total nilai tiap kelas terlebih dahulu: Total = n × x̄." },
      { nama: "Solving", tanya: "Hitung total nilai 7A, total nilai 7B, lalu mean gabungannya.", hint: "(30 × 78 + 20 × 83) ÷ (30 + 20)." },
      { nama: "Reflection", tanya: "Mengapa (78 + 83) ÷ 2 = 80,5 bukan jawaban yang tepat?", hint: "Karena kelas 7A memiliki lebih banyak siswa sehingga bobotnya lebih besar." }
    ]
  }
];

// 6. LATIHAN LITERASI MATEMATIKA (KONTEKS BARU YANG BERBEDA DARI RMT)
const dataLiterasi = [
  {
    judul: "Indikator 1: Evaluasi Klaim Gaji Karyawan",
    indikator: "Interpreting & Evaluating Outcomes",
    konteks: "Sebuah usaha kecil memiliki 4 staf bergaji Rp2.500.000 dan 1 manajer bergaji Rp12.500.000. Pemilik mengiklankan 'Rata-rata gaji di tempat kami Rp4.500.000'.",
    chips: ["4 Staf: Rp2.500.000", "1 Manajer: Rp12.500.000", "Klaim Mean: Rp4.500.000"],
    tahapan: [
      { nama: "Identifikasi Masalah", tanya: "Apakah perhitungan rata-rata Rp4.500.000 milik pemilik usaha benar secara hitungan?", hint: "Cek: ((4 × 2.500.000) + 12.500.000) ÷ 5." },
      { nama: "Evaluasi Klaim", tanya: "Apakah angka Rp4.500.000 menggambarkan gaji sebagian besar karyawan?", hint: "Bandingkan gaji 4 dari 5 karyawan dengan nilai rata-ratanya." },
      { nama: "Kesimpulan Literasi", tanya: "Bagaimana penjelasan objektif yang sebaiknya diberikan kepada pelamar kerja baru?", hint: "Jelaskan bahwa nilai ekstrem gaji manajer menarik rata-rata ke atas." }
    ]
  },
  {
    judul: "Indikator 2: Perbandingan Dua Cabang Kafe",
    indikator: "Mathematical Representation & Communication",
    konteks: "Cabang Utara menjual 40, 45, 50, 45 gelas selama 4 hari. Cabang Selatan menjual 30, 50, 70 gelas selama 3 hari.",
    chips: ["Utara (4 hari): 40, 45, 50, 45", "Selatan (3 hari): 30, 50, 70"],
    tahapan: [
      { nama: "Rumuskan Perbandingan", tanya: "Mengapa membandingkan total penjualan saja tidak adil bagi Cabang Selatan?", hint: "Jumlah hari pencatatan kedua cabang berbeda (4 hari vs 3 hari)." },
      { nama: "Hitung Mean Harian", tanya: "Hitung rata-rata penjualan harian masing-masing cabang.", hint: "Utara: 180 ÷ 4; Selatan: 150 ÷ 3." },
      { nama: "Rekomendasi Keputusan", tanya: "Cabang mana yang rata-rata hariannya lebih tinggi dan catatan apa yang perlu diperhatikan?", hint: "Bandingkan mean harian kedua cabang serta variasi naik-turunnya penjualan." }
    ]
  }
];

const stateWorkspace = {
  rmt: { item: 0, stage: 0, jawaban: {} },
  literasi: { item: 0, stage: 0, jawaban: {} }
};

function renderWorkspace(tipe) {
  const dataset = tipe === "rmt" ? dataRMT : dataLiterasi;
  const tabsEl = document.getElementById(`${tipe}-tabs`);
  const boxEl = document.getElementById(`${tipe}-workspace`);
  if (!tabsEl || !boxEl) return;

  const st = stateWorkspace[tipe];
  const aktif = dataset[st.item];
  const tahap = aktif.tahapan[st.stage];
  const keyJawaban = `${st.item}-${st.stage}`;

  tabsEl.innerHTML = dataset
    .map((d, i) => `<button type="button" class="step-pill ${i === st.item ? "active" : ""}" onclick="pilihItemWorkspace('${tipe}', ${i})">${d.judul}</button>`)
    .join("");

  boxEl.innerHTML = `
    <div class="workspace-card">
      <span class="example-number">${aktif.indikator}</span>
      <h3>${aktif.judul}</h3>
      <div class="context-box">
        <p>${aktif.konteks}</p>
        <div class="data-chips">
          ${aktif.chips.map(c => `<span class="data-chip">${c}</span>`).join("")}
        </div>
      </div>

      <div class="stage-nav">
        ${aktif.tahapan
          .map((t, idx) => `<button type="button" class="stage-tab ${idx === st.stage ? "active" : ""}" onclick="pilihTahapWorkspace('${tipe}', ${idx})">${idx + 1}. ${t.nama}</button>`)
          .join("")}
      </div>

      <div class="stage-panel">
        <h4>Tahap ${st.stage + 1}: ${tahap.nama}</h4>
        <p>${tahap.tanya}</p>
        <textarea class="stage-textarea" id="${tipe}-input" placeholder="Tuliskan proses berpikirmu pada tahap ini...">${st.jawaban[keyJawaban] || ""}</textarea>
        <div class="stage-footer">
          <button type="button" class="btn btn-secondary" onclick="tampilkanHint('${tipe}')">💡 Petunjuk Tahap Ini</button>
          <div style="display:flex; gap:8px;">
            ${st.stage > 0 ? `<button type="button" class="btn btn-secondary" onclick="pilihTahapWorkspace('${tipe}', ${st.stage - 1})">← Sebelumnya</button>` : ""}
            <button type="button" class="stage-action-btn" onclick="simpanDanLanjut('${tipe}')">
              ${st.stage < aktif.tahapan.length - 1 ? "Simpan & Lanjut →" : "Selesaikan Aktivitas ✓"}
            </button>
          </div>
        </div>
        <div id="${tipe}-feedback"></div>
      </div>
    </div>
  `;
}

function pilihItemWorkspace(tipe, itemIdx) {
  stateWorkspace[tipe].item = itemIdx;
  stateWorkspace[tipe].stage = 0;
  renderWorkspace(tipe);
}

function pilihTahapWorkspace(tipe, stageIdx) {
  const input = document.getElementById(`${tipe}-input`);
  if (input) {
    const key = `${stateWorkspace[tipe].item}-${stateWorkspace[tipe].stage}`;
    stateWorkspace[tipe].jawaban[key] = input.value;
  }
  stateWorkspace[tipe].stage = stageIdx;
  renderWorkspace(tipe);
}

function tampilkanHint(tipe) {
  const dataset = tipe === "rmt" ? dataRMT : dataLiterasi;
  const st = stateWorkspace[tipe];
  const hint = dataset[st.item].tahapan[st.stage].hint;
  const fb = document.getElementById(`${tipe}-feedback`);
  if (fb) {
    fb.innerHTML = `<div class="scaffolding-hint"><strong>Scaffolding Tutor:</strong> ${hint}</div>`;
  }
}

function simpanDanLanjut(tipe) {
  const dataset = tipe === "rmt" ? dataRMT : dataLiterasi;
  const st = stateWorkspace[tipe];
  const input = document.getElementById(`${tipe}-input`);
  const fb = document.getElementById(`${tipe}-feedback`);

  if (!input || input.value.trim() === "") {
    if (fb) fb.innerHTML = `<div class="scaffolding-hint">⚠️ Tuliskan dulu pemikiranmu sebelum melanjutkan tahap.</div>`;
    return;
  }

  st.jawaban[`${st.item}-${st.stage}`] = input.value.trim();
  updateProgress(tipe === "rmt" ? 3 : 4);

  if (st.stage < dataset[st.item].tahapan.length - 1) {
    st.stage += 1;
    renderWorkspace(tipe);
  } else if (fb) {
    fb.innerHTML = `<div class="answer-box"><strong>🎉 Hebat!</strong> Seluruh tahapan berpikir pada aktivitas ini telah tersimpan. Kamu bisa berdiskusi dengan AI Tutor di bawah untuk merefleksikan hasilnya.</div>`;
  }
}

// 7. AI TUTOR (TERHUBUNG KE BACKEND /api/tutor + FALLBACK AMAN)
// Catatan: API Key disimpan di file .env pada server backend, TIDAK pernah di frontend!
const BACKEND_TUTOR_URL = "/api/tutor";

function tambahPesanTutor(teks, pengirim) {
  const chatContent = document.getElementById("ai-chat-content");
  if (!chatContent) return;

  const pesan = document.createElement("div");
  pesan.className = pengirim === "user" ? "user-message" : "ai-message";

  if (pengirim === "ai") {
    const label = document.createElement("div");
    label.className = "ai-message-label";
    label.textContent = "AI Tutor MeanQuest";
    pesan.appendChild(label);
  }

  const isi = document.createElement("p");
  isi.textContent = teks;
  pesan.appendChild(isi);

  chatContent.appendChild(pesan);
  chatContent.scrollTop = chatContent.scrollHeight;
}

function responsScaffoldingLokal(pesanUser) {
  const p = pesanUser.toLowerCase();
  if (p.includes("ekstrem") || p.includes("outlier")) {
    return "Bagus sekali pertanyaannya! Karena mean menjumlahkan seluruh data lalu membaginya dengan n, satu angka yang sangat besar atau sangat kecil akan menarik nilai rata-rata menjauh dari mayoritas data. Coba cek kasus uang saku Rp110.000 di kuis tantangan tadi—apa kesimpulanmu?";
  }
  if (p.includes("rencana") || p.includes("langkah")) {
    return "Dalam model RMT, susun rencana dalam 3 langkah ringkas: (1) Tuliskan semua data dan jumlah anggotanya (n), (2) Tentukan rumus x̄ = Σx / n atau Σx = x̄ × n, (3) Pastikan satuan dan konteks jawaban sesuai pertanyaan. Langkah mana yang sedang kamu susun?";
  }
  if (p.includes("tantangan") || p.includes("baru")) {
    return "Coba tantang dirimu dengan soal ini: Rata-rata tinggi 4 pemain basket adalah 180 cm. Setelah 1 pemain baru bergabung, rata-ratanya naik menjadi 182 cm. Menurutmu, berapa tinggi pemain baru tersebut? Jelaskan langkah berpikirmu!";
  }
  return "Mari kita pecah langkah demi langkah agar tidak membebani pikiranmu: (1) Informasi apa saja yang sudah diketahui di soalmu? (2) Apa yang sebenarnya ditanyakan? Tuliskan jawaban singkatmu dulu, nanti aku bantu cek langkah berikutnya!";
}

async function prosesPesanTutor(teks) {
  tambahPesanTutor(teks, "user");

  const rmtAktif = dataRMT[stateWorkspace.rmt.item];
  const konteksBelajar = `Aktivitas RMT aktif: ${rmtAktif.judul} (${rmtAktif.konteks})`;

  try {
    const response = await fetch(BACKEND_TUTOR_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: teks,
        context: konteksBelajar
      })
    });

    if (!response.ok) throw new Error("Backend tidak aktif");
    const data = await response.json();
    tambahPesanTutor(data.reply || responsScaffoldingLokal(teks), "ai");
  } catch (err) {
    // Jika dibuka di static hosting (GitHub Pages) tanpa server Node aktif, tetap berjalan mulus
    tambahPesanTutor(responsScaffoldingLokal(teks), "ai");
  }
}

function kirimQuickPrompt(teks) {
  prosesPesanTutor(teks);
}

function inisialisasiAITutor() {
  const input = document.getElementById("ai-user-input");
  const btn = document.getElementById("ai-send-button");
  if (!input || !btn) return;

  tambahPesanTutor(
    "Halo! Aku AI Tutor MeanQuest. Aku akan membimbingmu berpikir langkah demi langkah (Task Analysis → Planning → Solving → Reflection) tanpa langsung memberi jawaban akhir. Bagian mana yang ingin kamu diskusikan?",
    "ai"
  );

  const kirim = () => {
    const teks = input.value.trim();
    if (!teks) return;
    input.value = "";
    prosesPesanTutor(teks);
  };

  btn.addEventListener("click", kirim);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") kirim();
  });
}

// INISIALISASI HALAMAN
document.addEventListener("DOMContentLoaded", () => {
  updateProgress(1);
  renderContoh(0);
  renderKuis();
  renderWorkspace("rmt");
  renderWorkspace("literasi");
  inisialisasiAITutor();
});
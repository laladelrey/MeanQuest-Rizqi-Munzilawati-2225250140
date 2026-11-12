const soalBenar = new Set();
const pembahasan = {
  jawaban1: "Pembahasan: 2 + 4 + 6 = 12. Banyak data = 3. Mean = 12 ÷ 3 = 4.",
  jawaban2: "Pembahasan: 5 + 7 + 9 = 21. Banyak data = 3. Mean = 21 ÷ 3 = 7.",
  jawaban3: "Pembahasan: 6 + 8 + 10 + 12 = 36. Banyak data = 4. Mean = 36 ÷ 4 = 9.",
  jawaban4: "Pembahasan: 70 + 80 + 90 = 240. Banyak data = 3. Mean = 240 ÷ 3 = 80.",
  jawaban5: "Pembahasan: 5 + 6 + 7 + 8 + 10 = 36. Banyak data = 5. Mean = 36 ÷ 5 = 7,2."
};

const tombolJawaban = document.querySelectorAll(".cek-jawaban");

tombolJawaban.forEach(function(tombol) {
  tombol.addEventListener("click", function() {
    const target = tombol.dataset.target;
    const jawabanBenar = Number(tombol.dataset.benar);
    const tempatHasil = document.getElementById(tombol.dataset.hasil);
    const input = document.getElementById(target);

    if (input.value.trim() === "") {
      tempatHasil.textContent = "Silakan isi jawaban terlebih dahulu.";
      tempatHasil.style.color = "#e65100";
      return;
    }

    const jawabanPengguna = Number(input.value);

    if (!Number.isFinite(jawabanPengguna)) {
      tempatHasil.textContent = "Masukkan jawaban berupa angka.";
      tempatHasil.style.color = "#e65100";
      return;
    }

    if (jawabanPengguna === jawabanBenar) {
  soalBenar.add(target);

  tempatHasil.textContent =
    "Benar! Hebat! Jawaban kamu tepat. " + pembahasan[target];
  tempatHasil.style.color = "green";
} else {
  soalBenar.delete(target);

  tempatHasil.textContent =
    "Belum tepat. Yuk, pelajari pembahasannya! " + pembahasan[target];
  tempatHasil.style.color = "#d32f2f";
}

document.getElementById("skor").textContent =
  "Skor kamu: " + soalBenar.size + " dari 5";v
  });
});
if (soalBenar.size === 5) {
  document.getElementById("skor").textContent +=
    " 🎉 Selamat! Semua jawaban benar!";
}
document.getElementById("ulangi-latihan").addEventListener("click", function() {
  soalBenar.clear();

  document.getElementById("skor").textContent = "Skor kamu: 0 dari 5";

  for (let i = 1; i <= 5; i++) {
    document.getElementById("jawaban" + i).value = "";
    document.getElementById("hasil" + i).textContent = "";
  }
});



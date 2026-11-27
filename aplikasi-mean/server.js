import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("."));

const SYSTEM_PROMPT = `
Kamu adalah AI Tutor MeanQuest untuk pembelajaran statistika (materi Mean / Rata-rata).
Aturan wajib:
1. Terapkan prinsip Rigorous Mathematical Thinking (RMT): bimbing siswa melalui Task Analysis, Planning of Action, Solving, dan Reflection.
2. Kembangkan Mathematical Literacy siswa (memahami konteks, merumuskan masalah matematis, menerapkan prosedur, dan mengevaluasi hasil).
3. Kelola Cognitive Load siswa: berikan respons singkat (maksimal 3-4 kalimat), jelas, terstruktur, dan fokus pada SATU langkah berpikir dalam satu waktu.
4. JANGAN langsung memberikan jawaban akhir sebelum siswa mencoba menghitung atau menjelaskan alasannya sendiri.
`;

app.post("/api/tutor", async (req, res) => {
  const { message, context } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Pesan tidak boleh kosong." });
  }

  try {
    // Default menggunakan Gemini API dari .env backend
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY belum diatur di .env" });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [
            {
              role: "user",
              parts: [{ text: `Konteks belajar: ${context || "-"}\nPertanyaan/jawaban siswa: ${message}` }]
            }
          ]
        })
      }
    );

    const data = await response.json();
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Coba jelaskan terlebih dahulu informasi apa yang sudah kamu temukan dari soal tersebut.";

    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: "Gagal menghubungi layanan AI." });
  }
});

app.listen(PORT, () => {
  console.log(`Server MeanQuest berjalan aman di http://localhost:${PORT}`);
});
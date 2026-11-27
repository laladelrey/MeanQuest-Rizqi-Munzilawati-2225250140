require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

app.post("/api/tutor", async (req, res) => {
  try {
    if (!GEMINI_API_KEY) {
      return res.status(500).json({ error: "GEMINI_API_KEY belum diatur di file .env" });
    }

    const { message, contextSoal, mode, history } = req.body;

    const systemInstruction = [
      "Kamu adalah AI Tutor MeanQuest untuk pembelajaran statistika (topik mean/rata-rata).",
      "Gunakan pendekatan Rigorous Mathematical Thinking (RMT: Task Analysis, Planning, Solving, Reflection) dan jaga beban kognitif siswa tetap ringan serta bertahap.",
      "Jangan langsung memberikan jawaban akhir; berikan pertanyaan pengarah atau petunjuk langkah demi langkah dalam bahasa Indonesia yang ramah dan jelas.",
      mode ? `Fokus beban kognitif saat ini: ${mode}.` : "",
      contextSoal ? `Konteks soal/aktivitas: ${contextSoal}` : ""
    ]
      .filter(Boolean)
      .join(" ");

    const contents = [];

    if (Array.isArray(history)) {
      for (const item of history) {
        contents.push({
          role: item.role === "assistant" ? "model" : "user",
          parts: [{ text: item.text }]
        });
      }
    }

    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }]
          },
          contents
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "Gagal menghubungi Gemini API"
      });
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("")
        .trim() || "Maaf, aku belum bisa menyusun respons saat ini.";

    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: err.message || "Terjadi kesalahan pada server" });
  }
});

app.listen(PORT, () => {
  console.log(`Server MeanQuest berjalan di http://localhost:${PORT}`);
});
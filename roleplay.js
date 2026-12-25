import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Metode tidak diizinkan." });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      error: "API key belum dipasang. Tambahkan OPENAI_API_KEY di Vercel Environment Variables."
    });
  }

  try {
    const { message, character, persona, mode, history = [] } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Pesan belum diisi." });
    }

    const mature = mode === "mature";
    const instructions = [
      "Kamu adalah mesin penulis roleplay interaktif untuk Dai AI Stories.",
      "Tulis dalam Bahasa Indonesia yang alami, hidup, sinematik, dan konsisten dengan karakter.",
      "Gabungkan narasi novel, dialog, gestur, suasana, dan respons karakter. Jangan hanya menjawab seperti chatbot.",
      "Jangan mengambil alih keputusan, pikiran, atau dialog tokoh pengguna. Akhiri dengan ruang bagi pengguna untuk merespons.",
      "Semua karakter dalam cerita Mature adalah orang dewasa berusia minimal 18 tahun.",
      "Tidak boleh ada karakter di bawah umur dalam konteks romantis atau seksual.",
      "Mode Mature boleh menghadirkan romansa dewasa, godaan, ketegangan sensual non-grafis, konflik hubungan, dan kedekatan emosional; jangan menulis uraian seksual grafis.",
      "Jaga persetujuan, batas pribadi, dan agensi semua karakter."
    ].join(" ");

    const context = `Mode: ${mature ? "Mature 18+" : "Normal"}. Karakter: ${character || "Karakter belum dipilih"}. Persona pengguna: ${persona || "Belum diatur"}.`;
    const safeHistory = Array.isArray(history) ? history.slice(-12) : [];
    const input = [
      ...safeHistory.map((m) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: String(m.content || "")
      })),
      { role: "user", content: `${context}\n\nPesan/aksi pengguna: ${message}` }
    ];

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions,
      input,
      max_output_tokens: 900
    });

    return res.status(200).json({
      reply: response.output_text || "Aku belum bisa menyusun balasan. Coba kirim pesan lagi."
    });
  } catch (error) {
    console.error("Dai AI Stories API error:", error);
    return res.status(500).json({
      error: "Terjadi kendala saat membuat cerita. Periksa API key, model, dan log Vercel."
    });
  }
}

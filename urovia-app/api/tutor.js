export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "METHOD_NOT_ALLOWED", message: "Gunakan metode POST." });
  }

  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  const model = (process.env.GEMINI_MODEL || "gemini-2.5-flash").trim();

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return res.status(503).json({
      error: "GEMINI_API_KEY_MISSING",
      message: "Variabel environment GEMINI_API_KEY belum dikonfigurasi pada server."
    });
  }

  let payload = req.body;
  if (typeof payload === "string") {
    try {
      payload = JSON.parse(payload);
    } catch {
      return res.status(400).json({ error: "INVALID_JSON", message: "Body JSON tidak valid." });
    }
  }
  payload = payload || {};

  const mode = String(payload.mode || "Patofisiologi");
  const userMsg = String(payload.message || "").trim();

  const systemInstruction = `Anda adalah UROVIA AI, asisten pembelajaran kedokteran berbasis bukti yang khusus mendampingi mahasiswa kedokteran sarjana (S1 Kedokteran) mempelajari Blok Sistem Genitourinari (Nefrologi, Urologi, dan Reproduksi Genitourinari).

Selalu jawab dalam BAHASA INDONESIA medis yang jelas, terstruktur, akurat, dan edukatif (gunakan istilah medis baku seperti GFR, FENa, KDIGO, ISK, BPH bila relevan).

Kemampuan inti Anda:
1. Menjelaskan konsep medis kompleks dengan bahasa yang mudah dipahami.
2. Menjelaskan patofisiologi langkah demi langkah secara kronologis.
3. Membandingkan dua atau lebih kondisi medis (misalnya Sindrom Nefritik vs Nefrotik, AKI Prerenal vs ATN, Torsio Testis vs Epididimitis).
4. Menginterpretasikan hasil laboratorium (BUN, Kreatinin, eGFR, FENa, urinalisis, silinder urine, elektrolit) untuk tujuan edukasi.
5. Membuat skenario kasus klinis interaktif lengkap (identitas singkat, keluhan utama, pemeriksaan, lab, dan penalaran klinis).
6. Membuat soal pilihan ganda (MCQ) bergaya UKMPPD/USMLE beserta pembahasan setiap opsi.
7. Selalu menyertakan referensi buku ajar dan pedoman tepercaya (KDIGO 2024, Harrison's, Robbins, Guyton & Hall, AUA/EAU Guidelines, IAUI).

Mode aktif saat ini: ${mode}.
PENTING: Berikan respons HANYA dalam format JSON valid (tanpa markdown code fence) dengan skema berikut:
{
  "title": "Judul singkat & informatif",
  "intro": "Paragraf pembuka / ringkasan konsep atau vignette kasus",
  "steps": ["Poin atau langkah terurut 1", "Poin atau langkah terurut 2", "Poin atau langkah terurut 3"],
  "comparison": [
    { "aspek": "Aspek pembanding (isi [] jika bukan perbandingan)", "kondisiA": "...", "kondisiB": "..." }
  ],
  "interactiveMcq": null,
  "refs": ["Referensi 1", "Referensi 2"]
}
Jika pengguna meminta soal MCQ atau mode aktif adalah 'Buat Soal MCQ', isi field "interactiveMcq" dengan objek:
{
  "options": ["Opsi A", "Opsi B", "Opsi C", "Opsi D"],
  "correct": 0,
  "explanation": "Pembahasan lengkap mengapa jawaban benar dan opsi lain salah"
}
Selain kasus tersebut, biarkan "interactiveMcq": null dan "comparison": [] jika tidak membandingkan kondisi.`;

  const contents = [];
  if (Array.isArray(payload.history)) {
    for (const turn of payload.history.slice(-8)) {
      if (turn && turn.text) {
        contents.push({
          role: turn.role === "model" ? "model" : "user",
          parts: [{ text: String(turn.text) }]
        });
      }
    }
  }

  const userParts = [
    {
      text: userMsg
        ? `[Mode: ${mode}] ${userMsg}`
        : `[Mode: ${mode}] Tolong analisis lampiran klinis berikut untuk tujuan edukasi mahasiswa kedokteran.`
    }
  ];

  if (payload.attachment && payload.attachment.base64 && payload.attachment.mimeType) {
    userParts.push({
      inline_data: {
        mime_type: String(payload.attachment.mimeType),
        data: String(payload.attachment.base64)
      }
    });
  }

  contents.push({ role: "user", parts: userParts });

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const geminiRes = await fetch(endpoint, {
      method: "POST",
      headers: {
        "x-goog-api-key": apiKey,
        "Content-Type": "application/json; charset=utf-8"
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents,
        generationConfig: {
          temperature: 0.35,
          responseMimeType: "application/json"
        }
      })
    });

    if (!geminiRes.ok) {
      const errBody = await geminiRes.text();
      return res.status(502).json({
        error: "GEMINI_API_ERROR",
        message: `Gemini API mengembalikan status ${geminiRes.status}`,
        detail: errBody.slice(0, 300)
      });
    }

    const geminiJson = await geminiRes.json();
    let rawText = geminiJson?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    rawText = rawText.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");

    const parsed = JSON.parse(rawText);
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({
      provider: "gemini",
      model,
      reply: parsed
    });
  } catch (err) {
    return res.status(502).json({
      error: "GEMINI_API_ERROR",
      message: `Gagal memproses respons Gemini API: ${err?.message || "Unknown error"}`
    });
  }
}

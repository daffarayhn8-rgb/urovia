export default function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "METHOD_NOT_ALLOWED" });
  }

  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  const model = (process.env.GEMINI_MODEL || "gemini-2.5-flash").trim();
  const geminiConfigured = Boolean(apiKey) && apiKey !== "your_gemini_api_key_here";

  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({
    ok: true,
    geminiConfigured,
    model,
    environment: process.env.VERCEL_ENV || "production"
  });
}

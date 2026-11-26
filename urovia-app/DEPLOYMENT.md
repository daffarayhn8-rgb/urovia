# Panduan Deployment Produksi UROVIA

## Rekomendasi Platform Hosting: **Vercel**
Berdasarkan arsitektur UROVIA saat ini:
- **Frontend**: Aplikasi web statis murni (`index.html`, `styles.css`, `data.js`, `tutor-engine.js`, `app.js`, `assets/*`) tanpa proses build yang kompleks.
- **Backend AI**: Endpoint serverless Node.js ESM (`api/health.js` dan `api/tutor.js`) tanpa dependensi eksternal (menggunakan `fetch` bawaan Node.js 18+).
- **Vercel** secara otomatis menyajikan aset statis melalui CDN HTTPS global sekaligus menjalankan folder `/api/*` sebagai Serverless Functions, serta menyediakan manajemen Environment Variable terenkripsi untuk `GEMINI_API_KEY`.

---

## Struktur Produksi
```text
urovia-app/
├── api/
│   ├── health.js        # GET /api/health (cek status server & konfigurasi Gemini)
│   └── tutor.js         # POST /api/tutor (proxy aman ke Gemini API)
├── assets/              # Ilustrasi medis teroptimasi
├── index.html           # Aplikasi utama + PWA manifest + SEO meta tags
├── styles.css           # Sistem desain responsif mobile & desktop
├── data.js              # Kurikulum 11 modul GU, 4 kasus, 12 kuis, 14 flashcard
├── tutor-engine.js      # Klien Tutor AI + fallback lokal
├── app.js               # State, autentikasi & pelacakan progres
├── manifest.json        # Konfigurasi PWA (Add to Home Screen)
├── vercel.json          # Header keamanan HTTP & cache aset statis
├── package.json         # Konfigurasi Node >= 18 ESM
└── .env.example         # Template variabel lingkungan
```

---

## Langkah-Langkah Deployment ke Vercel (Membuat URL Publik)

### Opsi A — Melalui GitHub + Vercel Dashboard (Paling Mudah)
1. **Unggah proyek ke GitHub**:
   - Buat repositori baru di GitHub (misalnya `urovia-medical-ai`).
   - Pastikan file `.env` **tidak** ikut terunggah (sudah diblokir di `.gitignore`).
2. **Impor ke Vercel**:
   - Masuk ke [vercel.com](https://vercel.com) → klik **Add New → Project**.
   - Pilih repositori `urovia-medical-ai`.
   - Biarkan **Framework Preset** pada `Other` dan **Build Command** kosong (zero-build).
3. **Konfigurasi Environment Variables di Vercel**:
   - Pada bagian **Environment Variables**, tambahkan:
     - `GEMINI_API_KEY` = *(API Key Gemini dari Google AI Studio)*
     - `GEMINI_MODEL` = `gemini-2.5-flash` *(opsional)*
4. **Deploy**:
   - Klik **Deploy**. Dalam ~20–30 detik, Vercel akan menerbitkan URL publik HTTPS (misalnya `https://urovia-medical-ai.vercel.app`) yang dapat diakses mahasiswa kedokteran dari ponsel maupun desktop.

### Opsi B — Melalui Vercel CLI
Jika Node.js terpasang di komputer Anda:
```bash
npm i -g vercel
cd C:\Users\User\.gemini\antigravity\scratch\urovia-app
vercel login
vercel env add GEMINI_API_KEY production
vercel --prod
```

---

## Verifikasi Pasca-Deployment
1. Buka `https://<domain-anda>.vercel.app/api/health` → pastikan tampil `"ok": true` dan `"geminiConfigured": true`.
2. Buka halaman utama → masuk ke tab **Tutor AI** → pastikan status menunjukkan **`● Gemini AI Aktif (gemini-2.5-flash)`**.
3. Uji kirim pertanyaan seperti *"Jelaskan patofisiologi AKI secara bertahap"* dan pastikan badge **`✨ Gemini AI`** muncul tanpa ada kunci API di kode frontend.

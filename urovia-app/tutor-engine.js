/* ==========================================================================
   UROVIA – Mesin Tutor AI Medis (Integrasi Gemini API + Fallback Edukatif)
   Catatan keamanan: API Key TIDAK PERNAH disimpan atau dikirim dari frontend.
   Semua panggilan Gemini API melewati proxy backend /api/tutor pada server.
   ========================================================================== */

window.UROVIA_TUTOR = (function () {
  function parseLabsFromPrompt(text) {
    const bunMatch = text.match(/bun(?:\s*[:=]|\s+adalah|\s+sebesar)?\s*(\d+(?:[.,]\d+)?)/i);
    const crMatch = text.match(/(?:scr|kreatinin|creatinine|cr)(?:\s*[:=]|\s+adalah|\s+sebesar)?\s*(\d+(?:[.,]\d+)?)/i);
    const fenaMatch = text.match(/fena(?:\s*[:=]|\s+adalah|\s+sebesar)?\s*(\d+(?:[.,]\d+)?)\s*%?/i);
    const kMatch = text.match(/(?:k\+|kalium|potassium)(?:\s*[:=]|\s+adalah|\s+sebesar)?\s*(\d+(?:[.,]\d+)?)/i);
    const albMatch = text.match(/albumin(?:\s*[:=]|\s+adalah|\s+sebesar)?\s*(\d+(?:[.,]\d+)?)/i);

    const normNum = (s) => parseFloat(String(s).replace(",", "."));
    const insights = [];

    if (bunMatch && crMatch) {
      const bun = normNum(bunMatch[1]);
      const cr = normNum(crMatch[1]);
      if (cr > 0) {
        const ratio = (bun / cr).toFixed(1);
        insights.push(
          `• Rasio BUN:Kreatinin = ${ratio}:1 (${ratio >= 20 ? "≥20:1 — mengarah ke hipoperfusi prerenal atau perdarahan saluran cerna atas" : ratio < 15 ? "≤15:1 — khas untuk cedera ginjal intrinsik (ATN)" : "batas 15–20:1"})`
        );
      }
    }
    if (fenaMatch) {
      const fena = normNum(fenaMatch[1]);
      insights.push(
        `• FENa = ${fena}% (${fena < 1 ? "<1% — reabsorpsi natrium tubulus masih kuat (Prerenal, HRS, obstruksi dini, GN akut)" : fena > 2 ? ">2% — gangguan reabsorpsi tubulus (ATN intrinsik atau efek diuretik)" : "1–2% — zona abu-abu; korelasikan dengan FEUrea & sedimen urine"})`
      );
    }
    if (kMatch) {
      const k = normNum(kMatch[1]);
      insights.push(
        `• Kalium Serum = ${k} mEq/L (${k >= 5.5 ? "Hiperkalemia — lakukan EKG 12-sadapan segera; stabilkan miokardium dengan Kalsium Glukonat IV bila ada perubahan EKG" : k < 3.5 ? "Hipokalemia — evaluasi diuretik, RTA tipe 1/2, atau hiperaldosteronisme" : "Normokalemia"})`
      );
    }
    if (albMatch) {
      const alb = normNum(albMatch[1]);
      insights.push(`• Albumin Serum = ${alb} g/dL (${alb < 3.0 ? "Hipoalbuminemia (<3,0 g/dL) — mendukung Sindrom Nefrotik bila proteinuria >3,5 g/hari" : "Dalam batas normal"})`);
    }
    if (/hialin|hyaline/i.test(text)) insights.push("• Silinder hialin: Presipitasi mukoprotein Tamm-Horsfall pada urine pekat (dehidrasi fisiologis atau status prerenal).");
    if (/muddy|granular|coklat/i.test(text)) insights.push("• Silinder granular coklat keruh: Sel epitel tubulus nekrotik yang terlepas — penanda khas Nekrosis Tubular Akut (ATN).");
    if (/eritrosit|rbc cast/i.test(text)) insights.push("• Silinder eritrosit: Perdarahan kapiler glomerulus — patognomonik untuk Glomerulonefritis (Sindrom Nefritik).");
    if (/leukosit|wbc cast/i.test(text)) insights.push("• Silinder leukosit: Inflamasi parenkim ginjal — khas untuk Pielonefritis Akut atau Nefritis Interstisial Akut.");

    return insights;
  }

  function matchTopic(text) {
    const p = text.toLowerCase();
    if (p.includes("nefritik") || p.includes("nephritic") || p.includes("nefrotik") || p.includes("nephrotic") || p.includes("gnaps") || p.includes("psgn") || p.includes("iga") || p.includes("minimal change") || p.includes("membranosa")) {
      return "nephritic-nephrotic";
    }
    if (p.includes("proteinuria") || p.includes("albuminuria") || p.includes("podosit")) return "proteinuria";
    if (p.includes("aki") || p.includes("ginjal akut") || p.includes("atn") || p.includes("prerenal") || p.includes("kdigo") || p.includes("aeiou")) return "aki";
    if (p.includes("pgk") || p.includes("ckd") || p.includes("ginjal kronis") || p.includes("sglt2") || p.includes("mbd")) return "ckd";
    if (p.includes("isk") || p.includes("uti") || p.includes("sistitis") || p.includes("pielonefritis") || p.includes("nitrofurantoin")) return "uti";
    if (p.includes("batu") || p.includes("urolit") || p.includes("kalkul") || p.includes("hidronefrosis") || p.includes("kolik") || p.includes("oksalat") || p.includes("struvit")) return "urolithiasis";
    if (p.includes("bph") || p.includes("prostat jinak") || p.includes("tamsulosin") || p.includes("finasterid") || p.includes("ipss")) return "bph";
    if (p.includes("kanker prostat") || p.includes("prostate cancer") || p.includes("psa") || p.includes("gleason")) return "prostate-cancer";
    if (p.includes("inkontinensia") || p.includes("kegel") || p.includes("mirabegron") || p.includes("oksibutinin") || p.includes("pvr")) return "urinary-incontinence";
    if (p.includes("torsio") || p.includes("skrot") || p.includes("epididim") || p.includes("varikokel") || p.includes("hidrokel") || p.includes("testis")) return "male-repro";
    if (p.includes("hamil") || p.includes("kehamilan") || p.includes("arteri uterina") || p.includes("fistula") || p.includes("wanita")) return "female-gu";
    if (p.includes("anatomi") || p.includes("fisiologi") || p.includes("gfr") || p.includes("starling") || p.includes("raas") || p.includes("nefron")) return "renal-anatomy";
    return null;
  }

  function buildPracticeQuestion(topicId) {
    const questions = window.UROVIA_DATA.quizQuestions;
    const map = {
      urolithiasis: questions[0],
      "nephritic-nephrotic": questions[1],
      ckd: questions[2],
      aki: questions[3],
      "male-repro": questions[4],
      "female-gu": questions[6],
      bph: questions[7],
      "renal-anatomy": questions[8],
      "urinary-incontinence": questions[9],
      "prostate-cancer": questions[10]
    };
    const q = map[topicId] || questions[Math.floor(Math.random() * questions.length)];
    return {
      title: `Latihan Soal MCQ • ${q.category}`,
      intro: q.stem,
      steps: [],
      comparison: [],
      interactiveMcq: {
        options: q.options,
        correct: q.correct,
        explanation: q.explanation
      },
      refs: ["Bank Soal UROVIA", "Pedoman KDIGO / AUA / IAUI"]
    };
  }

  function buildCaseScenario(topicId) {
    const cases = window.UROVIA_DATA.cases;
    const map = {
      urolithiasis: cases[0],
      aki: cases[1],
      "male-repro": cases[2],
      "nephritic-nephrotic": cases[3]
    };
    const c = map[topicId] || cases[0];
    return {
      title: `Skenario Kasus Klinis • ${c.title}`,
      intro: `${c.patient} (${c.demographics}). Keluhan utama: ${c.chiefComplaint}`,
      steps: [
        `Anamnesis: ${c.hpi}`,
        `Pemeriksaan Fisik: ${c.pe}`,
        `Lab Kunci: ${c.labs.map((l) => `${l.test} ${l.value}`).join(" | ")}`,
        `Penalaran Klinis: ${c.steps[0].feedback}`
      ],
      comparison: [],
      interactiveMcq: null,
      refs: ["Simulasi Kasus UROVIA", "KDIGO / AUA Guidelines"]
    };
  }

  function generateLocalFallback(prompt, mode, attachmentMeta) {
    const labInsights = parseLabsFromPrompt(prompt);
    const topicId = matchTopic(prompt);

    if (attachmentMeta) {
      return {
        title: `Analisis Lampiran: ${attachmentMeta.name}`,
        intro: `Menganalisis berkas klinis (${attachmentMeta.typeLabel}) dalam mode edukasi lokal:`,
        steps: labInsights.length
          ? labInsights
          : [
              "1. Identifikasi Penanda Diagnostik: Korelasikan hasil lampiran dengan kreatinin serum, urinalisis mikroskopis, dan awitan gejala pasien.",
              "2. Diagnosis Banding Utama: Bedakan uropati obstruktif (hidronefrosis / bayangan akustik batu) versus kelainan parenkim ginjal (ekogenisitas korteks / silinder).",
              "3. Langkah Klinis Lanjutan: Evaluasi tanda vital, demam/nyeri ketok CVA, dan sesuaikan dosis obat dengan fungsi ginjal."
            ],
        comparison: [],
        interactiveMcq: null,
        refs: ["Pedoman Kerja Klinis KDIGO", "Standar Pencitraan AUA"]
      };
    }

    if (mode === "Buat Soal MCQ" || /soal|mcq|kuis|latihan/i.test(prompt)) {
      return buildPracticeQuestion(topicId);
    }

    if (mode === "Skenario Kasus" || /skenario|kasus klinis|vignette/i.test(prompt)) {
      return buildCaseScenario(topicId);
    }

    if (labInsights.length > 0 && (mode === "Interpretasi Lab" || /interpretasi|lab|fena|bun|kreatinin|silinder|albumin/i.test(prompt))) {
      return {
        title: "Interpretasi Edukatif Hasil Laboratorium",
        intro: "Analisis parameter ginjal & urinalisis yang Anda masukkan:",
        steps: labInsights,
        comparison: [],
        interactiveMcq: null,
        refs: ["Tabel Evaluasi AKI KDIGO", "Atlas Urinalisis & Mikroskopi Klinis"]
      };
    }

    if (topicId === "nephritic-nephrotic" && /beda|perbedaan|banding|vs/i.test(prompt)) {
      return {
        title: "Perbandingan Sindrom Nefritik vs. Sindrom Nefrotik",
        intro: "Keduanya melibatkan cedera glomerulus, namun berbeda pada lapisan sawar filtrasi yang rusak dan manifestasi utamanya:",
        steps: [
          "Sindrom Nefritik: Inflamasi lengkung kapiler → hematuria (silinder eritrosit), hipertensi, oliguria, proteinuria <3,5 g/hari (contoh: GNAPS, Nefropati IgA, RPGN).",
          "Sindrom Nefrotik: Kerusakan podosit/muatan GBM → proteinuria masif >3,5 g/hari, hipoalbuminemia <3,0 g/dL, edema anasarka, hiperlipidemia (contoh: Minimal Change, FSGS, Nefropati Membranosa).",
          "Komplikasi Penting Nefrotik: Kehilangan Antitrombin III melalui urine memicu trombosis vena renalis."
        ],
        comparison: [
          { aspek: "Proteinuria 24 jam", kondisiA: "Nefritik: <3,5 g/hari", kondisiB: "Nefrotik: >3,5 g/hari" },
          { aspek: "Temuan Urine Khas", kondisiA: "Silinder eritrosit & eritrosit dismorfik", kondisiB: "Oval fat bodies (Maltese cross)" },
          { aspek: "Tekanan Darah", kondisiA: "Hipertensi & oliguria menonjol", kondisiB: "Umumnya normal, edema anasarka berat" }
        ],
        interactiveMcq: null,
        refs: ["Robbins Dasar Patologis Penyakit Bab 20", "Pedoman Penyakit Glomerulus KDIGO"]
      };
    }

    if (topicId === "proteinuria") {
      return {
        title: "Mekanisme Terjadinya Proteinuria",
        intro: "Ekskresi protein urine normal <150 mg/hari. Proteinuria terjadi melalui tiga mekanisme utama:",
        steps: [
          "1. Hilangnya Sawar Muatan (Charge Barrier): Proteoglikan heparan sulfat bermuatan negatif pada GBM dan podosit menolak albumin bermuatan negatif. Kehilangan muatan ini (mis. Minimal Change Disease) menyebabkan albuminuria selektif.",
          "2. Kerusakan Sawar Ukuran (Size Barrier): Pelebaran celah slit diaphragm (4–14 nm) meloloskan protein besar seperti IgG dan transferrin (proteinuria non-selektif).",
          "3. Proteinuria Overflow & Tubular: Kelebihan protein berat molekul rendah (rantai ringan Bence-Jones pada mieloma) atau gangguan reabsorpsi endositosis di tubulus proksimal."
        ],
        comparison: [],
        interactiveMcq: null,
        refs: ["Guyton & Hall Bab 27", "Brenner & Rector's The Kidney"]
      };
    }

    const mod = topicId ? window.UROVIA_DATA.modules.find((m) => m.id === topicId) : null;
    if (mod) {
      if (mode === "Diagnosis Banding") {
        return {
          title: `Diagnosis Banding • ${mod.title}`,
          intro: `Pertimbangan diagnostik dan poin pembeda utama saat mengevaluasi ${mod.title}:`,
          steps: mod.sections.map((s) => `• ${s.title}: ${s.keyPoint}`),
          comparison: [],
          interactiveMcq: null,
          refs: [mod.ref, "Harrison's Principles of Internal Medicine 21e"]
        };
      }
      if (mode === "Ringkasan") {
        return {
          title: `Ringkasan High-Yield • ${mod.title}`,
          intro: mod.summary,
          steps: mod.pearls.map((p, i) => `${i + 1}. ${p}`),
          comparison: [],
          interactiveMcq: null,
          refs: [mod.ref]
        };
      }
      return {
        title: `${mode} • ${mod.title}`,
        intro: mod.summary,
        steps: mod.sections.map((s) => `${s.title}: ${s.content}`),
        comparison: [],
        interactiveMcq: null,
        refs: [mod.ref, "Pedoman Klinis KDIGO / AUA"]
      };
    }

    return {
      title: `${mode}: Sintesis Sistem Genitourinari`,
      intro: `Berikut rangkuman ${mode.toLowerCase()} untuk pertanyaan "${prompt}":`,
      steps: [
        "1. Lokalisasi Anatomis & Nefron: Tentukan apakah gangguan berasal dari perfusi prerenal, glomerulus (hematuria/proteinuria), tubulus (silinder/FENa), atau saluran kemih bawah (obstruksi/LUTS).",
        "2. Pemeriksaan Penunjang Terarah: Gabungkan urinalisis mikroskopis, rasio BUN:Kreatinin, eGFR, serta USG ginjal/POCUS non-invasif sebelum pencitraan berkontras.",
        "3. Tata Laksana Berbasis Bukti: Stabilkan hemodinamik dan elektrolit (periksa EKG bila hiperkalemia), hentikan obat nefrotoksik (OAINS, Metformin bila eGFR <30), dan tangani etiologi primer."
      ],
      comparison: [],
      interactiveMcq: null,
      refs: ["Pedoman KDIGO 2024", "Pedoman Klinis AUA / IAUI", "Harrison's 21e"]
    };
  }

  async function checkHealth() {
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (!res.ok) return { ok: false, geminiConfigured: false };
      return await res.json();
    } catch {
      return { ok: false, geminiConfigured: false };
    }
  }

  async function askTutor(prompt, mode, historyTurns, attachmentMeta) {
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: prompt,
          mode,
          history: historyTurns,
          attachment: attachmentMeta
            ? {
                name: attachmentMeta.name,
                mimeType: attachmentMeta.mimeType || null,
                base64: attachmentMeta.base64 || null
              }
            : null
        })
      });

      const data = await res.json();
      if (res.ok && data.reply) {
        return {
          provider: data.provider || "gemini",
          model: data.model || "gemini-2.5-flash",
          reply: data.reply
        };
      }

      // Bila GEMINI_API_KEY belum diatur atau server mengembalikan error, gunakan fallback edukatif dengan pemberitahuan jelas
      const fallback = generateLocalFallback(prompt, mode, attachmentMeta);
      const reason =
        data?.error === "GEMINI_API_KEY_MISSING"
          ? "Mode Lokal (GEMINI_API_KEY belum diatur di server)"
          : `Mode Lokal (${data?.message || "Server Gemini tidak terjangkau"})`;
      return {
        provider: "local-fallback",
        notice: reason,
        reply: fallback
      };
    } catch {
      const fallback = generateLocalFallback(prompt, mode, attachmentMeta);
      return {
        provider: "local-fallback",
        notice: "Mode Lokal (Backend server tidak aktif)",
        reply: fallback
      };
    }
  }

  return { checkHealth, askTutor, generateLocalFallback };
})();

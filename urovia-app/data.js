/* ==========================================================================
   UROVIA – Dataset Pendidikan Kedokteran Sistem Genitourinari (Bahasa Indonesia)
   ========================================================================== */

window.UROVIA_DATA = {
  defaultStudent: {
    name: "Maya Putri",
    email: "maya.putri@fk.ui.ac.id",
    password: "urovia2026",
    university: "Fakultas Kedokteran Universitas Indonesia",
    level: "Mahasiswa Kedokteran Tahun 3 (Blok GU)",
    block: "Blok Sistem Genitourinari",
    streakDays: 14,
    dailyGoalMinutes: 45,
    baseStudyMinutes: 2512,
    baseWeekly: [42, 55, 34, 68, 48, 75, 38]
  },

  modules: [
    {
      id: "renal-anatomy",
      title: "Anatomi & Fisiologi Ginjal",
      category: "Ginjal",
      duration: "30 mnt",
      difficulty: "Dasar",
      color: "#19B5A5",
      bg: "rgba(25, 181, 165, 0.12)",
      icon: "kidney",
      image: "assets/renal-anatomy.jpg",
      summary: "Arsitektur nefron, sawar filtrasi glomerulus, gaya Starling, mekanisme countercurrent, dan regulasi RAAS.",
      sections: [
        {
          id: "ra-1",
          title: "1. Arsitektur Makro & Mikroskopis Nefron",
          content: "Setiap ginjal memiliki ~1 juta nefron yang tersebar di korteks dan medula. Nefron kortikal memiliki lengkung Henle pendek, sedangkan nefron jukstamedular (15–20%) menjulur jauh ke medula bersama vasa recta untuk membentuk gradien osmotik pemekatan urine.",
          keyPoint: "Vena renalis kiri melintas di anterior antara aorta dan arteri mesenterika superior (zona 'nutcracker') serta menerima vena gonadalis kiri secara tegak lurus (90°)."
        },
        {
          id: "ra-2",
          title: "2. Sawar Filtrasi Glomerulus & Gaya Starling",
          content: "Sawar 3 lapis terdiri atas endotel kapiler berfenestrasi (70–100 nm), membran basalis glomerulus bermuatan negatif (kolagen tipe IV + heparan sulfat), dan prosesus kaki podosit dengan slit diaphragm. Laju filtrasi mengikuti GFR = Kf × [(PGC − PBS) − (πGC − πBS)].",
          keyPoint: "Vasodilatasi arteriol aferen (prostaglandin, ANP) meningkatkan PGC & GFR; vasokonstriksi aferen/eferen oleh Angiotensin II menjaga PGC saat aliran darah ginjal turun."
        },
        {
          id: "ra-3",
          title: "3. Reabsorpsi Tubulus & Countercurrent Multiplier",
          content: "Tubulus kontortus proksimal (TKP) mereabsorpsi ~65–70% Na+, air, glukosa (SGLT2), dan bikarbonat. Pars asendens tebal lengkung Henle (TAL) memompa Na+/K+/2Cl− via NKCC2 secara impermeabel terhadap air, membentuk gradien medula 1200 mOsm/kg.",
          keyPoint: "Diuretik loop menghambat NKCC2 di TAL; diuretik tiazid menghambat NCC di tubulus kontortus distal awal."
        },
        {
          id: "ra-4",
          title: "4. Homeostasis RAAS & ADH",
          content: "Penurunan hantaran NaCl ke makula densa atau penurunan regangan arteriol aferen memicu sekresi renin sel jukstaglomerular. Aldosteron meningkatkan kanal ENaC & ROMK sel prinsipal, sedangkan ADH menyisipkan akuaporin-2 di duktus koligentes.",
          keyPoint: "Hiperaldosteronisme primer menimbulkan hipertensi, hipokalemia, dan alkalosis metabolik."
        }
      ],
      pearls: [
        "GFR = Kf × [(PGC − PBS) − (πGC − πBS)]. Angiotensin II terutama menyempitkan arteriol eferen untuk mempertahankan PGC.",
        "Prosesus kaki podosit dan muatan negatif heparan sulfat mencegah filtrasi albumin.",
        "Pars asendens tebal (NKCC2) kedap air sehingga membangun gradien osmotik medula."
      ],
      ref: "Guyton & Hall Buku Ajar Fisiologi Kedokteran, Bab 26–28"
    },
    {
      id: "aki",
      title: "Gangguan Ginjal Akut (AKI)",
      category: "Ginjal",
      duration: "35 mnt",
      difficulty: "Klinis",
      color: "#0284C7",
      bg: "rgba(66, 198, 232, 0.14)",
      icon: "activity",
      summary: "Klasifikasi stadium KDIGO, perbandingan AKI prerenal vs. ATN intrinsik vs. postrenal, interpretasi FENa, dan indikasi dialisis emergensi (AEIOU).",
      sections: [
        {
          id: "aki-1",
          title: "1. Kriteria Diagnosis & Stadium KDIGO",
          content: "AKI ditegakkan bila memenuhi SALAH SATU: kenaikan SCr ≥0,3 mg/dL dalam 48 jam, kenaikan SCr ≥1,5× nilai dasar dalam 7 hari, atau produksi urine <0,5 mL/kgBB/jam selama ≥6 jam. Stadium 1 = 1,5–1,9×; Stadium 2 = 2,0–2,9×; Stadium 3 = ≥3,0× atau SCr ≥4,0 mg/dL atau terapi pengganti ginjal (RRT).",
          keyPoint: "Selalu bandingkan kreatinin saat ini dengan baseline rawat jalan; penurunan diuresis muncul lebih cepat daripada kenaikan kreatinin."
        },
        {
          id: "aki-2",
          title: "2. Azotemia Prerenal vs. Nekrosis Tubular Akut (ATN)",
          content: "Pada hipoperfusi prerenal (dehidrasi, sepsis, gagal jantung), fungsi reabsorpsi tubulus masih utuh: rasio BUN:Cr >20:1, FENa <1%, Na urine <20 mEq/L, Osm urine >500 mOsm/kg, silinder hialin. Pada ATN iskemik/nefrotoksik, sel epitel tubulus terlepas: FENa >2%, Osm urine ~300, silinder granular coklat keruh (muddy brown).",
          keyPoint: "Bila pasien memakai diuretik loop/tiazid, gunakan FEUrea (<35% prerenal, >50% ATN) karena diuretik menaikkan FENa."
        },
        {
          id: "aki-3",
          title: "3. Obstruksi Postrenal & Pemeriksaan Awal",
          content: "Terjadi akibat obstruksi ureter bilateral, ginjal soliter, atau outlet kandung kemih (BPH, kandung kemih neurogenik, bekuan darah). USG ginjal dan buli di tempat tidur (POCUS) menyingkirkan hidronefrosis tanpa kontras.",
          keyPoint: "Pemasangan kateter Foley atau nefrostomi perkutan segera memulihkan AKI postrenal; pantau diuresis pasca-obstruksi."
        },
        {
          id: "aki-4",
          title: "4. Tata Laksana & Indikasi Dialisis Darurat (AEIOU)",
          content: "Pulihkan perfusi dengan kristaloid isotonik, hentikan obat nefrotoksik (OAINS, aminoglikosida, kontras) dan obat terakumulasi (Metformin). Indikasi RRT darurat (AEIOU): Asidosis refrakter (pH <7,1), Elektrolit (K+ >6,5 + perubahan EKG), Intoksikasi (metanol, etilen glikol, litium, salisilat), Overload cairan refrakter, Uremia (perikarditis/ensefalopati).",
          keyPoint: "Langkah PERTAMA hiperkalemia dengan gelombang T tinggi atau QRS melebar adalah Kalsium Glukonat 10% IV untuk menstabilkan membran jantung."
        }
      ],
      pearls: [
        "Kriteria AKI KDIGO: SCr naik ≥0,3 mg/dL dalam 48 jam, ≥1,5× baseline dalam 7 hari, atau diuresis <0,5 mL/kg/jam ≥6 jam.",
        "Prerenal: FENa <1%, BUN/Cr >20:1, silinder hialin. ATN intrinsik: FENa >2%, silinder granular coklat keruh.",
        "Indikasi dialisis darurat (AEIOU): Asidosis, Elektrolit (K+), Intoksikasi, Overload, Uremia."
      ],
      ref: "Pedoman Praktik Klinis KDIGO untuk AKI"
    },
    {
      id: "ckd",
      title: "Penyakit Ginjal Kronis (PGK / CKD)",
      category: "Ginjal",
      duration: "40 mnt",
      difficulty: "Klinis",
      color: "#102A43",
      bg: "rgba(16, 42, 67, 0.08)",
      icon: "layers",
      summary: "Klasifikasi CGA (G1–G5 & A1–A3), gangguan mineral-tulang (CKD-MBD), anemia penyakit ginjal kronis, serta terapi nefroprotektif SGLT2i/ACEi.",
      sections: [
        {
          id: "ckd-1",
          title: "1. Klasifikasi CGA & Penapisan",
          content: "PGK ditegakkan bila eGFR <60 mL/mnt/1,73m² atau terdapat penanda kerusakan ginjal (albuminuria UACR ≥30 mg/g) selama ≥3 bulan. Klasifikasi menggabungkan Cause, kategori GFR (G1 ≥90, G2 60–89, G3a 45–59, G3b 30–44, G4 15–29, G5 <15), dan Albuminuria (A1 <30, A2 30–300, A3 >300 mg/g).",
          keyPoint: "Nefropati diabetik dan hipertensi menyumbang >70% kasus penyakit ginjal tahap akhir (PGTA)."
        },
        {
          id: "ckd-2",
          title: "2. Gangguan Mineral & Tulang (CKD-MBD)",
          content: "Penurunan aktivitas 1α-hidroksilase ginjal (kalsitriol turun → absorpsi Ca2+ usus turun) dan retensi fosfat (hiperfosfatemia mengikat Ca2+) memicu hiperparatiroidisme sekunder serta osteodistrofi renal.",
          keyPoint: "Tata laksana meliputi pembatasan fosfat diet, pengikat fosfat non-kalsium (sevelamer), dan analog vitamin D (kalsitriol)."
        },
        {
          id: "ckd-3",
          title: "3. Anemia Renal & Risiko Kardiovaskular",
          content: "Fibroblas peritubular ginjal memproduksi lebih sedikit eritropoietin (EPO), menyebabkan anemia normositik normokromik. Evaluasi cadangan besi (ferritin/TSAT) sebelum memberikan ESA dengan target Hb 10–11,5 g/dL.",
          keyPoint: "Penyakit kardiovaskular—bukan uremia—merupakan penyebab kematian nomor satu pada pasien PGK."
        },
        {
          id: "ckd-4",
          title: "4. Terapi Nefroprotektif Berbasis Bukti",
          content: "Target TD sistolik <120 mmHg (KDIGO 2024). Kombinasikan ACEi/ARB dosis optimal dengan inhibitor SGLT2 (dapagliflozin/empagliflozin) dan finerenon pada PGK diabetik untuk menurunkan hipertensi intraglomerulus.",
          keyPoint: "Penurunan awal eGFR ≤30% setelah memulai ACEi atau SGLT2i adalah respons hemodinamik protektif yang diharapkan—jangan langsung dihentikan."
        }
      ],
      pearls: [
        "PGK membutuhkan bukti gangguan ≥3 bulan (eGFR <60 atau UACR ≥30 mg/g).",
        "Hiperparatiroidisme sekunder terjadi akibat penurunan kalsitriol dan retensi fosfat.",
        "Kombinasi ACEi/ARB + inhibitor SGLT2 memperlambat progresivitas PGK."
      ],
      ref: "Pedoman Evaluasi & Tata Laksana PGK KDIGO 2024"
    },
    {
      id: "uti",
      title: "Infeksi Saluran Kemih (ISK)",
      category: "Urologi",
      duration: "25 mnt",
      difficulty: "Dasar",
      color: "#16A34A",
      bg: "rgba(22, 163, 74, 0.12)",
      icon: "shield",
      summary: "Sistitis akut vs. pielonefritis akut, virulensi uropatogen (P-fimbriae E. coli), interpretasi nitrit/leukosit esterase, dan antibiotik rasional.",
      sections: [
        {
          id: "uti-1",
          title: "1. Patogenesis & Mikrobiologi",
          content: "Kolonisasi asendens flora fekal menyebabkan >95% ISK. E. coli uropatogenik (UPEC) menyumbang ~80% melalui adhesin P-fimbriae. S. saprophyticus sering pada wanita muda aktif seksual; Proteus mirabilis menghasilkan urease → urine basa dan batu struvit.",
          keyPoint: "Enterobacteriaceae mereduksi nitrat menjadi nitrit; Enterococcus dan S. saprophyticus tidak menghasilkan nitrit."
        },
        {
          id: "uti-2",
          title: "2. Sistitis vs. Pielonefritis Akut",
          content: "ISK bawah (sistitis): disuria, frekuensi, urgensi, nyeri suprapubik tanpa demam. ISK atas (pielonefritis): demam >38°C, menggigil, nyeri ketok sudut kostovertebra (CVA), mual/muntah, serta silinder leukosit (WBC casts) pada urinalisis.",
          keyPoint: "Selalu ambil kultur urine sebelum antibiotik pada pielonefritis, kehamilan, pria, atau ISK berulang/komplikata."
        },
        {
          id: "uti-3",
          title: "3. Pilihan Antibiotik Lini Pertama",
          content: "Sistitis tanpa komplikasi: Nitrofurantoin 100 mg PO 2×1 selama 5 hari (hindari bila CrCl <30 atau pielonefritis), Fosfomisin 3 g dosis tunggal, atau Kotrimoksazol DS 2×1 selama 3 hari. Pielonefritis: Siprofloksasin/Levofloksasin atau Seftriakson 1 g IV awal.",
          keyPoint: "Jangan pernah memakai nitrofurantoin atau fosfomisin untuk pielonefritis karena kadarnya tidak adekuat di parenkim ginjal."
        }
      ],
      pearls: [
        "E. coli menyebabkan ~80% ISK; Proteus mirabilis menghasilkan urease → urine alkali & batu struvit.",
        "Lini pertama sistitis non-komplikata: nitrofurantoin 5 hari atau fosfomisin 3 g dosis tunggal.",
        "Silinder leukosit (WBC casts) melokalisasi infeksi ke parenkim ginjal (pielonefritis)."
      ],
      ref: "Pedoman IDSA & IAUI Tata Laksana Infeksi Saluran Kemih"
    },
    {
      id: "nephritic-nephrotic",
      title: "Sindrom Nefritik & Nefrotik",
      category: "Ginjal",
      duration: "45 mnt",
      difficulty: "Klinis",
      color: "#7C3AED",
      bg: "rgba(124, 58, 237, 0.11)",
      icon: "microscope",
      summary: "Spektrum penyakit glomerulus: GNAPS (PSGN), nefropati IgA, RPGN vs. Minimal Change Disease, FSGS, dan Nefropati Membranosa.",
      sections: [
        {
          id: "nn-1",
          title: "1. Pola Utama Sindrom Nefritik",
          content: "Kerusakan inflamasi kapiler glomerulus menyebabkan hematuria (eritrosit dismorfik, akantosit, silinder eritrosit), retensi garam/air → hipertensi, edema periorbital, oliguria, dan proteinuria sub-nefrotik (<3,5 g/hari).",
          keyPoint: "GNAPS (PSGN) muncul 1–3 minggu pasca-infeksi Streptokokus dengan C3 RENDAH; Nefropati IgA muncul 1–3 hari bersamaan ISPA dengan C3 NORMAL."
        },
        {
          id: "nn-2",
          title: "2. Glomerulonefritis Progresif Cepat (RPGN)",
          content: "Membentuk bulan sabit (crescent) pada kapsula Bowman dan penurunan GFR cepat dalam hitungan minggu. Tipe I (Goodpasture): IgG linear + hemoptisis. Tipe II: kompleks imun granular (SLE, PSGN). Tipe III (Pauci-imun ANCA): c-ANCA/PR3 (GPA) atau p-ANCA/MPO (MPA).",
          keyPoint: "RPGN memerlukan terapi darurat metilprednisolon dosis pulsa IV + siklofosfamid/rituksimab (± plasmaferesis)."
        },
        {
          id: "nn-3",
          title: "3. Pola Utama Sindrom Nefrotik",
          content: "Kerusakan podosit/sawar muatan menghasilkan proteinuria masif (>3,5 g/24 jam), hipoalbuminemia (<3,0 g/dL), edema anasarka berat, hiperlipidemia, lipiduria (oval fat bodies / Maltese cross), serta hiperkoagulabilitas akibat hilangnya Antitrombin III.",
          keyPoint: "Minimal Change Disease (anak-anak, limfoma Hodgkin): mikroskop cahaya normal, efacement prosesus kaki podosit pada EM, sangat responsif steroid."
        },
        {
          id: "nn-4",
          title: "4. Subtipe Nefrotik pada Dewasa",
          content: "FSGS (obesitas, HIV, APOL1): sklerosis fokal segmental. Nefropati Membranosa (antibodi anti-PLA2R, keganasan padat, HBV, OAINS): pola spike-and-dome subepitelial dengan risiko tertinggi trombosis vena renalis.",
          keyPoint: "Periksa serologi anti-PLA2R pada nefropati membranosa primer dan lakukan penapisan keganasan sesuai usia."
        }
      ],
      pearls: [
        "Nefritik: hematuria (silinder eritrosit), hipertensi, oliguria, proteinuria <3,5 g/hari.",
        "Nefrotik: proteinuria >3,5 g/hari, hipoalbuminemia, edema berat, hiperlipidemia + oval fat bodies.",
        "Minimal Change Disease menunjukkan mikroskop cahaya normal dengan efacement podosit di mikroskop elektron."
      ],
      ref: "Robbins & Cotran Dasar Patologis Penyakit, Bab 20"
    },
    {
      id: "urolithiasis",
      title: "Urolitiasis (Batu Saluran Kemih)",
      category: "Urologi",
      duration: "30 mnt",
      difficulty: "Menengah",
      color: "#D97706",
      bg: "rgba(217, 119, 6, 0.12)",
      icon: "scan",
      image: "assets/ultrasound-hydronephrosis.jpg",
      summary: "Presentasi kolik renal, batu kalsium oksalat vs. asam urat vs. struvit, temuan CT non-kontras & USG ginjal, serta terapi ekspulsi medis (MET).",
      sections: [
        {
          id: "ul-1",
          title: "1. Jenis Batu & Karakteristik Kristal Urine",
          content: "Kalsium oksalat (75–80%): radioopak, kristal berbentuk amplop. Asam urat (10%): radiolusen pada foto polos BNO, kristal belah ketupat pada pH <5,5. Struvit (10%): kristal tutup peti mati (coffin-lid), bakteri pemecah urea (Proteus), batu staghorn. Sistin (1%): kristal heksagonal.",
          keyPoint: "Diuretik tiazid menurunkan ekskresi kalsium urine pada pembentuk batu kalsium berulang; kalium sitrat meningkatkan sitrat urine."
        },
        {
          id: "ul-2",
          title: "2. Presentasi Klinis & Pencitraan Diagnostik",
          content: "Nyeri kolik pinggang mendadak menjalar ke lipat paha/testis/labia disertai pasien gelisah (berbeda dengan peritonitis), mual, dan hematuria. CT abdomen-pelvis non-kontras adalah baku emas; USG ginjal lini pertama pada ibu hamil & anak (tampak hidronefrosis + fokus hiperekoik + bayangan akustik posterior).",
          keyPoint: "Tiga titik penyempitan fisiologis ureter tempat batu tersangkut: UPJ, persilangan vasa iliaka, dan UVJ (tersering)."
        },
        {
          id: "ul-3",
          title: "3. Tata Laksana Akut & Kegawatan Urologi",
          content: "Analgesia lini pertama: OAINS IV (ketorolak 15–30 mg bila fungsi ginjal aman) + antiemetik. Terapi Ekspulsi Medis (MET): Tamsulosin 0,4 mg PO 1×1 untuk batu ureter distal 5–10 mm. Batu <5 mm sering keluar spontan; ≥10 mm umumnya perlu URS atau PCNL.",
          keyPoint: "BATU OBSTRUKTIF + DEMAM/SEPSIS = KEGAWATAN UROLOGI! Lakukan dekompresi segera (stent DJ atau nefrostomi perkutan) + antibiotik IV."
        }
      ],
      pearls: [
        "Batu kalsium oksalat (75–80%) radioopak berbentuk amplop; batu asam urat radiolusen pada foto polos.",
        "Tamsulosin 0,4 mg 1×1 membantu pengeluaran batu ureter distal berukuran 5–10 mm.",
        "Batu obstruktif disertai demam/piuria merupakan indikasi dekompresi segera (DJ stent / PCN)."
      ],
      ref: "Pedoman Klinis Urolitiasis AUA / EAU / IAUI"
    },
    {
      id: "bph",
      title: "Hiperplasia Prostat Jinak (BPH)",
      category: "Urologi",
      duration: "25 mnt",
      difficulty: "Menengah",
      color: "#0D9488",
      bg: "rgba(13, 148, 136, 0.12)",
      icon: "sliders",
      summary: "Hiperplasia zona transisional akibat DHT, skor gejala IPSS, penyekat alfa-1 vs. inhibitor 5-alfa-reduktase, dan retensi urine akut.",
      sections: [
        {
          id: "bph-1",
          title: "1. Patofisiologi & Gejala Saluran Kemih Bawah (LUTS)",
          content: "Enzim 5α-reduktase mengubah testosteron menjadi dihidrotestosteron (DHT), memicu hiperplasia stroma & kelenjar pada zona transisional periuretra. Menimbulkan gejala obstruktif/voiding (hesitancy, pancaran lemah, mengejan, tidak lampias) dan iritatif/storage (frekuensi, urgensi, nokturia).",
          keyPoint: "Colok dubur (RT) menunjukkan pembesaran prostat yang licin, simetris, kenyal, dengan sulkus medianus masih teraba atau mendatar."
        },
        {
          id: "bph-2",
          title: "2. Tata Laksana Medis & Bedah",
          content: "Nilai keparahan dengan skor IPSS dan residu pasca-miksi (PVR). Ringan (IPSS ≤7): observasi. Sedang-berat: α1A-blocker (tamsulosin 0,4 mg 1×1) untuk relaksasi otot polos cepat; tambahkan inhibitor 5α-reduktase (finasterid 5 mg 1×1) bila volume prostat >30–40 mL. Operasi (TURP, HoLEP) bila retensi berulang, ISK berulang, batu buli, atau gagal ginjal.",
          keyPoint: "Finasterid membutuhkan ~6 bulan untuk mengecilkan prostat dan menurunkan kadar PSA sekitar 50%."
        }
      ],
      pearls: [
        "BPH berasal dari zona transisional periuretra (simetris & licin), berbeda dengan kanker prostat (zona perifer).",
        "Tamsulosin bekerja cepat merelaksasi otot polos prostat; finasterid mengecilkan volume dan membagi dua nilai PSA.",
        "Waspadai diuresis pasca-obstruksi setelah dekompresi kateter pada retensi kronis."
      ],
      ref: "Campbell-Walsh-Wein Urology, Bab 142"
    },
    {
      id: "prostate-cancer",
      title: "Kanker Prostat",
      category: "Urologi",
      duration: "35 mnt",
      difficulty: "Klinis",
      color: "#E11D48",
      bg: "rgba(225, 29, 72, 0.11)",
      icon: "target",
      summary: "Penapisan PSA, MRI multiparametrik PI-RADS, derajat histologi Gleason Grade Group, metastasis tulang osteoblastik, dan terapi ADT.",
      sections: [
        {
          id: "pc-1",
          title: "1. Epidemiologi, Anatomi & Skrining",
          content: "Lebih dari 75% adenokarsinoma prostat muncul di zona perifer posterior (sering asimtomatik di tahap awal, teraba sebagai nodul keras asimetris pada colok dubur). Diskusi skrining PSA umumnya dipertimbangkan pada pria usia 55–69 tahun.",
          keyPoint: "Sebelum mengaitkan kenaikan PSA dengan keganasan, singkirkan prostatitis, ejakulasi baru, retensi urine, atau instrumentasi."
        },
        {
          id: "pc-2",
          title: "2. Diagnosis, Grading & Metastasis",
          content: "MRI multiparametrik (PI-RADS 1–5) memandu biopsi prostat terarah. Skor Gleason (pola primer + sekunder, mis. 3+4 = Grade Group 2) menentukan agresivitas. Penyebaran melalui pleksus vena Batson menuju tulang belakang lumbal/pelvis menimbulkan lesi osteoblastik (ALP meningkat).",
          keyPoint: "Penyakit metastasis ditata laksana dengan Terapi Deprivasi Androgen (ADT: leuprolid ± antiandrogen pencegah flare atau degarelix)."
        }
      ],
      pearls: [
        "70–80% adenokarsinoma prostat berasal dari zona perifer posterior dan teraba keras berbenjol pada RT.",
        "Skor Gleason menjumlahkan pola arsitektur primer dan sekunder.",
        "Metastasis tulang osteoblastik (sklerotik) ke vertebra lumbalis menaikkan fosfatase alkali (ALP)."
      ],
      ref: "Pedoman Praktik Klinis NCCN: Kanker Prostat"
    },
    {
      id: "urinary-incontinence",
      title: "Inkontinensia Urine",
      category: "Urologi",
      duration: "20 mnt",
      difficulty: "Dasar",
      color: "#0284C7",
      bg: "rgba(2, 132, 199, 0.11)",
      icon: "droplet",
      summary: "Inkontinensia stres, urgensi (overactive bladder), overflow, dan campuran: evaluasi residu pasca-miksi, latihan dasar panggul, serta farmakoterapi.",
      sections: [
        {
          id: "ui-1",
          title: "1. Empat Subtipe Klinis Utama",
          content: "Stres: mengompol saat batuk/tertawa/mengangkat beban (kelemahan sfingter/hipermobilitas uretra; PVR normal <50 mL). Urgensi (OAB): dorongan berkemih mendadak tak tertahankan akibat hiperaktivitas detrusor. Overflow: menetes terus-menerus dengan PVR tinggi >150–200 mL (BPH, neuropati diabetik). Campuran: stres + urgensi.",
          keyPoint: "Singkirkan penyebab reversibel terlebih dahulu dengan akronim DIAPPERS (Delirium, Infeksi, Atrofi vaginitis, Obat-obatan, Psikologis, Kelebihan urine, Mobilitas terbatas, Skibala)."
        },
        {
          id: "ui-2",
          title: "2. Tata Laksana Bertahap",
          content: "Stres: latihan otot dasar panggul (senam Kegel), pesarium, atau mid-urethral sling. Urgensi: bladder training, agonis β3 (mirabegron—tanpa efek samping kognitif antikolinergik) atau antimuskarinik (oksibutinin/solifenasin). Overflow: atasi obstruksi atau kateterisasi berkala bersih.",
          keyPoint: "Mirabegron dapat menaikkan tekanan darah; antimuskarinik dikontraindikasikan pada glaukoma sudut sempit dan retensi urine."
        }
      ],
      pearls: [
        "Inkontinensia stres: bocor saat peningkatan tekanan intraabdomen; terapi awal latihan Kegel.",
        "Inkontinensia urgensi: overaktivitas detrusor; gunakan bladder training, mirabegron, atau oksibutinin.",
        "Inkontinensia overflow: PVR meningkat >150–200 mL akibat obstruksi outlet atau detrusor hipoaktif."
      ],
      ref: "Pedoman EAU Inkontinensia Urine"
    },
    {
      id: "male-repro",
      title: "Sistem Reproduksi Pria",
      category: "Reproduksi",
      duration: "30 mnt",
      difficulty: "Menengah",
      color: "#4F46E5",
      bg: "rgba(79, 70, 229, 0.11)",
      icon: "user",
      summary: "Diagnosis banding skrotum akut (torsio testis vs. epididimitis), varikokel, transiluminasi hidrokel, dan tumor sel germinal testis.",
      sections: [
        {
          id: "mr-1",
          title: "1. Skrotum Akut: Torsio Testis vs. Epididimitis",
          content: "Torsio testis (deformitas bell-clapper): nyeri skrotum mendadak sangat hebat, mual/muntah, testis terangkat tinggi posisi horizontal, refleks kremaster HILANG, tanda Prehn negatif. Epididimitis: onset bertahap, demam/disuria, tanda Prehn positif, refleks kremaster utuh.",
          keyPoint: "Kecurigaan torsio testis memerlukan eksplorasi bedah segera & orkidopeksi bilateral dalam golden window <6 jam."
        },
        {
          id: "mr-2",
          title: "2. Massa Skrotum & Keganasan Testis",
          content: "Hidrokel tembus cahaya pada uji transiluminasi; varikokel ('kantong cacing') membesar saat manuver Valsalva dan ~85–90% terjadi di sisi KIRI. Massa padat intratestikular tidak nyeri pada pria usia 15–35 tahun dicurigai tumor sel germinal (seminoma: ↑ LDH/PLAP; non-seminoma: ↑ AFP/β-hCG).",
          keyPoint: "Jangan pernah melakukan biopsi trans-skrotal pada dugaan tumor testis karena berisiko menyebarkan sel tumor ke kelenjar limfe inguinal."
        }
      ],
      pearls: [
        "Torsio testis: nyeri mendadak, refleks kremaster hilang, letak tinggi melintang, tanda Prehn negatif; operasi <6 jam.",
        "Epididimitis: onset bertahap, tanda Prehn positif, piuria.",
        "Varikokel sisi kiri mendadak pada pria lanjut usia perlu evaluasi USG ginjal untuk menyingkirkan karsinoma sel ginjal."
      ],
      ref: "Harrison's & Sabiston Kedokteran Bedah Gawat Darurat"
    },
    {
      id: "female-gu",
      title: "Sistem Genitourinari Wanita",
      category: "Reproduksi",
      duration: "30 mnt",
      difficulty: "Menengah",
      color: "#DB2777",
      bg: "rgba(219, 39, 119, 0.11)",
      icon: "heart-pulse",
      summary: "Anatomi dasar panggul, hidronefrosis fisiologis kehamilan, ISK pada kehamilan, prolaps organ panggul, dan fistula vesikovaginal.",
      sections: [
        {
          id: "fg-1",
          title: "1. Anatomi Bedah & Adaptasi Kehamilan",
          content: "Ureter berjalan di bawah arteri uterina ('water under the bridge') sekitar 1,5–2 cm lateral serviks. Selama kehamilan, progesteron merelaksasi otot polos dan uterus gravid yang berotasi ke kanan menekan ureter kanan → hidronefrosis fisiologis predominan kanan serta peningkatan GFR 40–50%.",
          keyPoint: "Nilai normal kreatinin serum ibu hamil LEBIH RENDAH (~0,4–0,6 mg/dL); kadar SCr 1,0 mg/dL saat hamil bisa menandakan AKI."
        },
        {
          id: "fg-2",
          title: "2. ISK dalam Kehamilan & Fistula Urogenital",
          content: "Bakteriuria asimtomatik pada kehamilan berisiko 20–30% menjadi pielonefritis bila tidak diobati; berikan antibiotik aman kehamilan (sefaleksin, amoksisilin-klavulanat, atau fosfomisin; hindari fluorokuinolon & tetrasiklin). Rembesan urine kontinu pasca-histerektomi menandakan fistula vesikovaginal atau ureterovaginal.",
          keyPoint: "Gunakan uji pewarna ganda (double-dye tampon test) atau sistoskopi/CT urogram untuk membedakan fistula vesikovaginal vs. ureterovaginal."
        }
      ],
      pearls: [
        "Bakteriuria asimtomatik pada kehamilan wajib ditapis dan diobati untuk mencegah pielonefritis.",
        "Hidronefrosis fisiologis kehamilan lebih sering di sisi kanan akibat dekstrorotasi uterus.",
        "Ureter melintas di bawah arteri uterina ('water under the bridge')—titik rawan cedera saat histerektomi."
      ],
      ref: "Williams Obstetrics & Pedoman ACOG Saluran Kemih Wanita"
    }
  ],

  tutorSuggestions: [
    "Jelaskan patofisiologi AKI secara bertahap.",
    "Apa perbedaan sindrom nefritik dan sindrom nefrotik?",
    "Jelaskan mekanisme terjadinya proteinuria.",
    "Interpretasi lab: BUN 42, Cr 1.5, FENa 0.4%, silinder hialin",
    "Buat 1 soal MCQ tentang BPH & tamsulosin"
  ],

  cases: [
    {
      id: "case-urolithiasis",
      badge: "Kasus #1 • Urologi Gawat Darurat",
      title: "Nyeri Pinggang Kanan Akut & Hematuria",
      patient: "Tn. Ahmad R., Laki-laki 42 tahun",
      demographics: "BB 78 kg • Kepala gudang • Belum pernah operasi ginjal",
      weightKg: 78,
      age: 42,
      sex: "M",
      scr: 1.35,
      chiefComplaint: "Nyeri pinggang kanan hilang-timbul sangat hebat menjalar ke lipat paha sejak 5 jam lalu.",
      vitals: [
        { label: "TD", val: "148/90", unit: "mmHg" },
        { label: "Nadi", val: "104", unit: "x/mnt" },
        { label: "Suhu", val: "36,9", unit: "°C" },
        { label: "Nyeri", val: "9/10", unit: "Kolik" }
      ],
      hpi: "Terbangun pukul 04.00 WIB karena nyeri pinggang kanan melilit yang menjalar ke perut kanan bawah dan testis kanan. Disertai mual muntah 2 kali dan urine kemerahan. Bekerja di gudang panas dengan asupan cairan <1 L/hari.",
      pe: "Pasien tampak gelisah, terus berganti posisi (khas kolik renal). Nyeri ketok CVA kanan positif. Abdomen supel, tidak ada nyeri tekan lepas/defans muskuler. Genitalia eksterna normal, testis tidak bengkak/nyeri.",
      labs: [
        { test: "Kreatinin Serum", value: "1,35 mg/dL", ref: "0,7–1,2", flag: "Tinggi" },
        { test: "Leukosit Darah", value: "10,2 ×10³/µL", ref: "4,5–11,0", flag: "Normal" },
        { test: "Eritrosit Urine", value: "45 /LPB", ref: "0–2", flag: "Tinggi" },
        { test: "Leukosit / Nitrit Urine", value: "Jejak / Neg", ref: "Negatif", flag: "Normal" },
        { test: "Kristal Kalsium Oksalat", value: "Positif (+++)", ref: "Negatif", flag: "Abnormal" }
      ],
      imagingTitle: "USG Ginjal Kanan di Ruang Gawat Darurat",
      imagingCaption: "Sonografi B-mode memperlihatkan dilatasi pelvis renalis dan kaliks (hidronefrosis sedang) disertai batu hiperekoik 8 mm di taut ureteropelvik dengan bayangan akustik posterior yang tegas.",
      hasUltrasound: true,
      dosageSim: {
        title: "Tata Laksana & Simulasi Dosis (Penyesuaian Fungsi Ginjal)",
        prompt: "Hitung CrCl Cockcroft-Gault (Usia 42, BB 78 kg Pria, SCr 1,35 mg/dL) & pilih regimen analgesik + MET yang aman:",
        recommendedCl: 79,
        drugName: "Ketorolak IV + Tamsulosin PO",
        options: [
          { label: "Ketorolak 15 mg IV tiap 6 jam (dosis diturunkan) + Ondansetron 4 mg IV + Tamsulosin 0,4 mg PO 1×1", safe: true, note: "CrCl ~79 mL/mnt (penurunan ringan akibat obstruksi akut). Ketorolak dosis rendah mengurangi spasme ureter sementara Tamsulosin 0,4 mg merelaksasi otot polos ureter distal." },
          { label: "Ketorolak 60 mg IV dosis tinggi tiap 4 jam + Gentamisin 5 mg/kg IV", safe: false, note: "OAINS dosis terlalu tinggi memperberat vasokonstriksi aferen saat obstruksi akut, dan Gentamisin nefrotoksik serta tidak perlu (afebril, nitrit negatif)." }
        ]
      },
      steps: [
        {
          prompt: "Langkah 1: Temuan klinis mana yang paling kuat mendukung urolitiasis dibanding apendisitis akut?",
          options: [
            "Pasien gelisah mencari posisi nyaman + nyeri ketok CVA kanan + hematuria",
            "Nyeri tekan lepas di titik McBurney + demam tinggi 39,2°C",
            "Edema tungkai bilateral + urine berbuih",
            "Hematuria tanpa nyeri + penurunan berat badan"
          ],
          correctIndex: 0,
          feedback: "Pasien kolik renal cenderung gelisah/mondar-mandir, berlawanan dengan peritonitis (apendisitis) yang diam menahan nyeri. Ditambah nyeri ketok CVA dan hematuria, batu saluran kemih sangat khas."
        },
        {
          prompt: "Langkah 2: Berdasarkan USG dan hasil lab, tentukan diagnosis utama:",
          options: [
            "Pielonefritis Akut dengan Abses Ginjal",
            "Nefrolitiasis Obstruktif Kanan dengan Hidronefrosis Sedang",
            "Nekrosis Tubular Akut (ATN)",
            "Torsio Testis Kanan"
          ],
          correctIndex: 1,
          feedback: "USG memperlihatkan kaliks anekoik melebar (hidronefrosis) dan batu hiperekoik dengan bayangan akustik posterior. Suhu normal dan nitrit negatif menyingkirkan pielonefritis."
        },
        {
          prompt: "Langkah 3: Pemeriksaan penunjang definitif untuk memastikan ukuran & lokasi tepat batu?",
          options: [
            "CT Scan Abdomen-Pelvis Non-Kontras (CT KUB)",
            "MRI Pelvis dengan kontras gadolinium",
            "Voiding cystourethrogram (VCUG)",
            "Renogram diuretik Tc-99m segera"
          ],
          correctIndex: 0,
          feedback: "CT KUB non-kontras adalah baku emas (sensitivitas ~95–98%) untuk mendeteksi hampir seluruh jenis batu termasuk batu asam urat."
        },
        {
          prompt: "Langkah 4: Rencana tata laksana akut & tindak lanjut urologi yang paling tepat:",
          options: [
            "Analgesia IV + antiemetik + Tamsulosin 0,4 mg 1×1 + hidrasi cukup + rujuk Urologi (URS/ESWL bila batu 8 mm gagal keluar)",
            "Bolus Furosemid 80 mg IV untuk 'mendorong' batu 8 mm",
            "Nefrektomi radikal segera",
            "Monoterapi Nitrofurantoin 100 mg PO tanpa antinyeri"
          ],
          correctIndex: 0,
          feedback: "Analgesia + MET + hidrasi mengatasi kolik akut; karena batu 8 mm peluang keluar spontannya rendah (~20–30%), konsultasi Urologi diperlukan untuk URS atau ESWL."
        }
      ]
    },
    {
      id: "case-aki",
      badge: "Kasus #2 • Nefrologi Rawat Inap",
      title: "Oliguria & Kenaikan Kreatinin Pasca-Angiografi",
      patient: "Ny. Siti H., Perempuan 66 tahun",
      demographics: "BB 62 kg • DM Tipe 2 (12 thn), Hipertensi • SCr dasar 1,1 mg/dL",
      weightKg: 62,
      age: 66,
      sex: "F",
      scr: 2.6,
      chiefComplaint: "Produksi urine menurun (<250 mL dalam 18 jam) 48 jam pasca-angiografi koroner.",
      vitals: [
        { label: "TD", val: "118/74", unit: "mmHg" },
        { label: "Nadi", val: "88", unit: "x/mnt" },
        { label: "Suhu", val: "36,7", unit: "°C" },
        { label: "SpO2", val: "97%", unit: "Udara" }
      ],
      hpi: "Menjalani PCI elektif dengan media kontras teriodinasi 2 hari lalu. Rutin mengonsumsi Metformin 1000 mg 2×1, Ramipril 10 mg 1×1, dan Ibuprofen 400 mg 3×1 untuk nyeri lutut. Mengeluh mual ringan, tanpa disuria atau nyeri pinggang.",
      pe: "Mukosa mulut agak kering, JVP 6 cmH2O, suara paru vesikuler tanpa ronki, kandung kemih tidak penuh pada palpasi suprapubik maupun POCUS.",
      labs: [
        { test: "Kreatinin Serum", value: "2,6 mg/dL", ref: "Dasar 1,1", flag: "Tinggi" },
        { test: "BUN / Ureum", value: "38 mg/dL", ref: "7–20", flag: "Tinggi" },
        { test: "Kalium Serum", value: "5,4 mEq/L", ref: "3,5–5,0", flag: "Tinggi" },
        { test: "FENa", value: "2,4%", ref: "<1% prerenal", flag: "Tinggi" },
        { test: "Mikroskopi Urine", value: "Silinder granular coklat keruh", ref: "Negatif", flag: "Abnormal" }
      ],
      imagingTitle: "POCUS Ginjal & Buli di Tempat Tidur",
      imagingCaption: "Volume buli <40 mL, kedua ginjal ukuran normal (10,6 cm) tanpa hidronefrosis (obstruksi postrenal tersingkir).",
      hasUltrasound: false,
      dosageSim: {
        title: "Tata Laksana & Simulasi Dosis (Tunda Obat Nefrotoksik & Cairan)",
        prompt: "Estimasi CrCl ~21 mL/mnt (AKI tidak stabil). Pilih penyesuaian obat dan cairan rawat inap yang aman:",
        recommendedCl: 21,
        drugName: "NaCl 0,9% Rumatan + Tunda Metformin/OAINS/ACEi",
        options: [
          { label: "Tunda Metformin, Ibuprofen & Ramipril; NaCl 0,9% 1 mL/kg/jam (~60 mL/jam) + pantau diuresis & K+/EKG", safe: true, note: "Pada CrCl ~21 mL/mnt (AKI Stadium 2), Metformin dikontraindikasikan (<30 mL/mnt) karena risiko asidosis laktat. Cairan kristaloid terkontrol memulihkan perfusi tanpa edema paru." },
          { label: "Lanjutkan Metformin 1000 mg 2×1 + guyur NaCl 3 L cepat + Furosemid 120 mg IV", safe: false, note: "Metformin berisiko asidosis laktat fatal pada AKI Stadium 2, sedangkan bolus masif + loop diuretik dosis tinggi memperburuk cedera tubulus." }
        ]
      },
      steps: [
        {
          prompt: "Langkah 1: Ny. Siti memenuhi kriteria AKI KDIGO stadium berapa?",
          options: [
            "Stadium 1 (1,5–1,9× nilai dasar)",
            "Stadium 2 (2,0–2,9× kreatinin dasar)",
            "Stadium 3 (≥3,0× nilai dasar atau SCr ≥4,0 mg/dL)",
            "Belum memenuhi kriteria AKI"
          ],
          correctIndex: 1,
          feedback: "SCr naik dari 1,1 menjadi 2,6 mg/dL (2,36× nilai dasar), sehingga masuk kategori AKI KDIGO Stadium 2."
        },
        {
          prompt: "Langkah 2: Apa etiologi paling mungkin melihat FENa 2,4% dan silinder granular coklat keruh?",
          options: [
            "Azotemia Prerenal Murni",
            "AKI Intrinsik — Nekrosis Tubular Akut (ATN) terkait Kontras (diperberat OAINS + ACEi)",
            "Obstruksi Outlet Buli Postrenal",
            "Sindrom Nefrotik Minimal Change"
          ],
          correctIndex: 1,
          feedback: "FENa >2% dan silinder granular coklat keruh menandakan nekrosis epitel tubulus (ATN). Kontras memicu vasokonstriksi medula & toksisitas tubulus langsung, diperburuk oleh Ibuprofen dan Ramipril."
        },
        {
          prompt: "Langkah 3: Tindakan keamanan obat segera yang paling krusial?",
          options: [
            "Hentikan Metformin, Ibuprofen, dan Ramipril segera; periksa laktat & EKG",
            "Gandakan dosis Ramipril untuk menurunkan tekanan intraglomerulus",
            "Mulai Gentamisin intravena empiris",
            "Lanjutkan Metformin 1000 mg 2×1 sesuai jadwal"
          ],
          correctIndex: 0,
          feedback: "Metformin terakumulasi pada AKI dan berisiko asidosis laktat; OAINS dan ACEi harus ditunda. Pantau K+ (5,4 mEq/L) dengan EKG."
        },
        {
          prompt: "Langkah 4: Pilih manajemen cairan suportif yang tepat:",
          options: [
            "Hidrasi kristaloid isotonik (NaCl 0,9%) hati-hati menuju euvolemia + pemantauan balans cairan ketat",
            "Infus D5W 4 Liter cepat",
            "Tetesan diuretik loop segera tanpa menilai status volume",
            "Tidak perlu pemantauan diuresis"
          ],
          correctIndex: 0,
          feedback: "Kristaloid isotonik menjaga perfusi ginjal tanpa memicu hiponatremia dan mencegah kelebihan cairan saat oliguria."
        }
      ]
    },
    {
      id: "case-torsion",
      badge: "Kasus #3 • Kegawatan Urologi",
      title: "Nyeri Skrotum Kiri Akut Berat pada Remaja",
      patient: "Daniel K., Laki-laki 16 tahun",
      demographics: "BB 64 kg • Atlet sekolah • Onset 3 jam lalu",
      weightKg: 64,
      age: 16,
      sex: "M",
      scr: 0.9,
      chiefComplaint: "Nyeri testis kiri mendadak sangat hebat disertai mual dan muntah 2 kali.",
      vitals: [
        { label: "TD", val: "132/82", unit: "mmHg" },
        { label: "Nadi", val: "112", unit: "x/mnt" },
        { label: "Suhu", val: "36,8", unit: "°C" },
        { label: "Nyeri", val: "10/10", unit: "Akut" }
      ],
      hpi: "Terbangun pukul 05.30 WIB karena nyeri hebat mendadak pada skrotum kiri menjalar ke kuadran bawah kiri. Tidak ada disuria atau duh tubuh uretra. Pernah nyeri singkat serupa yang membaik sendiri bulan lalu.",
      pe: "Tampak berkeringat dingin. Testis kiri membengkak, sangat nyeri tekan, posisi lebih tinggi (high-riding) dan melintang horizontal. Refleks kremaster kiri HILANG. Elevasi skrotum TIDAK mengurangi nyeri (tanda Prehn negatif).",
      labs: [
        { test: "Urinalisis", value: "Jernih, 0–1 Leukosit/LPB", ref: "Normal", flag: "Normal" },
        { test: "Nitrit / Leukosit Esterase", value: "Negatif", ref: "Negatif", flag: "Normal" },
        { test: "Leukosit Darah", value: "11,4 ×10³/µL", ref: "4,5–11,0", flag: "Tinggi" }
      ],
      imagingTitle: "Prioritas Klinis & Catatan USG Doppler Skrotum",
      imagingCaption: "Presentasi klinis klasik dalam 3 jam onset. Jangan menunda eksplorasi bedah demi menunggu USG jika tim bedah/urologi siap.",
      hasUltrasound: false,
      dosageSim: {
        title: "Analgesia Pra-Bedah & Jalur Kegawatan (<6 Jam)",
        prompt: "Pilih analgesia pra-operasi & persiapan bedah darurat yang tepat:",
        recommendedCl: 109,
        drugName: "Morfin IV + Puasa (NPO) + Kamar Operasi Segera",
        options: [
          { label: "Puasa segera + Morfin 0,05–0,1 mg/kg IV (4 mg) + Ondansetron 4 mg IV + Eksplorasi Bedah Segera (<6 jam)", safe: true, note: "Fungsi ginjal normal (CrCl ~109 mL/mnt). Analgesia opioid cepat dan status puasa menyiapkan pasien untuk detorsi bedah dan orkidopeksi bilateral segera." },
          { label: "Siprofloksasin 500 mg PO + penyangga skrotum + kontrol poli 48 jam", safe: false, note: "Penundaan fatal! Nekrosis iskemik ireversibel dimulai setelah 6 jam; di atas 12 jam angka penyelamatan testis turun di bawah 20%." }
        ]
      },
      steps: [
        {
          prompt: "Langkah 1: Trias pemeriksaan fisik mana yang paling membedakan torsio testis dari epididimitis akut?",
          options: [
            "Refleks kremaster hilang + testis letak tinggi melintang + tanda Prehn negatif",
            "Onset bertahap + tanda Prehn positif + duh tubuh uretra purulen",
            "Pembengkakan skrotum tidak nyeri yang tembus cahaya",
            "Pelebaran pleksus pampiniformis seperti kantong cacing saat berdiri"
          ],
          correctIndex: 0,
          feedback: "Hilangnya refleks kremaster (sensitivitas >90%), testis letak tinggi horizontal ('bell-clapper'), dan tanda Prehn negatif sangat khas untuk torsio testis."
        },
        {
          prompt: "Langkah 2: Apa tindakan definitif tunggal yang paling tepat saat ini?",
          options: [
            "Eksplorasi bedah segera, detorsi testis, dan orkidopeksi bilateral",
            "Jadwalkan MRI skrotum minggu depan",
            "Seftriakson 500 mg IM + Doksisiklin 100 mg 2×1 saja",
            "Aspirasi jarum pada tunika vaginalis"
          ],
          correctIndex: 0,
          feedback: "Time is testis! Orkidopeksi dilakukan bilateral karena kelainan anatomis bell-clapper umumnya mengenai kedua sisi."
        }
      ]
    },
    {
      id: "case-glomerular",
      badge: "Kasus #4 • Nefrologi Anak",
      title: "Edema Periorbital & Urine Berwarna Seperti Teh",
      patient: "Rafi A., Anak laki-laki 9 tahun",
      demographics: "BB 30 kg • Sembuh dari impetigo kulit 16 hari lalu",
      weightKg: 30,
      age: 9,
      sex: "M",
      scr: 1.2,
      chiefComplaint: "Kelopak mata bengkak tiap pagi, kencing berwarna coklat gelap seperti teh/kola, dan BAK berkurang 2 hari.",
      vitals: [
        { label: "TD", val: "142/92", unit: "mmHg" },
        { label: "Nadi", val: "96", unit: "x/mnt" },
        { label: "Suhu", val: "37,1", unit: "°C" },
        { label: "Edema", val: "+2", unit: "Periorbital" }
      ],
      hpi: "Orang tua melihat bengkak wajah dan urine gelap 2 minggu setelah luka koreng di tungkai bawah sembuh. Tidak ada ruam sendi, tidak ada batuk darah.",
      pe: "Edema periorbital, edema pretibial ringan, makula hiperpigmentasi bekas impetigo di tungkai, tekanan darah >persentil 99 untuk usia.",
      labs: [
        { test: "Kreatinin Serum", value: "1,2 mg/dL", ref: "0,4–0,7", flag: "Tinggi" },
        { test: "Komplemen C3 Serum", value: "28 mg/dL", ref: "85–170", flag: "Rendah" },
        { test: "Anti-DNase B / ASTO", value: "Meningkat (1:640)", ref: "<1:200", flag: "Tinggi" },
        { test: "Urinalisis", value: "Darah 3+, Protein 2+, Silinder Eritrosit", ref: "Negatif", flag: "Abnormal" },
        { test: "Protein Urine 24 Jam", value: "1,4 g/hari", ref: "<0,15 g/hari", flag: "Tinggi" }
      ],
      imagingTitle: "Ringkasan USG Ginjal & Patologi (Edukasi)",
      imagingCaption: "Kedua ginjal sedikit membesar dengan diferensiasi kortikomedular normal. Temuan khas EM: deposit kompleks imun subepitelial berbentuk 'punuk' (humps).",
      hasUltrasound: false,
      dosageSim: {
        title: "Simulasi Dosis Cairan, Natrium & Antihipertensi Pediatrik",
        prompt: "Pilih tata laksana suportif untuk overload cairan & hipertensi pada GNAPS (BB 30 kg):",
        recommendedCl: 44,
        drugName: "Furosemid 1 mg/kg IV + Restriksi Garam/Cairan",
        options: [
          { label: "Restriksi natrium/cairan + Furosemid 30 mg IV (1 mg/kg) + Nifedipin/Amlodipin bila TD tetap berat", safe: true, note: "Hipertensi GNAPS dipicu retensi Na+ dan air. Diuretik loop meredakan kelebihan volume dan menurunkan tekanan darah secara aman." },
          { label: "Prednison IV dosis tinggi + NaCl 0,9% 1000 mL bolus", safe: false, note: "Tambahan cairan salin memperburuk risiko ensefalopati hipertensif/edema paru, dan kortikosteroid tidak diindikasikan pada GNAPS tanpa komplikasi." }
        ]
      },
      steps: [
        {
          prompt: "Langkah 1: Sindrom glomerulus dan diagnosis spesifik mana yang paling tepat?",
          options: [
            "Sindrom Nefritik — Glomerulonefritis Akut Pasca-Streptokokus (GNAPS / PSGN)",
            "Sindrom Nefrotik — Minimal Change Disease",
            "Nefropati IgA (Penyakit Berger)",
            "Sindrom Goodpasture"
          ],
          correctIndex: 0,
          feedback: "Masa laten 1–3 minggu pasca-impetigo Streptokokus, silinder eritrosit, hipertensi, C3 rendah, dan anti-DNase B meningkat sangat khas untuk GNAPS (berbeda dengan Nefropati IgA yang muncul 1–3 hari saat ISPA dengan C3 normal)."
        },
        {
          prompt: "Langkah 2: Bagaimana prognosis pada >95% kasus GNAPS anak?",
          options: [
            "Pemulihan klinis spontan dalam beberapa minggu dengan terapi suportif; C3 normal kembali dalam 6–8 minggu",
            "Cepat berlanjut menjadi gagal ginjal terminal dalam 3 bulan",
            "Wajib mendapatkan siklofosfamid dan plasmaferesis",
            "Proteinuria masif seumur hidup"
          ],
          correctIndex: 0,
          feedback: "Prognosis GNAPS anak sangat baik (>95% sembuh sempurna). Bila C3 tetap rendah melewati 8–12 minggu, pertimbangkan biopsi ginjal untuk menyingkirkan glomerulopati C3/MPGN."
        }
      ]
    }
  ],

  quizQuestions: [
    {
      id: "q1",
      category: "Urologi & Batu",
      type: "Berbasis Gambar",
      image: "assets/ultrasound-hydronephrosis.jpg",
      stem: "Seorang pria 42 tahun datang dengan nyeri pinggang kanan akut hebat yang menjalar ke lipat paha dan hematuria mikroskopis. Hasil USG ginjal kanan tampak pada gambar di atas. Tanda sonografi apa yang memastikan batu obstruktif?",
      options: [
        "Fokus hiperekoik di sistem kolektif dengan bayangan akustik posterior dan dilatasi kaliks anekoik",
        "Kista kortikal berdinding tipis multipel bilateral dengan penyangatan akustik posterior",
        "Tidak adanya aliran darah ginjal total akibat trombosis vena renalis",
        "Infark subkapsular hipoekoik berbentuk baji tanpa pelebaran pelvis"
      ],
      correct: 0,
      explanation: "Batu kalsium memantulkan gelombang ultrasonik secara kuat sehingga tampak putih terang (hiperekoik) dengan bayangan hitam di belakangnya (posterior acoustic shadow) serta kaliks hitam melebar (hidronefrosis)."
    },
    {
      id: "q2",
      category: "Penyakit Glomerulus",
      type: "Vignette Klinis",
      stem: "Seorang anak laki-laki 8 tahun mengalami edema periorbital, urine keruh berwarna seperti teh, dan TD 146/92 mmHg dua minggu setelah impetigo kulit. Urinalisis menunjukkan protein 2+, darah 3+, dan silinder eritrosit. Komplemen C3 serum menurun tajam. Temuan mikroskop elektron yang khas adalah:",
      options: [
        "Efacement difus prosesus kaki podosit tanpa deposit imun",
        "Deposit padat elektron subepitelial berbentuk 'punuk' (subepithelial humps)",
        "Deposit IgG linear sepanjang membran basalis glomerulus",
        "Gambaran 'tram-track' ganda pada membran basalis glomerulus"
      ],
      correct: 1,
      explanation: "Glomerulonefritis akut pasca-streptokokus (GNAPS/PSGN) muncul 1–3 minggu setelah faringitis atau impetigo GAS dengan sindrom nefritik, C3 rendah, peningkatan ASTO/anti-DNase B, serta subepithelial humps pada mikroskop elektron."
    },
    {
      id: "q3",
      category: "Ginjal & AKI/PGK",
      type: "Pilihan Ganda",
      stem: "Pasien PGK stadium G3b (eGFR 38 mL/mnt/1,73m²) dengan UACR 450 mg/g diberikan inhibitor SGLT2 (dapagliflozin). Bagaimana mekanisme hemodinamik utama SGLT2i dalam memperlambat progresivitas PGK?",
      options: [
        "Meningkatkan hantaran natrium ke makula densa, memulihkan umpan balik tubuloglomerular dan menurunkan hiperfiltrasi intraglomerulus",
        "Merangsang vasokonstriksi arteriol eferen secara langsung melalui angiotensin II",
        "Menghambat reseptor aldosteron pada sel prinsipal duktus koligentes",
        "Menghambat karbonat anhidrase di pars asendens tebal lengkung Henle"
      ],
      correct: 0,
      explanation: "Penghambatan SGLT2 di tubulus proksimal meningkatkan hantaran NaCl ke makula densa, mengaktifkan umpan balik tubuloglomerular → vasokonstriksi arteriol aferen → menurunkan tekanan intraglomerulus dan albuminuria."
    },
    {
      id: "q4",
      category: "Ginjal & AKI/PGK",
      type: "Vignette Klinis",
      stem: "Seorang pria 71 tahun dengan sepsis berat mengalami kenaikan kreatinin serum dari 0,9 menjadi 2,4 mg/dL dalam 48 jam. FENa 2,8%, osmolalitas urine 290 mOsm/kg, dan mikroskopi urine menunjukkan silinder granular coklat keruh (muddy brown). Segmen nefron mana yang paling rentan mengalami nekrosis iskemik?",
      options: [
        "Epitel parietal kapsula Bowman glomerulus",
        "Tubulus kontortus proksimal (segmen lurus S3) dan pars asendens tebal lengkung Henle medular",
        "Tubulus kontortus distal",
        "Sel interkalata duktus koligentes kortikal"
      ],
      correct: 1,
      explanation: "Segmen S3 tubulus proksimal dan pars asendens tebal medular berada di medula luar yang memiliki tekanan oksigen rendah namun kebutuhan ATP pompa Na+/K+ sangat tinggi."
    },
    {
      id: "q5",
      category: "Reproduksi & Onkologi",
      type: "Vignette Klinis",
      stem: "Seorang remaja laki-laki 17 tahun terbangun dengan nyeri skrotum kiri mendadak hebat disertai muntah. Pemeriksaan fisik menemukan testis kiri membengkak, nyeri tekan, letak lebih tinggi dengan posisi melintang horizontal, dan refleks kremaster kiri hilang. Apa langkah berikutnya yang paling tepat?",
      options: [
        "Berikan siprofloksasin oral dan pulangkan dengan penyangga skrotum",
        "Konsultasi urologi segera untuk detorsi bedah darurat dan orkidopeksi bilateral",
        "Jadwalkan kultur urine 24 jam dan USG rawat jalan 3 hari lagi",
        "Lakukan aspirasi jarum pada tunika vaginalis"
      ],
      correct: 1,
      explanation: "Kecurigaan klinis kuat terhadap torsio testis adalah kegawatan bedah. Angka penyelamatan mencapai 90–100% bila detorsi dilakukan dalam <6 jam, dan turun tajam setelah 12 jam."
    },
    {
      id: "q6",
      category: "Penyakit Glomerulus",
      type: "Vignette Klinis",
      stem: "Seorang pria 52 tahun datang dengan edema tungkai progresif dan urine berbuih (proteinuria 6,8 g/hari, albumin serum 2,1 g/dL). Dua minggu kemudian muncul nyeri pinggang kanan mendadak, hematuria makroskopis, dan kenaikan kreatinin. Antibodi anti-PLA2R positif. Komplikasi apakah yang paling mungkin terjadi?",
      options: [
        "Pielonefritis akut",
        "Trombosis vena renalis akibat hilangnya Antitrombin III melalui urine",
        "Batu staghorn struvit",
        "Nefropati akibat kontras"
      ],
      correct: 1,
      explanation: "Nefropati membranosa (anti-PLA2R+) memiliki risiko tertinggi mengalami trombosis vena renalis di antara sindrom nefrotik akibat hilangnya Antitrombin III dan kondisi hiperkoagulabilitas."
    },
    {
      id: "q7",
      category: "Urologi & Batu",
      type: "Pilihan Ganda",
      stem: "Seorang wanita hamil trimester kedua (28 tahun) ditemukan mengalami bakteriuria asimtomatik (10⁵ CFU/mL E. coli) pada penapisan rutin. Tata laksana mana yang paling tepat?",
      options: [
        "Tidak perlu diobati kecuali muncul disuria atau demam",
        "Obati segera dengan antibiotik aman kehamilan seperti sefaleksin atau amoksisilin-klavulanat",
        "Berikan siprofloksasin 500 mg 2×1 selama 7 hari",
        "Berikan doksisiklin 100 mg 2×1 selama 7 hari"
      ],
      correct: 1,
      explanation: "Bakteriuria asimtomatik pada kehamilan berisiko 20–30% menjadi pielonefritis akut dan persalinan prematur bila tidak diterapi. Sefaleksin, amoksisilin-klavulanat, atau fosfomisin aman; fluorokuinolon dan tetrasiklin dikontraindikasikan."
    },
    {
      id: "q8",
      category: "Farmakologi",
      type: "Pilihan Ganda",
      stem: "Seorang pria 68 tahun dengan BPH (volume prostat 55 mL, PSA awal 4,2 ng/mL) mengonsumsi finasterid selama 12 bulan. Hasil PSA ulang saat ini adalah 2,1 ng/mL. Bagaimana interpretasi nilai PSA tersebut?",
      options: [
        "Estimasi PSA sebenarnya adalah ~4,2 ng/mL (kalikan dua nilai PSA terukur selama terapi inhibitor 5α-reduktase)",
        "Risiko kanker prostatnya telah turun permanen menjadi nol",
        "Finasterid menggandakan PSA secara palsu sehingga nilai sebenarnya 1,05 ng/mL",
        "Hentikan finasterid karena PSA seharusnya tidak terdeteksi"
      ],
      correct: 0,
      explanation: "Finasterid dan dutasterid menurunkan kadar PSA serum sekitar 50% setelah 6–12 bulan terapi. Kalikan nilai PSA terukur dengan 2 saat skrining pria yang memakai inhibitor 5α-reduktase."
    },
    {
      id: "q9",
      category: "Ginjal & AKI/PGK",
      type: "Berbasis Gambar",
      image: "assets/renal-anatomy.jpg",
      stem: "Mengamati diagram potongan koronal ginjal di atas, bagian anatomi manakah yang berisi piramida ginjal dan gradien hiperosmolar lengkung Henle, sehingga paling rentan mengalami nekrosis papilaris pada penyakit sel sabit, penyalahgunaan analgesik, dan diabetes?",
      options: [
        "Kapsula fibrosa luar",
        "Medula / papila ginjal",
        "Ruang Bowman glomerulus",
        "Hilus arteri renalis proksimal"
      ],
      correct: 1,
      explanation: "Medula dan papila ginjal bagian dalam memiliki aliran darah lambat (vasa recta) serta lingkungan hiperosmolar hipoksik, sehingga rentan terhadap nekrosis papilaris renal."
    },
    {
      id: "q10",
      category: "Urologi & Batu",
      type: "Vignette Klinis",
      stem: "Seorang wanita 58 tahun mengeluh keluar urine sedikit-sedikit setiap kali tertawa, batuk, atau mengangkat belanjaan. Volume residu pasca-miksi (PVR) adalah 25 mL dan urinalisis negatif. Apa terapi awal yang paling sesuai?",
      options: [
        "Latihan otot dasar panggul (senam Kegel)",
        "Oksibutinin lepas lambat",
        "Pemasangan kateter Foley menetap kronis",
        "Tamsulosin 0,4 mg malam hari"
      ],
      correct: 0,
      explanation: "Kebocoran urine saat peningkatan tekanan intraabdomen dengan PVR normal menandakan Inkontinensia Urine Tipe Stres. Terapi lini pertama adalah latihan otot dasar panggul (Kegel)."
    },
    {
      id: "q11",
      category: "Reproduksi & Onkologi",
      type: "Vignette Klinis",
      stem: "Seorang pria 69 tahun datang dengan nyeri punggung bawah progresif dan teraba nodul prostat kanan yang keras berbenjol pada colok dubur. PSA serum 46 ng/mL dan fosfatase alkali (ALP) meningkat tajam. Foto polos tulang belakang kemungkinan besar menunjukkan:",
      options: [
        "Lesi osteolitik multipel 'punched-out'",
        "Metastasis vertebra osteoblastik (sklerotik) yang padat",
        "Gambaran bamboo spine ankilosis",
        "Tumor coklat hiperparatiroidisme"
      ],
      correct: 1,
      explanation: "Adenokarsinoma prostat bermetastasis melalui pleksus vena Batson ke vertebra lumbal dan pelvis, menghasilkan lesi tulang osteoblastik (sklerotik) dengan peningkatan ALP."
    },
    {
      id: "q12",
      category: "Farmakologi",
      type: "Vignette Klinis",
      stem: "Seorang pasien AKI Stadium 3 memiliki kalium serum 6,8 mEq/L disertai gelombang T tinggi runcing dan pelebaran kompleks QRS pada EKG. Obat PERTAMA apa yang harus segera diberikan?",
      options: [
        "Natrium polistiren sulfonat oral",
        "Kalsium Glukonat 10% Intravena (10 mL selama 2–5 menit)",
        "Eritropoietin subkutan",
        "Hidroklorotiazid oral"
      ],
      correct: 1,
      explanation: "Kalsium Glukonat IV segera menstabilkan potensial ambang membran miokard (bekerja dalam 1–3 menit) untuk mencegah aritmia ventrikel fatal sebelum insulin+dekstrosa menurunkan kalium serum."
    }
  ],

  flashcards: [
    {
      id: "fc1",
      domain: "Fisiologi",
      difficulty: "Sedang",
      front: "Arteriol manakah yang terutama disempitkan oleh Angiotensin II, dan bagaimana efeknya terhadap GFR & RPF?",
      back: "Terutama menyempitkan arteriol EFEREN.\n\n• Renal Plasma Flow (RPF): Menurun\n• Tekanan Kapiler Glomerulus (PGC): Meningkat\n• GFR: Dipertahankan atau sedikit meningkat (menaikkan Fraksi Filtrasi = GFR/RPF).",
      pearl: "Menjelaskan mengapa ACEi/ARB dapat menyebabkan kenaikan kreatinin <30% yang diharapkan pada stenosis arteri renalis bilateral."
    },
    {
      id: "fc2",
      domain: "Kriteria Diagnostik",
      difficulty: "High-Yield",
      front: "Sebutkan 3 kriteria diagnostik KDIGO untuk Gangguan Ginjal Akut (AKI).",
      back: "SALAH SATU dari:\n1. Kenaikan SCr ≥ 0,3 mg/dL dalam 48 jam\n2. Kenaikan SCr ≥ 1,5× nilai dasar dalam 7 hari terakhir\n3. Volume urine < 0,5 mL/kgBB/jam selama ≥ 6 jam.",
      pearl: "Stadium 1 = 1,5–1,9×; Stadium 2 = 2,0–2,9×; Stadium 3 = ≥3,0× atau SCr ≥4,0 mg/dL atau inisiasi RRT."
    },
    {
      id: "fc3",
      domain: "Patofisiologi",
      difficulty: "Sedang",
      front: "Mengapa pasien Sindrom Nefrotik rentan mengalami trombosis vena renalis dan DVT?",
      back: "Hilangnya Antitrombin III (AT-III) dan Protein C/S melalui urine disertai peningkatan sintesis faktor prokoagulan hati menciptakan status hiperkoagulabilitas.",
      pearl: "Paling kuat berkaitan dengan Nefropati Membranosa; waspadai nyeri pinggang mendadak + hematuria + proteinuria memburuk."
    },
    {
      id: "fc4",
      domain: "Farmakologi",
      difficulty: "Sulit",
      front: "Bandingkan mekanisme & mula kerja Tamsulosin vs. Finasterid pada Hiperplasia Prostat Jinak (BPH).",
      back: "• Tamsulosin (penyekat α1A): Merelaksasi otot polos prostat/leher buli → Perbaikan gejala cepat (hitungan hari); risiko ejakulasi retrograd.\n• Finasterid (inhibitor 5α-reduktase): Menghambat konversi T → DHT → Mengecilkan volume prostat (perlu ~6 bulan) dan menurunkan PSA ~50%.",
      pearl: "Selalu kalikan dua nilai PSA terukur pada pasien yang rutin mengonsumsi finasterid/dutasterid."
    },
    {
      id: "fc5",
      domain: "Manifestasi Klinis",
      difficulty: "High-Yield",
      front: "Jenis silinder urine apa yang khas untuk: (A) Azotemia Prerenal, (B) ATN, (C) Glomerulonefritis, (D) Pielonefritis?",
      back: "• (A) Prerenal: Silinder hialin\n• (B) ATN: Silinder granular coklat keruh (muddy brown)\n• (C) Glomerulonefritis: Silinder eritrosit (RBC casts)\n• (D) Pielonefritis: Silinder leukosit (WBC casts)",
      pearl: "Silinder lilin (waxy casts) menandakan stasis tubulus yang melebar pada PGK lanjut."
    },
    {
      id: "fc6",
      domain: "Anatomi",
      difficulty: "Mudah",
      front: "Jelaskan hubungan anatomis antara ureter dan arteri uterina pada wanita ('Water under the bridge').",
      back: "Ureter ('air') melintas di inferior dan posterior dari arteri uterina ('jembatan') sekitar 1,5–2 cm lateral dari serviks.",
      pearl: "Lokasi rawan cedera/ligasi ureter saat histerektomi → nyeri pinggang, demam, atau hidronefrosis pasca-operasi."
    },
    {
      id: "fc7",
      domain: "Terminologi Medis",
      difficulty: "Mudah",
      front: "Bedakan istilah: Azotemia vs. Uremia, serta Nokturia vs. Poliuria.",
      back: "• Azotemia: Peningkatan kadar BUN & kreatinin serum (biokimiawi).\n• Uremia: Sindrom klinis azotemia disertai gejala organ target (perikarditis, asteriksis, ensefalopati, disfungsi trombosit).\n• Nokturia: Terbangun ≥1×/malam untuk berkemih.\n• Poliuria: Produksi urine >3 L/hari.",
      pearl: "Perdarahan uremik membaik dengan Desmopresin (DDAVP) yang melepaskan vWF dari badan Weibel-Palade endotel."
    },
    {
      id: "fc8",
      domain: "Fisiologi",
      difficulty: "Sedang",
      front: "Di mana lokasi kerja Diuretik Loop, Tiazid, dan Hemat Kalium sepanjang nefron?",
      back: "• Loop (Furosemid): NKCC2 di Pars Asendens Tebal Henle (membuang Ca2+ & Mg2+).\n• Tiazid (HCT): NCC di Tubulus Kontortus Distal awal (menahan Ca2+!).\n• Hemat Kalium (Spironolakton/Amilorid): Reseptor mineralokortikoid / ENaC di Duktus Koligentes.",
      pearl: "Diuretik tiazid digunakan untuk mencegah batu kalsium berulang karena meningkatkan reabsorpsi kalsium."
    },
    {
      id: "fc9",
      domain: "Patofisiologi",
      difficulty: "High-Yield",
      front: "Bagaimana membedakan GNAPS (PSGN) dengan Nefropati IgA secara klinis & serologis?",
      back: "• GNAPS: Muncul 1–3 minggu SETELAH faringitis/impetigo GAS; C3 RENDAH; ASTO/anti-DNase B naik; deposit punuk subepitelial.\n• Nefropati IgA: Muncul 1–3 HARI bersamaan (sinfaringitik) dengan ISPA/infeksi mukosa; C3 NORMAL; deposit IgA mesangial.",
      pearl: "Keduanya sama-sama menimbulkan hematuria makroskopis & silinder eritrosit, tetapi jeda waktu dan kadar C3 langsung membedakannya."
    },
    {
      id: "fc10",
      domain: "Farmakologi",
      difficulty: "Sedang",
      front: "Mengapa Nitrofurantoin dikontraindikasikan pada Pielonefritis Akut dan PGK berat (CrCl <30 mL/mnt)?",
      back: "Nitrofurantoin hanya terkonsentrasi di lumen urine/kandung kemih dan tidak mencapai kadar terapeutik di parenkim ginjal—serta butuh GFR cukup untuk mencapai urine.",
      pearl: "Gunakan fluorokuinolon atau seftriakson IV untuk pielonefritis; hindari nitrofurantoin bila eGFR <30."
    },
    {
      id: "fc11",
      domain: "Kriteria Diagnostik",
      difficulty: "Sedang",
      front: "Sebutkan 5 indikasi dialisis darurat 'AEIOU' pada Gangguan Ginjal Akut (AKI).",
      back: "• A: Asidosis metabolik refrakter (pH <7,1)\n• E: Elektrolit (hiperkalemia refrakter >6,5 atau perubahan EKG)\n• I: Intoksikasi (Metanol, Etilen glikol, Litium, Salisilat)\n• O: Overload cairan / edema paru refrakter\n• U: Uremia (perikarditis, ensefalopati, perdarahan)",
      pearl: "Mnemonik toksin terdialisis: SLIME (Salisilat, Litium, Isopropanol, Metanol, Etilen glikol)."
    },
    {
      id: "fc12",
      domain: "Anatomi",
      difficulty: "Sedang",
      front: "Mengapa varikokel sekitar 85–90% terjadi di sisi KIRI?",
      back: "Vena testikularis kiri bermuara secara tegak lurus (90°) ke vena renalis kiri (tekanan hidrostatik lebih tinggi), sedangkan sisi kanan bermuara miring langsung ke vena kava inferior.",
      pearl: "Varikokel mendadak yang tidak mengempis saat berbaring pada pria lanjut usia perlu USG ginjal untuk menyingkirkan tumor ginjal."
    },
    {
      id: "fc13",
      domain: "Manifestasi Klinis",
      difficulty: "Sedang",
      front: "Sebutkan 4 bentuk kristal urine pada mikroskopi dan jenis batunya masing-masing.",
      back: "• Amplop/Halter: Kalsium oksalat\n• Tutup peti mati (coffin-lid): Struvit (MgNH4PO4)\n• Heksagonal: Sistin (cacat transport COLA)\n• Belah ketupat/Roset: Asam urat",
      pearl: "Batu struvit membentuk batu staghorn dalam urine basa (pH >7,5) akibat bakteri Proteus penghasil urease."
    },
    {
      id: "fc14",
      domain: "Terminologi Medis",
      difficulty: "Mudah",
      front: "Jelaskan Tanda Prehn dan Refleks Kremaster pada evaluasi Skrotum Akut.",
      back: "• Refleks Kremaster: Goresan paha dalam mengangkat testis ipsilateral (L1–L2). HILANG pada Torsio Testis.\n• Tanda Prehn: Nyeri berkurang saat skrotum diangkat = Positif (mengarah ke Epididimitis); Nyeri TIDAK berkurang = Negatif (mengarah ke Torsio).",
      pearl: "Jangan pernah mengandalkan tanda Prehn saja untuk menyingkirkan torsio testis."
    }
  ],

  defaultProfileItems: {
    history: [
      { title: "Menyelesaikan Anatomi & Fisiologi Ginjal", time: "Hari ini, 08.15", badge: "100%" },
      { title: "Kasus #1: Nyeri Pinggang Kanan & Batu", time: "Kemarin, 21.40", badge: "4/4 Benar" },
      { title: "Tutor AI: Patofisiologi AKI", time: "Kemarin, 19.10", badge: "Tersimpan" }
    ],
    saved: [
      { id: "sv-1", title: "Ringkasan Stadium AKI KDIGO & FENa", tag: "Ringkasan", moduleId: "aki" },
      { id: "sv-2", title: "Tabel Perbandingan Nefritik vs. Nefrotik", tag: "Tutor AI", moduleId: "nephritic-nephrotic" },
      { id: "sv-3", title: "Farmakologi BPH: Tamsulosin vs Finasterid", tag: "Flashcard", moduleId: "bph" }
    ],
    bookmarks: [
      { id: "bm-1", title: "USG Ginjal Kanan — Penanda Hidronefrosis", tag: "Pencitraan Kasus", targetScreen: "cases" },
      { id: "bm-2", title: "Sindrom Nefritik & Nefrotik", tag: "Modul", moduleId: "nephritic-nephrotic" }
    ]
  }
};

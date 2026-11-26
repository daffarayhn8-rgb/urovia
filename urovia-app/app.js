/* ==========================================================================
   UROVIA – Kontroler Aplikasi Medis Interaktif (Bahasa Indonesia + Gemini AI)
   ========================================================================== */

(function () {
  const DATA = window.UROVIA_DATA;
  const TUTOR = window.UROVIA_TUTOR;
  const STORAGE_KEY = "urovia_app_state_id_v1";

  const INITIAL_COMPLETED_SECTIONS = {
    "ra-1": true, "ra-2": true, "ra-3": true, "ra-4": true,
    "aki-1": true, "aki-2": true, "aki-3": true,
    "ckd-1": true, "ckd-2": true, "ckd-3": true,
    "uti-1": true, "uti-2": true, "uti-3": true,
    "nn-1": true, "nn-2": true,
    "ul-1": true, "ul-2": true,
    "bph-1": true,
    "ui-1": true, "ui-2": true,
    "mr-1": true
  };

  function createDefaultPersisted() {
    return {
      isAuthenticated: false,
      user: { ...DATA.defaultStudent },
      accounts: [
        {
          email: DATA.defaultStudent.email,
          password: DATA.defaultStudent.password,
          name: DATA.defaultStudent.name,
          university: DATA.defaultStudent.university,
          level: DATA.defaultStudent.level,
          dailyGoalMinutes: DATA.defaultStudent.dailyGoalMinutes
        }
      ],
      darkMode: false,
      largeText: false,
      desktopWeb: false,
      remindersOn: true,
      examAlertsOn: true,
      completedSections: { ...INITIAL_COMPLETED_SECTIONS },
      moduleNotes: {},
      bookmarks: [...DATA.defaultProfileItems.bookmarks],
      savedMaterials: [...DATA.defaultProfileItems.saved],
      history: [...DATA.defaultProfileItems.history],
      studyMinutesToday: 38,
      totalStudyMinutes: DATA.defaultStudent.baseStudyMinutes,
      weeklyMinutes: [...DATA.defaultStudent.baseWeekly],
      quizHistory: [{ date: "Evaluasi Awal", score: 86, correct: 19, total: 22 }],
      caseResults: {},
      customFlashcards: [],
      srsStatus: {},
      tutorHistory: []
    };
  }

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultPersisted();
      return { ...createDefaultPersisted(), ...JSON.parse(raw) };
    } catch {
      return createDefaultPersisted();
    }
  }

  let store = loadPersisted();

  function saveStore() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      // abaikan jika penyimpanan penuh
    }
  }

  const runtime = {
    currentScreen: "onboarding",
    moduleFilter: "All",
    moduleSearch: "",
    tutorMode: "Patofisiologi",
    tutorSending: false,
    geminiStatus: { ok: false, geminiConfigured: false, model: "gemini-2.5-flash" },
    activeCaseIdx: 0,
    caseAnswers: {},
    dosageAnswers: {},
    showUltrasoundMarkers: true,
    quizPhase: "setup",
    quizCategoryFilter: "Semua",
    quizTimed: true,
    quizQuestionsActive: [...DATA.quizQuestions],
    quizSecondsLeft: 300,
    quizTimerId: null,
    quizIdx: 0,
    quizAnswers: {},
    quizReviewOnlyWrong: false,
    fcDomain: "All",
    fcIndex: 0,
    fcFlipped: false,
    profileLibTab: "history"
  };

  const screenNames = {
    onboarding: "1. Masuk & Akun",
    home: "2. Dasbor Beranda",
    learn: "3. Modul Belajar (11)",
    tutor: "4. Tutor Medis AI",
    cases: "5. Simulasi Kasus",
    quiz: "6. Kuis & Ujian",
    flashcards: "7. Flashcard Medis",
    progress: "8. Progres Belajar",
    profile: "9. Profil & Pengaturan"
  };

  /* ------------------------------------------------------------------------
     Utilitas: Toast, Riwayat, Waktu Belajar, Statistik & Ikon
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast-banner");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function addHistory(title, badge) {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    store.history.unshift({ title, time: `Hari ini, ${hh}.${mm}`, badge });
    if (store.history.length > 25) store.history.length = 25;
  }

  function addStudyMinutes(mins) {
    store.studyMinutesToday += mins;
    store.totalStudyMinutes += mins;
    store.weeklyMinutes[6] += mins;
    saveStore();
    renderHomeStats();
  }

  function getModuleProgress(mod) {
    const total = mod.sections.length;
    const done = mod.sections.filter((s) => store.completedSections[s.id]).length;
    return Math.round((done / total) * 100);
  }

  function getOverallStats() {
    const modProgresses = DATA.modules.map((m) => getModuleProgress(m));
    const completedTopics = modProgresses.filter((p) => p === 100).length;
    const overallPct = Math.round(modProgresses.reduce((a, b) => a + b, 0) / DATA.modules.length);

    let qCorrect = 0;
    let qTotal = 0;
    store.quizHistory.forEach((h) => {
      qCorrect += h.correct;
      qTotal += h.total;
    });
    const accuracyPct = qTotal > 0 ? ((qCorrect / qTotal) * 100).toFixed(1) : "86.4";

    const allCards = [...DATA.flashcards, ...store.customFlashcards];
    const masteredCount = 135 + Object.values(store.srsStatus).filter((s) => s === "good" || s === "easy").length;
    const dueCount = Math.max(0, allCards.length - Object.values(store.srsStatus).filter((s) => s === "easy").length);

    return {
      completedTopics,
      overallPct,
      accuracyPct,
      totalHours: (store.totalStudyMinutes / 60).toFixed(1),
      masteredCount,
      dueCount
    };
  }

  function getInitials(name) {
    return (name || "MS")
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getModuleIcon(name) {
    const icons = {
      kidney: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 4c-3.5 0-5 2.5-5 5.5 0 2.5 1.3 4.3 3 5.5v4a2 2 0 0 0 2 2h1"/><path d="M15 4c3.5 0 5 2.5 5 5.5 0 2.5-1.3 4.3-3 5.5v4a2 2 0 0 1-2 2h-1"/></svg>`,
      activity: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
      layers: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
      shield: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/></svg>`,
      microscope: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/></svg>`,
      scan: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="3"/></svg>`,
      sliders: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/></svg>`,
      target: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>`,
      droplet: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.7C12 2.7 6 9.5 6 14a6 6 0 0 0 12 0c0-4.5-6-11.3-6-11.3Z"/></svg>`,
      user: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M5.5 21a6.5 6.5 0 0 1 13 0"/></svg>`,
      "heart-pulse": `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l1.5-3 2 6 1.5-3h5.27"/></svg>`
    };
    return icons[name] || icons.kidney;
  }

  /* ------------------------------------------------------------------------
     Navigasi & Hash Routing
     ------------------------------------------------------------------------ */
  function navigateTo(screenId, updateHash = true) {
    if (!screenNames[screenId]) screenId = "home";
    runtime.currentScreen = screenId;

    document.querySelectorAll(".screen").forEach((el) => {
      el.classList.toggle("active", el.id === `screen-${screenId}`);
    });

    const bottomNav = document.getElementById("bottom-nav");
    const desktopSidebar = document.getElementById("desktop-sidebar");
    const homeBarWrap = document.getElementById("ios-home-bar-wrap");
    if (screenId === "onboarding") {
      bottomNav.classList.add("hidden");
      desktopSidebar.classList.add("hidden");
      homeBarWrap.classList.add("transparent");
    } else {
      bottomNav.classList.remove("hidden");
      desktopSidebar.classList.remove("hidden");
      homeBarWrap.classList.remove("transparent");
    }

    const tabMap = {
      home: "home",
      learn: "learn",
      cases: "learn",
      flashcards: "learn",
      tutor: "tutor",
      quiz: "quiz",
      profile: "profile",
      progress: "profile"
    };
    const activeTab = tabMap[screenId] || "home";
    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.tab === activeTab);
    });

    document.querySelectorAll("[data-side-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.sideNav === screenId);
    });

    document.querySelectorAll(".studio-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.jump === screenId);
    });
    const insp = document.getElementById("inspector-active-screen");
    if (insp) insp.textContent = screenNames[screenId] || screenId;

    if (updateHash && window.location.hash !== `#${screenId}`) {
      history.replaceState(null, "", `#${screenId}`);
    }

    document.getElementById("app-viewport").scrollTop = 0;

    if (screenId === "progress") renderProgress();
    if (screenId === "home") renderHomeStats();
    if (screenId === "profile") renderProfileView();
    if (screenId === "tutor") refreshGeminiHealth();
    if (screenId === "quiz" && runtime.quizPhase === "active" && runtime.quizTimed) {
      startQuizTimer();
    }
  }

  /* ------------------------------------------------------------------------
     Tema, Aksesibilitas & Tampilan Desktop Responsif
     ------------------------------------------------------------------------ */
  function applyVisualPreferences() {
    const phone = document.getElementById("phone-screen");
    phone.classList.toggle("dark-mode", store.darkMode);
    phone.classList.toggle("large-text", store.largeText);
    document.body.classList.toggle("desktop-web", store.desktopWeb);

    document.getElementById("profile-dark-toggle").classList.toggle("on", store.darkMode);
    document.getElementById("profile-font-toggle").classList.toggle("on", store.largeText);
    document.getElementById("profile-reminder-toggle").classList.toggle("on", store.remindersOn);
    document.getElementById("profile-exam-toggle").classList.toggle("on", store.examAlertsOn);
    document.getElementById("studio-dark-btn").classList.toggle("active", store.darkMode);
    document.getElementById("studio-layout-btn").classList.toggle("active", store.desktopWeb);
    document.getElementById("studio-layout-label").textContent = store.desktopWeb ? "Bingkai iPhone" : "Tampilan Desktop";
  }

  function openSheet(html) {
    const backdrop = document.getElementById("phone-sheet-backdrop");
    const content = document.getElementById("phone-sheet-content");
    content.innerHTML = `<div class="sheet-grabber"></div>${html}`;
    backdrop.classList.add("open");
  }

  function closeSheet() {
    document.getElementById("phone-sheet-backdrop").classList.remove("open");
  }

  /* ------------------------------------------------------------------------
     Autentikasi & Manajemen Profil
     ------------------------------------------------------------------------ */
  function openAuthSheet(initialTab = "signin") {
    openSheet(`
      <div class="auth-tabs">
        <button class="auth-tab-btn ${initialTab === "signin" ? "active" : ""}" id="tab-auth-signin">Masuk</button>
        <button class="auth-tab-btn ${initialTab === "signup" ? "active" : ""}" id="tab-auth-signup">Buat Akun</button>
      </div>
      <div id="auth-form-container"></div>
    `);
    renderAuthForm(initialTab);
    document.getElementById("tab-auth-signin").onclick = () => {
      document.getElementById("tab-auth-signin").classList.add("active");
      document.getElementById("tab-auth-signup").classList.remove("active");
      renderAuthForm("signin");
    };
    document.getElementById("tab-auth-signup").onclick = () => {
      document.getElementById("tab-auth-signup").classList.add("active");
      document.getElementById("tab-auth-signin").classList.remove("active");
      renderAuthForm("signup");
    };
  }

  function renderAuthForm(tab) {
    const box = document.getElementById("auth-form-container");
    if (tab === "signin") {
      box.innerHTML = `
        <h3 style="font-family:var(--font-display);font-size:17px;margin-bottom:4px;">Selamat Datang di UROVIA</h3>
        <p style="font-size:12px;color:var(--text-secondary);margin-bottom:12px;">Masuk untuk menyinkronkan progres modul, flashcard, dan kasus klinis.</p>
        <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:12px;">
          <input class="form-field" id="auth-email" type="email" value="${store.user.email}" placeholder="Email institusi kedokteran" />
          <input class="form-field" id="auth-pass" type="password" value="urovia2026" placeholder="Kata sandi" />
          <div id="auth-error" style="font-size:11.5px;color:var(--danger);display:none;"></div>
        </div>
        <button class="btn btn-primary" style="width:100%;margin-bottom:8px;" id="btn-submit-signin">Masuk</button>
        <button class="btn btn-teal" style="width:100%;margin-bottom:8px;" id="btn-demo-signin">Masuk Cepat (Akun Demo Mahasiswa)</button>
        <button class="btn btn-outline" style="width:100%;" id="btn-auth-cancel">Batal</button>
      `;
      document.getElementById("btn-submit-signin").onclick = () => {
        const email = document.getElementById("auth-email").value.trim().toLowerCase();
        const pass = document.getElementById("auth-pass").value;
        const found = store.accounts.find((a) => a.email.toLowerCase() === email && a.password === pass);
        if (!found) {
          const err = document.getElementById("auth-error");
          err.textContent = "Email atau kata sandi tidak cocok (sandi demo: urovia2026).";
          err.style.display = "block";
          return;
        }
        store.isAuthenticated = true;
        store.user = { ...store.user, ...found };
        saveStore();
        closeSheet();
        renderHomeStats();
        renderProfileView();
        showToast(`Masuk sebagai ${store.user.name}`);
        navigateTo("home");
      };
      document.getElementById("btn-demo-signin").onclick = () => {
        store.isAuthenticated = true;
        saveStore();
        closeSheet();
        showToast(`Selamat datang kembali, ${store.user.name}!`);
        navigateTo("home");
      };
    } else {
      box.innerHTML = `
        <h3 style="font-family:var(--font-display);font-size:17px;margin-bottom:4px;">Daftar Akun Mahasiswa</h3>
        <p style="font-size:12px;color:var(--text-secondary);margin-bottom:12px;">Personalisasi dasbor belajar Blok Sistem Genitourinari Anda.</p>
        <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:12px;">
          <input class="form-field" id="reg-name" type="text" placeholder="Nama Lengkap (mis. Andi Pratama)" />
          <input class="form-field" id="reg-email" type="email" placeholder="Email Universitas" />
          <input class="form-field" id="reg-univ" type="text" placeholder="Fakultas Kedokteran / Institusi" />
          <input class="form-field" id="reg-pass" type="password" placeholder="Kata sandi (minimal 6 karakter)" />
          <div id="reg-error" style="font-size:11.5px;color:var(--danger);display:none;"></div>
        </div>
        <button class="btn btn-primary" style="width:100%;margin-bottom:8px;" id="btn-submit-signup">Buat Akun &amp; Mulai</button>
        <button class="btn btn-outline" style="width:100%;" id="btn-auth-cancel">Batal</button>
      `;
      document.getElementById("btn-submit-signup").onclick = () => {
        const name = document.getElementById("reg-name").value.trim();
        const email = document.getElementById("reg-email").value.trim();
        const univ = document.getElementById("reg-univ").value.trim() || "Fakultas Kedokteran";
        const pass = document.getElementById("reg-pass").value;
        const err = document.getElementById("reg-error");
        if (!name || !email.includes("@") || pass.length < 6) {
          err.textContent = "Masukkan nama lengkap, email valid, dan kata sandi minimal 6 karakter.";
          err.style.display = "block";
          return;
        }
        const newAcc = {
          name,
          email,
          password: pass,
          university: univ,
          level: "Mahasiswa Kedokteran Tahun 3 (Blok GU)",
          dailyGoalMinutes: 45
        };
        store.accounts.push(newAcc);
        store.user = { ...store.user, ...newAcc };
        store.isAuthenticated = true;
        saveStore();
        closeSheet();
        renderHomeStats();
        renderProfileView();
        showToast(`Akun ${name} berhasil dibuat!`);
        navigateTo("home");
      };
    }
    document.getElementById("btn-auth-cancel").onclick = closeSheet;
  }

  function openEditProfileSheet() {
    openSheet(`
      <h3 style="font-family:var(--font-display);font-size:17px;margin-bottom:10px;">Ubah Profil Mahasiswa</h3>
      <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:14px;">
        <label style="font-size:11.5px;font-weight:600;">Nama Lengkap</label>
        <input class="form-field" id="edit-name" value="${escapeHtml(store.user.name)}" />
        <label style="font-size:11.5px;font-weight:600;">Tingkat / Rotasi Akademik</label>
        <input class="form-field" id="edit-level" value="${escapeHtml(store.user.level)}" />
        <label style="font-size:11.5px;font-weight:600;">Target Belajar Harian (menit)</label>
        <select class="form-field" id="edit-goal">
          ${[30, 45, 60, 90].map((g) => `<option value="${g}" ${Number(store.user.dailyGoalMinutes) === g ? "selected" : ""}>${g} menit / hari</option>`).join("")}
        </select>
      </div>
      <button class="btn btn-primary" style="width:100%;margin-bottom:8px;" id="btn-save-profile">Simpan Perubahan</button>
      <button class="btn btn-outline" style="width:100%;" onclick="document.getElementById('phone-sheet-backdrop').classList.remove('open')">Batal</button>
    `);
    document.getElementById("btn-save-profile").onclick = () => {
      store.user.name = document.getElementById("edit-name").value.trim() || store.user.name;
      store.user.level = document.getElementById("edit-level").value.trim() || store.user.level;
      store.user.dailyGoalMinutes = Number(document.getElementById("edit-goal").value) || 45;
      saveStore();
      closeSheet();
      renderHomeStats();
      renderProfileView();
      showToast("Profil & target harian diperbarui");
    };
  }

  /* ------------------------------------------------------------------------
     Dasbor Beranda
     ------------------------------------------------------------------------ */
  function renderHomeStats() {
    const stats = getOverallStats();
    const initials = getInitials(store.user.name);
    const goal = store.user.dailyGoalMinutes || 45;
    const goalPct = Math.min(100, Math.round((store.studyMinutesToday / goal) * 100));

    document.getElementById("home-subgreeting").textContent = `${store.user.name} • ${store.user.level}`;
    document.getElementById("home-avatar-btn").textContent = initials;
    document.getElementById("home-streak-val").textContent = `${store.user.streakDays} hr`;
    document.getElementById("home-topics-count").textContent = `${stats.completedTopics} dari ${DATA.modules.length} Topik Selesai`;
    document.getElementById("home-daily-goal-text").innerHTML = `Target Harian: <strong>${store.studyMinutesToday} / ${goal} mnt</strong> hari ini`;
    document.getElementById("home-daily-bar").style.width = `${goalPct}%`;
    document.getElementById("home-ring-pct").textContent = `${stats.overallPct}%`;

    const circ = 194.8;
    document.getElementById("home-ring-circle").setAttribute("stroke-dashoffset", String((circ * (100 - stats.overallPct)) / 100));

    document.getElementById("home-stat-hours").textContent = `${stats.totalHours}j`;
    document.getElementById("home-stat-acc").textContent = `${stats.accuracyPct}%`;
    document.getElementById("home-stat-cards").textContent = `${stats.masteredCount}`;
    document.getElementById("home-fc-due").textContent = `${stats.dueCount} Kartu Tersedia`;
    document.getElementById("home-acc-sub").textContent = `${stats.accuracyPct}% Akurasi`;

    const nextMod = DATA.modules.find((m) => getModuleProgress(m) < 100) || DATA.modules[1];
    const nextPct = getModuleProgress(nextMod);
    document.getElementById("home-continue-title").textContent = nextMod.title;
    document.getElementById("home-continue-sub").textContent = nextMod.summary;
    document.getElementById("home-aki-pct").textContent = `${nextPct}%`;
    document.getElementById("home-aki-bar").style.width = `${nextPct}%`;
    document.getElementById("btn-resume-aki").onclick = () => {
      navigateTo("learn");
      window.__openModule(nextMod.id);
    };

    renderHomeRecommended();
  }

  function renderHomeRecommended() {
    const row = document.getElementById("home-recommended-row");
    const picks = [DATA.modules[4], DATA.modules[5], DATA.modules[6], DATA.modules[2]];
    row.innerHTML = picks
      .map((m) => {
        const pct = getModuleProgress(m);
        return `
      <div class="rec-topic-card" onclick="window.__openModule('${m.id}')">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <div class="tool-icon-box" style="background:${m.bg};color:${m.color};">${getModuleIcon(m.icon)}</div>
          <span class="badge badge-navy">${m.duration}</span>
        </div>
        <strong style="font-size:13.5px;display:block;margin-bottom:4px;">${m.title}</strong>
        <p style="font-size:11.5px;color:var(--text-secondary);margin-bottom:10px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${m.summary}</p>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
      </div>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     Modul Pembelajaran (11 Topik Genitourinari)
     ------------------------------------------------------------------------ */
  function renderModules() {
    const container = document.getElementById("module-list-container");
    const q = runtime.moduleSearch.trim().toLowerCase();
    const filtered = DATA.modules.filter((m) => {
      const pct = getModuleProgress(m);
      const matchFilter =
        runtime.moduleFilter === "All" ||
        (runtime.moduleFilter === "Sedang Berjalan" ? pct > 0 && pct < 100 : m.category === runtime.moduleFilter);
      const matchQuery = !q || m.title.toLowerCase().includes(q) || m.summary.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });

    if (filtered.length === 0) {
      container.innerHTML = `<div class="card" style="text-align:center;color:var(--text-secondary);">Tidak ada modul yang cocok dengan "${escapeHtml(q)}".</div>`;
      return;
    }

    container.innerHTML = filtered
      .map((m) => {
        const pct = getModuleProgress(m);
        const btnLabel = pct === 100 ? "Tinjau" : pct > 0 ? "Lanjutkan" : "Mulai Belajar";
        const diffClass = m.difficulty === "Dasar" ? "badge-teal" : m.difficulty === "Menengah" ? "badge-cyan" : "badge-navy";
        return `
        <div class="module-card">
          <div class="module-card-top">
            <div class="module-illus" style="background:${m.bg};color:${m.color};">
              ${getModuleIcon(m.icon)}
            </div>
            <div style="flex:1;min-width:0;">
              <strong style="font-size:14.5px;display:block;line-height:1.25;">${m.title}</strong>
              <div class="module-meta">
                <span class="badge ${diffClass}">${m.difficulty}</span>
                <span>⏱ ${m.duration}</span>
                <span>• ${pct}%</span>
              </div>
            </div>
          </div>
          <p style="font-size:12px;color:var(--text-secondary);line-height:1.45;">${m.summary}</p>
          <div class="module-footer">
            <div style="flex:1;">
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
            </div>
            <button class="btn ${pct === 100 ? "btn-outline" : "btn-primary"} btn-sm" onclick="window.__openModule('${m.id}')">${btnLabel}</button>
          </div>
        </div>`;
      })
      .join("");
  }

  window.__openModule = function (moduleId) {
    const m = DATA.modules.find((x) => x.id === moduleId);
    if (!m) return;
    const pct = getModuleProgress(m);
    const isBookmarked = store.bookmarks.some((b) => b.moduleId === m.id);
    const savedNote = store.moduleNotes[m.id] || "";

    openSheet(`
      <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:10px;">
        <div style="display:flex;align-items:center;gap:10px;">
          <div class="module-illus" style="background:${m.bg};color:${m.color};">${getModuleIcon(m.icon)}</div>
          <div>
            <span class="badge badge-teal">${m.category} • ${m.difficulty} • ${pct}%</span>
            <h3 style="font-family:var(--font-display);font-size:16.5px;margin-top:4px;">${m.title}</h3>
          </div>
        </div>
        <button class="icon-bookmark-btn ${isBookmarked ? "saved" : ""}" id="btn-bm-module">
          ${isBookmarked ? "★ Disimpan" : "☆ Tandai"}
        </button>
      </div>

      ${m.image ? `<img src="${m.image}" alt="${m.title}" style="width:100%;height:150px;object-fit:cover;border-radius:14px;margin-bottom:10px;background:#091524;" />` : ""}

      <div style="margin-bottom:12px;">
        ${m.sections
          .map((sec) => {
            const done = !!store.completedSections[sec.id];
            return `
          <div class="lesson-section-card ${done ? "completed" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
              <strong style="font-size:13px;">${sec.title}</strong>
              <button class="lesson-check-btn ${done ? "done" : ""}" onclick="window.__toggleSection('${m.id}', '${sec.id}')">
                ${done ? "✓ Selesai" : "Tandai Selesai"}
              </button>
            </div>
            <p style="font-size:12.5px;color:var(--text-secondary);line-height:1.5;margin-bottom:6px;">${sec.content}</p>
            <div style="font-size:11.5px;padding:7px 9px;border-radius:10px;background:var(--surface);border:1px dashed var(--border);">
              <strong style="color:var(--teal-dark);">Poin Klinis Penting:</strong> ${sec.keyPoint}
            </div>
          </div>`;
          })
          .join("")}
      </div>

      <div style="margin-bottom:12px;">
        <strong style="font-size:12.5px;display:block;margin-bottom:5px;">Catatan Belajar Pribadi (Tersimpan Otomatis)</strong>
        <textarea class="notes-textarea" id="module-note-box" placeholder="Tulis jembatan keledai atau catatan ujian untuk ${m.title}...">${escapeHtml(savedNote)}</textarea>
      </div>

      <div style="font-size:11.5px;color:var(--text-muted);margin-bottom:12px;">Referensi: ${m.ref}</div>

      <div style="display:flex;gap:8px;">
        <button class="btn btn-primary btn-sm" style="flex:1;" onclick="window.__askTutorFromModule('${m.title.replace(/'/g, "\\'")}')">Tanya Tutor AI</button>
        <button class="btn btn-teal btn-sm" style="flex:1;" onclick="window.__closeAndGo('quiz')">Kuis Topik</button>
        <button class="btn btn-outline btn-sm" onclick="window.__closeAndGo('flashcards')">Kartu</button>
      </div>
    `);

    document.getElementById("btn-bm-module").onclick = () => {
      const idx = store.bookmarks.findIndex((b) => b.moduleId === m.id);
      if (idx >= 0) {
        store.bookmarks.splice(idx, 1);
        showToast("Dihapus dari Penanda");
      } else {
        store.bookmarks.unshift({ id: `bm-${m.id}`, title: m.title, tag: "Modul", moduleId: m.id });
        showToast("Modul ditandai!");
      }
      saveStore();
      window.__openModule(moduleId);
    };

    document.getElementById("module-note-box").addEventListener("input", (e) => {
      store.moduleNotes[m.id] = e.target.value;
      saveStore();
    });
  };

  window.__toggleSection = function (moduleId, sectionId) {
    const wasDone = !!store.completedSections[sectionId];
    store.completedSections[sectionId] = !wasDone;
    if (!wasDone) {
      addStudyMinutes(8);
      const m = DATA.modules.find((x) => x.id === moduleId);
      if (m && getModuleProgress(m) === 100) {
        addHistory(`Menyelesaikan ${m.title}`, "100%");
        showToast(`Modul Selesai: ${m.title}!`);
      } else {
        showToast("Sub-bab ditandai selesai (+8 mnt)");
      }
    } else {
      saveStore();
    }
    renderModules();
    renderHomeStats();
    window.__openModule(moduleId);
  };

  window.__askTutorFromModule = function (topicTitle) {
    closeSheet();
    navigateTo("tutor");
    sendTutorPrompt(`Jelaskan patofisiologi utama dan tata laksana klinis untuk ${topicTitle}.`);
  };

  window.__closeAndGo = function (screen) {
    closeSheet();
    navigateTo(screen);
  };

  /* ------------------------------------------------------------------------
     Tutor Medis AI (Backend Gemini API + Manajemen Env Var Aman)
     ------------------------------------------------------------------------ */
  async function refreshGeminiHealth() {
    const pill = document.getElementById("tutor-status-pill");
    const h = await TUTOR.checkHealth();
    runtime.geminiStatus = h;
    if (h.ok && h.geminiConfigured) {
      pill.textContent = `● Gemini AI Aktif (${h.model})`;
      pill.style.color = "var(--success)";
    } else if (h.ok) {
      pill.textContent = "● Mode Lokal (Klik untuk atur GEMINI_API_KEY di server)";
      pill.style.color = "var(--warning)";
    } else {
      pill.textContent = "● Mode Lokal Offline";
      pill.style.color = "var(--text-muted)";
    }
  }

  function openGeminiSetupSheet() {
    const configured = runtime.geminiStatus.geminiConfigured;
    openSheet(`
      <h3 style="font-family:var(--font-display);font-size:17px;margin-bottom:6px;">Status Integrasi Gemini API</h3>
      <div class="card-sm" style="background:var(--surface-subtle);margin-bottom:12px;">
        <div style="font-size:12.5px;margin-bottom:4px;"><strong>Status Server:</strong> ${configured ? "Terhubung ke Gemini API (" + runtime.geminiStatus.model + ")" : "GEMINI_API_KEY belum diatur pada environment server"}</div>
        <div style="font-size:11.5px;color:var(--text-secondary);">API key dikelola aman di server melalui variabel environment (<code>GEMINI_API_KEY</code>) atau file <code>.env</code> yang tidak pernah dikirim ke kode frontend.</div>
      </div>
      <div style="font-size:12px;line-height:1.55;margin-bottom:14px;">
        <strong>Cara mengaktifkan Gemini AI Live di server lokal:</strong>
        <ol style="padding-left:18px;margin-top:6px;display:flex;flex-direction:column;gap:5px;">
          <li>Salin <code>.env.example</code> menjadi <code>.env</code> di folder proyek, lalu isi <code>GEMINI_API_KEY=...</code>.</li>
          <li>Atau atur variabel environment Windows/PowerShell:<br/><code>$env:GEMINI_API_KEY="kunci_api_anda"</code></li>
          <li>Jalankan ulang <code>server.ps1</code> (atau klik <code>start-urovia.bat</code>).</li>
        </ol>
      </div>
      <button class="btn btn-primary" style="width:100%;" id="btn-recheck-gemini">Periksa Ulang Koneksi Server</button>
    `);
    document.getElementById("btn-recheck-gemini").onclick = async () => {
      await refreshGeminiHealth();
      closeSheet();
      showToast(runtime.geminiStatus.geminiConfigured ? "Gemini AI aktif!" : "GEMINI_API_KEY belum terdeteksi di server");
    };
  }

  function initTutor(reset = false) {
    if (reset || store.tutorHistory.length === 0) {
      store.tutorHistory = [
        {
          id: "msg-welcome",
          role: "ai",
          mode: "Patofisiologi",
          provider: "system",
          title: "Urovia AI • Asisten Medis Genitourinari",
          body: `Halo ${store.user.name.split(" ")[0]}! Saya Tutor AI khusus Blok Sistem Genitourinari. Pilih mode di atas (Patofisiologi, Diagnosis Banding, Interpretasi Lab, Skenario Kasus, Buat Soal MCQ, atau Ringkasan), unggah hasil lab/USG, atau ajukan pertanyaan medis Anda.`,
          steps: [
            "Contoh: 'Jelaskan patofisiologi AKI secara bertahap' atau 'Bandingkan sindrom nefritik dan nefrotik'.",
            "Gunakan mode 'Buat Soal MCQ' untuk membuat soal pilihan ganda interaktif langsung di chat."
          ],
          comparison: [],
          refs: ["KDIGO 2024", "Harrison's 21e", "Pedoman AUA / IAUI"]
        }
      ];
      saveStore();
    }
    renderTutorMessages();
    renderTutorSuggestions();
    refreshGeminiHealth();
  }

  function renderTutorSuggestions() {
    const bar = document.getElementById("tutor-suggested-bar");
    bar.innerHTML = DATA.tutorSuggestions
      .map((s) => `<button class="ai-mini-chip" onclick="window.__sendTutorSuggestion('${s.replace(/'/g, "\\'")}')">${s}</button>`)
      .join("");
  }

  window.__sendTutorSuggestion = function (text) {
    sendTutorPrompt(text);
  };

  async function sendTutorPrompt(text, attachmentMeta = null) {
    if (runtime.tutorSending) return;
    const trimmed = text.trim();
    if (!trimmed && !attachmentMeta) return;

    const historyTurns = store.tutorHistory
      .slice(-6)
      .filter((m) => m.id !== "msg-welcome")
      .map((m) => ({
        role: m.role === "user" ? "user" : "model",
        text: m.role === "user" ? m.body : `${m.title}\n${m.body}\n${(m.steps || []).join("\n")}`
      }));

    store.tutorHistory.push({
      id: `u-${Date.now()}`,
      role: "user",
      body: attachmentMeta ? `📎 Lampiran ${attachmentMeta.name}: ${trimmed}` : trimmed
    });

    runtime.tutorSending = true;
    renderTutorMessages();

    const result = await TUTOR.askTutor(trimmed, runtime.tutorMode, historyTurns, attachmentMeta);
    runtime.tutorSending = false;

    const r = result.reply;
    store.tutorHistory.push({
      id: `a-${Date.now() + 1}`,
      role: "ai",
      mode: runtime.tutorMode,
      provider: result.provider,
      notice: result.notice || "",
      title: r.title || "Jawaban Urovia AI",
      body: r.intro || "",
      steps: Array.isArray(r.steps) ? r.steps : [],
      comparison: Array.isArray(r.comparison) ? r.comparison : [],
      interactiveMcq: r.interactiveMcq || null,
      mcqPicked: null,
      refs: Array.isArray(r.refs) ? r.refs : ["KDIGO 2024", "Harrison's 21e"]
    });

    addStudyMinutes(3);
    saveStore();
    renderTutorMessages();
  }

  function renderTutorMessages() {
    const el = document.getElementById("tutor-chat-messages");
    const typingHtml = runtime.tutorSending
      ? `<div class="chat-msg ai"><strong style="font-size:12.5px;color:var(--teal-dark);">⏳ Urovia AI sedang menyusun respons medis...</strong></div>`
      : "";

    el.innerHTML =
      store.tutorHistory
        .map((m, idx) => {
          if (m.role === "user") {
            return `<div class="chat-msg user">${escapeHtml(m.body)}</div>`;
          }

          const providerBadge =
            m.provider === "gemini"
              ? `<span class="badge badge-success">✨ Gemini AI</span>`
              : m.provider === "local-fallback"
              ? `<span class="badge badge-warning" title="${escapeHtml(m.notice || "")}">Mode Lokal</span>`
              : `<span class="badge badge-cyan">${m.mode || runtime.tutorMode}</span>`;

          const compHtml =
            m.comparison && m.comparison.length
              ? `<table class="lab-table" style="margin:8px 0;">
                  <thead><tr><th>Aspek</th><th>Kondisi A</th><th>Kondisi B</th></tr></thead>
                  <tbody>
                    ${m.comparison
                      .map((row) => `<tr><td><strong>${escapeHtml(row.aspek || "")}</strong></td><td>${escapeHtml(row.kondisiA || "")}</td><td>${escapeHtml(row.kondisiB || "")}</td></tr>`)
                      .join("")}
                  </tbody>
                </table>`
              : "";

          const mcqHtml = m.interactiveMcq
            ? `<div style="display:flex;flex-direction:column;gap:6px;margin:8px 0;">
                ${(m.interactiveMcq.options || [])
                  .map((opt, oIdx) => {
                    let cls = "case-option-btn";
                    if (typeof m.mcqPicked === "number") {
                      if (oIdx === m.interactiveMcq.correct) cls += " correct";
                      else if (oIdx === m.mcqPicked) cls += " wrong";
                    }
                    return `<button class="${cls}" style="font-size:12px;padding:8px 10px;" onclick="window.__answerTutorMcq(${idx}, ${oIdx})">${escapeHtml(opt)}</button>`;
                  })
                  .join("")}
                ${
                  typeof m.mcqPicked === "number"
                    ? `<div style="padding:8px 10px;border-radius:10px;background:var(--teal-soft);font-size:11.5px;"><strong>Pembahasan:</strong> ${escapeHtml(m.interactiveMcq.explanation || "")}</div>`
                    : ""
                }
              </div>`
            : "";

          return `
            <div class="chat-msg ai">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">
                <strong style="font-size:13px;color:var(--teal-dark);">${escapeHtml(m.title)}</strong>
                ${providerBadge}
              </div>
              <p>${escapeHtml(m.body)}</p>
              ${
                m.steps && m.steps.length
                  ? `<div class="ai-step-list">${m.steps.map((st) => `<div class="ai-step-item">${escapeHtml(st)}</div>`).join("")}</div>`
                  : ""
              }
              ${compHtml}
              ${mcqHtml}
              ${
                m.notice
                  ? `<div style="font-size:10.5px;color:var(--warning);margin-top:6px;">ⓘ ${escapeHtml(m.notice)}</div>`
                  : ""
              }
              <div class="ai-ref-row" style="justify-content:space-between;align-items:center;">
                <div style="display:flex;flex-wrap:wrap;gap:5px;">
                  ${(m.refs || []).map((r) => `<span class="ref-pill">📘 ${escapeHtml(r)}</span>`).join("")}
                </div>
                <button class="icon-bookmark-btn" style="padding:3px 8px;font-size:10.5px;" onclick="window.__saveTutorNote(${idx})">Simpan</button>
              </div>
            </div>`;
        })
        .join("") + typingHtml;

    const viewport = document.getElementById("app-viewport");
    viewport.scrollTop = viewport.scrollHeight;
  }

  window.__answerTutorMcq = function (msgIdx, optIdx) {
    const msg = store.tutorHistory[msgIdx];
    if (!msg || !msg.interactiveMcq) return;
    msg.mcqPicked = optIdx;
    saveStore();
    renderTutorMessages();
  };

  window.__saveTutorNote = function (msgIdx) {
    const msg = store.tutorHistory[msgIdx];
    if (!msg) return;
    store.savedMaterials.unshift({
      id: `sv-${Date.now()}`,
      title: msg.title,
      tag: "Tutor AI"
    });
    addHistory(`Menyimpan catatan AI: ${msg.title}`, "Tersimpan");
    saveStore();
    showToast("Penjelasan Tutor AI disimpan ke Profil");
  };

  /* ------------------------------------------------------------------------
     Simulasi Kasus Klinis + Kalkulator Dosis Cockcroft-Gault
     ------------------------------------------------------------------------ */
  function renderCaseScreen() {
    const c = DATA.cases[runtime.activeCaseIdx];
    const container = document.getElementById("case-container");
    const isBookmarked = store.bookmarks.some((b) => b.id === `bm-${c.id}`);
    const crcl = Math.round((((140 - c.age) * c.weightKg) / (72 * c.scr)) * (c.sex === "F" ? 0.85 : 1));

    const imageBlock = c.hasUltrasound
      ? `
        <div class="ultrasound-viewer">
          <img src="assets/ultrasound-hydronephrosis.jpg" alt="USG ginjal kanan menunjukkan hidronefrosis dan batu" />
          ${
            runtime.showUltrasoundMarkers
              ? `
            <span class="us-marker" style="top:16px;left:16px;">Pelvis Melebar (Hidronefrosis)</span>
            <span class="us-marker" style="bottom:20px;right:14px;border-color:#19B5A5;color:#5EEAD4;">Batu 8 mm + Bayangan Akustik</span>
          `
              : ""
          }
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;">
          <span style="font-size:11px;color:var(--text-secondary);">Anotasi Monitor Radiologi</span>
          <button class="btn btn-outline btn-sm" id="btn-toggle-us-markers">${runtime.showUltrasoundMarkers ? "Sembunyikan Penanda" : "Tampilkan Penanda"}</button>
        </div>
      `
      : `<div class="card-sm" style="background:var(--surface-subtle);margin-top:8px;font-size:12px;">${c.imagingCaption}</div>`;

    const stepsHtml = c.steps
      .map((step, sIdx) => {
        const key = `${c.id}-${sIdx}`;
        const chosen = runtime.caseAnswers[key];
        const answered = typeof chosen === "number";

        return `
        <div class="card" style="margin-top:12px;">
          <strong style="font-size:13.5px;display:block;margin-bottom:10px;">${step.prompt}</strong>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${step.options
              .map((opt, oIdx) => {
                let cls = "case-option-btn";
                if (answered) {
                  if (oIdx === step.correctIndex) cls += " correct";
                  else if (oIdx === chosen) cls += " wrong";
                }
                return `<button class="${cls}" onclick="window.__answerCaseStep(${sIdx}, ${oIdx})"><span>${opt}</span></button>`;
              })
              .join("")}
          </div>
          ${
            answered
              ? `<div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--teal-soft);font-size:12px;">
                  <strong style="color:var(--teal-dark);display:block;margin-bottom:3px;">Umpan Balik Penalaran Klinis AI:</strong>
                  ${step.feedback}
                </div>`
              : ""
          }
        </div>`;
      })
      .join("");

    const dPicked = runtime.dosageAnswers[c.id];
    const dosageHtml = `
      <div class="card" style="margin-top:12px;border-color:rgba(66,198,232,0.35);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
          <span class="badge badge-cyan">Simulasi Dosis &amp; Tata Laksana</span>
          <span class="badge badge-navy">CrCl Cockcroft-Gault ≈ ${crcl} mL/mnt</span>
        </div>
        <strong style="font-size:13.5px;display:block;margin-bottom:4px;">${c.dosageSim.title}</strong>
        <p style="font-size:12px;color:var(--text-secondary);margin-bottom:10px;">${c.dosageSim.prompt}</p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          ${c.dosageSim.options
            .map((opt, idx) => {
              let cls = "case-option-btn";
              if (typeof dPicked === "number") {
                if (opt.safe) cls += " correct";
                else if (idx === dPicked) cls += " wrong";
              }
              return `<button class="${cls}" onclick="window.__answerDosageSim(${idx})"><span>${opt.label}</span></button>`;
            })
            .join("")}
        </div>
        ${
          typeof dPicked === "number"
            ? `<div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--surface-subtle);font-size:12px;">
                <strong>Rasional Farmakoterapi:</strong> ${c.dosageSim.options[dPicked].note}
              </div>`
            : ""
        }
      </div>
    `;

    const doneCount = c.steps.filter((_, i) => typeof runtime.caseAnswers[`${c.id}-${i}`] === "number").length;

    container.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <span class="badge badge-cyan">${c.badge}</span>
          <button class="icon-bookmark-btn ${isBookmarked ? "saved" : ""}" id="btn-bm-case">${isBookmarked ? "★ Disimpan" : "☆ Tandai"}</button>
        </div>
        <h3 style="font-family:var(--font-display);font-size:16.5px;margin-bottom:4px;">${c.title}</h3>
        <p style="font-size:12.5px;font-weight:600;">${c.patient}</p>
        <p style="font-size:11.5px;color:var(--text-secondary);">${c.demographics}</p>
        <div class="vitals-grid">
          ${c.vitals.map((v) => `<div class="vital-pill"><strong>${v.val}</strong><span>${v.label} (${v.unit})</span></div>`).join("")}
        </div>
      </div>

      <div class="card" style="margin-top:12px;">
        <strong style="font-size:13px;color:var(--teal-dark);display:block;margin-bottom:4px;">Keluhan Utama &amp; Riwayat Penyakit Sekarang</strong>
        <p style="font-size:12.5px;margin-bottom:8px;"><strong>KU:</strong> ${c.chiefComplaint}</p>
        <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:10px;">${c.hpi}</p>
        <strong style="font-size:13px;color:var(--teal-dark);display:block;margin-bottom:4px;">Pemeriksaan Fisik</strong>
        <p style="font-size:12.5px;color:var(--text-secondary);">${c.pe}</p>
      </div>

      <div class="card" style="margin-top:12px;">
        <strong style="font-size:13.5px;display:block;">Hasil Laboratorium</strong>
        <table class="lab-table">
          <thead><tr><th>Parameter</th><th>Hasil</th><th>Status</th></tr></thead>
          <tbody>
            ${c.labs
              .map(
                (l) => `
              <tr>
                <td>${l.test}</td>
                <td><strong>${l.value}</strong></td>
                <td><span class="badge ${l.flag === "Normal" ? "badge-teal" : "badge-danger"}">${l.flag}</span></td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>

      <div class="card" style="margin-top:12px;">
        <strong style="font-size:13.5px;display:block;margin-bottom:4px;">${c.imagingTitle}</strong>
        <p style="font-size:12px;color:var(--text-secondary);">${c.imagingCaption}</p>
        ${imageBlock}
      </div>

      ${stepsHtml}
      ${dosageHtml}

      <div class="card" style="margin-top:12px;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <strong style="font-size:13px;">Progres Kasus: ${doneCount} / ${c.steps.length} Langkah</strong>
          <span style="display:block;font-size:11.5px;color:var(--text-muted);">Diskusikan diagnosis banding lebih lanjut dengan Tutor AI</span>
        </div>
        <button class="btn btn-primary btn-sm" onclick="window.__askTutorFromModule('${c.title.replace(/'/g, "\\'")}')">Diskusi AI</button>
      </div>
    `;

    const usBtn = document.getElementById("btn-toggle-us-markers");
    if (usBtn) {
      usBtn.addEventListener("click", () => {
        runtime.showUltrasoundMarkers = !runtime.showUltrasoundMarkers;
        renderCaseScreen();
      });
    }

    document.getElementById("btn-bm-case").onclick = () => {
      const bmId = `bm-${c.id}`;
      const idx = store.bookmarks.findIndex((b) => b.id === bmId);
      if (idx >= 0) {
        store.bookmarks.splice(idx, 1);
        showToast("Penanda kasus dihapus");
      } else {
        store.bookmarks.unshift({ id: bmId, title: c.title, tag: "Kasus Klinis", targetScreen: "cases" });
        showToast("Kasus klinis ditandai!");
      }
      saveStore();
      renderCaseScreen();
    };
  }

  window.__answerCaseStep = function (stepIdx, optIdx) {
    const c = DATA.cases[runtime.activeCaseIdx];
    runtime.caseAnswers[`${c.id}-${stepIdx}`] = optIdx;
    const allDone = c.steps.every((_, i) => typeof runtime.caseAnswers[`${c.id}-${i}`] === "number");
    if (allDone && !store.caseResults[c.id]) {
      const correctCount = c.steps.filter((s, i) => runtime.caseAnswers[`${c.id}-${i}`] === s.correctIndex).length;
      store.caseResults[c.id] = { correct: correctCount, total: c.steps.length };
      addHistory(`${c.title}`, `${correctCount}/${c.steps.length} Benar`);
      addStudyMinutes(12);
      showToast(`Kasus Selesai (${correctCount}/${c.steps.length}) +12 mnt`);
    }
    renderCaseScreen();
  };

  window.__answerDosageSim = function (optIdx) {
    const c = DATA.cases[runtime.activeCaseIdx];
    runtime.dosageAnswers[c.id] = optIdx;
    renderCaseScreen();
  };

  /* ------------------------------------------------------------------------
     Kuis & Ujian (Skor Otomatis + Pembahasan + Analitik)
     ------------------------------------------------------------------------ */
  function startQuizTimer() {
    if (runtime.quizTimerId) clearInterval(runtime.quizTimerId);
    runtime.quizTimerId = setInterval(() => {
      if (runtime.currentScreen !== "quiz" || !runtime.quizTimed || runtime.quizPhase !== "active") return;
      if (runtime.quizSecondsLeft > 0) {
        runtime.quizSecondsLeft--;
        const tEl = document.getElementById("quiz-timer-readout");
        if (tEl) tEl.textContent = `⏱ ${formatTime(runtime.quizSecondsLeft)}`;
        if (runtime.quizSecondsLeft === 0) {
          finishQuiz();
          showToast("Waktu habis — ujian dikirim otomatis!");
        }
      }
    }, 1000);
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function finishQuiz() {
    runtime.quizPhase = "results";
    clearInterval(runtime.quizTimerId);
    let correctCount = 0;
    runtime.quizQuestionsActive.forEach((q, idx) => {
      if (runtime.quizAnswers[idx] === q.correct) correctCount++;
    });
    const total = runtime.quizQuestionsActive.length;
    const scorePct = Math.round((correctCount / total) * 100);
    store.quizHistory.push({
      date: `Kuis (${runtime.quizCategoryFilter})`,
      score: scorePct,
      correct: correctCount,
      total
    });
    addHistory(`Menyelesaikan Kuis ${runtime.quizCategoryFilter}`, `${correctCount}/${total} (${scorePct}%)`);
    addStudyMinutes(Math.max(5, total * 2));
    saveStore();
    renderQuiz();
  }

  function launchQuiz(category, timed) {
    runtime.quizCategoryFilter = category;
    runtime.quizTimed = timed;
    let pool = DATA.quizQuestions;
    if (category === "Berbasis Gambar") {
      pool = DATA.quizQuestions.filter((q) => q.type === "Berbasis Gambar");
    } else if (category !== "Semua") {
      pool = DATA.quizQuestions.filter((q) => q.category === category);
    }
    runtime.quizQuestionsActive = pool.length ? pool : DATA.quizQuestions;
    runtime.quizAnswers = {};
    runtime.quizIdx = 0;
    runtime.quizReviewOnlyWrong = false;
    runtime.quizSecondsLeft = runtime.quizQuestionsActive.length * 60;
    runtime.quizPhase = "active";
    document.getElementById("btn-toggle-timed").textContent = `Waktu: ${runtime.quizTimed ? "AKTIF" : "BEBAS"}`;
    if (runtime.quizTimed) startQuizTimer();
    renderQuiz();
  }

  function renderQuiz() {
    const container = document.getElementById("quiz-container");

    if (runtime.quizPhase === "setup") {
      const categories = ["Semua", "Berbasis Gambar", "Ginjal & AKI/PGK", "Penyakit Glomerulus", "Urologi & Batu", "Farmakologi", "Reproduksi & Onkologi"];
      container.innerHTML = `
        <div class="pad-x">
          <div class="progress-hero-card" style="margin-bottom:14px;">
            <div>
              <span class="badge" style="background:rgba(255,255,255,0.16);color:#fff;margin-bottom:6px;">Pusat Ujian Blok GU</span>
              <h3 style="font-family:var(--font-display);font-size:18px;">12 Soal Standar Uji Kompetensi</h3>
              <p style="font-size:12px;opacity:0.86;">Vignette klinis, soal gambar USG &amp; ginjal, serta farmakologi.</p>
            </div>
          </div>

          <div class="card" style="margin-bottom:14px;">
            <strong style="font-size:14px;display:block;margin-bottom:8px;">Pilih Kategori / Format Soal</strong>
            <div style="display:flex;flex-wrap:wrap;gap:7px;margin-bottom:12px;">
              ${categories
                .map(
                  (cat) => `
                <button class="chip ${runtime.quizCategoryFilter === cat ? "active" : ""}" onclick="window.__setQuizFilter('${cat}')">${cat}</button>`
                )
                .join("")}
            </div>
            <div style="display:flex;gap:8px;">
              <button class="btn btn-primary" style="flex:1;" id="btn-start-quiz-now">Mulai Ujian (${runtime.quizTimed ? "Berwaktu" : "Mode Latihan"})</button>
            </div>
          </div>

          <div class="card">
            <strong style="font-size:13.5px;display:block;margin-bottom:8px;">Riwayat Skor Kuis Terbaru</strong>
            ${store.quizHistory
              .slice(-4)
              .reverse()
              .map(
                (h) => `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid var(--border);font-size:12.5px;">
                <span>${h.date}</span>
                <span class="badge ${h.score >= 75 ? "badge-success" : "badge-warning"}">${h.correct}/${h.total} (${h.score}%)</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
      document.getElementById("btn-start-quiz-now").onclick = () => launchQuiz(runtime.quizCategoryFilter, runtime.quizTimed);
      return;
    }

    const questions = runtime.quizQuestionsActive;

    if (runtime.quizPhase === "results") {
      let correctCount = 0;
      questions.forEach((q, idx) => {
        if (runtime.quizAnswers[idx] === q.correct) correctCount++;
      });
      const pct = Math.round((correctCount / questions.length) * 100);
      const listToShow = runtime.quizReviewOnlyWrong
        ? questions.filter((q, idx) => runtime.quizAnswers[idx] !== q.correct)
        : questions;

      container.innerHTML = `
        <div class="pad-x">
          <div class="progress-hero-card" style="margin-bottom:14px;">
            <div>
              <span class="badge" style="background:rgba(255,255,255,0.18);color:#fff;margin-bottom:6px;">Ujian Selesai</span>
              <h3 style="font-family:var(--font-display);font-size:20px;">Skor: ${correctCount} / ${questions.length}</h3>
              <p style="font-size:12px;opacity:0.85;">Akurasi ${pct}% • ${runtime.quizCategoryFilter}</p>
            </div>
            <div style="font-family:var(--font-display);font-size:28px;font-weight:800;color:#42C6E8;">${pct}%</div>
          </div>

          <div style="display:flex;gap:8px;margin-bottom:14px;">
            <button class="btn ${runtime.quizReviewOnlyWrong ? "btn-primary" : "btn-outline"} btn-sm" style="flex:1;" id="btn-filter-wrong">
              ${runtime.quizReviewOnlyWrong ? "Hanya Jawaban Salah" : "Tinjau Jawaban Salah"}
            </button>
            <button class="btn btn-teal btn-sm" style="flex:1;" id="btn-retake-quiz">Ujian Baru</button>
          </div>

          <div style="display:flex;flex-direction:column;gap:10px;">
            ${
              listToShow.length === 0
                ? `<div class="card" style="text-align:center;">🎉 Nilai sempurna! Tidak ada jawaban salah untuk ditinjau.</div>`
                : listToShow
                    .map((q) => {
                      const origIdx = questions.indexOf(q);
                      const isRight = runtime.quizAnswers[origIdx] === q.correct;
                      return `
                      <div class="card">
                        <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                          <span class="badge ${isRight ? "badge-success" : "badge-danger"}">${isRight ? "Benar" : "Salah"}</span>
                          <span class="badge badge-navy">${q.category}</span>
                        </div>
                        <p style="font-size:12.5px;font-weight:600;margin-bottom:6px;">${q.stem}</p>
                        <p style="font-size:12px;color:var(--teal-dark);margin-bottom:6px;"><strong>Jawaban Benar:</strong> ${q.options[q.correct]}</p>
                        <p style="font-size:11.5px;color:var(--text-secondary);">${q.explanation}</p>
                      </div>`;
                    })
                    .join("")
            }
          </div>
        </div>
      `;

      document.getElementById("btn-filter-wrong").addEventListener("click", () => {
        runtime.quizReviewOnlyWrong = !runtime.quizReviewOnlyWrong;
        renderQuiz();
      });
      document.getElementById("btn-retake-quiz").addEventListener("click", () => {
        runtime.quizPhase = "setup";
        renderQuiz();
      });
      return;
    }

    const q = questions[runtime.quizIdx];
    const chosen = runtime.quizAnswers[runtime.quizIdx];
    const answered = typeof chosen === "number";
    const letters = ["A", "B", "C", "D"];

    container.innerHTML = `
      <div class="quiz-timer-bar">
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="btn btn-outline btn-sm" style="padding:4px 9px;font-size:11px;" id="btn-quiz-exit">Keluar</button>
          <span class="badge badge-navy">Soal ${runtime.quizIdx + 1} / ${questions.length}</span>
          <span class="badge badge-cyan">${q.type}</span>
        </div>
        <div style="font-weight:700;font-size:13px;color:var(--teal-dark);" id="quiz-timer-readout">
          ${runtime.quizTimed ? `⏱ ${formatTime(runtime.quizSecondsLeft)}` : "Tanpa Batas"}
        </div>
      </div>

      <div class="pad-x">
        <div class="progress-track" style="margin-bottom:14px;">
          <div class="progress-fill" style="width:${((runtime.quizIdx + 1) / questions.length) * 100}%;"></div>
        </div>

        <div class="card" style="margin-bottom:12px;">
          <span class="badge badge-teal" style="margin-bottom:8px;">${q.category}</span>
          ${
            q.image
              ? `<div class="ultrasound-viewer" style="margin-bottom:10px;"><img src="${q.image}" alt="Gambar medis soal kuis" style="height:170px;" /></div>`
              : ""
          }
          <p style="font-size:13.5px;font-weight:500;line-height:1.5;">${q.stem}</p>
        </div>

        <div style="display:flex;flex-direction:column;gap:9px;">
          ${q.options
            .map((opt, idx) => {
              let cls = "quiz-option";
              if (answered) {
                if (idx === q.correct) cls += " correct";
                else if (idx === chosen) cls += " wrong";
              }
              return `
              <button class="${cls}" ${answered ? "disabled" : ""} onclick="window.__selectQuizOpt(${idx})">
                <span class="quiz-option-letter">${letters[idx]}</span>
                <span>${opt}</span>
              </button>`;
            })
            .join("")}
        </div>

        ${
          answered
            ? `
          <div class="card" style="margin-top:12px;border-color:rgba(25,181,165,0.35);background:var(--teal-soft);">
            <strong style="font-size:13px;color:var(--teal-dark);display:block;margin-bottom:4px;">Pembahasan Klinis Langsung</strong>
            <p style="font-size:12.5px;">${q.explanation}</p>
            <div style="display:flex;gap:8px;margin-top:12px;">
              <button class="btn btn-outline btn-sm" onclick="window.__askTutorFromModule('${q.category}')">Diskusi AI</button>
              <button class="btn btn-primary btn-sm" style="flex:1;" id="btn-quiz-next">
                ${runtime.quizIdx === questions.length - 1 ? "Selesai &amp; Lihat Skor" : "Soal Berikutnya →"}
              </button>
            </div>
          </div>`
            : ""
        }
      </div>
    `;

    document.getElementById("btn-quiz-exit").onclick = () => {
      clearInterval(runtime.quizTimerId);
      runtime.quizPhase = "setup";
      renderQuiz();
    };

    const nextBtn = document.getElementById("btn-quiz-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (runtime.quizIdx < questions.length - 1) {
          runtime.quizIdx++;
          renderQuiz();
        } else {
          finishQuiz();
        }
      });
    }
  }

  window.__setQuizFilter = function (cat) {
    runtime.quizCategoryFilter = cat;
    renderQuiz();
  };

  window.__selectQuizOpt = function (optIdx) {
    runtime.quizAnswers[runtime.quizIdx] = optIdx;
    renderQuiz();
  };

  /* ------------------------------------------------------------------------
     Flashcard Medis (Flip 3D + Pengulangan Berjarak + Kartu Kustom)
     ------------------------------------------------------------------------ */
  function getActiveFlashcardDeck() {
    const all = [...DATA.flashcards, ...store.customFlashcards];
    return runtime.fcDomain === "All" ? all : all.filter((f) => f.domain === runtime.fcDomain);
  }

  function renderFlashcards() {
    const deck = getActiveFlashcardDeck();
    if (runtime.fcIndex >= deck.length) runtime.fcIndex = 0;
    const card = deck[runtime.fcIndex];
    const masteredCount = Object.values(store.srsStatus).filter((v) => v === "good" || v === "easy").length;
    const srsLabel = { again: "Ulang", hard: "Sulit", good: "Bagus", easy: "Mudah" }[store.srsStatus[card.id]] || "Baru";

    document.getElementById("fc-counter-badge").textContent = `${runtime.fcIndex + 1} / ${deck.length}`;
    const view = document.getElementById("flashcard-view-area");

    view.innerHTML = `
      <div class="pad-x" style="display:flex;justify-content:space-between;align-items:center;font-size:12px;color:var(--text-secondary);">
        <span>Dikuasai: <strong>${masteredCount}</strong> • Status: <strong>${srsLabel}</strong></span>
        <span>Ketuk kartu untuk membalik</span>
      </div>

      <div class="flashcard-stage">
        <div class="flashcard-inner ${runtime.fcFlipped ? "flipped" : ""}" id="fc-card-inner">
          <div class="flashcard-face flashcard-front">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge badge-teal">${card.domain}</span>
              <span class="badge badge-warning">${card.difficulty}</span>
            </div>
            <div style="font-family:var(--font-display);font-size:16.5px;font-weight:700;line-height:1.4;text-align:center;padding:10px 0;">
              ${escapeHtml(card.front)}
            </div>
            <div style="text-align:center;font-size:12px;color:var(--text-muted);">
              ↻ Ketuk untuk melihat jawaban ringkas
            </div>
          </div>

          <div class="flashcard-face flashcard-back">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="badge" style="background:rgba(255,255,255,0.16);color:#7DD3FC;">Jawaban</span>
              <span style="font-size:11px;opacity:0.8;">${card.domain}</span>
            </div>
            <div style="font-size:13px;line-height:1.5;white-space:pre-line;margin:8px 0;">
              ${escapeHtml(card.back)}
            </div>
            <div style="background:rgba(255,255,255,0.12);border-radius:12px;padding:9px 11px;font-size:11.5px;">
              <strong>Mutiara Klinis:</strong> ${escapeHtml(card.pearl)}
            </div>
          </div>
        </div>
      </div>

      <div style="text-align:center;font-size:12px;color:var(--text-secondary);margin:8px 0 4px;">Penilaian Pengulangan Berjarak (SRS)</div>
      <div class="srs-grid">
        <button class="srs-btn" style="background:var(--danger-soft);color:#B91C1C;" onclick="window.__rateFlashcard('again')">Ulang<span>&lt;1 mnt</span></button>
        <button class="srs-btn" style="background:var(--warning-soft);color:#B45309;" onclick="window.__rateFlashcard('hard')">Sulit<span>12 jam</span></button>
        <button class="srs-btn" style="background:var(--teal-soft);color:var(--teal-dark);" onclick="window.__rateFlashcard('good')">Bagus<span>3 hari</span></button>
        <button class="srs-btn" style="background:var(--success-soft);color:#15803D;" onclick="window.__rateFlashcard('easy')">Mudah<span>7 hari</span></button>
      </div>
    `;

    document.getElementById("fc-card-inner").addEventListener("click", () => {
      runtime.fcFlipped = !runtime.fcFlipped;
      document.getElementById("fc-card-inner").classList.toggle("flipped", runtime.fcFlipped);
    });
  }

  window.__rateFlashcard = function (rating) {
    const deck = getActiveFlashcardDeck();
    const current = deck[runtime.fcIndex];
    store.srsStatus[current.id] = rating;
    addStudyMinutes(1);
    saveStore();
    runtime.fcFlipped = false;
    runtime.fcIndex = (runtime.fcIndex + 1) % deck.length;
    renderFlashcards();
  };

  function openNewFlashcardSheet() {
    openSheet(`
      <h3 style="font-family:var(--font-display);font-size:17px;margin-bottom:8px;">Buat Flashcard Kustom</h3>
      <div style="display:flex;flex-direction:column;gap:9px;margin-bottom:14px;">
        <select class="form-field" id="fc-new-domain">
          <option>Fisiologi</option><option>Patofisiologi</option><option>Farmakologi</option>
          <option>Kriteria Diagnostik</option><option>Anatomi</option><option>Manifestasi Klinis</option><option>Terminologi Medis</option>
        </select>
        <input class="form-field" id="fc-new-front" placeholder="Pertanyaan / petunjuk klinis..." />
        <textarea class="notes-textarea" id="fc-new-back" placeholder="Jawaban &amp; mekanisme ringkas..."></textarea>
        <input class="form-field" id="fc-new-pearl" placeholder="Mutiara klinis (opsional)..." />
      </div>
      <button class="btn btn-primary" style="width:100%;margin-bottom:8px;" id="btn-save-fc">Simpan Flashcard</button>
      <button class="btn btn-outline" style="width:100%;" onclick="document.getElementById('phone-sheet-backdrop').classList.remove('open')">Batal</button>
    `);
    document.getElementById("btn-save-fc").onclick = () => {
      const front = document.getElementById("fc-new-front").value.trim();
      const back = document.getElementById("fc-new-back").value.trim();
      if (!front || !back) return;
      store.customFlashcards.unshift({
        id: `custom-${Date.now()}`,
        domain: document.getElementById("fc-new-domain").value,
        difficulty: "Kustom",
        front,
        back,
        pearl: document.getElementById("fc-new-pearl").value.trim() || "Catatan belajar mahasiswa."
      });
      saveStore();
      closeSheet();
      runtime.fcIndex = 0;
      runtime.fcFlipped = false;
      renderFlashcards();
      showToast("Flashcard kustom ditambahkan!");
    };
  }

  /* ------------------------------------------------------------------------
     Progres Belajar & Analitik
     ------------------------------------------------------------------------ */
  function renderProgress() {
    const stats = getOverallStats();
    const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
    const weekly = store.weeklyMinutes.map((mins, i) => ({ day: days[i], mins }));
    const maxM = Math.max(10, ...weekly.map((d) => d.mins));
    const totalWeekMins = weekly.reduce((a, b) => a + b.mins, 0);

    const domains = [
      { name: "Anatomi & Fisiologi Ginjal", pct: getModuleProgress(DATA.modules[0]) },
      { name: "ISK & Infeksi Urologi", pct: getModuleProgress(DATA.modules[3]) },
      { name: "Urolitiasis & Pencitraan", pct: getModuleProgress(DATA.modules[5]) },
      { name: "Manajemen AKI & PGK", pct: Math.round((getModuleProgress(DATA.modules[1]) + getModuleProgress(DATA.modules[2])) / 2) },
      { name: "Glomerulus (Nefritik/Nefrotik)", pct: getModuleProgress(DATA.modules[4]) },
      { name: "Prostat & Reproduksi GU", pct: Math.round((getModuleProgress(DATA.modules[6]) + getModuleProgress(DATA.modules[7]) + getModuleProgress(DATA.modules[9])) / 3) }
    ].map((d) => ({
      ...d,
      status: d.pct >= 80 ? "Kuat" : d.pct >= 50 ? "Baik" : "Perlu Fokus"
    }));

    const weakest = [...domains].sort((a, b) => a.pct - b.pct)[0];

    document.getElementById("progress-container").innerHTML = `
      <div class="stats-mini-grid" style="margin-bottom:14px;">
        <div class="stat-box"><div class="stat-val">${stats.totalHours}j</div><div class="stat-lbl">Total Jam</div></div>
        <div class="stat-box"><div class="stat-val">${stats.completedTopics} / ${DATA.modules.length}</div><div class="stat-lbl">Topik Selesai</div></div>
        <div class="stat-box"><div class="stat-val">${stats.accuracyPct}%</div><div class="stat-lbl">Akurasi Kuis</div></div>
      </div>

      <div class="card" style="margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong style="font-size:14px;">Aktivitas Belajar Mingguan</strong>
          <span class="badge badge-teal">Total ${totalWeekMins} mnt</span>
        </div>
        <div class="bar-chart-row">
          ${weekly
            .map(
              (d) => `
            <div class="bar-col">
              <div style="font-size:10px;color:var(--text-muted);">${d.mins}m</div>
              <div class="bar-fill" style="height:${Math.max(10, Math.round((d.mins / maxM) * 78))}px;"></div>
              <span>${d.day}</span>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="card" style="margin-bottom:14px;">
        <strong style="font-size:14px;display:block;margin-bottom:10px;">Analisis Kekuatan &amp; Kelemahan</strong>
        <div style="display:flex;flex-direction:column;gap:10px;">
          ${domains
            .map((dom) => {
              const bCls = dom.status === "Kuat" ? "badge-success" : dom.status === "Baik" ? "badge-cyan" : "badge-warning";
              return `
              <div>
                <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px;">
                  <strong>${dom.name}</strong>
                  <span class="badge ${bCls}">${dom.pct}% • ${dom.status}</span>
                </div>
                <div class="progress-track"><div class="progress-fill" style="width:${dom.pct}%;"></div></div>
              </div>`;
            })
            .join("")}
        </div>
      </div>

      <div class="section-header" style="margin-top:4px;">
        <span class="section-title" style="font-size:15px;">Rekomendasi Belajar AI</span>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <div class="ai-quick-card" style="margin-top:0;">
          <strong style="font-size:13.5px;display:block;margin-bottom:3px;">Prioritas Berikutnya: ${weakest.name} (${weakest.pct}%)</strong>
          <p style="font-size:12px;color:var(--text-secondary);margin-bottom:10px;">Selesaikan sub-bab modul yang tersisa dan ulangi flashcard SRS untuk meningkatkan retensi.</p>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-primary btn-sm" onclick="window.__closeAndGo('learn')">Buka Modul</button>
            <button class="btn btn-outline btn-sm" onclick="window.__closeAndGo('flashcards')">Latihan Kartu</button>
          </div>
        </div>
        <div class="ai-quick-card" style="margin-top:0;">
          <strong style="font-size:13.5px;display:block;margin-bottom:3px;">Uji Kesiapan Blok (${stats.accuracyPct}% rata-rata)</strong>
          <p style="font-size:12px;color:var(--text-secondary);margin-bottom:10px;">Tantang diri Anda dengan ujian 12 soal Blok Genitourinari atau simulasi kasus kolik renal.</p>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-teal btn-sm" onclick="window.__closeAndGo('quiz')">Mulai Kuis</button>
            <button class="btn btn-outline btn-sm" onclick="window.__closeAndGo('cases')">Simulasi Kasus</button>
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Profil & Pustaka Pribadi
     ------------------------------------------------------------------------ */
  function renderProfileView() {
    const stats = getOverallStats();
    document.getElementById("profile-avatar-lg").textContent = getInitials(store.user.name);
    document.getElementById("profile-name-display").textContent = store.user.name;
    document.getElementById("profile-level-display").textContent = store.user.level;
    document.getElementById("profile-email-display").textContent = store.user.email;
    document.getElementById("profile-streak-badge").textContent = `Runtutan ${store.user.streakDays} Hari`;
    document.getElementById("profile-mastery-badge").textContent = `${stats.overallPct}% Penguasaan`;
    renderProfileLibrary();
  }

  function renderProfileLibrary() {
    const listEl = document.getElementById("profile-library-list");
    const items = store[runtime.profileLibTab === "saved" ? "savedMaterials" : runtime.profileLibTab] || [];
    if (items.length === 0) {
      listEl.innerHTML = `<div style="padding:12px;text-align:center;font-size:12px;color:var(--text-muted);">Belum ada item. Tandai modul atau simpan penjelasan Tutor AI!</div>`;
      return;
    }
    listEl.innerHTML = items
      .slice(0, 6)
      .map(
        (item, idx) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 2px;border-bottom:1px solid var(--border);font-size:12.5px;">
        <div style="flex:1;min-width:0;cursor:pointer;" onclick="window.__openLibraryItem('${runtime.profileLibTab}', ${idx})">
          <strong style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(item.title)}</strong>
          ${item.time ? `<span style="font-size:11px;color:var(--text-muted);">${escapeHtml(item.time)}</span>` : ""}
        </div>
        <span class="badge badge-teal">${escapeHtml(item.badge || item.tag)}</span>
        ${
          runtime.profileLibTab !== "history"
            ? `<button class="btn btn-outline btn-sm" style="padding:3px 7px;font-size:10.5px;" onclick="window.__removeLibraryItem('${runtime.profileLibTab}', ${idx})">✕</button>`
            : ""
        }
      </div>`
      )
      .join("");
  }

  window.__openLibraryItem = function (tab, idx) {
    const key = tab === "saved" ? "savedMaterials" : tab;
    const item = store[key]?.[idx];
    if (!item) return;
    if (item.moduleId) {
      navigateTo("learn");
      window.__openModule(item.moduleId);
    } else if (item.targetScreen) {
      navigateTo(item.targetScreen);
    }
  };

  window.__removeLibraryItem = function (tab, idx) {
    const key = tab === "saved" ? "savedMaterials" : tab;
    store[key].splice(idx, 1);
    saveStore();
    renderProfileLibrary();
  };

  /* ------------------------------------------------------------------------
     Penghubung Acara (Event Wiring)
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.getElementById("btn-get-started").addEventListener("click", () => {
      store.isAuthenticated = true;
      saveStore();
      navigateTo("home");
    });
    document.getElementById("btn-sign-in").addEventListener("click", () => openAuthSheet("signin"));

    document.getElementById("phone-sheet-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "phone-sheet-backdrop") closeSheet();
    });

    document.querySelectorAll(".nav-tab").forEach((tab) => {
      tab.addEventListener("click", () => navigateTo(tab.dataset.tab));
    });

    document.querySelectorAll("[data-side-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.sideNav));
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.nav));
    });

    document.querySelectorAll(".studio-pill").forEach((pill) => {
      pill.addEventListener("click", () => navigateTo(pill.dataset.jump));
    });

    document.querySelectorAll("[data-tutor-prompt]").forEach((chip) => {
      chip.addEventListener("click", () => {
        navigateTo("tutor");
        sendTutorPrompt(chip.dataset.tutorPrompt);
      });
    });

    document.getElementById("module-search-input").addEventListener("input", (e) => {
      runtime.moduleSearch = e.target.value;
      renderModules();
    });
    document.querySelectorAll("#module-filter-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#module-filter-chips .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        runtime.moduleFilter = chip.dataset.filter;
        renderModules();
      });
    });

    document.getElementById("tutor-status-pill").addEventListener("click", openGeminiSetupSheet);

    document.querySelectorAll("#tutor-mode-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#tutor-mode-chips .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        runtime.tutorMode = chip.dataset.mode;
      });
    });
    document.getElementById("btn-tutor-send").addEventListener("click", () => {
      const inp = document.getElementById("tutor-input");
      const val = inp.value;
      inp.value = "";
      sendTutorPrompt(val);
    });
    document.getElementById("tutor-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const val = e.target.value;
        e.target.value = "";
        sendTutorPrompt(val);
      }
    });
    document.getElementById("btn-tutor-clear").addEventListener("click", () => initTutor(true));

    document.getElementById("btn-tutor-upload").addEventListener("click", () => {
      openSheet(`
        <h3 style="font-family:var(--font-display);font-size:17px;margin-bottom:6px;">Unggah Gambar Medis atau Dokumen Lab</h3>
        <p style="font-size:12px;color:var(--text-secondary);margin-bottom:12px;">Unggah foto USG ginjal, hasil lab PDF/gambar, atau pilih contoh data klinis untuk dianalisis AI.</p>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px;">
          <button class="btn btn-primary" id="btn-pick-real-file">Pilih Berkas dari Perangkat</button>
          <button class="btn btn-outline" id="btn-sample-lab">Contoh: Hasil Lab (BUN 42, Cr 1.5, FENa 0.4%)</button>
          <button class="btn btn-outline" id="btn-sample-us">Contoh: USG Ginjal Kanan (Hidronefrosis &amp; Batu 8 mm)</button>
        </div>
        <button class="btn btn-outline" style="width:100%;" onclick="document.getElementById('phone-sheet-backdrop').classList.remove('open')">Batal</button>
      `);
      document.getElementById("btn-pick-real-file").onclick = () => document.getElementById("tutor-file-input").click();
      document.getElementById("btn-sample-lab").onclick = () => {
        closeSheet();
        sendTutorPrompt("Interpretasikan hasil lab ini: BUN 42 mg/dL, Kreatinin 1.5 mg/dL, FENa 0.4%, silinder hialin", {
          name: "Panel_Lab_Ginjal.pdf",
          typeLabel: "Laporan Laboratorium"
        });
      };
      document.getElementById("btn-sample-us").onclick = () => {
        closeSheet();
        sendTutorPrompt("Jelaskan temuan USG ginjal: dilatasi pelvis & kaliks dengan fokus hiperekoik 8 mm dan bayangan akustik posterior", {
          name: "USG_Ginjal_Kanan.jpg",
          typeLabel: "Citra Sonografi"
        });
      };
    });

    document.getElementById("tutor-file-input").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      closeSheet();
      const reader = new FileReader();
      reader.onload = () => {
        const resultStr = String(reader.result || "");
        const base64 = resultStr.includes(",") ? resultStr.split(",")[1] : "";
        sendTutorPrompt(`Tolong analisis berkas klinis terlampir (${file.name}).`, {
          name: file.name,
          typeLabel: file.type || "Dokumen Klinis",
          mimeType: file.type || "image/jpeg",
          base64
        });
      };
      reader.readAsDataURL(file);
      e.target.value = "";
    });

    document.getElementById("case-selector").addEventListener("change", (e) => {
      runtime.activeCaseIdx = Number(e.target.value);
      renderCaseScreen();
    });

    document.getElementById("btn-toggle-timed").addEventListener("click", (e) => {
      runtime.quizTimed = !runtime.quizTimed;
      e.target.textContent = `Waktu: ${runtime.quizTimed ? "AKTIF" : "BEBAS"}`;
      renderQuiz();
    });

    document.querySelectorAll("#fc-domain-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#fc-domain-chips .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        runtime.fcDomain = chip.dataset.domain;
        runtime.fcIndex = 0;
        runtime.fcFlipped = false;
        renderFlashcards();
      });
    });
    document.getElementById("btn-new-flashcard").addEventListener("click", openNewFlashcardSheet);

    document.querySelectorAll("#profile-library-tabs .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll("#profile-library-tabs .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        runtime.profileLibTab = chip.dataset.lib;
        renderProfileLibrary();
      });
    });

    document.getElementById("btn-edit-profile").addEventListener("click", openEditProfileSheet);
    document.getElementById("btn-sign-out").addEventListener("click", () => {
      store.isAuthenticated = false;
      saveStore();
      showToast("Berhasil keluar akun");
      navigateTo("onboarding");
    });

    document.getElementById("studio-dark-btn").addEventListener("click", () => {
      store.darkMode = !store.darkMode;
      saveStore();
      applyVisualPreferences();
    });
    document.getElementById("profile-dark-toggle").addEventListener("click", () => {
      store.darkMode = !store.darkMode;
      saveStore();
      applyVisualPreferences();
    });
    document.getElementById("profile-font-toggle").addEventListener("click", () => {
      store.largeText = !store.largeText;
      saveStore();
      applyVisualPreferences();
    });
    document.getElementById("profile-reminder-toggle").addEventListener("click", () => {
      store.remindersOn = !store.remindersOn;
      saveStore();
      applyVisualPreferences();
    });
    document.getElementById("profile-exam-toggle").addEventListener("click", () => {
      store.examAlertsOn = !store.examAlertsOn;
      saveStore();
      applyVisualPreferences();
    });
    document.getElementById("studio-layout-btn").addEventListener("click", () => {
      store.desktopWeb = !store.desktopWeb;
      saveStore();
      applyVisualPreferences();
    });
    document.getElementById("row-reset-progress").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      store = createDefaultPersisted();
      store.isAuthenticated = true;
      saveStore();
      applyVisualPreferences();
      renderHomeStats();
      renderModules();
      initTutor(true);
      renderCaseScreen();
      renderQuiz();
      renderFlashcards();
      renderProgress();
      renderProfileView();
      showToast("Progres demo dikembalikan ke awal");
    });

    window.addEventListener("hashchange", () => {
      const h = window.location.hash.replace("#", "");
      if (h && screenNames[h]) navigateTo(h, false);
    });
  }

  /* ------------------------------------------------------------------------
     Inisialisasi Aplikasi
     ------------------------------------------------------------------------ */
  applyVisualPreferences();
  renderHomeStats();
  renderModules();
  initTutor(false);
  renderCaseScreen();
  renderQuiz();
  renderFlashcards();
  renderProgress();
  renderProfileView();
  bindEvents();

  const initialHash = window.location.hash.replace("#", "");
  if (initialHash && screenNames[initialHash]) {
    navigateTo(initialHash, false);
  } else if (store.isAuthenticated) {
    navigateTo("home");
  } else {
    navigateTo("onboarding");
  }
})();

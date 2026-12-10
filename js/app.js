/**
 * NCERT EXAM DESIGNER — Interactive Application Controller
 */
(function (global) {
  "use strict";

  const STORAGE_THEME_KEY = "ncert_studio_theme_v1";
  const STORAGE_SAVED_KEY = "ncert_studio_saved_exams_v1";
  const STORAGE_TEACHER_KEY = "ncert_studio_teacher_v1";
  const STORAGE_AD_STATS_KEY = "ncert_studio_ad_stats_v1";

  const state = {
    theme: "light",
    activeView: "designer",
    teacher: null, // { teacherId, teacherName, schoolName, verifiedAt }
    adStats: {
      impressions: 0,
      clicks: 0,
      revenueInr: 0,
      slotHits: {}
    },
    selectedClass: 10,
    selectedStream: "All",
    selectedBookId: "c10-math",
    selectedChapters: [],
    difficulty: 50, // 10..100 step 10
    totalMarks: 80,
    duration: "3 Hours",
    format: "balanced",
    institution: "Central Model Senior Secondary School",
    examTitle: "Periodic Assessment — NCERT Blueprint",
    showAnswers: false,
    previewShowAnswers: true,
    questions: [],
    // Library view filters
    libClass: "all",
    libEdition: "all",
    libSubject: "all",
    libQuery: "",
    activeModalBookId: null
  };

  // ==================== UTILITIES ====================
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    const container = $("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 180ms ease";
      setTimeout(() => toast.remove(), 200);
    }, 2400);
  }

  function getSelectedBook() {
    return (
      global.NCERT_CATALOG.find(b => b.id === state.selectedBookId) ||
      global.NCERT_CATALOG.find(b => b.classLevel === state.selectedClass) ||
      global.NCERT_CATALOG[0]
    );
  }

  // ==================== MANDATORY SCHOOL ID, MOBILE & GMAIL LOGIN ====================
  const TEACHER_ID_REGEX = /^[A-Za-z0-9][A-Za-z0-9\-\/_]{3,23}$/;
  const MOBILE_REGEX = /^[6-9]\d{9}$/;
  const GMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@gmail\.com$/i;

  function normalizeMobile(raw) {
    let digits = String(raw || "").replace(/[\s\-()]/g, "");
    if (digits.startsWith("+91")) digits = digits.slice(3);
    else if (digits.startsWith("91") && digits.length === 12) digits = digits.slice(2);
    else if (digits.startsWith("0") && digits.length === 11) digits = digits.slice(1);
    return digits;
  }

  function isTeacherSessionValid(t) {
    return Boolean(
      t &&
      TEACHER_ID_REGEX.test(t.teacherId || "") &&
      MOBILE_REGEX.test(t.mobile || "") &&
      GMAIL_REGEX.test(t.gmail || "") &&
      t.teacherName &&
      t.schoolName
    );
  }

  function initTeacherAuth() {
    let stored = null;
    try {
      stored = JSON.parse(localStorage.getItem(STORAGE_TEACHER_KEY) || "null");
    } catch (_) {}

    if (isTeacherSessionValid(stored)) {
      state.teacher = stored;
      state.institution = stored.schoolName;
      if ($("institutionInput")) $("institutionInput").value = stored.schoolName;
    } else {
      state.teacher = null;
    }
    updateTeacherBadge();
    if (!state.teacher) {
      openTeacherModal(true);
    }
  }

  function updateTeacherBadge() {
    const btn = $("teacherBadgeBtn");
    const txt = $("teacherBadgeText");
    if (!btn || !txt) return;
    if (isTeacherSessionValid(state.teacher)) {
      btn.classList.add("verified");
      txt.textContent = `ID: ${state.teacher.teacherId}`;
      btn.title = `Verified: ${state.teacher.teacherName} | ID: ${state.teacher.teacherId} | Mobile: ${state.teacher.mobile} | ${state.teacher.gmail} — Click to edit or sign out`;
    } else {
      btn.classList.remove("verified");
      txt.textContent = "Login Required";
      btn.title = "School Teacher ID, Mobile Number & @gmail.com login required";
    }
  }

  function openTeacherModal(mandatory = false) {
    const modal = $("teacherAuthModal");
    const closeBtn = $("closeTeacherAuthBtn");
    const signOutBtn = $("signOutTeacherBtn");
    const errEl = $("teacherAuthError");
    if (!modal) return;

    errEl.classList.add("hidden");
    errEl.textContent = "";

    const isVerified = isTeacherSessionValid(state.teacher);
    const lockOpen = mandatory || !isVerified;
    modal.dataset.mandatory = String(lockOpen);
    closeBtn.classList.toggle("hidden", lockOpen);
    signOutBtn.classList.toggle("hidden", !isVerified);

    if (isVerified) {
      $("teacherIdInput").value = state.teacher.teacherId;
      $("teacherMobileInput").value = state.teacher.mobile;
      $("teacherGmailInput").value = state.teacher.gmail;
      $("teacherNameInput").value = state.teacher.teacherName;
      $("teacherSchoolInput").value = state.teacher.schoolName;
    } else {
      $("teacherSchoolInput").value = state.institution || "";
    }

    modal.classList.remove("hidden");
    setTimeout(() => $("teacherIdInput").focus(), 40);
  }

  function handleTeacherAuthSubmit(e) {
    e.preventDefault();
    const idVal = $("teacherIdInput").value.trim().toUpperCase();
    const mobileVal = normalizeMobile($("teacherMobileInput").value);
    const gmailVal = $("teacherGmailInput").value.trim().toLowerCase();
    const nameVal = $("teacherNameInput").value.trim();
    const schoolVal = $("teacherSchoolInput").value.trim();
    const errEl = $("teacherAuthError");

    if (!TEACHER_ID_REGEX.test(idVal)) {
      errEl.textContent = "Please enter a valid School Teacher ID (4–24 characters, letters/numbers/-/_// only, e.g. TCH-2026-0412).";
      errEl.classList.remove("hidden");
      $("teacherIdInput").focus();
      return;
    }
    if (!MOBILE_REGEX.test(mobileVal)) {
      errEl.textContent = "Please enter a valid 10-digit Mobile Number (starting with 6–9, e.g. 9876543210).";
      errEl.classList.remove("hidden");
      $("teacherMobileInput").focus();
      return;
    }
    if (!GMAIL_REGEX.test(gmailVal)) {
      errEl.textContent = "A valid @gmail.com email address is mandatory (e.g., ananya.sharma@gmail.com).";
      errEl.classList.remove("hidden");
      $("teacherGmailInput").focus();
      return;
    }
    if (nameVal.length < 2) {
      errEl.textContent = "Please enter the Examiner / Teacher full name.";
      errEl.classList.remove("hidden");
      $("teacherNameInput").focus();
      return;
    }
    if (schoolVal.length < 2) {
      errEl.textContent = "Please enter your School or Institution name.";
      errEl.classList.remove("hidden");
      $("teacherSchoolInput").focus();
      return;
    }

    errEl.classList.add("hidden");
    state.teacher = {
      teacherId: idVal,
      mobile: mobileVal,
      gmail: gmailVal,
      teacherName: nameVal,
      schoolName: schoolVal,
      verifiedAt: new Date().toISOString()
    };
    state.institution = schoolVal;
    $("institutionInput").value = schoolVal;

    try {
      localStorage.setItem(STORAGE_TEACHER_KEY, JSON.stringify(state.teacher));
    } catch (_) {}

    updateTeacherBadge();
    $("teacherAuthModal").classList.add("hidden");
    renderDesignerPaper();
    renderPrintablePreview();
    showToast(`Logged in to NCERT EXAM DESIGNER (${idVal})`);
  }

  function signOutTeacher() {
    state.teacher = null;
    try {
      localStorage.removeItem(STORAGE_TEACHER_KEY);
    } catch (_) {}
    updateTeacherBadge();
    openTeacherModal(true);
    showToast("Signed out — School ID, Mobile & Gmail required to continue");
  }

  function requireTeacherId() {
    if (isTeacherSessionValid(state.teacher)) {
      return true;
    }
    openTeacherModal(true);
    showToast("School ID, Mobile Number & @gmail.com login required");
    return false;
  }

  // ==================== REVENUE ADS (ACTIVE UNTIL EXAM PRINT) ====================
  const AD_CREATIVES = {
    "leaderboard-top": [
      {
        id: "ad_ncert_exemplar",
        sponsor: "NCERT Practice Pro",
        title: "Official-Pattern CBSE & NCERT Question Banks (Classes 1–12)",
        desc: "Boost board exam readiness with curated HOTS, Case-Study, and Assertion–Reason practice sets.",
        cta: "Explore Guides"
      },
      {
        id: "ad_smart_omr",
        sponsor: "EduScan OMR",
        title: "Grade 100+ Student MCQ Answer Sheets in Seconds via Mobile Camera",
        desc: "Zero-hardware optical grading built for Indian CBSE & State-board school teachers.",
        cta: "Try Free Demo"
      }
    ],
    "sidebar-partner": [
      {
        id: "ad_classroom_board",
        sponsor: "TeachMate Suite",
        title: "Interactive Lesson Slides & Lab Simulations for Classes 6–12",
        desc: "Visualise Physics optics, Geometry theorems, and Chemistry reactions in class.",
        cta: "View Plans"
      },
      {
        id: "ad_stationery_hub",
        sponsor: "Vidya Print & Paper",
        title: "Bulk Examination Answer Booklets & School Printing Supplies",
        desc: "GST-invoiced A4 sheets, graph papers, and sealed test booklets delivered to schools.",
        cta: "Get Quote"
      }
    ],
    "pre-print-banner": [
      {
        id: "ad_preprint_top",
        sponsor: "BoardPrep Analytics",
        title: "Track Chapter-Wise Student Weaknesses After Every Unit Test",
        desc: "Ad-supported studio: ads generate platform revenue until printing — your exam paper prints 100% ad-free.",
        cta: "Learn More"
      }
    ],
    "pre-print-sponsor": [
      {
        id: "ad_preprint_modal",
        sponsor: "National EdTech Partner",
        title: "Free NCERT Digital Library & Teacher Assessment Tools",
        desc: "Supported by educational sponsors so every school teacher gets free, unlimited exam printing without ads on paper.",
        cta: "Visit Sponsor"
      }
    ]
  };

  function initAdSystem() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_AD_STATS_KEY) || "null");
      if (saved && typeof saved.impressions === "number") {
        state.adStats = saved;
      }
    } catch (_) {}

    renderAdSlot("leaderboard-top", "adSlotTopInner");
    renderAdSlot("sidebar-partner", "adSlotSidebarInner");
    renderAdSlot("pre-print-banner", "adSlotPreviewInner");
    updateAdRevenueChip();
  }

  function persistAdStats() {
    try {
      localStorage.setItem(STORAGE_AD_STATS_KEY, JSON.stringify(state.adStats));
    } catch (_) {}
  }

  function recordAdImpression(slotName) {
    state.adStats.impressions += 1;
    state.adStats.revenueInr = Number((state.adStats.revenueInr + 0.45).toFixed(2));
    state.adStats.slotHits[slotName] = (state.adStats.slotHits[slotName] || 0) + 1;
    persistAdStats();
    updateAdRevenueChip();
  }

  function recordAdClick(slotName, sponsorName) {
    state.adStats.clicks += 1;
    state.adStats.revenueInr = Number((state.adStats.revenueInr + 4.5).toFixed(2));
    persistAdStats();
    updateAdRevenueChip();
    showToast(`Sponsored partner: ${sponsorName}`);
  }

  function shareAppLink() {
    const shareData = {
      title: "NCERT EXAM DESIGNER (Class 1–12)",
      text: "Design and print CBSE/NCERT exam papers from Class 1 to 12 with 10%–100% difficulty calibration.",
      url: global.location.href
    };
    if (navigator.share) {
      navigator.share(shareData).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(global.location.href)
        .then(() => showToast("Link copied — share NCERT EXAM DESIGNER with fellow teachers!"))
        .catch(() => showToast("Share URL: " + global.location.href));
    } else {
      showToast("Share URL: " + global.location.href);
    }
  }

  function updateAdRevenueChip() {
    const el = $("adRevenueChipText");
    if (el) {
      el.textContent = `₹${state.adStats.revenueInr.toFixed(2)}`;
    }
    const chip = $("adRevenueChip");
    if (chip) {
      chip.title = `Ad Revenue: ₹${state.adStats.revenueInr.toFixed(2)} (${state.adStats.impressions} impressions, ${state.adStats.clicks} clicks) • Active until exam print`;
    }
  }

  function renderAdSlot(slotName, containerId) {
    const container = $(containerId);
    if (!container) return;
    const list = AD_CREATIVES[slotName] || AD_CREATIVES["leaderboard-top"];
    const creative = list[(state.adStats.impressions + slotName.length) % list.length];

    container.innerHTML = `
      <div>
        <div class="ad-meta-row">
          <span class="ad-sponsored-pill">Ad • Sponsored</span>
          <span class="ad-slot-tag">${escapeHtml(creative.sponsor)} • Hidden on Exam Print</span>
        </div>
        <h4 class="ad-title">${escapeHtml(creative.title)}</h4>
        <p class="ad-desc">${escapeHtml(creative.desc)}</p>
      </div>
      <div class="ad-actions">
        <button type="button" class="ad-cta-btn" data-ad-click="${escapeHtml(slotName)}" data-ad-sponsor="${escapeHtml(creative.sponsor)}">${escapeHtml(creative.cta)} ↗</button>
      </div>
    `;

    const btn = container.querySelector("button[data-ad-click]");
    if (btn) {
      btn.addEventListener("click", () => recordAdClick(slotName, creative.sponsor));
    }
    recordAdImpression(slotName);
  }

  function openAdRevenueModal() {
    const body = $("adRevenueBody");
    const hits = state.adStats.slotHits || {};
    body.innerHTML = `
      <div class="rev-stats-grid">
        <div class="rev-stat-card">
          <span class="rev-stat-val">₹${state.adStats.revenueInr.toFixed(2)}</span>
          <span class="rev-stat-lbl">Est. Revenue (Until Print)</span>
        </div>
        <div class="rev-stat-card">
          <span class="rev-stat-val">${state.adStats.impressions}</span>
          <span class="rev-stat-lbl">Ad Impressions</span>
        </div>
        <div class="rev-stat-card">
          <span class="rev-stat-val">${state.adStats.clicks}</span>
          <span class="rev-stat-lbl">Sponsored Clicks</span>
        </div>
      </div>
      <p class="card-subtitle" style="margin-bottom:12px;">
        <strong>Print Policy:</strong> Ads run across the Exam Designer, NCERT Library, and Pre-Print screens to generate revenue. Once you print or export the question paper, <strong>0 ads</strong> are included on the printed sheet (enforced by <code>@media print</code> &amp; <code>.no-print</code>).
      </p>
      <div class="saved-paper-row"><span>Top Leaderboard Unit</span><strong>${hits["leaderboard-top"] || 0} views</strong></div>
      <div class="saved-paper-row"><span>Designer Sidebar Partner</span><strong>${hits["sidebar-partner"] || 0} views</strong></div>
      <div class="saved-paper-row"><span>Pre-Print Preview Banner</span><strong>${hits["pre-print-banner"] || 0} views</strong></div>
      <div class="saved-paper-row"><span>Pre-Print Sponsor Dialog</span><strong>${hits["pre-print-sponsor"] || 0} views</strong></div>
    `;
    $("adRevenueModal").classList.remove("hidden");
  }

  function openPrePrintSponsorModal() {
    if (!requireTeacherId()) return;
    renderAdSlot("pre-print-sponsor", "adSlotPrePrintInner");
    $("prePrintTeacherConfirm").textContent = `${state.teacher.teacherId} (${state.teacher.teacherName} • ${state.teacher.gmail})`;
    $("prePrintAdModal").classList.remove("hidden");
  }

  // ==================== THEME (LIGHT / DARK MODE) ====================
  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem(STORAGE_THEME_KEY);
    } catch (_) {}

    if (saved === "dark" || saved === "light") {
      applyTheme(saved, false);
    } else {
      // Default to Google's clean Light UI; user switches cleanly via toggle button
      applyTheme("light", false);
    }
  }

  function applyTheme(theme, persist = true) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = $("themeToggleBtn");
    const label = $("themeToggleLabel");
    if (btn && label) {
      const isDark = state.theme === "dark";
      btn.setAttribute("aria-pressed", String(isDark));
      label.textContent = isDark ? "Light Mode" : "Dark Mode";
      btn.title = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
    }
    if (persist) {
      try {
        localStorage.setItem(STORAGE_THEME_KEY, state.theme);
      } catch (_) {}
    }
    // Re-sync difficulty accent tokens for active theme
    updateDifficultyAccentTokens(state.difficulty);
  }

  function toggleTheme() {
    applyTheme(state.theme === "dark" ? "light" : "dark", true);
  }

  // ==================== DIFFICULTY CURSOR (10% TO 100%, STEP 10) ====================
  function updateDifficultyAccentTokens(val) {
    const profile = global.ExamEngine.getDifficultyProfile(val);
    const isDark = state.theme === "dark";
    const rootStyle = document.documentElement.style;

    const palettes = {
      low: isDark
        ? { c: "#81c995", bg: "rgba(129, 201, 149, 0.18)", t: "#81c995" }
        : { c: "#1e8e3e", bg: "#e6f4ea", t: "#137333" },
      mid: isDark
        ? { c: "#8ab4f8", bg: "rgba(138, 180, 248, 0.18)", t: "#8ab4f8" }
        : { c: "#1a73e8", bg: "#e8f0fe", t: "#174ea6" },
      high: isDark
        ? { c: "#fdd663", bg: "rgba(253, 214, 99, 0.18)", t: "#fdd663" }
        : { c: "#e37400", bg: "#fef7e0", t: "#b06000" },
      max: isDark
        ? { c: "#f28b82", bg: "rgba(242, 139, 130, 0.18)", t: "#f28b82" }
        : { c: "#d93025", bg: "#fce8e6", t: "#c5221f" }
    };

    const p = palettes[profile.tier];
    rootStyle.setProperty("--diff-color", p.c);
    rootStyle.setProperty("--diff-bg", p.bg);
    rootStyle.setProperty("--diff-text", p.t);
  }

  function setDifficulty(val, regeneratePaper = false) {
    const snapped = Math.min(100, Math.max(10, Math.round(Number(val) / 10) * 10 || 50));
    state.difficulty = snapped;
    const profile = global.ExamEngine.getDifficultyProfile(snapped);

    const slider = $("difficultySlider");
    if (slider) slider.value = String(snapped);

    // Fill width proportional from 10 (0%) to 100 (100%)
    const ratio = (snapped - 10) / 90;
    const fillEl = $("sliderTrackFill");
    if (fillEl) fillEl.style.width = `calc((100% - 16px) * ${ratio})`;

    $("difficultyPercentText").textContent = `${snapped}%`;
    $("difficultyLabelText").textContent = profile.label;
    $("difficultyBadge").setAttribute("data-tier", profile.tier);
    $("difficultyDescription").textContent = profile.description;

    $("mixEasyBar").style.width = `${profile.mix.easy}%`;
    $("mixMedBar").style.width = `${profile.mix.med}%`;
    $("mixHardBar").style.width = `${profile.mix.hard}%`;

    $("mixEasyPct").textContent = `${profile.mix.easy}%`;
    $("mixMedPct").textContent = `${profile.mix.med}%`;
    $("mixHardPct").textContent = `${profile.mix.hard}%`;

    document.querySelectorAll("#sliderTicks .tick-btn").forEach(btn => {
      btn.classList.toggle("active", Number(btn.dataset.val) === snapped);
    });

    updateDifficultyAccentTokens(snapped);
    updateContextSummary();

    if (regeneratePaper) {
      if (state.selectedChapters.length === 0) {
        showToast("Select at least 1 chapter (or click All) to generate questions.");
      } else {
        buildExamFromState();
      }
    }
  }

  // ==================== CLASS 1–12 & BOOK SELECTION ====================
  function renderClassPills() {
    const grid = $("classPillsGrid");
    grid.innerHTML = "";
    for (let c = 1; c <= 12; c++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `class-pill-btn${state.selectedClass === c ? " active" : ""}`;
      btn.textContent = `Cl ${c}`;
      btn.title = `Class ${c}`;
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(state.selectedClass === c));
      btn.addEventListener("click", () => selectClass(c));
      grid.appendChild(btn);
    }
  }

  function selectClass(cls) {
    state.selectedClass = cls;
    state.selectedStream = "All";
    state.questions = []; // Prevent questions from prior class leaking into new class
    $("selectedClassBadge").textContent = `Class ${cls}`;
    renderClassPills();
    renderStreamFilter();
    populateBooksDropdown();
    buildExamFromState();
  }

  function renderStreamFilter() {
    const group = $("streamFilterGroup");
    const row = $("streamFilterRow");
    if (state.selectedClass < 11) {
      group.classList.add("hidden");
      return;
    }
    group.classList.remove("hidden");
    const streams = ["All", "Science", "Commerce", "Humanities", "Languages"];
    row.innerHTML = "";
    streams.forEach(st => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `seg-btn${state.selectedStream === st ? " active" : ""}`;
      btn.textContent = st;
      btn.addEventListener("click", () => {
        state.selectedStream = st;
        renderStreamFilter();
        populateBooksDropdown();
        buildExamFromState();
      });
      row.appendChild(btn);
    });
  }

  function getBooksForCurrentClass() {
    return global.NCERT_CATALOG.filter(b => {
      if (b.classLevel !== state.selectedClass) return false;
      if (state.selectedClass >= 11 && state.selectedStream !== "All") {
        return b.stream === state.selectedStream;
      }
      return true;
    });
  }

  function populateBooksDropdown(preferredBookId = null) {
    const books = getBooksForCurrentClass();
    const sel = $("bookSelect");
    sel.innerHTML = "";

    books.forEach(b => {
      const opt = document.createElement("option");
      opt.value = b.id;
      const cleanTitle = b.title
        .replace(/\s*\(Class\s*\d+[^)]*\)/gi, "")
        .replace(/\s*NCERT$/i, "")
        .trim();
      opt.textContent = cleanTitle.toLowerCase().startsWith(b.subject.toLowerCase())
        ? cleanTitle
        : `${b.subject} — ${cleanTitle}`;
      sel.appendChild(opt);
    });

    if (preferredBookId && books.some(b => b.id === preferredBookId)) {
      state.selectedBookId = preferredBookId;
    } else if (!books.some(b => b.id === state.selectedBookId)) {
      state.selectedBookId = books[0] ? books[0].id : global.NCERT_CATALOG[0].id;
    }

    sel.value = state.selectedBookId;
    onBookChanged();
  }

  function onBookChanged(customChapters = null) {
    const book = getSelectedBook();
    const badge = $("bookEditionBadge");
    badge.textContent = book.edition === "NEP" ? "New NEP / NCF" : "Classic NCERT";
    badge.className = `edition-pill${book.edition === "NEP" ? " nep" : ""}`;

    $("bookMetaStrip").textContent = `${book.stream} Stage • ${book.chapters.length} chapters • ${book.description}`;

    if (customChapters && customChapters.length > 0) {
      state.selectedChapters = customChapters.slice();
    } else {
      state.selectedChapters = book.chapters.slice(0, Math.min(5, book.chapters.length));
    }

    renderChaptersChecklist(book);
    updateContextSummary();
  }

  function renderChaptersChecklist(book) {
    const container = $("chaptersChecklist");
    container.innerHTML = "";
    book.chapters.forEach((ch, idx) => {
      const label = document.createElement("label");
      label.className = "chapter-check-item";
      const checked = state.selectedChapters.includes(ch);

      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = checked;
      cb.addEventListener("change", () => {
        if (cb.checked) {
          if (!state.selectedChapters.includes(ch)) state.selectedChapters.push(ch);
        } else {
          state.selectedChapters = state.selectedChapters.filter(x => x !== ch);
        }
        $("selectedChaptersCount").textContent = String(state.selectedChapters.length);
      });

      const num = document.createElement("span");
      num.className = "chapter-num";
      num.textContent = `${idx + 1}.`;

      const txt = document.createElement("span");
      txt.textContent = ch;

      label.appendChild(cb);
      label.appendChild(num);
      label.appendChild(txt);
      container.appendChild(label);
    });
    $("selectedChaptersCount").textContent = String(state.selectedChapters.length);
  }

  function updateContextSummary() {
    const book = getSelectedBook();
    const el = $("activeContextSummary");
    if (el && book) {
      el.textContent = `Class ${book.classLevel} • ${book.subject} (${book.title}) • Difficulty: ${state.difficulty}%`;
    }
  }

  // ==================== EXAM GENERATION & RENDERING ====================
  function buildExamFromState() {
    const book = getSelectedBook();
    if (!book) return;
    state.questions = global.ExamEngine.generateExamPaper({
      book,
      selectedChapters: state.selectedChapters,
      difficulty: state.difficulty,
      totalMarks: state.totalMarks,
      format: state.format,
      existingQuestions: state.questions
    });
    renderDesignerPaper();
    renderPrintablePreview();
  }

  function renderDesignerPaper() {
    const book = getSelectedBook();
    const totalQ = state.questions.length;
    const totalMarks = state.questions.reduce((s, q) => s + Number(q.marks || 0), 0);

    $("statQuestions").textContent = String(totalQ);
    $("statMarks").textContent = String(totalMarks);
    $("statDifficulty").textContent = `${state.difficulty}%`;

    // Render clean Exam Paper Header Preview (no difficulty or teacher ID printed on paper)
    $("paperHeaderPreview").innerHTML = `
      <h2 class="paper-school">${escapeHtml(state.institution)}</h2>
      <div class="paper-exam-title">${escapeHtml(state.examTitle)}</div>
      <div class="paper-meta-bar">
        <span>Class: ${book.classLevel}</span>
        <span>Subject: ${escapeHtml(book.subject)} (${escapeHtml(book.title)})</span>
        <span>Time Allowed: ${escapeHtml(state.duration)}</span>
        <span>Max Marks: ${totalMarks}</span>
      </div>
      <div class="paper-instructions">
        <strong>General Instructions:</strong>
        <ul>
          <li>All questions are compulsory unless internal choice is indicated.</li>
          <li>Read each question carefully before answering and write answers neatly.</li>
          <li>Draw neat labelled diagrams wherever applicable.</li>
        </ul>
      </div>
    `;

    const listEl = $("designerQuestionsList");
    if (totalQ === 0) {
      listEl.innerHTML = `
        <div class="empty-paper-state">
          <p>No questions in the current paper. Click <strong>Generate Exam Paper</strong> or <strong>Add Custom Question</strong>.</p>
        </div>`;
      return;
    }

    listEl.innerHTML = "";
    let currentSection = null;

    state.questions.forEach((q, idx) => {
      if (q.section !== currentSection) {
        currentSection = q.section;
        const secBanner = document.createElement("div");
        secBanner.className = "section-banner";
        const secMarks = state.questions
          .filter(item => item.section === currentSection)
          .reduce((acc, item) => acc + Number(item.marks || 0), 0);
        secBanner.innerHTML = `
          <h3>${escapeHtml(currentSection)}</h3>
          <span>${secMarks} Marks</span>
        `;
        listEl.appendChild(secBanner);
      }

      const diffTierClass = q.diff <= 30 ? "diff-low" : q.diff <= 60 ? "diff-mid" : q.diff <= 80 ? "diff-high" : "diff-max";
      const card = document.createElement("div");
      card.className = "question-item";

      let optionsHtml = "";
      if (q.options && q.options.length > 0) {
        const labels = ["A", "B", "C", "D"];
        optionsHtml = `<div class="q-options-grid">` +
          q.options.map((opt, oIdx) => `<div class="q-option">(${labels[oIdx] || oIdx + 1}) ${escapeHtml(opt)}</div>`).join("") +
          `</div>`;
      }

      const answerHtml = state.showAnswers
        ? `<div class="q-answer-box"><strong>Answer / Marking Key:</strong> ${escapeHtml(q.answer || "Refer NCERT textbook.")}</div>`
        : "";

      card.innerHTML = `
        <div class="q-top-row">
          <div class="q-main">
            <div class="q-badges">
              <span class="q-num">Q${idx + 1}.</span>
              <span class="q-chip">${escapeHtml(q.type)}</span>
              <span class="q-chip ${diffTierClass}">${q.diff}% Diff</span>
              <span class="q-chip">${escapeHtml(q.chapter)}</span>
            </div>
            <p class="q-prompt">${escapeHtml(q.prompt)}</p>
            ${optionsHtml}
            ${answerHtml}
          </div>
          <div class="q-controls no-print">
            <span class="q-marks-badge">[${q.marks}m]</span>
            <button type="button" class="icon-btn ${q.locked ? "locked" : ""}" data-action="lock" data-idx="${idx}" title="${q.locked ? "Unlock question (will refresh on regenerate)" : "Lock question (keep when difficulty changes)"}">
              <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="${q.locked ? "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" : "M12 17c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6-9h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6h1.9c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm0 12H6V10h12v10z"}"/></svg>
            </button>
            <button type="button" class="icon-btn" data-action="regen" data-idx="${idx}" title="Regenerate this question">
              <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M17.65 6.35A7.958 7.958 0 0 0 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08A5.99 5.99 0 0 1 12 18c-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>
            </button>
            <button type="button" class="icon-btn" data-action="edit" data-idx="${idx}" title="Edit question">
              <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
            </button>
            <button type="button" class="icon-btn" data-action="up" data-idx="${idx}" title="Move up">
              <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg>
            </button>
            <button type="button" class="icon-btn" data-action="down" data-idx="${idx}" title="Move down">
              <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg>
            </button>
            <button type="button" class="icon-btn" data-action="delete" data-idx="${idx}" title="Delete question">
              <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
            </button>
          </div>
        </div>
      `;

      listEl.appendChild(card);
    });
  }

  function handleQuestionCardAction(e) {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const idx = Number(btn.dataset.idx);
    const q = state.questions[idx];
    if (!q) return;

    if (action === "lock") {
      q.locked = !q.locked;
      renderDesignerPaper();
      showToast(q.locked ? "Question locked" : "Question unlocked");
    } else if (action === "regen") {
      const book = getSelectedBook();
      state.questions[idx] = global.ExamEngine.regenerateSingleQuestion(book, q, state.difficulty);
      renderDesignerPaper();
      renderPrintablePreview();
      showToast("Question regenerated");
    } else if (action === "edit") {
      openQuestionModal(q);
    } else if (action === "up" && idx > 0) {
      [state.questions[idx - 1], state.questions[idx]] = [state.questions[idx], state.questions[idx - 1]];
      renderDesignerPaper();
      renderPrintablePreview();
    } else if (action === "down" && idx < state.questions.length - 1) {
      [state.questions[idx + 1], state.questions[idx]] = [state.questions[idx], state.questions[idx + 1]];
      renderDesignerPaper();
      renderPrintablePreview();
    } else if (action === "delete") {
      state.questions.splice(idx, 1);
      renderDesignerPaper();
      renderPrintablePreview();
      showToast("Question removed");
    }
  }

  // ==================== ADD / EDIT QUESTION MODAL ====================
  function openQuestionModal(existingQ = null) {
    const modal = $("questionModal");
    const book = getSelectedBook();
    $("questionModalTitle").textContent = existingQ ? "Edit Question" : "Add Custom Question";
    $("editQuestionId").value = existingQ ? existingQ.id : "";
    $("qTypeInput").value = existingQ ? existingQ.type : "SA";
    $("qMarksInput").value = existingQ ? existingQ.marks : 3;
    $("qDiffInput").value = existingQ ? String(existingQ.diff) : String(state.difficulty);
    $("qChapterInput").value = existingQ ? existingQ.chapter : (state.selectedChapters[0] || book.chapters[0]);
    $("qPromptInput").value = existingQ ? existingQ.prompt : "";
    $("qOptionsInput").value = existingQ && existingQ.options ? existingQ.options.join("\n") : "";
    $("qAnswerInput").value = existingQ ? existingQ.answer || "" : "";

    toggleOptionsField();
    modal.classList.remove("hidden");
  }

  function toggleOptionsField() {
    const isMcq = $("qTypeInput").value === "MCQ";
    $("qOptionsGroup").classList.toggle("hidden", !isMcq);
  }

  function saveQuestionFromModal(e) {
    e.preventDefault();
    const editId = $("editQuestionId").value;
    const type = $("qTypeInput").value;
    const marks = Math.max(1, Number($("qMarksInput").value) || 1);
    const diff = Number($("qDiffInput").value) || state.difficulty;
    const chapter = $("qChapterInput").value.trim() || "General";
    const prompt = $("qPromptInput").value.trim();
    const answer = $("qAnswerInput").value.trim();
    const options = type === "MCQ"
      ? $("qOptionsInput").value.split("\n").map(s => s.trim()).filter(Boolean)
      : null;

    const sectionNames = {
      MCQ: "Section A — Multiple Choice & Assertion-Reason",
      VSA: "Section B — Very Short Answer",
      SA: "Section C — Short Answer",
      LA: "Section D — Long Answer",
      CASE: "Section E — Case-Based / Source-Based"
    };

    if (editId) {
      const target = state.questions.find(q => q.id === editId);
      if (target) {
        target.type = type;
        target.section = sectionNames[type] || target.section;
        target.marks = marks;
        target.diff = diff;
        target.chapter = chapter;
        target.prompt = prompt;
        target.options = options;
        target.answer = answer;
        target.locked = true;
      }
      showToast("Question updated and locked");
    } else {
      state.questions.push({
        id: "q_custom_" + Date.now(),
        section: sectionNames[type] || "Section C — Short Answer",
        type,
        marks,
        diff,
        chapter,
        prompt,
        options,
        answer,
        locked: true
      });
      showToast("Custom question added");
    }

    $("questionModal").classList.add("hidden");
    renderDesignerPaper();
    renderPrintablePreview();
  }

  // ==================== LIBRARY VIEW (ALL NCERT CLASS 1–12) ====================
  function initLibraryFilters() {
    const clsContainer = $("libraryClassFilter");
    clsContainer.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "filter-pill active";
    allBtn.textContent = "All (1–12)";
    allBtn.addEventListener("click", () => {
      state.libClass = "all";
      updateLibraryFilterActiveState();
      renderLibraryBooks();
    });
    clsContainer.appendChild(allBtn);

    for (let c = 1; c <= 12; c++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill";
      btn.dataset.cls = String(c);
      btn.textContent = `Class ${c}`;
      btn.addEventListener("click", () => {
        state.libClass = c;
        updateLibraryFilterActiveState();
        renderLibraryBooks();
      });
      clsContainer.appendChild(btn);
    }

    // Subject dropdown
    const subjects = Array.from(new Set(global.NCERT_CATALOG.map(b => b.subject))).sort();
    const subjSelect = $("librarySubjectFilter");
    subjects.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s;
      opt.textContent = s;
      subjSelect.appendChild(opt);
    });
    subjSelect.addEventListener("change", () => {
      state.libSubject = subjSelect.value;
      renderLibraryBooks();
    });

    document.querySelectorAll("#libraryEditionFilter .filter-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        state.libEdition = btn.dataset.edition;
        document.querySelectorAll("#libraryEditionFilter .filter-pill").forEach(b =>
          b.classList.toggle("active", b.dataset.edition === state.libEdition)
        );
        renderLibraryBooks();
      });
    });
  }

  function updateLibraryFilterActiveState() {
    document.querySelectorAll("#libraryClassFilter .filter-pill").forEach(btn => {
      if (!btn.dataset.cls) {
        btn.classList.toggle("active", state.libClass === "all");
      } else {
        btn.classList.toggle("active", Number(btn.dataset.cls) === state.libClass);
      }
    });
  }

  function renderLibraryBooks() {
    const grid = $("libraryBooksGrid");
    const q = state.libQuery;
    const filtered = global.NCERT_CATALOG.filter(b => {
      if (state.libClass !== "all" && b.classLevel !== state.libClass) return false;
      if (state.libEdition !== "all" && b.edition !== state.libEdition) return false;
      if (state.libSubject !== "all" && b.subject !== state.libSubject) return false;
      if (q) {
        const hit =
          b.title.toLowerCase().includes(q) ||
          b.subject.toLowerCase().includes(q) ||
          (`class ${b.classLevel}`).includes(q) ||
          b.chapters.some(ch => ch.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });

    $("libraryCountBadge").textContent = `${filtered.length} NCERT ${filtered.length === 1 ? "Book" : "Books"}`;
    grid.innerHTML = "";

    if (filtered.length === 0) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;padding:36px;">No NCERT textbooks match those filters.</div>`;
      return;
    }

    filtered.forEach(book => {
      const card = document.createElement("article");
      card.className = "book-card";
      const previewChaps = book.chapters.slice(0, 4).join(" • ") +
        (book.chapters.length > 4 ? ` • +${book.chapters.length - 4} more` : "");

      card.innerHTML = `
        <div>
          <div class="book-card-top">
            <span class="pill-tag">Class ${book.classLevel} • ${escapeHtml(book.stream)}</span>
            <span class="edition-pill ${book.edition === "NEP" ? "nep" : ""}">${book.edition === "NEP" ? "New NEP" : "Classic"}</span>
          </div>
          <h3 class="book-card-title">${escapeHtml(book.title)}</h3>
          <div class="book-card-subject">${escapeHtml(book.subject)} • ${book.chapters.length} Chapters</div>
          <p class="book-card-chapters">${escapeHtml(previewChaps)}</p>
        </div>
        <div class="book-card-actions">
          <button type="button" class="btn-outline-google" data-book-chapters="${book.id}">View Chapters</button>
          <button type="button" class="btn-primary-google" data-book-design="${book.id}">Design Exam</button>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function openBookDetailModal(bookId) {
    const book = global.NCERT_CATALOG.find(b => b.id === bookId);
    if (!book) return;
    state.activeModalBookId = bookId;
    $("bookDetailMeta").textContent = `Class ${book.classLevel} • ${book.subject} • ${book.edition === "NEP" ? "New NEP / NCF" : "Classic NCERT"}`;
    $("bookDetailTitle").textContent = book.title;
    $("bookDetailDesc").textContent = book.description;

    const ol = $("bookDetailChapters");
    ol.innerHTML = "";
    book.chapters.forEach(ch => {
      const li = document.createElement("li");
      li.textContent = ch;
      ol.appendChild(li);
    });
    $("bookDetailModal").classList.remove("hidden");
  }

  function loadBookIntoDesigner(bookId, specificChapter = null) {
    if (!requireTeacherId()) return;
    const book = global.NCERT_CATALOG.find(b => b.id === bookId);
    if (!book) return;

    state.selectedClass = book.classLevel;
    state.selectedStream = book.classLevel >= 11 ? "All" : book.stream;
    state.questions = []; // Reset questions when switching textbook so old subject items don't bleed across
    $("selectedClassBadge").textContent = `Class ${book.classLevel}`;

    renderClassPills();
    renderStreamFilter();
    populateBooksDropdown(book.id);

    if (specificChapter) {
      state.selectedChapters = [specificChapter];
      renderChaptersChecklist(book);
    }

    buildExamFromState();
    switchView("designer");
    showToast(`Loaded ${book.title} (Class ${book.classLevel})`);
  }

  // ==================== GOOGLE-STYLE GLOBAL SEARCH ====================
  function handleSearchInput() {
    const query = $("globalSearchInput").value.trim().toLowerCase();
    state.libQuery = query;
    if (state.activeView === "library") {
      renderLibraryBooks();
    }
    const clearBtn = $("clearSearchBtn");
    const dropdown = $("searchDropdown");
    clearBtn.classList.toggle("hidden", query.length === 0);

    if (query.length < 1) {
      dropdown.classList.add("hidden");
      dropdown.innerHTML = "";
      return;
    }

    const hits = [];
    for (const book of global.NCERT_CATALOG) {
      const classMatch = (`class ${book.classLevel}`).includes(query) || String(book.classLevel) === query;
      const bookMatch =
        book.title.toLowerCase().includes(query) ||
        book.subject.toLowerCase().includes(query) ||
        book.stream.toLowerCase().includes(query);

      if (classMatch || bookMatch) {
        hits.push({
          kind: "book",
          book,
          label: `${book.title} (Class ${book.classLevel})`,
          sub: `${book.subject} • ${book.edition} • ${book.chapters.length} chapters`
        });
      }

      for (const ch of book.chapters) {
        if (ch.toLowerCase().includes(query)) {
          hits.push({
            kind: "chapter",
            book,
            chapter: ch,
            label: ch,
            sub: `Chapter in Class ${book.classLevel} • ${book.title}`
          });
        }
      }
      if (hits.length >= 16) break;
    }

    dropdown.innerHTML = "";
    if (hits.length === 0) {
      dropdown.innerHTML = `<div class="search-empty">No NCERT books or chapters found for "${escapeHtml(query)}".</div>`;
    } else {
      hits.slice(0, 12).forEach(hit => {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "search-result-item";
        item.innerHTML = `
          <div>
            <div class="search-result-title">${escapeHtml(hit.label)}</div>
            <div class="search-result-sub">${escapeHtml(hit.sub)}</div>
          </div>
          <span class="pill-tag">${hit.kind === "book" ? "Book" : "Chapter"}</span>
        `;
        item.addEventListener("click", () => {
          dropdown.classList.add("hidden");
          loadBookIntoDesigner(hit.book.id, hit.chapter || null);
        });
        dropdown.appendChild(item);
      });
    }
    dropdown.classList.remove("hidden");
  }

  // ==================== PRINTABLE A4 PREVIEW & EXPORTS ====================
  function renderPrintablePreview() {
    const book = getSelectedBook();
    const totalMarks = state.questions.reduce((s, q) => s + Number(q.marks || 0), 0);
    const sheet = $("printablePaperSheet");

    let html = `
      <div class="a4-header">
        <h1>${escapeHtml(state.institution)}</h1>
        <h2>${escapeHtml(state.examTitle)}</h2>
        <div class="a4-meta-row">
          <span>Class: ${book.classLevel}</span>
          <span>Subject: ${escapeHtml(book.subject)} (${escapeHtml(book.title)})</span>
          <span>Time: ${escapeHtml(state.duration)}</span>
          <span>Max. Marks: ${totalMarks}</span>
        </div>
      </div>
      <div class="a4-instructions">
        <strong>General Instructions:</strong>
        <ul>
          <li>Please check that this question paper contains ${state.questions.length} printed questions.</li>
          <li>Read each question carefully before answering and write answers neatly.</li>
          <li>All questions are compulsory. Marks are indicated against each question.</li>
        </ul>
      </div>
    `;

    let currentSec = null;
    const labels = ["A", "B", "C", "D"];

    state.questions.forEach((q, idx) => {
      if (q.section !== currentSec) {
        currentSec = q.section;
        const secMarks = state.questions
          .filter(x => x.section === currentSec)
          .reduce((a, x) => a + Number(x.marks || 0), 0);
        html += `<div class="a4-section-title"><span>${escapeHtml(currentSec)}</span><span>[${secMarks} Marks]</span></div>`;
      }

      let opts = "";
      if (q.options && q.options.length > 0) {
        opts = `<div class="a4-q-opts">` +
          q.options.map((o, i) => `<div>(${labels[i] || i + 1}) ${escapeHtml(o)}</div>`).join("") +
          `</div>`;
      }

      html += `
        <div class="a4-q">
          <div class="a4-q-head">
            <div><strong>Q${idx + 1}.</strong> ${escapeHtml(q.prompt).replace(/\n/g, "<br>")}</div>
            <div class="a4-q-marks">[${q.marks}]</div>
          </div>
          ${opts}
        </div>
      `;
    });

    if (state.previewShowAnswers) {
      html += `<div class="a4-answer-section">
        <h3>Marking Scheme &amp; Answer Key (For Examiner Use)</h3>`;
      state.questions.forEach((q, idx) => {
        html += `<div class="a4-answer-item"><strong>Q${idx + 1} (${q.marks}m • ${escapeHtml(q.chapter)}):</strong> ${escapeHtml(q.answer || "Evaluate based on NCERT standard rubric.").replace(/\n/g, "<br>")}</div>`;
      });
      html += `</div>`;
    }

    sheet.innerHTML = html;
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  }

  function exportMarkdown() {
    if (!requireTeacherId()) return;
    const book = getSelectedBook();
    const totalMarks = state.questions.reduce((s, q) => s + Number(q.marks || 0), 0);
    let md = `# ${state.institution}\n## ${state.examTitle}\n\n`;
    md += `**Class:** ${book.classLevel} | **Subject:** ${book.subject} (${book.title}) | **Time:** ${state.duration} | **Max Marks:** ${totalMarks}\n\n---\n\n`;
    let sec = null;
    const labels = ["A", "B", "C", "D"];
    state.questions.forEach((q, i) => {
      if (q.section !== sec) {
        sec = q.section;
        md += `### ${sec}\n\n`;
      }
      md += `**Q${i + 1}.** ${q.prompt} **[${q.marks} Marks]**\n`;
      if (q.options && q.options.length) {
        q.options.forEach((o, j) => { md += `- (${labels[j] || j + 1}) ${o}\n`; });
      }
      md += `\n`;
    });
    if (state.previewShowAnswers) {
      md += `---\n### Answer Key & Marking Scheme\n\n`;
      state.questions.forEach((q, i) => {
        md += `- **Q${i + 1}:** ${q.answer}\n`;
      });
    }
    downloadFile(`NCERT-Class${book.classLevel}-${book.subject.replace(/\s+/g, "_")}.md`, md, "text/markdown");
    showToast("Exported Markdown (.md)");
  }

  function exportDoc() {
    if (!requireTeacherId()) return;
    const book = getSelectedBook();
    const sheetHtml = $("printablePaperSheet").innerHTML;
    const docHtml = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${escapeHtml(state.examTitle)}</title><style>body{font-family:Calibri,Arial,sans-serif;line-height:1.45;padding:24px;}h1,h2{text-align:center;margin:4px 0;}.a4-meta-row{display:flex;justify-content:space-between;border-top:1px solid #444;border-bottom:1px solid #444;padding:6px 0;font-weight:bold;margin-bottom:12px;}.a4-section-title{font-weight:bold;margin-top:16px;border-bottom:1px solid #888;}.a4-q{margin:10px 0;}.a4-q-head{display:flex;justify-content:space-between;}</style></head><body>${sheetHtml}</body></html>`;
    downloadFile(`NCERT-Class${book.classLevel}-${book.subject.replace(/\s+/g, "_")}.doc`, docHtml, "application/msword");
    showToast("Exported Word document (.doc)");
  }

  function exportJson() {
    if (!requireTeacherId()) return;
    const book = getSelectedBook();
    const payload = {
      appName: "NCERT EXAM DESIGNER",
      institution: state.institution,
      examTitle: state.examTitle,
      teacherId: state.teacher.teacherId,
      teacherName: state.teacher.teacherName,
      mobile: state.teacher.mobile,
      gmail: state.teacher.gmail,
      classLevel: book.classLevel,
      book: { id: book.id, title: book.title, subject: book.subject },
      difficultyPercent: state.difficulty,
      duration: state.duration,
      questions: state.questions
    };
    downloadFile(`NCERT-Class${book.classLevel}-${book.subject.replace(/\s+/g, "_")}.json`, JSON.stringify(payload, null, 2), "application/json");
    showToast("Exported JSON");
  }

  // ==================== SAVED EXAMS (LOCAL STORAGE) ====================
  function getSavedExams() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_SAVED_KEY) || "[]");
    } catch (_) {
      return [];
    }
  }

  function updateSavedCountBadge() {
    $("savedCountBadge").textContent = String(getSavedExams().length);
  }

  function saveCurrentExam() {
    if (!requireTeacherId()) return;
    const book = getSelectedBook();
    const saved = getSavedExams();
    const totalMarks = state.questions.reduce((s, q) => s + Number(q.marks || 0), 0);
    saved.unshift({
      id: "exam_" + Date.now(),
      savedAt: new Date().toLocaleString(),
      teacherId: state.teacher.teacherId,
      teacherName: state.teacher.teacherName,
      mobile: state.teacher.mobile,
      gmail: state.teacher.gmail,
      institution: state.institution,
      examTitle: state.examTitle,
      classLevel: book.classLevel,
      bookId: book.id,
      bookTitle: book.title,
      subject: book.subject,
      difficulty: state.difficulty,
      totalMarks,
      duration: state.duration,
      selectedChapters: state.selectedChapters.slice(),
      questions: state.questions.slice()
    });
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(saved.slice(0, 25)));
    } catch (_) {}
    updateSavedCountBadge();
    showToast("Exam paper saved locally");
  }

  function renderSavedModal() {
    const container = $("savedPapersList");
    const saved = getSavedExams();
    if (saved.length === 0) {
      container.innerHTML = `<p class="card-subtitle" style="text-align:center;padding:24px 0;">No saved exam papers yet. Click <strong>Save</strong> in the Exam Designer to store drafts here.</p>`;
      return;
    }
    container.innerHTML = "";
    saved.forEach(item => {
      const row = document.createElement("div");
      row.className = "saved-paper-row";
      row.innerHTML = `
        <div>
          <div style="font-weight:600;">${escapeHtml(item.examTitle)}</div>
          <div style="font-size:12px;color:var(--text-secondary);">
            Class ${item.classLevel} • ${escapeHtml(item.subject)} • ${item.totalMarks} Marks • Diff: ${item.difficulty}% • ${escapeHtml(item.savedAt)}
          </div>
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="btn-tonal-google" style="height:32px;padding:0 12px;" data-load-exam="${item.id}">Load</button>
          <button type="button" class="icon-btn" data-del-exam="${item.id}" title="Delete saved paper">
            <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>
          </button>
        </div>
      `;
      container.appendChild(row);
    });
  }

  // ==================== VIEW NAVIGATION ====================
  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll(".subnav-tab").forEach(tab => {
      tab.classList.toggle("active", tab.dataset.view === viewName);
    });
    document.querySelectorAll(".view-section").forEach(sec => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });
    if (viewName === "preview") {
      renderPrintablePreview();
      renderAdSlot("pre-print-banner", "adSlotPreviewInner");
    }
    if (viewName === "library") {
      renderLibraryBooks();
      renderAdSlot("leaderboard-top", "adSlotTopInner");
    }
    if (viewName === "designer") {
      renderAdSlot("leaderboard-top", "adSlotTopInner");
    }
  }

  // ==================== EVENT BINDINGS & INIT ====================
  function bindEvents() {
    $("themeToggleBtn").addEventListener("click", toggleTheme);

    // Teacher ID Gate bindings
    $("teacherBadgeBtn").addEventListener("click", () => openTeacherModal(false));
    $("closeTeacherAuthBtn").addEventListener("click", () => {
      if (isTeacherSessionValid(state.teacher)) $("teacherAuthModal").classList.add("hidden");
    });
    $("teacherAuthForm").addEventListener("submit", handleTeacherAuthSubmit);
    $("signOutTeacherBtn").addEventListener("click", signOutTeacher);

    // Share & Pre-Print Sponsor Modal bindings
    $("shareSiteBtn").addEventListener("click", shareAppLink);
    if ($("closeAdRevenueBtn")) {
      $("closeAdRevenueBtn").addEventListener("click", () => $("adRevenueModal").classList.add("hidden"));
    }
    $("closePrePrintModalBtn").addEventListener("click", () => $("prePrintAdModal").classList.add("hidden"));
    $("cancelPrePrintBtn").addEventListener("click", () => $("prePrintAdModal").classList.add("hidden"));
    $("confirmPrintPaperBtn").addEventListener("click", () => {
      $("prePrintAdModal").classList.add("hidden");
      global.print();
    });

    $("brandHomeBtn").addEventListener("click", () => switchView("designer"));

    document.querySelectorAll(".subnav-tab").forEach(tab => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    // Book Select
    $("bookSelect").addEventListener("change", e => {
      state.selectedBookId = e.target.value;
      state.questions = []; // Reset questions when switching book
      onBookChanged();
      buildExamFromState();
    });

    $("selectAllChaptersBtn").addEventListener("click", () => {
      const book = getSelectedBook();
      state.selectedChapters = book.chapters.slice();
      renderChaptersChecklist(book);
    });

    $("clearChaptersBtn").addEventListener("click", () => {
      const book = getSelectedBook();
      state.selectedChapters = [];
      renderChaptersChecklist(book);
    });

    // Difficulty 10–100% Cursor Slider & Clickable Ticks
    const slider = $("difficultySlider");
    slider.addEventListener("input", e => {
      setDifficulty(e.target.value, false);
    });
    slider.addEventListener("change", e => {
      setDifficulty(e.target.value, true);
    });

    document.querySelectorAll("#sliderTicks .tick-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        setDifficulty(Number(btn.dataset.val), true);
      });
    });

    // Blueprint metadata listeners
    $("institutionInput").addEventListener("input", e => {
      state.institution = e.target.value || "School Examination";
      renderDesignerPaper();
    });
    $("examTitleInput").addEventListener("input", e => {
      state.examTitle = e.target.value || "Examination Paper";
      renderDesignerPaper();
    });
    $("totalMarksSelect").addEventListener("change", e => {
      state.totalMarks = Number(e.target.value);
      buildExamFromState();
    });
    $("durationSelect").addEventListener("change", e => {
      state.duration = e.target.value;
      renderDesignerPaper();
      renderPrintablePreview();
    });
    $("patternSelect").addEventListener("change", e => {
      state.format = e.target.value;
      buildExamFromState();
    });

    $("generateExamBtn").addEventListener("click", () => {
      if (!requireTeacherId()) return;
      if (state.selectedChapters.length === 0) {
        showToast("Please select at least 1 chapter (or click All) to generate questions.");
        return;
      }
      buildExamFromState();
      showToast(`Generated Class ${state.selectedClass} paper at ${state.difficulty}% difficulty`);
    });

    $("showAnswersToggle").addEventListener("change", e => {
      state.showAnswers = e.target.checked;
      renderDesignerPaper();
    });

    $("previewAnswerKeyToggle").checked = state.previewShowAnswers;
    $("previewAnswerKeyToggle").addEventListener("change", e => {
      state.previewShowAnswers = e.target.checked;
      renderPrintablePreview();
    });

    $("designerQuestionsList").addEventListener("click", handleQuestionCardAction);

    // Custom Question Modal
    $("openAddQuestionModalBtn").addEventListener("click", () => {
      if (!requireTeacherId()) return;
      openQuestionModal(null);
    });
    $("closeQuestionModalBtn").addEventListener("click", () => $("questionModal").classList.add("hidden"));
    $("cancelQuestionModalBtn").addEventListener("click", () => $("questionModal").classList.add("hidden"));
    $("qTypeInput").addEventListener("change", toggleOptionsField);
    $("questionModalForm").addEventListener("submit", saveQuestionFromModal);

    // Search
    $("globalSearchInput").addEventListener("input", handleSearchInput);
    $("globalSearchInput").addEventListener("keydown", e => {
      if (e.key === "Enter") {
        const firstHit = $("searchDropdown").querySelector(".search-result-item");
        if (firstHit && !$("searchDropdown").classList.contains("hidden")) {
          e.preventDefault();
          firstHit.click();
        }
      }
    });
    $("clearSearchBtn").addEventListener("click", () => {
      $("globalSearchInput").value = "";
      handleSearchInput();
    });
    document.addEventListener("click", e => {
      if (!e.target.closest(".header-search-wrap")) {
        $("searchDropdown").classList.add("hidden");
      }
    });
    document.addEventListener("keydown", e => {
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
        e.preventDefault();
        $("globalSearchInput").focus();
      } else if (e.key === "Escape") {
        $("searchDropdown").classList.add("hidden");
        $("questionModal").classList.add("hidden");
        $("bookDetailModal").classList.add("hidden");
        $("savedModal").classList.add("hidden");
        $("adRevenueModal").classList.add("hidden");
        $("prePrintAdModal").classList.add("hidden");
        if (state.teacher) $("teacherAuthModal").classList.add("hidden");
      }
    });

    // Library cards click delegation
    $("libraryBooksGrid").addEventListener("click", e => {
      const chapBtn = e.target.closest("button[data-book-chapters]");
      const designBtn = e.target.closest("button[data-book-design]");
      if (chapBtn) openBookDetailModal(chapBtn.dataset.bookChapters);
      if (designBtn) loadBookIntoDesigner(designBtn.dataset.bookDesign);
    });

    $("closeBookDetailBtn").addEventListener("click", () => $("bookDetailModal").classList.add("hidden"));
    $("useBookForExamBtn").addEventListener("click", () => {
      $("bookDetailModal").classList.add("hidden");
      if (state.activeModalBookId) loadBookIntoDesigner(state.activeModalBookId);
    });

    // Preview & Exports
    $("goPreviewBtn").addEventListener("click", () => {
      if (!requireTeacherId()) return;
      switchView("preview");
    });
    $("printPaperBtn").addEventListener("click", openPrePrintSponsorModal);
    $("exportMdBtn").addEventListener("click", exportMarkdown);
    $("exportDocBtn").addEventListener("click", exportDoc);
    $("exportJsonBtn").addEventListener("click", exportJson);

    // Saved Papers
    $("saveExamBtn").addEventListener("click", saveCurrentExam);
    $("openSavedBtn").addEventListener("click", () => {
      renderSavedModal();
      $("savedModal").classList.remove("hidden");
    });
    $("closeSavedModalBtn").addEventListener("click", () => $("savedModal").classList.add("hidden"));
    $("savedPapersList").addEventListener("click", e => {
      const loadBtn = e.target.closest("button[data-load-exam]");
      const delBtn = e.target.closest("button[data-del-exam]");
      if (loadBtn) {
        if (!requireTeacherId()) return;
        const saved = getSavedExams();
        const found = saved.find(x => x.id === loadBtn.dataset.loadExam);
        if (found) {
          state.institution = found.institution;
          state.examTitle = found.examTitle;
          state.selectedClass = found.classLevel;
          state.selectedBookId = found.bookId;
          state.duration = found.duration;
          if (found.totalMarks) {
            state.totalMarks = Number(found.totalMarks);
            const marksSel = $("totalMarksSelect");
            if (Array.from(marksSel.options).some(o => Number(o.value) === state.totalMarks)) {
              marksSel.value = String(state.totalMarks);
            }
          }
          $("institutionInput").value = found.institution;
          $("examTitleInput").value = found.examTitle;
          $("durationSelect").value = found.duration;
          renderClassPills();
          renderStreamFilter();
          populateBooksDropdown(found.bookId);
          onBookChanged(found.selectedChapters);
          setDifficulty(found.difficulty, false);
          state.questions = found.questions || [];
          renderDesignerPaper();
          renderPrintablePreview();
          $("savedModal").classList.add("hidden");
          switchView("designer");
          showToast("Loaded saved exam paper");
        }
      } else if (delBtn) {
        const updated = getSavedExams().filter(x => x.id !== delBtn.dataset.delExam);
        try { localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(updated)); } catch (_) {}
        updateSavedCountBadge();
        renderSavedModal();
      }
    });
  }

  function init() {
    initTheme();
    initTeacherAuth();
    initAdSystem();
    renderClassPills();
    renderStreamFilter();
    populateBooksDropdown("c10-math");
    initLibraryFilters();
    renderLibraryBooks();
    updateSavedCountBadge();
    bindEvents();
    setDifficulty(50, false);
    buildExamFromState();
  }

  document.addEventListener("DOMContentLoaded", init);
})(window);

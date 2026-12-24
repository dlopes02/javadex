let currentLang = "java";
let state = {};
let flashIndex = 0;
let flashOrder = [];
let flashOnlyUnknown = false;
let sidebarFilter = "all";
let compareCategory = "all";
let examSession = null;
let examTimerInterval = null;
let traceScenarioIdx = 0;
let traceStepIdx = 0;
let tracePlayTimer = null;
let errorFilterText = "";
let searchResults = [];
let searchActiveIdx = -1;
let notesSaveTimer = null;
const draftSaveTimers = {};

/* Pomodoro state (global à sessão de estudo) */
const POMO_DURATIONS = { focus: 25 * 60, break: 5 * 60 };
let pomoMode = "focus";
let pomoRemaining = POMO_DURATIONS.focus;
let pomoTimer = null;

function currentConfig() {
  return languages[currentLang] || languages.java;
}

function safeParseJson(raw, fallback) {
  try {
    const parsed = JSON.parse(raw || "null");
    return parsed && typeof parsed === "object" ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function stopTraceAutoplay() {
  if (tracePlayTimer !== null) {
    clearInterval(tracePlayTimer);
    tracePlayTimer = null;
  }
}

function stopExamTimer() {
  if (examTimerInterval !== null) {
    clearInterval(examTimerInterval);
    examTimerInterval = null;
  }
}

function cleanupViewTimers() {
  stopTraceAutoplay();
  stopExamTimer();
}

function loadLanguageState(lang) {
  const cfg = languages[lang] || languages.java;
  const raw = safeParseJson(localStorage.getItem(cfg.stateKey), {});
  const validLessonIds = new Set(cfg.lessons.map(l => l.id));
  state = {
    done: Array.isArray(raw.done) ? raw.done.filter(id => validLessonIds.has(id)) : [],
    checks: raw.checks && typeof raw.checks === "object" ? raw.checks : {},
    current: typeof raw.current === "string" && raw.current ? raw.current : cfg.defaultView,
    drafts: raw.drafts && typeof raw.drafts === "object" ? raw.drafts : {},
    quizScores: raw.quizScores && typeof raw.quizScores === "object" ? raw.quizScores : {},
    knownFlash: Array.isArray(raw.knownFlash)
      ? raw.knownFlash.filter(i => Number.isInteger(i) && i >= 0 && i < cfg.flashcards.length)
      : [],
    bestExamScore: typeof raw.bestExamScore === "number" && Number.isFinite(raw.bestExamScore)
      ? raw.bestExamScore
      : null
  };
  flashOrder = cfg.flashcards.map((_, i) => i);
  flashOnlyUnknown = false;
  flashIndex = Number(localStorage.getItem(cfg.flashKey) || "0");
  if (!Number.isFinite(flashIndex) || flashIndex < 0) flashIndex = 0;
  const notesEl = document.getElementById("notes");
  if (notesEl) notesEl.value = localStorage.getItem(cfg.notesKey) || "";
}

function syncLanguageChrome() {
  const cfg = currentConfig();
  document.documentElement.dataset.lang = cfg.id;
  document.title = `JavaDex — ${cfg.subtitle}`;
  const sub = document.getElementById("brandSub");
  if (sub) sub.textContent = cfg.subtitle;
  const brandBtn = document.getElementById("brandBtn");
  if (brandBtn) {
    const homeLabel = `Voltar à página inicial de ${cfg.name}`;
    brandBtn.setAttribute("aria-label", homeLabel);
    brandBtn.setAttribute("title", homeLabel);
  }
  const searchEl = document.getElementById("search");
  if (searchEl) searchEl.placeholder = cfg.searchPlaceholder;
  const sidebarEl = document.getElementById("sidebar");
  if (sidebarEl) sidebarEl.setAttribute("aria-label", `Navegação do ${cfg.sideTitle}`);
  document.querySelectorAll(".lang-btn").forEach(btn => {
    const isActive = btn.dataset.lang === cfg.id;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });
}

function setLanguage(lang) {
  if (!languages[lang]) return;
  cleanupViewTimers();
  currentLang = lang;
  localStorage.setItem("javadex-lang", lang);
  examSession = null;
  traceScenarioIdx = 0;
  traceStepIdx = 0;
  errorFilterText = "";
  sidebarFilter = "all";
  const searchEl = document.getElementById("search");
  if (searchEl) searchEl.value = "";
  closeSearchDropdown();
  loadLanguageState(lang);
  syncLanguageChrome();
  renderChecklist();
  renderFlash();
  updateProgress();
  renderSidebar("");
  const cfg = currentConfig();
  if (state.current === "exam-sim") {
    showExamSimulator();
  } else if (state.current === "compare") {
    showCompare();
  } else if (state.current === "traces") {
    showTraces();
  } else if (state.current === "errors") {
    showCommonErrors();
  } else if (state.current && state.current !== "dashboard" && cfg.lessons.some(l => l.id === state.current)) {
    openLesson(state.current);
  } else {
    showDashboard();
  }
}

function save() {
  const cfg = currentConfig();
  localStorage.setItem(cfg.stateKey, JSON.stringify(state));
  updateProgress();
}

function moduleIcon(mod) {
  const icons = {
    "Começar bem": `<path d="M12 2L4 7l8 5 8-5-8-5z"/><path d="M4 12l8 5 8-5"/><path d="M4 17l8 5 8-5"/>`,
    "Fundamentos": `<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/>`,
    "Dados": `<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>`,
    "POO": `<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>`,
    "Estruturas": `<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>`,
    "Memória": `<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>`,
    "Robustez": `<path d="M12 3l7 4v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V7l7-4z"/><path d="M9.5 12.2l1.8 1.8 3.7-3.8"/>`,
    "Java moderno": `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
    "Python moderno": `<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>`,
    "Qualidade": `<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M9 11l1.5 1.5L13.5 9.5"/>`,
    "Preparação": `<path d="M12 3l2.6 5.3 5.9.8-4.2 4.1 1 5.8L12 16.2 6.7 19l1-5.8-4.2-4.1 5.9-.8L12 3z"/>`
  };
  const path = icons[mod] || `<circle cx="12" cy="12" r="8"/>`;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.remove("open");
  document.getElementById("menuBtn").setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const isOpen = sidebar.classList.toggle("open");
  document.getElementById("sidebarBackdrop").classList.toggle("open", isOpen);
  document.getElementById("menuBtn").setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);
}

function openModule(mod) {
  const list = currentConfig().lessons;
  const group = list.filter(l => l.module === mod);
  const target = group.find(l => !state.done.includes(l.id)) || group[0];
  if (target) openLesson(target.id);
}

function setSidebarFilter(mode) {
  sidebarFilter = mode;
  renderSidebar(document.getElementById("search").value);
}

function matchesSidebarFilter(lesson) {
  if (sidebarFilter === "exam") return Boolean(lesson.exam);
  if (sidebarFilter === "todo") return !state.done.includes(lesson.id);
  return true;
}

function renderSidebar(filter = "") {
  const cfg = currentConfig();
  const list = cfg.lessons;
  const sidebar = document.getElementById("sidebar");
  const modules = [...new Set(list.map(l => l.module))];
  const f = filter.trim().toLowerCase();
  const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
  const dashSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`;
  const examSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`;
  const traceSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>`;
  const errSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
  const compareSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="5" height="16" rx="1"/><rect x="9.5" y="4" width="5" height="16" rx="1"/><rect x="16" y="4" width="5" height="16" rx="1"/></svg>`;
  const closeSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
  const bestLabel = state.bestExamScore !== null ? `${state.bestExamScore}/20` : "0–20";
  const errCount = (commonErrors[cfg.id] || []).length;

  let html = `<div class="side-head">
      <div class="side-title">${cfg.sideTitle}</div>
      <button type="button" class="sidebar-close" onclick="closeSidebar()" aria-label="Fechar menu">${closeSvg}</button>
    </div>
    <button type="button" class="nav-item ${state.current === "dashboard" ? "active" : ""}" onclick="showDashboard()">
      <span class="nav-item-main">${dashSvg}<span class="nav-item-title">Visão geral</span></span>
      <span class="nav-item-meta"><small>início</small></span>
    </button>
    <button type="button" class="nav-item ${state.current === "traces" ? "active" : ""}" onclick="showTraces()">
      <span class="nav-item-main">${traceSvg}<span class="nav-item-title">Traço passo-a-passo</span></span>
      <span class="nav-item-meta"><small>memória</small></span>
    </button>
    <button type="button" class="nav-item ${state.current === "errors" ? "active" : ""}" onclick="showCommonErrors()">
      <span class="nav-item-main">${errSvg}<span class="nav-item-title">Erros comuns</span></span>
      <span class="nav-item-meta"><small>${errCount}</small></span>
    </button>
    <button type="button" class="nav-item ${state.current === "exam-sim" ? "active" : ""}" onclick="showExamSimulator()">
      <span class="nav-item-main">${examSvg}<span class="nav-item-title">Simulado de exame</span></span>
      <span class="nav-item-meta"><small>${bestLabel}</small></span>
    </button>
    <button type="button" class="nav-item ${state.current === "compare" ? "active" : ""}" onclick="showCompare()">
      <span class="nav-item-main">${compareSvg}<span class="nav-item-title">Comparar linguagens</span></span>
      <span class="nav-item-meta"><small>3 em 1</small></span>
    </button>
    <div class="side-filters" role="group" aria-label="Filtrar lições">
      <button type="button" class="filter-pill ${sidebarFilter === "all" ? "active" : ""}" onclick="setSidebarFilter('all')">Todas</button>
      <button type="button" class="filter-pill ${sidebarFilter === "exam" ? "active" : ""}" onclick="setSidebarFilter('exam')">Só exame</button>
      <button type="button" class="filter-pill ${sidebarFilter === "todo" ? "active" : ""}" onclick="setSidebarFilter('todo')">Por fazer</button>
    </div>`;

  let shownCount = 0;
  for (const mod of modules) {
    const allInMod = list.filter(l => l.module === mod);
    const items = allInMod.filter(l => matches(l, f) && matchesSidebarFilter(l));
    if (!items.length) continue;
    shownCount += items.length;
    const modDone = allInMod.filter(l => state.done.includes(l.id)).length;
    const modPct = Math.round((modDone / allInMod.length) * 100);
    html += `<div class="side-group">
      <div class="side-group-head">
        <span class="side-group-label">${moduleIcon(mod)}<span>${mod}</span></span>
        <span class="side-group-pct ${modPct === 100 ? "complete" : ""}">${modPct}%</span>
      </div>`;
    for (const lesson of items) {
      const isDone = state.done.includes(lesson.id);
      const quizOk = state.quizScores[lesson.id] === true;
      html += `<button type="button" class="nav-item ${state.current === lesson.id ? "active" : ""} ${isDone ? "done" : ""}" onclick="openLesson('${lesson.id}')">
        <span class="nav-item-main"><span class="nav-item-title">${escapeHtml(lesson.title)}</span></span>
        <span class="nav-item-meta">
          ${quizOk ? `<span class="quiz-pill-ok" title="Quiz acertado">Q✓</span>` : ""}
          <small>${lesson.minutes}m</small>
          ${isDone ? `<span class="done-badge" title="Concluída">${checkSvg}</span>` : ""}
        </span>
      </button>`;
    }
    html += `</div>`;
  }

  if (shownCount === 0) {
    const emptyMsg = sidebarFilter === "todo" && !f
      ? "Todas as lições estão concluídas! Muda o filtro para \"Todas\" para rever."
      : cfg.emptySearch;
    html += `<div class="empty">${emptyMsg}</div>`;
  }
  sidebar.innerHTML = html;
}

function matches(lesson, f) {
  if (!f) return true;
  const hay = [lesson.title, lesson.module, lesson.summary, lesson.level, JSON.stringify(lesson.body)].join(" ").toLowerCase();
  return hay.includes(f);
}

/* ==================== PESQUISA GLOBAL INTELIGENTE ==================== */
function closeSearchDropdown() {
  const dd = document.getElementById("searchDropdown");
  const input = document.getElementById("search");
  if (dd) {
    dd.hidden = true;
    dd.innerHTML = "";
  }
  if (input) input.setAttribute("aria-expanded", "false");
  searchResults = [];
  searchActiveIdx = -1;
}

function buildGlobalSearchResults(query) {
  const f = query.trim().toLowerCase();
  if (!f) return [];
  const cfg = currentConfig();
  const results = [];

  // 1. Lições da linguagem ativa
  const matchedLessons = cfg.lessons.filter(l => matches(l, f)).slice(0, 6);
  for (const l of matchedLessons) {
    results.push({
      kind: "lesson",
      group: `Lições (${cfg.name})`,
      id: l.id,
      title: l.title,
      badge: l.module,
      badgeClass: "",
      sub: l.summary
    });
  }

  // 2. Erros comuns da linguagem ativa
  const errs = (commonErrors[cfg.id] || []).filter(e => {
    const hay = [e.title, e.tag, e.cause, e.wrong, e.fixed].join(" ").toLowerCase();
    return hay.includes(f);
  }).slice(0, 5);
  for (const e of errs) {
    results.push({
      kind: "error",
      group: `Erros comuns (${cfg.name})`,
      id: e.id,
      title: e.title,
      badge: e.tag,
      badgeClass: "err",
      sub: e.cause
    });
  }

  // 3. Comparador Java vs Python vs C
  const comps = (compareTopics || []).filter(t => {
    const hay = [t.title, t.summary, t.note, t.java, t.python, t.c].join(" ").toLowerCase();
    return hay.includes(f);
  }).slice(0, 4);
  for (const t of comps) {
    results.push({
      kind: "compare",
      group: "Comparador Java vs Python vs C",
      id: t.id,
      category: t.category,
      title: t.title,
      badge: "3 em 1",
      badgeClass: "cmp",
      sub: t.summary
    });
  }

  return results;
}

function renderSearchDropdown(query) {
  const dd = document.getElementById("searchDropdown");
  const input = document.getElementById("search");
  if (!dd || !input) return;

  const trimmed = query.trim();
  if (!trimmed) {
    closeSearchDropdown();
    return;
  }

  searchResults = buildGlobalSearchResults(trimmed);
  searchActiveIdx = searchResults.length ? 0 : -1;

  if (!searchResults.length) {
    dd.innerHTML = `<div class="search-empty">Nenhum resultado para "<strong>${escapeHtml(trimmed)}</strong>" em lições, erros ou comparador.</div>`;
    dd.hidden = false;
    input.setAttribute("aria-expanded", "true");
    return;
  }

  let html = "";
  let lastGroup = "";
  searchResults.forEach((item, idx) => {
    if (item.group !== lastGroup) {
      html += `<div class="search-group-label">${escapeHtml(item.group)}</div>`;
      lastGroup = item.group;
    }
    html += `<button type="button" class="search-item${idx === searchActiveIdx ? " active" : ""}" role="option" aria-selected="${idx === searchActiveIdx}" data-search-idx="${idx}" onclick="activateSearchResult(${idx})">
      <div class="search-item-top">
        <span class="search-item-title">${escapeHtml(item.title)}</span>
        <span class="search-item-badge ${item.badgeClass}">${escapeHtml(item.badge)}</span>
      </div>
      <span class="search-item-sub">${escapeHtml(item.sub)}</span>
    </button>`;
  });

  dd.innerHTML = html;
  dd.hidden = false;
  input.setAttribute("aria-expanded", "true");
}

function updateSearchHighlight() {
  const dd = document.getElementById("searchDropdown");
  if (!dd) return;
  const items = dd.querySelectorAll(".search-item");
  items.forEach((el, idx) => {
    const active = idx === searchActiveIdx;
    el.classList.toggle("active", active);
    el.setAttribute("aria-selected", String(active));
    if (active) el.scrollIntoView({ block: "nearest" });
  });
}

function activateSearchResult(idx) {
  const item = searchResults[idx];
  if (!item) return;
  closeSearchDropdown();
  const searchEl = document.getElementById("search");
  if (searchEl) searchEl.blur();
  if (item.kind === "lesson") {
    openLesson(item.id);
  } else if (item.kind === "error") {
    showCommonErrors(item.id);
  } else if (item.kind === "compare") {
    showCompare("all", item.id);
  }
}

/* ==================== DASHBOARD ==================== */
function formatDuration(totalMinutes) {
  if (totalMinutes <= 0) return "Concluído!";
  if (totalMinutes < 60) return `${totalMinutes} min`;
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return m ? `${h}h ${m}m` : `${h}h`;
}

function computeNextStep(cfg, list) {
  const doneCount = state.done.length;
  const total = list.length;
  const ratio = total ? doneCount / total : 0;
  const nextLesson = firstUnfinished();

  if (doneCount === 0) {
    return {
      kicker: "Começar percurso",
      title: `Arranca com "${nextLesson.title}"`,
      desc: `Módulo ${nextLesson.module} · ${nextLesson.minutes} min estimados. Ideal para criar ritmo desde o primeiro minuto.`,
      btnLabel: "Começar agora",
      btnClass: "good",
      action: `openLesson('${nextLesson.id}')`
    };
  }
  if (doneCount === total) {
    return {
      kicker: "Percurso concluído",
      title: `Testa-te no Exame Cronometrado de ${cfg.name}`,
      desc: "Já terminaste todas as lições! Faz 15 perguntas em 15 minutos para validar a tua preparação final.",
      btnLabel: "Exame cronometrado",
      btnClass: "primary",
      action: `showExamSimulator()`
    };
  }
  if (ratio >= 0.7 && (state.bestExamScore === null || state.bestExamScore < 16)) {
    return {
      kicker: "Pronto para testar",
      title: `Já completaste ${Math.round(ratio * 100)}% — faz um Simulado de Exame`,
      desc: "Avalia os teus pontos fracos por módulo antes de terminar as últimas lições.",
      btnLabel: "Abrir simulado",
      btnClass: "primary",
      action: `showExamSimulator()`
    };
  }
  return {
    kicker: "Próximo passo recomendado",
    title: `Continuar: ${nextLesson.title}`,
    desc: `Módulo ${nextLesson.module} · ${nextLesson.minutes} min · ${nextLesson.summary}`,
    btnLabel: "Abrir lição",
    btnClass: "good",
    action: `openLesson('${nextLesson.id}')`
  };
}

function goHome() {
  const searchEl = document.getElementById("search");
  if (searchEl && searchEl.value) searchEl.value = "";
  sidebarFilter = "all";
  closeSearchDropdown();
  showDashboard();
}

function showDashboard() {
  cleanupViewTimers();
  closeSearchDropdown();
  const cfg = currentConfig();
  const list = cfg.lessons;
  state.current = "dashboard";
  save();
  renderSidebar(document.getElementById("search").value);
  closeSidebar();

  const total = list.length;
  const done = state.done.length;
  const remainingMinutes = list
    .filter(l => !state.done.includes(l.id))
    .reduce((acc, l) => acc + (Number(l.minutes) || 0), 0);
  const quizzesPassed = list.filter(l => state.quizScores[l.id] === true).length;
  const knownFlashCount = state.knownFlash.filter(i => i >= 0 && i < cfg.flashcards.length).length;
  const bestText = state.bestExamScore !== null ? `${state.bestExamScore}/20` : "—";
  const nextStep = computeNextStep(cfg, list);

  const phases = cfg.phases.map(p => `<article class="phase-card">
    <span class="phase-num">Fase ${p[0]}</span>
    <strong>${p[1]}</strong>
    <p>${p[2]}</p>
  </article>`).join("");

  const byModule = [...new Set(list.map(l => l.module))].map(module => {
    const group = list.filter(l => l.module === module);
    const completed = group.filter(l => state.done.includes(l.id)).length;
    const pct = Math.round((completed / group.length) * 100);
    return `<button type="button" class="module-card" onclick="openModule('${module}')">
      <div class="module-card-top">
        <span class="module-card-title">${moduleIcon(module)}<span>${module}</span></span>
        <span class="module-card-pct">${pct}%</span>
      </div>
      <span class="module-card-stat">${completed}/${group.length} lições concluídas</span>
      <span class="module-card-topics">${group.map(l => escapeHtml(l.title)).join(", ")}</span>
      <div class="meter"><i style="width:${pct}%"></i></div>
    </button>`;
  }).join("");

  const howtoItems = cfg.howto.map((text, i) =>
    `<li><span class="howto-step">${i + 1}</span><span>${text}</span></li>`
  ).join("");

  document.getElementById("main").innerHTML = `
    <section class="hero">
      <div class="hero-layout">
        <div class="hero-copy">
          <div class="kicker"><span class="kicker-dot" aria-hidden="true"></span>${cfg.kicker}</div>
          <h1>${cfg.heroTitle}</h1>
          <p>${cfg.heroDesc}</p>
          <div class="hero-actions">
            <button type="button" class="btn good" onclick="openLesson('${firstUnfinished().id}')">Continuar estudo</button>
            <button type="button" class="btn primary" onclick="showExamSimulator()">Simulado de exame</button>
            <button type="button" class="btn ghost" onclick="showTraces()">Traço passo-a-passo</button>
            <button type="button" class="btn ghost" onclick="showCommonErrors()">Erros comuns</button>
            <button type="button" class="btn ghost" onclick="showCompare()">Comparar linguagens</button>
          </div>
        </div>
        <div class="hero-emblem" aria-hidden="true">
          <svg class="hero-logo" viewBox="0 0 120 120"><use href="#javadex-emblem"/></svg>
          <span class="hero-wordmark">JavaDex</span>
        </div>
      </div>
    </section>
    <section class="section">
      <h2>Resumo de estudo (${cfg.name})</h2>
      <div class="dash-stats-grid">
        <div class="dash-stat-card">
          <span class="dash-stat-label">Lições</span>
          <span class="dash-stat-value">${done}/${total}</span>
        </div>
        <div class="dash-stat-card">
          <span class="dash-stat-label">Tempo restante</span>
          <span class="dash-stat-value">${formatDuration(remainingMinutes)}</span>
        </div>
        <div class="dash-stat-card">
          <span class="dash-stat-label">Quizzes certos</span>
          <span class="dash-stat-value">${quizzesPassed}/${total}</span>
        </div>
        <div class="dash-stat-card">
          <span class="dash-stat-label">Flashcards</span>
          <span class="dash-stat-value">${knownFlashCount}/${cfg.flashcards.length}</span>
        </div>
        <div class="dash-stat-card">
          <span class="dash-stat-label">Melhor simulado</span>
          <span class="dash-stat-value">${bestText}</span>
        </div>
      </div>
      <div class="next-step-card">
        <div class="next-step-copy">
          <div class="next-step-kicker">${escapeHtml(nextStep.kicker)}</div>
          <strong>${escapeHtml(nextStep.title)}</strong>
          <p>${escapeHtml(nextStep.desc)}</p>
        </div>
        <button type="button" class="btn ${nextStep.btnClass}" onclick="${nextStep.action}">${escapeHtml(nextStep.btnLabel)}</button>
      </div>
    </section>
    <section class="section">
      <h2>Ordem ideal de estudo</h2>
      <div class="phase-grid">${phases}</div>
    </section>
    <section class="section">
      <h2>Roteiro recomendado</h2>
      <div class="module-grid">${byModule}</div>
    </section>
    <section class="section">
      <h2>Como usar este site</h2>
      <ol class="howto-list">${howtoItems}</ol>
      <div class="progress-summary">
        <span><strong>Progresso atual (${cfg.name}):</strong> ${done}/${total} lições · ${quizzesPassed}/${total} quizzes certos · Melhor simulado: ${bestText}</span>
        <span class="card-counter">${Math.round((done / total) * 100)}%</span>
      </div>
      <div class="backup-bar">
        <div class="backup-info">
          <strong>Backup e portabilidade dos teus dados</strong>
          Guarda ou restaura progresso, rascunhos, checklists, flashcards e notas das 3 linguagens num ficheiro JSON.
        </div>
        <div class="backup-actions">
          <button type="button" class="btn ghost btn-sm" onclick="exportBackupJson()">Exportar backup (.json)</button>
          <button type="button" class="btn ghost btn-sm" onclick="triggerImportBackup()">Importar backup (.json)</button>
          <input type="file" id="backupFileInput" accept=".json,application/json" hidden onchange="importBackupJson(event)">
        </div>
      </div>
    </section>`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function firstUnfinished() {
  const list = currentConfig().lessons;
  return list.find(l => !state.done.includes(l.id)) || list[list.length - 1];
}

/* ==================== LIÇÕES, EXERCÍCIOS E QUIZZES ==================== */
function openLesson(id) {
  cleanupViewTimers();
  const list = currentConfig().lessons;
  const lesson = list.find(l => l.id === id);
  if (!lesson) return;
  state.current = id;
  save();
  renderSidebar(document.getElementById("search").value);
  closeSidebar();
  const index = list.findIndex(l => l.id === id);
  const prev = list[index - 1];
  const next = list[index + 1];
  const isDone = state.done.includes(lesson.id);
  const quizStatus = state.quizScores[lesson.id];

  document.getElementById("main").innerHTML = `
    <article class="lesson-card">
      <div class="lesson-meta">
        <span class="tag">${currentConfig().name}</span>
        <span class="tag">${escapeHtml(lesson.module)}</span>
        <span class="tag">${escapeHtml(lesson.level)}</span>
        <span class="tag">${lesson.minutes} min</span>
        ${lesson.exam ? `<span class="tag exam">sai muito em exame</span>` : `<span class="tag">extra útil</span>`}
        <span class="tag good ${quizStatus === true ? "" : "hidden"}" id="lessonQuizTag">Quiz acertado ✓</span>
      </div>
      <h1>${escapeHtml(lesson.title)}</h1>
      <p class="lesson-summary">${escapeHtml(lesson.summary)}</p>
      ${renderLessonPlan(lesson)}
      <div class="lesson-body">${renderLessonSections(lesson)}</div>
      ${renderQuiz(lesson)}
      <div class="lesson-nav">
        <button type="button" class="btn ghost" ${prev ? `onclick="openLesson('${prev.id}')"` : "disabled"}>Anterior</button>
        <button type="button" class="btn ${isDone ? "ghost" : "good"}" id="completeLessonBtn" onclick="completeLesson('${lesson.id}')">${isDone ? "Concluída ✓ (desmarcar)" : "Marcar como concluída"}</button>
        <button type="button" class="btn primary" ${next ? `onclick="openLesson('${next.id}')"` : `onclick="showDashboard()"`}>${next ? "Seguinte" : "Voltar ao início"}</button>
      </div>
    </article>`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderLessonPlan() {
  const items = [
    "Lê a ideia principal",
    "Estuda o exemplo",
    "Decora as armadilhas",
    "Resolve o exercício",
    "Faz o quiz"
  ];
  return `<div class="lesson-intro">
    <strong>Como estudar esta lição</strong>
    <ul class="lesson-map">${items.map((item, i) => `<li><span class="lesson-map-idx">0${i + 1}</span><span>${item}</span></li>`).join("")}</ul>
  </div>`;
}

function renderLessonSections(lesson) {
  return lesson.body.map((block, index) => {
    const meta = sectionMeta(block.type);
    return `<section class="lesson-section">
      <div class="lesson-section-head">
        <span class="lesson-section-num">${index + 1}</span>
        <div>
          <div class="lesson-section-title">${meta.title}</div>
          <div class="lesson-section-desc">${meta.desc}</div>
        </div>
      </div>
      <div class="lesson-section-body">${renderBlock(block)}</div>
    </section>`;
  }).join("");
}

function sectionMeta(type) {
  const cfg = currentConfig();
  const labels = {
    text: ["Teoria essencial", "Percebe a regra antes de decorar o código."],
    callout: ["Atenção para exame", "Dica, armadilha ou regra que costuma fazer perder pontos."],
    code: [cfg.codeSectionTitle, "Lê linha a linha e tenta alterar valores."],
    table: ["Resumo organizado", "Compara conceitos e guarda as diferenças principais."],
    exercise: ["Prática guiada", "Escreve, verifica, corrige e depois tenta de novo sem ajuda."]
  };
  const found = labels[type] || ["Secção", "Estuda esta parte com calma."];
  return { title: found[0], desc: found[1] };
}

function buildCodeBoxHtml(title, code, langId, langLabel, activeLine = null) {
  return `<div class="codebox">
    <div class="code-head">
      <div class="code-head-left">
        <span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="code-title">${escapeHtml(title)}</span>
        <span class="code-lang">${escapeHtml(langLabel)}</span>
      </div>
      <button type="button" class="copy-btn" onclick="copyCode(this)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
        <span>Copiar</span>
      </button>
    </div>
    <div class="code-scroll"><pre class="code-pre">${highlightCode(code, langId, activeLine)}</pre></div>
  </div>`;
}

function renderBlock(block) {
  const cfg = currentConfig();
  if (block.type === "text") return `<div class="text-block">${block.html}</div>`;
  if (block.type === "callout") {
    const tone = block.tone || "";
    const iconPath = tone === "good"
      ? `<circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/>`
      : tone === "warn"
      ? `<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>`
      : `<circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>`;
    return `<div class="callout ${tone}">
      <svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPath}</svg>
      <div>${block.html}</div>
    </div>`;
  }
  if (block.type === "table") {
    return `<div class="table-wrap"><table class="compare"><tbody>${block.rows.map(r => `<tr><th>${escapeHtml(r[0])}</th><td>${escapeHtml(r[1])}</td></tr>`).join("")}</tbody></table></div>`;
  }
  if (block.type === "code") {
    return buildCodeBoxHtml(block.title, block.code, cfg.id, cfg.codeLang);
  }
  if (block.type === "exercise") {
    const initialCode = state.drafts[block.id] !== undefined ? state.drafts[block.id] : block.starter;
    const solutionBtn = block.solution
      ? `<button type="button" class="btn ghost" id="${block.id}-sol-btn" onclick="toggleSolution('${block.id}')">Ver solução</button>`
      : "";
    const solutionBox = block.solution
      ? `<div class="solution-box" id="${block.id}-solution">${buildCodeBoxHtml("Solução comentada", block.solution, cfg.id, cfg.codeLang)}</div>`
      : "";
    return `<section class="exercise-card">
      <h3>Exercício prático</h3>
      <p>${escapeHtml(block.prompt)}</p>
      <textarea id="${block.id}" spellcheck="false" onkeydown="handleEditorKeydown(event)" oninput="saveExerciseDraft('${block.id}', this.value)">${escapeHtml(initialCode)}</textarea>
      <div class="editor-meta">
        <span class="editor-hint">Tab indenta (+4), Shift+Tab recua (-4), Enter mantém indentação.</span>
        <span class="save-indicator" id="${block.id}-saved" aria-live="polite">Rascunho guardado</span>
      </div>
      <div class="exercise-actions">
        <button type="button" class="btn good" onclick="checkExercise('${block.id}')">Verificar</button>
        <button type="button" class="btn ghost" onclick="showHint('${block.id}')">Dica</button>
        ${solutionBtn}
        <button type="button" class="btn ghost" onclick="resetExercise('${block.id}')">Repor</button>
      </div>
      <div class="result" id="${block.id}-result" role="status"></div>
      ${solutionBox}
    </section>`;
  }
  return "";
}

function handleEditorKeydown(e) {
  const ta = e.target;
  const start = ta.selectionStart;
  const end = ta.selectionEnd;

  if (e.key === "Tab") {
    e.preventDefault();
    if (e.shiftKey) {
      const lineStart = ta.value.lastIndexOf("\n", start - 1) + 1;
      const lineSegment = ta.value.slice(lineStart, end);
      if (start !== end && lineSegment.includes("\n")) {
        const lines = lineSegment.split("\n");
        let removedTotal = 0;
        let firstRemoved = 0;
        const updated = lines.map((ln, idx) => {
          const m = ln.match(/^( {1,4}|\t)/);
          if (!m) return ln;
          removedTotal += m[0].length;
          if (idx === 0) firstRemoved = m[0].length;
          return ln.slice(m[0].length);
        }).join("\n");
        ta.value = ta.value.slice(0, lineStart) + updated + ta.value.slice(end);
        ta.selectionStart = Math.max(lineStart, start - firstRemoved);
        ta.selectionEnd = Math.max(ta.selectionStart, end - removedTotal);
      } else {
        const prefix = ta.value.slice(lineStart);
        const m = prefix.match(/^( {1,4}|\t)/);
        if (m) {
          const rm = m[0].length;
          ta.value = ta.value.slice(0, lineStart) + ta.value.slice(lineStart + rm);
          ta.selectionStart = Math.max(lineStart, start - rm);
          ta.selectionEnd = Math.max(lineStart, end - rm);
        }
      }
    } else if (start !== end && ta.value.slice(start, end).includes("\n")) {
      const lineStart = ta.value.lastIndexOf("\n", start - 1) + 1;
      const block = ta.value.slice(lineStart, end);
      const indented = block.split("\n").map(ln => "    " + ln).join("\n");
      const added = indented.length - block.length;
      ta.value = ta.value.slice(0, lineStart) + indented + ta.value.slice(end);
      ta.selectionStart = start + 4;
      ta.selectionEnd = end + added;
    } else {
      ta.value = ta.value.slice(0, start) + "    " + ta.value.slice(end);
      ta.selectionStart = ta.selectionEnd = start + 4;
    }
    if (ta.id) saveExerciseDraft(ta.id, ta.value);
    return;
  }

  if (e.key === "Enter") {
    e.preventDefault();
    const lineStart = ta.value.lastIndexOf("\n", start - 1) + 1;
    const currentLineBeforeCursor = ta.value.slice(lineStart, start);
    const indentMatch = currentLineBeforeCursor.match(/^[ \t]*/);
    let indent = indentMatch ? indentMatch[0] : "";
    const trimmed = currentLineBeforeCursor.trimEnd();
    if ((currentLang === "python" && trimmed.endsWith(":")) || (currentLang !== "python" && trimmed.endsWith("{"))) {
      indent += "    ";
    }
    const insert = "\n" + indent;
    ta.value = ta.value.slice(0, start) + insert + ta.value.slice(end);
    ta.selectionStart = ta.selectionEnd = start + insert.length;
    if (ta.id) saveExerciseDraft(ta.id, ta.value);
  }
}

function handleTabKey(e) {
  handleEditorKeydown(e);
}

function saveExerciseDraft(id, value) {
  state.drafts[id] = value;
  save();
  const indicator = document.getElementById(id + "-saved");
  if (indicator) {
    indicator.classList.add("visible");
    clearTimeout(draftSaveTimers[id]);
    draftSaveTimers[id] = setTimeout(() => indicator.classList.remove("visible"), 1400);
  }
}

function stripComments(code, lang) {
  if (lang === "python") {
    return code.replace(/("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|#[^\n]*/g, (m, str) => str || "");
  }
  return code.replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (m, str) => str || "");
}

function renderQuiz(lesson) {
  const q = lesson.quiz;
  const letters = ["A", "B", "C", "D"];
  return `<section class="lesson-section" style="margin-top:16px">
    <div class="lesson-section-head">
      <span class="lesson-section-num">Q</span>
      <div>
        <div class="lesson-section-title">Quiz rápido</div>
        <div class="lesson-section-desc">Confirma se percebeste antes de seguir.</div>
      </div>
    </div>
    <div class="lesson-section-body">
      <section class="quiz-card">
        <h3>Pergunta de revisão</h3>
        <p>${escapeHtml(q.q)}</p>
        <div class="quiz-options">
          ${q.options.map((opt, i) => `<button type="button" class="option" onclick="answerQuiz('${lesson.id}', ${i})">
            <span class="opt-letter">${letters[i] || i + 1})</span>
            <span class="opt-text">${escapeHtml(opt)}</span>
            <span class="opt-state" aria-hidden="true"></span>
          </button>`).join("")}
        </div>
        <div class="feedback" id="quiz-${lesson.id}" role="status"></div>
      </section>
    </div>
  </section>`;
}

function findExercise(id) {
  for (const lesson of currentConfig().lessons) {
    const found = lesson.body.find(b => b.type === "exercise" && b.id === id);
    if (found) return found;
  }
}

function checkExercise(id) {
  const ex = findExercise(id);
  const rawCode = document.getElementById(id).value;
  const codeToValidate = ex.keepComments ? rawCode : stripComments(rawCode, currentLang);
  const result = document.getElementById(id + "-result");
  result.removeAttribute("style");

  const evaluated = ex.checks.map(c => ({
    msg: c.msg,
    passed: new RegExp(c.re, "is").test(codeToValidate)
  }));
  const passedCount = evaluated.filter(c => c.passed).length;
  const allOk = passedCount === evaluated.length;

  const listHtml = `<ul class="req-checklist">${evaluated.map(item => `
    <li class="req-item ${item.passed ? "ok" : "missing"}">
      <span class="req-icon" aria-hidden="true">${item.passed ? "✓" : "✕"}</span>
      <span>${escapeHtml(item.msg)}</span>
    </li>`).join("")}</ul>`;

  if (allOk) {
    result.className = "result show ok";
    result.innerHTML = `<svg class="result-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>
      <div class="result-body"><strong>Excelente! Todos os ${evaluated.length} requisitos cumpridos.</strong> Agora testa localmente na IDE com casos limite.${listHtml}</div>`;
  } else {
    result.className = "result show no";
    result.innerHTML = `<svg class="result-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
      <div class="result-body"><strong>Checklist de requisitos (${passedCount}/${evaluated.length} cumpridos):</strong>${listHtml}</div>`;
  }
}

function showHint(id) {
  const ex = findExercise(id);
  const result = document.getElementById(id + "-result");
  result.className = "result show hint";
  result.removeAttribute("style");
  result.innerHTML = `<svg class="result-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
    <div class="result-body">${escapeHtml(ex.hint)}</div>`;
}

function toggleSolution(id) {
  const box = document.getElementById(id + "-solution");
  const btn = document.getElementById(id + "-sol-btn");
  if (!box || !btn) return;
  const open = box.classList.toggle("open");
  btn.textContent = open ? "Esconder solução" : "Ver solução";
}

function resetExercise(id) {
  const ex = findExercise(id);
  delete state.drafts[id];
  save();
  document.getElementById(id).value = ex.starter;
  const result = document.getElementById(id + "-result");
  result.className = "result";
  result.removeAttribute("style");
  result.textContent = "";
  const indicator = document.getElementById(id + "-saved");
  if (indicator) indicator.classList.remove("visible");
}

function answerQuiz(lessonId, selected) {
  const lesson = currentConfig().lessons.find(l => l.id === lessonId);
  const buttons = document.querySelectorAll(".quiz-options .option");
  buttons.forEach((btn, i) => {
    btn.classList.remove("correct", "wrong");
    const badge = btn.querySelector(".opt-state");
    if (badge) badge.textContent = "";
    if (i === lesson.quiz.answer) {
      btn.classList.add("correct");
      if (badge) badge.textContent = "✓ Correta";
    }
    if (i === selected && selected !== lesson.quiz.answer) {
      btn.classList.add("wrong");
      if (badge) badge.textContent = "✕ Incorreta";
    }
  });
  const ok = selected === lesson.quiz.answer;
  state.quizScores[lessonId] = ok;
  save();
  renderSidebar(document.getElementById("search").value);
  const quizTag = document.getElementById("lessonQuizTag");
  if (quizTag) quizTag.classList.toggle("hidden", !ok);
  document.getElementById("quiz-" + lessonId).innerHTML = `<strong>${ok ? "Certo." : "Quase."}</strong> ${escapeHtml(lesson.quiz.explain)}`;
}

function completeLesson(id) {
  const idx = state.done.indexOf(id);
  let nowDone;
  if (idx === -1) {
    state.done.push(id);
    nowDone = true;
  } else {
    state.done.splice(idx, 1);
    nowDone = false;
  }
  save();
  renderSidebar(document.getElementById("search").value);
  const btn = document.getElementById("completeLessonBtn");
  if (btn) {
    btn.textContent = nowDone ? "Concluída ✓ (desmarcar)" : "Marcar como concluída";
    btn.classList.toggle("good", !nowDone);
    btn.classList.toggle("ghost", nowDone);
  }
}

/* ==================== TRAÇO PASSO-A-PASSO ==================== */
function showTraces(scenarioIdx) {
  cleanupViewTimers();
  const scenarios = traceScenarios[currentLang] || [];
  if (typeof scenarioIdx === "number" && scenarioIdx >= 0 && scenarioIdx < scenarios.length) {
    traceScenarioIdx = scenarioIdx;
    traceStepIdx = 0;
  } else if (traceScenarioIdx >= scenarios.length) {
    traceScenarioIdx = 0;
    traceStepIdx = 0;
  }
  state.current = "traces";
  save();
  renderSidebar(document.getElementById("search").value);
  closeSidebar();
  renderTraceView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function selectTraceScenario(idx) {
  stopTraceAutoplay();
  traceScenarioIdx = idx;
  traceStepIdx = 0;
  renderTraceView();
}

function stepTrace(delta) {
  const scenarios = traceScenarios[currentLang] || [];
  const sc = scenarios[traceScenarioIdx];
  if (!sc) return;
  const next = traceStepIdx + delta;
  if (next < 0 || next >= sc.steps.length) {
    stopTraceAutoplay();
    renderTraceView();
    return;
  }
  traceStepIdx = next;
  if (traceStepIdx === sc.steps.length - 1) {
    stopTraceAutoplay();
  }
  renderTraceView();
}

function resetTrace() {
  stopTraceAutoplay();
  traceStepIdx = 0;
  renderTraceView();
}

function toggleTracePlay() {
  const scenarios = traceScenarios[currentLang] || [];
  const sc = scenarios[traceScenarioIdx];
  if (!sc) return;
  if (tracePlayTimer !== null) {
    stopTraceAutoplay();
    renderTraceView();
    return;
  }
  if (traceStepIdx >= sc.steps.length - 1) {
    traceStepIdx = 0;
  }
  renderTraceView();
  tracePlayTimer = setInterval(() => {
    const activeSc = (traceScenarios[currentLang] || [])[traceScenarioIdx];
    if (!activeSc || state.current !== "traces") {
      stopTraceAutoplay();
      return;
    }
    if (traceStepIdx < activeSc.steps.length - 1) {
      traceStepIdx += 1;
      if (traceStepIdx === activeSc.steps.length - 1) {
        stopTraceAutoplay();
      }
      renderTraceView();
    } else {
      stopTraceAutoplay();
      renderTraceView();
    }
  }, 1500);
}

function renderTraceView() {
  const cfg = currentConfig();
  const scenarios = traceScenarios[cfg.id] || [];
  const sc = scenarios[traceScenarioIdx] || scenarios[0];
  if (!sc) return;
  const step = sc.steps[traceStepIdx] || sc.steps[0];
  const hasAddr = sc.steps.some(s => (s.vars || []).some(v => v.addr));
  const isPlaying = tracePlayTimer !== null;
  const relatedLesson = cfg.lessons.find(l => l.id === sc.lessonId);

  const pillsHtml = scenarios.map((item, i) => `
    <button type="button" class="compare-cat-btn ${i === traceScenarioIdx ? "active" : ""}" onclick="selectTraceScenario(${i})">${i + 1}. ${escapeHtml(item.title)}</button>
  `).join("");

  const varsRows = (step.vars || []).map(v => `
    <tr class="mem-row${v.changed ? " changed" : ""}">
      <td><strong>${escapeHtml(v.name)}</strong></td>
      <td>${escapeHtml(v.type || "")}${v.addr ? ` <span class="mem-addr">@${escapeHtml(v.addr)}</span>` : ""}</td>
      <td>${escapeHtml(v.value)}</td>
    </tr>
  `).join("");

  const outText = step.output || "";
  const consoleHtml = outText
    ? `<div class="trace-console">${escapeHtml(outText)}</div>`
    : `<div class="trace-console empty-out">(sem output na consola até este passo)</div>`;

  document.getElementById("main").innerHTML = `<section class="trace-shell">
    <div class="kicker"><span class="kicker-dot" aria-hidden="true"></span>Visualizador de execução · ${cfg.name}</div>
    <h1>Traço passo-a-passo em memória</h1>
    <p class="lesson-summary">Avança linha a linha para ver exatamente o que muda nas variáveis, referências, pilha de chamadas e consola — ideal para dominar algoritmos e perguntas de output em exame.</p>
    <div class="trace-pills" role="group" aria-label="Escolher cenário de traço">${pillsHtml}</div>
    <div class="trace-header-row">
      <div>
        <h2 style="margin-bottom:4px">${escapeHtml(sc.title)}</h2>
        <p style="margin:0;color:var(--muted);font-size:.9rem">${escapeHtml(sc.subtitle)}</p>
      </div>
      ${relatedLesson ? `<button type="button" class="btn ghost btn-sm" onclick="openLesson('${relatedLesson.id}')">Lição: ${escapeHtml(relatedLesson.title)}</button>` : ""}
    </div>
    <div class="trace-grid">
      <div class="trace-code-panel">
        ${buildCodeBoxHtml(`Linha ativa: ${step.line}`, sc.code, cfg.id, cfg.codeLang, step.line)}
        <div class="trace-controls">
          <div class="trace-btn-group">
            <button type="button" class="btn ghost btn-sm" onclick="stepTrace(-1)" ${traceStepIdx === 0 ? "disabled" : ""}>Anterior</button>
            <button type="button" class="btn primary btn-sm" onclick="stepTrace(1)" ${traceStepIdx === sc.steps.length - 1 ? "disabled" : ""}>Seguinte</button>
            <button type="button" class="btn ${isPlaying ? "ghost" : "good"} btn-sm" onclick="toggleTracePlay()">${isPlaying ? "Pausar" : "Reproduzir"}</button>
            <button type="button" class="btn ghost btn-sm" onclick="resetTrace()">Reiniciar</button>
          </div>
          <span class="trace-step-badge">Passo ${traceStepIdx + 1} / ${sc.steps.length}</span>
        </div>
      </div>
      <div class="trace-state-panel">
        <div class="trace-explain">
          <strong>O que esta linha fez:</strong><br>${escapeHtml(step.explain)}
        </div>
        <div class="trace-panel-card">
          <div class="trace-panel-head">
            <span>Estado em Memória / Variáveis</span>
            <span>verde = alterado</span>
          </div>
          <div class="mem-table-wrap">
            <table class="mem-table">
              <thead>
                <tr>
                  <th>Variável</th>
                  <th>${hasAddr ? "Tipo / Endereço" : "Tipo / Frame"}</th>
                  <th>Valor atual</th>
                </tr>
              </thead>
              <tbody>${varsRows}</tbody>
            </table>
          </div>
        </div>
        <div class="trace-panel-card">
          <div class="trace-panel-head"><span>Consola / Output acumulado</span></div>
          ${consoleHtml}
        </div>
      </div>
    </div>
  </section>`;
}

/* ==================== DICIONÁRIO DE ERROS COMUNS ==================== */
function showCommonErrors(focusErrorId = null) {
  cleanupViewTimers();
  state.current = "errors";
  if (focusErrorId) errorFilterText = "";
  save();
  renderSidebar(document.getElementById("search").value);
  closeSidebar();
  renderCommonErrorsView(focusErrorId);
  if (!focusErrorId) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function buildErrorCardsHtml(cfg, list, focusErrorId = null) {
  if (!list.length) {
    return `<div class="empty">Nenhum erro encontrado para esse filtro em ${cfg.name}.</div>`;
  }
  return list.map(err => {
    const lesson = cfg.lessons.find(l => l.id === err.lessonId);
    const isTarget = focusErrorId === err.id;
    return `<article class="error-card${isTarget ? " highlight-target" : ""}" id="err-card-${err.id}">
      <div class="error-card-head">
        <div class="error-card-title-wrap">
          <span class="tag exam">${escapeHtml(err.tag)}</span>
          <h2>${escapeHtml(err.title)}</h2>
        </div>
        ${lesson ? `<button type="button" class="btn ghost btn-sm" onclick="openLesson('${lesson.id}')">Abrir lição: ${escapeHtml(lesson.title)}</button>` : ""}
      </div>
      <div class="error-card-body">
        <p class="error-cause"><strong>Causa:</strong> ${escapeHtml(err.cause)}</p>
        <div class="error-compare-grid">
          <div class="error-col wrong">
            <div class="codebox">
              <div class="code-head">
                <div class="code-head-left">
                  <span class="code-status-pill wrong">✕ Código errado</span>
                </div>
                <button type="button" class="copy-btn" onclick="copyCode(this)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  <span>Copiar</span>
                </button>
              </div>
              <div class="code-scroll"><pre class="code-pre">${highlightCode(err.wrong, cfg.id)}</pre></div>
            </div>
          </div>
          <div class="error-col fixed">
            <div class="codebox">
              <div class="code-head">
                <div class="code-head-left">
                  <span class="code-status-pill fixed">✓ Código corrigido</span>
                </div>
                <button type="button" class="copy-btn" onclick="copyCode(this)">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  <span>Copiar</span>
                </button>
              </div>
              <div class="code-scroll"><pre class="code-pre">${highlightCode(err.fixed, cfg.id)}</pre></div>
            </div>
          </div>
        </div>
      </div>
    </article>`;
  }).join("");
}

function filterCommonErrors(value) {
  errorFilterText = value;
  const cfg = currentConfig();
  const all = commonErrors[cfg.id] || [];
  const f = value.trim().toLowerCase();
  const filtered = f
    ? all.filter(e => [e.title, e.tag, e.cause, e.wrong, e.fixed].join(" ").toLowerCase().includes(f))
    : all;
  const container = document.getElementById("errorsList");
  const countEl = document.getElementById("errorsCount");
  if (container) container.innerHTML = buildErrorCardsHtml(cfg, filtered);
  if (countEl) countEl.textContent = `${filtered.length}/${all.length} erros`;
}

function renderCommonErrorsView(focusErrorId = null) {
  const cfg = currentConfig();
  const all = commonErrors[cfg.id] || [];
  const f = errorFilterText.trim().toLowerCase();
  const filtered = f
    ? all.filter(e => [e.title, e.tag, e.cause, e.wrong, e.fixed].join(" ").toLowerCase().includes(f))
    : all;

  document.getElementById("main").innerHTML = `<section class="errors-shell">
    <div class="kicker"><span class="kicker-dot" aria-hidden="true"></span>Desbloqueio rápido · ${cfg.name}</div>
    <h1>Dicionário de Erros Comuns em ${cfg.name}</h1>
    <p class="lesson-summary">O compilador ou interpretador deu erro? Procura aqui a mensagem ou o sintoma para ver a causa em português simples e a correção lado a lado.</p>
    <div class="errors-filter-bar">
      <input type="search" class="errors-filter-input" id="errorsFilterInput" value="${escapeHtml(errorFilterText)}" placeholder="Filtrar erros de ${cfg.name} (ex.: Null, index, scanf, KeyError...)" oninput="filterCommonErrors(this.value)" aria-label="Filtrar erros comuns">
      <span class="card-counter" id="errorsCount">${filtered.length}/${all.length} erros</span>
    </div>
    <div class="errors-list" id="errorsList">${buildErrorCardsHtml(cfg, filtered, focusErrorId)}</div>
  </section>`;

  if (focusErrorId) {
    const target = document.getElementById("err-card-" + focusErrorId);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

/* ==================== SIMULADO DE EXAME V2 ==================== */
function shuffleArray(items) {
  const arr = items.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function prepareExamQuestion(item) {
  const indexed = item.options.map((text, idx) => ({ text, isCorrect: idx === item.answer }));
  const shuffled = shuffleArray(indexed);
  return {
    q: item.q,
    code: item.code || "",
    options: shuffled.map(o => o.text),
    answer: shuffled.findIndex(o => o.isCorrect),
    explain: item.explain,
    lessonId: item.lessonId
  };
}

function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = String(Math.floor(s / 60)).padStart(2, "0");
  const secs = String(s % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function showExamSimulator() {
  stopTraceAutoplay();
  if (!examSession || examSession.status !== "running") {
    stopExamTimer();
  }
  state.current = "exam-sim";
  save();
  renderSidebar(document.getElementById("search").value);
  closeSidebar();
  renderExamView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startExamSimulator(mode = "quick") {
  stopExamTimer();
  const cfg = currentConfig();
  const isTimed = mode === "timed";
  const targetTotal = isTimed ? 15 : 10;
  const bankPool = shuffleArray(cfg.examBank || []);
  const lessonPool = shuffleArray(
    cfg.lessons.map(l => ({
      q: l.quiz.q,
      code: "",
      options: l.quiz.options,
      answer: l.quiz.answer,
      explain: l.quiz.explain,
      lessonId: l.id
    }))
  );
  const bankTarget = isTimed ? 10 : 6;
  const lessonTarget = targetTotal - Math.min(bankTarget, bankPool.length);
  const combined = [...bankPool.slice(0, bankTarget), ...lessonPool.slice(0, lessonTarget)];
  // Se faltar para completar targetTotal, completa com o resto do bankPool
  if (combined.length < targetTotal) {
    combined.push(...bankPool.slice(bankTarget, bankTarget + (targetTotal - combined.length)));
  }
  const picked = shuffleArray(combined).slice(0, targetTotal);

  examSession = {
    mode: isTimed ? "timed" : "quick",
    status: "running",
    questions: picked.map(prepareExamQuestion),
    index: 0,
    selected: null,
    answers: [],
    remainingSec: isTimed ? 15 * 60 : null,
    timedOut: false
  };

  if (isTimed) {
    examTimerInterval = setInterval(() => {
      if (!examSession || examSession.status !== "running" || state.current !== "exam-sim") {
        stopExamTimer();
        return;
      }
      examSession.remainingSec -= 1;
      const pill = document.getElementById("examTimerPill");
      if (pill) {
        pill.textContent = `⏱ ${formatClock(examSession.remainingSec)}`;
        pill.classList.toggle("urgent", examSession.remainingSec <= 120);
      }
      if (examSession.remainingSec <= 0) {
        finishExamSimulator(true);
      }
    }, 1000);
  }

  renderExamView();
}

function selectExamOption(optIdx) {
  if (!examSession || examSession.status !== "running") return;
  examSession.selected = optIdx;
  document.querySelectorAll(".exam-option").forEach((btn, i) => {
    btn.classList.toggle("selected", i === optIdx);
  });
  const confirmBtn = document.getElementById("examConfirmBtn");
  if (confirmBtn) confirmBtn.disabled = false;
}

function finishExamSimulator(timedOut = false) {
  stopExamTimer();
  if (!examSession) return;
  examSession.timedOut = Boolean(timedOut);
  // Preenche perguntas por responder se o tempo acabou
  while (examSession.answers.length < examSession.questions.length) {
    const q = examSession.questions[examSession.answers.length];
    examSession.answers.push({
      question: q,
      selected: null,
      correct: false
    });
  }
  examSession.status = "finished";
  const total = examSession.questions.length;
  const hits = examSession.answers.filter(a => a.correct).length;
  const score20 = Math.round((hits / total) * 20);
  if (state.bestExamScore === null || score20 > state.bestExamScore) {
    state.bestExamScore = score20;
    save();
    renderSidebar(document.getElementById("search").value);
  }
  renderExamView();
}

function confirmExamAnswer() {
  if (!examSession || examSession.status !== "running" || examSession.selected === null) return;
  const currentQ = examSession.questions[examSession.index];
  examSession.answers.push({
    question: currentQ,
    selected: examSession.selected,
    correct: examSession.selected === currentQ.answer
  });
  examSession.selected = null;
  if (examSession.index + 1 < examSession.questions.length) {
    examSession.index += 1;
    renderExamView();
  } else {
    finishExamSimulator(false);
  }
}

function cancelExamSimulator() {
  stopExamTimer();
  examSession = null;
  renderExamView();
}

function renderExamView() {
  const cfg = currentConfig();
  const main = document.getElementById("main");
  const bestBadge = state.bestExamScore !== null
    ? `<span class="exam-best-badge">Melhor nota: ${state.bestExamScore} / 20</span>`
    : `<span class="tag">Sem tentativas ainda</span>`;

  if (!examSession) {
    const bankCount = (cfg.examBank || []).length + cfg.lessons.length;
    main.innerHTML = `<section class="exam-shell">
      <div class="exam-top">
        <div>
          <div class="kicker"><span class="kicker-dot" aria-hidden="true"></span>Avaliação · ${cfg.name}</div>
          <h1>Simulado de exame de ${cfg.name}</h1>
        </div>
        ${bestBadge}
      </div>
      <p class="lesson-summary">Escolhe o formato de treino. No final recebes a classificação de 0 a 20, diagnóstico por módulo e revisão detalhada de cada erro.</p>
      <div class="exam-modes-grid">
        <article class="exam-mode-card">
          <span class="tag">Sem temporizador</span>
          <h3>Treino rápido (10 perguntas)</h3>
          <p>Ideal para praticar no dia a dia com calma, misturando perguntas de output, armadilhas e conceitos das lições.</p>
          <button type="button" class="btn good" onclick="startExamSimulator('quick')">Iniciar treino rápido</button>
        </article>
        <article class="exam-mode-card">
          <span class="tag exam">15:00 · Modo prova</span>
          <h3>Exame cronometrado (15 perguntas)</h3>
          <p>Simula condições reais de teste com relógio de 15 minutos, aviso nos últimos 2 minutos e entrega automática no fim.</p>
          <button type="button" class="btn primary" onclick="startExamSimulator('timed')">Iniciar exame cronometrado</button>
        </article>
      </div>
      <div class="exam-intro-grid">
        <div class="exam-stat-card">
          <span class="exam-stat-label">Banco disponível</span>
          <span class="exam-stat-value">${bankCount} questões</span>
        </div>
        <div class="exam-stat-card">
          <span class="exam-stat-label">Diagnóstico</span>
          <span class="exam-stat-value">Por módulo</span>
        </div>
        <div class="exam-stat-card">
          <span class="exam-stat-label">Classificação</span>
          <span class="exam-stat-value">Escala 0–20</span>
        </div>
      </div>
      <div class="hero-actions">
        <button type="button" class="btn ghost" onclick="showDashboard()">Voltar à visão geral</button>
      </div>
    </section>`;
    return;
  }

  if (examSession.status === "running") {
    const idx = examSession.index;
    const total = examSession.questions.length;
    const item = examSession.questions[idx];
    const pct = Math.round(((idx + 1) / total) * 100);
    const letters = ["A", "B", "C", "D"];
    const codeHtml = item.code
      ? `<div class="exam-code-wrap">${buildCodeBoxHtml("Analisa o código", item.code, cfg.id, cfg.codeLang)}</div>`
      : "";
    const timerHtml = examSession.mode === "timed"
      ? `<span class="exam-timer-pill${examSession.remainingSec <= 120 ? " urgent" : ""}" id="examTimerPill">⏱ ${formatClock(examSession.remainingSec)}</span>`
      : bestBadge;

    main.innerHTML = `<section class="exam-shell">
      <div class="exam-top">
        <div>
          <div class="kicker"><span class="kicker-dot" aria-hidden="true"></span>${examSession.mode === "timed" ? "Exame cronometrado" : "Treino rápido"} · ${cfg.name}</div>
          <h1>Pergunta ${idx + 1} de ${total}</h1>
        </div>
        ${timerHtml}
      </div>
      <div class="exam-progress-bar">
        <span>Progresso do simulado</span>
        <span>${pct}%</span>
      </div>
      <div class="exam-meter"><i style="width:${pct}%"></i></div>
      <div class="exam-question-card">
        <div class="exam-q-title">${escapeHtml(item.q)}</div>
        ${codeHtml}
        <div class="quiz-options">
          ${item.options.map((opt, i) => `<button type="button" class="option exam-option ${examSession.selected === i ? "selected" : ""}" onclick="selectExamOption(${i})">
            <span class="opt-letter">${letters[i] || i + 1})</span>
            <span class="opt-text">${escapeHtml(opt)}</span>
          </button>`).join("")}
        </div>
        <div class="exam-footer">
          <button type="button" class="btn ghost" onclick="cancelExamSimulator()">Desistir</button>
          <button type="button" class="btn primary" id="examConfirmBtn" onclick="confirmExamAnswer()" ${examSession.selected === null ? "disabled" : ""}>${idx + 1 === total ? "Finalizar e ver nota" : "Confirmar e avançar"}</button>
        </div>
      </div>
    </section>`;
    return;
  }

  const total = examSession.questions.length;
  const hits = examSession.answers.filter(a => a.correct).length;
  const wrongs = examSession.answers.filter(a => !a.correct);
  const score20 = Math.round((hits / total) * 20);
  const verdict = examSession.timedOut
    ? "O tempo terminou! Vê o teu diagnóstico por módulo e revê as questões que ficaram por consolidar."
    : score20 >= 16
    ? "Excelente domínio! Estás bem preparado para o exame."
    : score20 >= 10
    ? "Aprovado! Revê os módulos mais fracos abaixo para subir a nota."
    : "Ainda precisas de consolidar alguns conceitos. Começa pelos módulos destacados abaixo.";

  // Diagnóstico por módulo
  const modStats = new Map();
  for (const ans of examSession.answers) {
    const lesson = cfg.lessons.find(l => l.id === ans.question.lessonId);
    const mod = lesson ? lesson.module : "Geral";
    const entry = modStats.get(mod) || { module: mod, hits: 0, total: 0 };
    entry.total += 1;
    if (ans.correct) entry.hits += 1;
    modStats.set(mod, entry);
  }
  const modRows = Array.from(modStats.values())
    .sort((a, b) => (a.hits / a.total) - (b.hits / b.total))
    .map(m => {
      const pct = Math.round((m.hits / m.total) * 100);
      const isWeak = pct < 70;
      const canOpen = cfg.lessons.some(l => l.module === m.module);
      return `<div class="exam-module-row${isWeak ? " weak" : ""}">
        <div class="exam-module-info">
          <div class="exam-module-head">
            <span>${escapeHtml(m.module)}${isWeak ? " · ponto fraco" : ""}</span>
            <span>${m.hits}/${m.total} (${pct}%)</span>
          </div>
          <div class="meter"><i style="width:${pct}%"></i></div>
        </div>
        ${canOpen ? `<button type="button" class="btn ghost btn-sm" onclick="openModule('${m.module}')">Rever módulo</button>` : ""}
      </div>`;
    }).join("");

  const wrongHtml = wrongs.length
    ? `<h2 style="margin-top:22px">Revisão dos erros (${wrongs.length})</h2>
      <div class="exam-review-list">
        ${wrongs.map(w => {
          const lesson = cfg.lessons.find(l => l.id === w.question.lessonId);
          const codeSnippet = w.question.code
            ? `<div class="exam-code-wrap" style="margin-top:8px">${buildCodeBoxHtml("Código da questão", w.question.code, cfg.id, cfg.codeLang)}</div>`
            : "";
          const userAns = w.selected === null
            ? "Tempo esgotado (sem resposta)"
            : w.question.options[w.selected];
          return `<article class="exam-review-item">
            <div class="exam-review-head">
              <strong>${escapeHtml(w.question.q)}</strong>
              ${lesson ? `<button type="button" class="btn ghost btn-sm" onclick="openLesson('${lesson.id}')">Rever lição: ${escapeHtml(lesson.title)}</button>` : ""}
            </div>
            ${codeSnippet}
            <div class="exam-review-answers">
              <div class="exam-ans-wrong">✕ A tua resposta: ${escapeHtml(userAns)}</div>
              <div class="exam-ans-right">✓ Resposta correta: ${escapeHtml(w.question.options[w.question.answer])}</div>
            </div>
            <p class="exam-ans-explain">${escapeHtml(w.question.explain)}</p>
          </article>`;
        }).join("")}
      </div>`
    : `<div class="callout good" style="margin-top:18px">
        <svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>
        <div><strong>Perfeito!</strong> Acertaste todas as ${total} perguntas sem nenhum erro.</div>
      </div>`;

  main.innerHTML = `<section class="exam-shell">
    <div class="exam-top">
      <div>
        <div class="kicker"><span class="kicker-dot" aria-hidden="true"></span>Resultado final · ${cfg.name}</div>
        <h1>Resultado do simulado</h1>
      </div>
      ${bestBadge}
    </div>
    <div class="exam-score-hero">
      <div>
        <div class="exam-score-big">${score20} / 20</div>
        <p style="margin:8px 0 0;color:var(--muted)">${verdict}</p>
      </div>
      <div class="hero-actions" style="margin-top:0">
        <button type="button" class="btn good" onclick="startExamSimulator('${examSession.mode}')">Repetir modo</button>
        <button type="button" class="btn ghost" onclick="cancelExamSimulator()">Escolher modo</button>
        <button type="button" class="btn ghost" onclick="showDashboard()">Visão geral</button>
      </div>
    </div>
    <div class="exam-intro-grid">
      <div class="exam-stat-card">
        <span class="exam-stat-label">Certas</span>
        <span class="exam-stat-value">${hits} / ${total}</span>
      </div>
      <div class="exam-stat-card">
        <span class="exam-stat-label">Erradas</span>
        <span class="exam-stat-value">${wrongs.length}</span>
      </div>
      <div class="exam-stat-card">
        <span class="exam-stat-label">Melhor nota (${cfg.name})</span>
        <span class="exam-stat-value">${state.bestExamScore} / 20</span>
      </div>
    </div>
    <div class="exam-diag-card">
      <h2 style="margin-bottom:4px">Diagnóstico por módulo</h2>
      <p style="margin:0;color:var(--muted);font-size:.86rem">Os módulos com menos de 70% de acerto aparecem destacados no topo para revisão prioritária.</p>
      <div class="exam-diag-list">${modRows}</div>
    </div>
    ${wrongHtml}
  </section>`;
}

/* ==================== COMPARADOR JAVA VS PYTHON VS C ==================== */
function showCompare(cat, focusTopicId = null) {
  cleanupViewTimers();
  if (cat) compareCategory = cat;
  state.current = "compare";
  save();
  renderSidebar(document.getElementById("search").value);
  closeSidebar();
  renderCompareView(focusTopicId);
  if (!focusTopicId) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function setCompareCategory(cat) {
  compareCategory = cat;
  renderCompareView();
}

function buildCompareCodeCol(langId, label, code) {
  return `<div class="compare-col">
    <div class="codebox">
      <div class="code-head">
        <div class="code-head-left">
          <span class="compare-lang-pill ${langId}">${label}</span>
        </div>
        <button type="button" class="copy-btn" onclick="copyCode(this)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span>Copiar</span>
        </button>
      </div>
      <div class="code-scroll"><pre class="code-pre">${highlightCode(code, langId)}</pre></div>
    </div>
  </div>`;
}

function renderCompareView(focusTopicId = null) {
  const topics = compareCategory === "all"
    ? compareTopics
    : compareTopics.filter(t => t.category === compareCategory);

  const filterHtml = compareCategories.map(c =>
    `<button type="button" class="compare-cat-btn ${compareCategory === c.id ? "active" : ""}" onclick="setCompareCategory('${c.id}')">${c.label}</button>`
  ).join("");

  const cardsHtml = topics.map(topic => `<article class="compare-card" id="compare-card-${topic.id}">
    <div class="compare-card-head">
      <h2>${escapeHtml(topic.title)}</h2>
      <p>${escapeHtml(topic.summary)}</p>
    </div>
    <div class="compare-grid">
      ${buildCompareCodeCol("java", "Java", topic.java)}
      ${buildCompareCodeCol("python", "Python", topic.python)}
      ${buildCompareCodeCol("c", "C", topic.c)}
    </div>
    <div class="compare-note">
      <div class="callout">
        <svg class="callout-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        <div><strong>Diferença-chave:</strong> ${escapeHtml(topic.note)}</div>
      </div>
    </div>
  </article>`).join("");

  document.getElementById("main").innerHTML = `<section class="compare-shell">
    <div class="kicker"><span class="kicker-dot" aria-hidden="true"></span>Cheat sheet lado a lado</div>
    <h1>Comparar Java vs Python vs C</h1>
    <p class="lesson-summary">Compara rapidamente a sintaxe, os tipos, as estruturas de dados e as armadilhas das 3 linguagens para evitar confusões quando estudas várias cadeiras em paralelo.</p>
    <div class="compare-filters" role="group" aria-label="Filtrar categoria de comparação">${filterHtml}</div>
    <div class="compare-list">${cardsHtml}</div>
  </section>`;

  if (focusTopicId) {
    const el = document.getElementById("compare-card-" + focusTopicId);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

/* ==================== EXPORTAR NOTAS & BACKUP JSON ==================== */
function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportNotesMarkdown() {
  const cfg = currentConfig();
  const notesEl = document.getElementById("notes");
  const content = (notesEl ? notesEl.value : localStorage.getItem(cfg.notesKey) || "").trim();
  const today = new Date().toISOString().slice(0, 10);
  const md = `# Notas JavaDex — ${cfg.name}\n\n_Exportado em ${today}_\n\n${content || "(Sem notas registadas ainda.)"}\n`;
  downloadTextFile(`javadex-notas-${cfg.id}-${today}.md`, md, "text/markdown;charset=utf-8");
}

function exportBackupJson() {
  const payload = {
    app: "JavaDex",
    version: 2,
    exportedAt: new Date().toISOString(),
    theme: localStorage.getItem("javadex-theme") || "dark",
    lang: currentLang,
    data: {}
  };
  for (const key of Object.keys(languages)) {
    const cfg = languages[key];
    payload.data[key] = {
      state: safeParseJson(localStorage.getItem(cfg.stateKey), null),
      notes: localStorage.getItem(cfg.notesKey) || "",
      flashIndex: Number(localStorage.getItem(cfg.flashKey) || "0")
    };
  }
  const today = new Date().toISOString().slice(0, 10);
  downloadTextFile(`javadex-backup-${today}.json`, JSON.stringify(payload, null, 2), "application/json;charset=utf-8");
}

function triggerImportBackup() {
  const input = document.getElementById("backupFileInput");
  if (input) {
    input.value = "";
    input.click();
  }
}

function importBackupJson(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const parsed = safeParseJson(String(reader.result || ""), null);
    if (!parsed || parsed.app !== "JavaDex" || !parsed.data || typeof parsed.data !== "object") {
      alert("Ficheiro de backup inválido. Escolhe um ficheiro .json exportado pelo JavaDex.");
      return;
    }
    if (!confirm("Isto vai substituir o teu progresso e notas atuais pelo backup selecionado. Continuar?")) {
      return;
    }
    if (parsed.theme === "dark" || parsed.theme === "light") {
      document.documentElement.dataset.theme = parsed.theme;
      localStorage.setItem("javadex-theme", parsed.theme);
      updateThemeButton();
    }
    for (const key of Object.keys(languages)) {
      const entry = parsed.data[key];
      if (!entry || typeof entry !== "object") continue;
      const cfg = languages[key];
      if (entry.state && typeof entry.state === "object") {
        localStorage.setItem(cfg.stateKey, JSON.stringify(entry.state));
      }
      if (typeof entry.notes === "string") {
        localStorage.setItem(cfg.notesKey, entry.notes);
      }
      if (typeof entry.flashIndex === "number" && Number.isFinite(entry.flashIndex)) {
        localStorage.setItem(cfg.flashKey, String(Math.max(0, Math.floor(entry.flashIndex))));
      }
    }
    const targetLang = parsed.lang && languages[parsed.lang] ? parsed.lang : currentLang;
    setLanguage(targetLang);
    alert("Backup restaurado com sucesso!");
  };
  reader.readAsText(file, "utf-8");
}

/* ==================== POMODORO (COLUNA DIREITA) ==================== */
function playPomodoroBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [0, 0.22].forEach(offset => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = offset === 0 ? 660 : 880;
      gain.gain.setValueAtTime(0.001, ctx.currentTime + offset);
      gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + offset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + offset + 0.19);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + offset);
      osc.stop(ctx.currentTime + offset + 0.2);
    });
  } catch {
    /* Web Audio opcional */
  }
}

function updatePomodoroUI() {
  const formatted = formatClock(pomoRemaining);
  const clockEl = document.getElementById("pomodoroClock");
  const miniEl = document.getElementById("pomodoroMini");
  const btnEl = document.getElementById("pomoToggleBtn");
  const focusBtn = document.getElementById("pomoModeFocus");
  const breakBtn = document.getElementById("pomoModeBreak");
  const statusEl = document.getElementById("pomodoroStatus");

  if (clockEl) clockEl.textContent = formatted;
  if (miniEl) miniEl.textContent = formatted;
  if (btnEl) btnEl.textContent = pomoTimer !== null ? "Pausar" : "Iniciar";
  if (focusBtn) focusBtn.classList.toggle("active", pomoMode === "focus");
  if (breakBtn) breakBtn.classList.toggle("active", pomoMode === "break");
  if (statusEl) {
    if (pomoRemaining === 0) {
      statusEl.textContent = pomoMode === "focus" ? "Foco concluído! Faz uma pausa de 5m." : "Pausa terminada! Pronto para focar.";
    } else if (pomoTimer !== null) {
      statusEl.textContent = pomoMode === "focus" ? "Em foco..." : "Em pausa...";
    } else {
      statusEl.textContent = pomoMode === "focus" ? "Sessão de foco pronta" : "Pausa pronta";
    }
  }
}

function setPomodoroMode(mode) {
  if (!POMO_DURATIONS[mode]) return;
  if (pomoTimer !== null) {
    clearInterval(pomoTimer);
    pomoTimer = null;
  }
  pomoMode = mode;
  pomoRemaining = POMO_DURATIONS[mode];
  updatePomodoroUI();
}

function togglePomodoro() {
  if (pomoTimer !== null) {
    clearInterval(pomoTimer);
    pomoTimer = null;
    updatePomodoroUI();
    return;
  }
  if (pomoRemaining <= 0) {
    pomoRemaining = POMO_DURATIONS[pomoMode];
  }
  pomoTimer = setInterval(() => {
    pomoRemaining -= 1;
    if (pomoRemaining <= 0) {
      pomoRemaining = 0;
      clearInterval(pomoTimer);
      pomoTimer = null;
      playPomodoroBeep();
    }
    updatePomodoroUI();
  }, 1000);
  updatePomodoroUI();
}

function resetPomodoro() {
  if (pomoTimer !== null) {
    clearInterval(pomoTimer);
    pomoTimer = null;
  }
  pomoRemaining = POMO_DURATIONS[pomoMode];
  updatePomodoroUI();
}

/* ==================== UTILITÁRIOS, CHECKLIST & FLASHCARDS ==================== */
function copyCode(btn) {
  const box = btn.closest(".codebox");
  const lines = box.querySelectorAll(".cl");
  const text = lines.length
    ? Array.from(lines, el => el.textContent).join("\n")
    : box.querySelector("pre").textContent;
  const markCopied = () => {
    btn.classList.add("copied");
    const label = btn.querySelector("span");
    const old = label ? label.textContent : btn.textContent;
    if (label) label.textContent = "Copiado";
    else btn.textContent = "Copiado";
    setTimeout(() => {
      btn.classList.remove("copied");
      if (label) label.textContent = old;
      else btn.textContent = old;
    }, 1200);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(markCopied).catch(() => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      markCopied();
    });
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    markCopied();
  }
}

function updateChecklistCount() {
  const list = currentConfig().checklist;
  const count = list.reduce((acc, _, i) => acc + (state.checks[i] ? 1 : 0), 0);
  const el = document.getElementById("checklistCount");
  if (el) el.textContent = `${count}/${list.length}`;
}

function renderChecklist() {
  const list = currentConfig().checklist;
  document.getElementById("examChecklist").innerHTML = list.map((item, i) => `
    <li class="${state.checks[i] ? "checked" : ""}">
      <label class="check-row">
        <input type="checkbox" class="check-box" ${state.checks[i] ? "checked" : ""} onchange="toggleCheck(${i}, this.checked)">
        <span class="check-text">${escapeHtml(item)}</span>
      </label>
    </li>
  `).join("");
  updateChecklistCount();
}

function toggleCheck(i, checked) {
  state.checks[i] = checked;
  save();
  const rows = document.querySelectorAll("#examChecklist li");
  if (rows[i]) rows[i].classList.toggle("checked", checked);
  updateChecklistCount();
}

function getVisibleFlashIndices() {
  const cards = currentConfig().flashcards;
  if (flashOrder.length !== cards.length) {
    flashOrder = cards.map((_, i) => i);
  }
  return flashOnlyUnknown
    ? flashOrder.filter(idx => !state.knownFlash.includes(idx))
    : flashOrder;
}

function renderFlash() {
  const cfg = currentConfig();
  const cards = cfg.flashcards;
  const visible = getVisibleFlashIndices();
  const el = document.getElementById("flashcard");
  const counter = document.getElementById("flashCount");
  const knownBtn = document.getElementById("flashKnownBtn");
  const filterChk = document.getElementById("flashOnlyUnknown");
  if (filterChk) filterChk.checked = flashOnlyUnknown;

  const remaining = cards.length - state.knownFlash.filter(i => i >= 0 && i < cards.length).length;

  if (!visible.length) {
    el.classList.remove("reveal", "known-card");
    el.innerHTML = `<div class="flash-empty">Dominaste todos os flashcards de ${cfg.name}!<br><small style="color:var(--muted);font-weight:500">Desmarca "Só por rever" para voltar a ver todos.</small></div>`;
    if (counter) counter.textContent = "0 por rever";
    if (knownBtn) {
      knownBtn.disabled = true;
      knownBtn.classList.remove("active");
      knownBtn.textContent = "Já sei";
    }
    return;
  }

  const pos = ((flashIndex % visible.length) + visible.length) % visible.length;
  flashIndex = pos;
  const cardIdx = visible[pos];
  const card = cards[cardIdx];
  const isKnown = state.knownFlash.includes(cardIdx);

  el.classList.remove("reveal");
  el.classList.toggle("known-card", isKnown);
  el.innerHTML = `<strong class="flash-q">${escapeHtml(card[0])}</strong><span class="flash-tap">Clica para revelar a resposta</span><div class="flash-answer">${escapeHtml(card[1])}</div>`;

  if (counter) {
    counter.textContent = flashOnlyUnknown
      ? `${pos + 1}/${visible.length} (${remaining} por rever)`
      : `${pos + 1}/${visible.length}`;
  }
  if (knownBtn) {
    knownBtn.disabled = false;
    knownBtn.classList.toggle("active", isKnown);
    knownBtn.textContent = isKnown ? "Já sei ✓" : "Já sei";
  }
  localStorage.setItem(cfg.flashKey, flashIndex);
}

function revealFlash() {
  const el = document.getElementById("flashcard");
  if (el && el.querySelector(".flash-answer")) {
    el.classList.add("reveal");
  }
}

function nextFlash() {
  const visible = getVisibleFlashIndices();
  if (!visible.length) return;
  flashIndex = (flashIndex + 1) % visible.length;
  renderFlash();
}

function prevFlash() {
  const visible = getVisibleFlashIndices();
  if (!visible.length) return;
  flashIndex = (flashIndex - 1 + visible.length) % visible.length;
  renderFlash();
}

function shuffleFlash() {
  const cards = currentConfig().flashcards;
  flashOrder = shuffleArray(cards.map((_, i) => i));
  flashIndex = 0;
  renderFlash();
}

function toggleKnownFlash() {
  const visible = getVisibleFlashIndices();
  if (!visible.length) return;
  const cardIdx = visible[flashIndex % visible.length];
  const pos = state.knownFlash.indexOf(cardIdx);
  if (pos === -1) {
    state.knownFlash.push(cardIdx);
  } else {
    state.knownFlash.splice(pos, 1);
  }
  save();
  renderFlash();
}

function toggleFlashFilter(checked) {
  flashOnlyUnknown = Boolean(checked);
  flashIndex = 0;
  renderFlash();
}

function updateProgress() {
  const list = currentConfig().lessons;
  const pct = Math.round((state.done.length / list.length) * 100);
  document.getElementById("progressChip").innerHTML = `<span class="progress-mini"><i style="width:${pct}%"></i></span><span>${pct}% concluído</span>`;
}

function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === "dark";
  const sunSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
  const moonSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
  const label = isDark ? "Modo claro" : "Modo escuro";
  const btn = document.getElementById("themeBtn");
  btn.setAttribute("aria-label", label);
  btn.setAttribute("title", label);
  btn.innerHTML = `${isDark ? sunSvg : moonSvg}<span class="btn-label">${label}</span>`;
}

function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("javadex-theme", next);
  updateThemeButton();
}

function resetProgress() {
  const cfg = currentConfig();
  if (!confirm(`Queres mesmo limpar progresso, rascunhos, quizzes, simulado, checklist e notas de ${cfg.name}?`)) return;
  cleanupViewTimers();
  state = {
    done: [],
    checks: {},
    current: "dashboard",
    drafts: {},
    quizScores: {},
    knownFlash: [],
    bestExamScore: null
  };
  examSession = null;
  flashOnlyUnknown = false;
  flashIndex = 0;
  flashOrder = cfg.flashcards.map((_, i) => i);
  localStorage.removeItem(cfg.notesKey);
  localStorage.removeItem(cfg.flashKey);
  document.getElementById("notes").value = "";
  save();
  renderChecklist();
  renderFlash();
  showDashboard();
}

/* ==================== EVENT LISTENERS ==================== */
const searchInputEl = document.getElementById("search");
searchInputEl.addEventListener("input", e => {
  renderSidebar(e.target.value);
  renderSearchDropdown(e.target.value);
});
searchInputEl.addEventListener("focus", e => {
  if (e.target.value.trim()) renderSearchDropdown(e.target.value);
});
searchInputEl.addEventListener("keydown", e => {
  const dd = document.getElementById("searchDropdown");
  const isOpen = dd && !dd.hidden && searchResults.length > 0;
  if (e.key === "ArrowDown" && isOpen) {
    e.preventDefault();
    searchActiveIdx = (searchActiveIdx + 1) % searchResults.length;
    updateSearchHighlight();
  } else if (e.key === "ArrowUp" && isOpen) {
    e.preventDefault();
    searchActiveIdx = (searchActiveIdx - 1 + searchResults.length) % searchResults.length;
    updateSearchHighlight();
  } else if (e.key === "Enter" && isOpen) {
    e.preventDefault();
    activateSearchResult(searchActiveIdx >= 0 ? searchActiveIdx : 0);
  } else if (e.key === "Escape") {
    closeSearchDropdown();
    searchInputEl.blur();
  }
});

document.addEventListener("click", e => {
  const wrap = document.getElementById("searchWrap");
  if (wrap && !wrap.contains(e.target)) {
    closeSearchDropdown();
  }
});

document.getElementById("menuBtn").addEventListener("click", () => {
  toggleSidebar();
});

document.getElementById("sidebarBackdrop").addEventListener("click", () => {
  closeSidebar();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closeSidebar();
    closeSearchDropdown();
    return;
  }
  if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
    const editable = document.activeElement && document.activeElement.isContentEditable;
    if (tag === "input" || tag === "textarea" || tag === "select" || editable) return;
    e.preventDefault();
    const searchEl = document.getElementById("search");
    if (searchEl) searchEl.focus();
  }
});

document.getElementById("notes").addEventListener("input", e => {
  localStorage.setItem(currentConfig().notesKey, e.target.value);
  const indicator = document.getElementById("notesSaved");
  if (indicator) {
    indicator.classList.add("visible");
    clearTimeout(notesSaveTimer);
    notesSaveTimer = setTimeout(() => indicator.classList.remove("visible"), 1400);
  }
});

updateThemeButton();
updatePomodoroUI();
const savedLang = localStorage.getItem("javadex-lang");
setLanguage(savedLang && languages[savedLang] ? savedLang : "java");

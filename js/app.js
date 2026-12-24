let currentLang = "java";
let state = {};
let flashIndex = 0;
let notesSaveTimer = null;

function currentConfig() {
  return languages[currentLang] || languages.java;
}

function loadLanguageState(lang) {
  const cfg = languages[lang] || languages.java;
  const raw = JSON.parse(localStorage.getItem(cfg.stateKey) || "{}");
  state = {
    done: Array.isArray(raw.done) ? raw.done : [],
    checks: raw.checks && typeof raw.checks === "object" ? raw.checks : {},
    current: raw.current || cfg.defaultView
  };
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
  currentLang = lang;
  const searchEl = document.getElementById("search");
  if (searchEl) searchEl.value = "";
  loadLanguageState(lang);
  syncLanguageChrome();
  renderChecklist();
  renderFlash();
  updateProgress();
  renderSidebar("");
  const cfg = currentConfig();
  if (state.current && state.current !== "dashboard" && cfg.lessons.some(l => l.id === state.current)) {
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

function renderSidebar(filter = "") {
  const cfg = currentConfig();
  const list = cfg.lessons;
  const sidebar = document.getElementById("sidebar");
  const modules = [...new Set(list.map(l => l.module))];
  const f = filter.trim().toLowerCase();
  const checkSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`;
  const dashSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`;
  const closeSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`;

  let html = `<div class="side-head">
      <div class="side-title">${cfg.sideTitle}</div>
      <button type="button" class="sidebar-close" onclick="closeSidebar()" aria-label="Fechar menu">${closeSvg}</button>
    </div>
    <button type="button" class="nav-item ${state.current === "dashboard" ? "active" : ""}" onclick="showDashboard()">
      <span class="nav-item-main">${dashSvg}<span class="nav-item-title">Visão geral</span></span>
      <span class="nav-item-meta"><small>início</small></span>
    </button>`;

  for (const mod of modules) {
    const allInMod = list.filter(l => l.module === mod);
    const items = allInMod.filter(l => matches(l, f));
    if (!items.length) continue;
    const modDone = allInMod.filter(l => state.done.includes(l.id)).length;
    const modPct = Math.round((modDone / allInMod.length) * 100);
    html += `<div class="side-group">
      <div class="side-group-head">
        <span class="side-group-label">${moduleIcon(mod)}<span>${mod}</span></span>
        <span class="side-group-pct ${modPct === 100 ? "complete" : ""}">${modPct}%</span>
      </div>`;
    for (const lesson of items) {
      const isDone = state.done.includes(lesson.id);
      html += `<button type="button" class="nav-item ${state.current === lesson.id ? "active" : ""} ${isDone ? "done" : ""}" onclick="openLesson('${lesson.id}')">
        <span class="nav-item-main"><span class="nav-item-title">${lesson.title}</span></span>
        <span class="nav-item-meta">
          <small>${lesson.minutes}m</small>
          ${isDone ? `<span class="done-badge" title="Concluída">${checkSvg}</span>` : ""}
        </span>
      </button>`;
    }
    html += `</div>`;
  }

  if (!list.some(l => matches(l, f))) {
    html += `<div class="empty">${cfg.emptySearch}</div>`;
  }
  sidebar.innerHTML = html;
}

function matches(lesson, f) {
  if (!f) return true;
  const hay = [lesson.title, lesson.module, lesson.summary, lesson.level, JSON.stringify(lesson.body)].join(" ").toLowerCase();
  return hay.includes(f);
}

function showDashboard() {
  const cfg = currentConfig();
  const list = cfg.lessons;
  state.current = "dashboard";
  save();
  renderSidebar(document.getElementById("search").value);
  closeSidebar();
  const total = list.length;
  const done = state.done.length;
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
      <span class="module-card-topics">${group.map(l => l.title).join(", ")}</span>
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
            <button type="button" class="btn primary" onclick="openLesson('${cfg.examLessonId}')">Treino de exame</button>
            <button type="button" class="btn ghost" onclick="markAllExam()">Marcar tópicos de exame</button>
          </div>
        </div>
        <div class="hero-emblem" aria-hidden="true">
          <svg class="hero-logo" viewBox="0 0 120 120"><use href="#javadex-emblem"/></svg>
          <span class="hero-wordmark">JavaDex</span>
        </div>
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
        <span><strong>Progresso atual (${cfg.name}):</strong> ${done}/${total} lições concluídas.</span>
        <span class="card-counter">${Math.round((done / total) * 100)}%</span>
      </div>
    </section>`;
}

function firstUnfinished() {
  const list = currentConfig().lessons;
  return list.find(l => !state.done.includes(l.id)) || list[list.length - 1];
}

function openLesson(id) {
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

  document.getElementById("main").innerHTML = `
    <article class="lesson-card">
      <div class="lesson-meta">
        <span class="tag">${currentConfig().name}</span>
        <span class="tag">${lesson.module}</span>
        <span class="tag">${lesson.level}</span>
        <span class="tag">${lesson.minutes} min</span>
        ${lesson.exam ? `<span class="tag exam">sai muito em exame</span>` : `<span class="tag">extra útil</span>`}
      </div>
      <h1>${lesson.title}</h1>
      <p class="lesson-summary">${lesson.summary}</p>
      ${renderLessonPlan(lesson)}
      <div class="lesson-body">${renderLessonSections(lesson)}</div>
      ${renderQuiz(lesson)}
      <div class="lesson-nav">
        <button type="button" class="btn ghost" ${prev ? `onclick="openLesson('${prev.id}')"` : "disabled"}>Anterior</button>
        <button type="button" class="btn good" onclick="completeLesson('${lesson.id}')">${state.done.includes(lesson.id) ? "Concluída" : "Marcar como concluída"}</button>
        <button type="button" class="btn primary" ${next ? `onclick="openLesson('${next.id}')"` : `onclick="showDashboard()"`}>${next ? "Seguinte" : "Voltar ao início"}</button>
      </div>
    </article>`;
  window.scrollTo({top: 0, behavior: "smooth"});
}

function renderLessonPlan(lesson) {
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
    return `<div class="table-wrap"><table class="compare"><tbody>${block.rows.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</tbody></table></div>`;
  }
  if (block.type === "code") {
    return `<div class="codebox">
      <div class="code-head">
        <div class="code-head-left">
          <span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="code-title">${escapeHtml(block.title)}</span>
          <span class="code-lang">${cfg.codeLang}</span>
        </div>
        <button type="button" class="copy-btn" onclick="copyCode(this)">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          <span>Copiar</span>
        </button>
      </div>
      <div class="code-scroll"><pre class="code-pre">${highlightCode(block.code, cfg.id)}</pre></div>
    </div>`;
  }
  if (block.type === "exercise") {
    return `<section class="exercise-card">
      <h3>Exercício prático</h3>
      <p>${block.prompt}</p>
      <textarea id="${block.id}" spellcheck="false" onkeydown="handleTabKey(event)">${escapeHtml(block.starter)}</textarea>
      <span class="editor-hint">Dica de edição: usa a tecla Tab para indentar com 4 espaços.</span>
      <div class="exercise-actions">
        <button type="button" class="btn good" onclick="checkExercise('${block.id}')">Verificar</button>
        <button type="button" class="btn ghost" onclick="showHint('${block.id}')">Dica</button>
        <button type="button" class="btn ghost" onclick="resetExercise('${block.id}')">Repor</button>
      </div>
      <div class="result" id="${block.id}-result" role="status"></div>
    </section>`;
  }
  return "";
}

function handleTabKey(e) {
  if (e.key !== "Tab") return;
  e.preventDefault();
  const ta = e.target;
  const start = ta.selectionStart;
  const end = ta.selectionEnd;
  ta.value = ta.value.slice(0, start) + "    " + ta.value.slice(end);
  ta.selectionStart = ta.selectionEnd = start + 4;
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
        <p>${q.q}</p>
        <div class="quiz-options">
          ${q.options.map((opt, i) => `<button type="button" class="option" onclick="answerQuiz('${lesson.id}', ${i})">
            <span class="opt-letter">${letters[i] || i + 1})</span>
            <span class="opt-text">${opt}</span>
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
  const code = document.getElementById(id).value;
  const result = document.getElementById(id + "-result");
  result.removeAttribute("style");
  const missing = ex.checks.filter(c => !(new RegExp(c.re, "is").test(code)));
  if (missing.length) {
    result.className = "result show no";
    result.innerHTML = `<svg class="result-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
      <div class="result-body"><strong>Ainda falta:</strong><ul>${missing.map(m => `<li>${m.msg}</li>`).join("")}</ul></div>`;
  } else {
    result.className = "result show ok";
    result.innerHTML = `<svg class="result-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>
      <div class="result-body">Boa. A solução cumpre os requisitos principais. Agora tenta executar localmente e testar com mais casos.</div>`;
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

function resetExercise(id) {
  const ex = findExercise(id);
  document.getElementById(id).value = ex.starter;
  const result = document.getElementById(id + "-result");
  result.className = "result";
  result.removeAttribute("style");
  result.textContent = "";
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
  document.getElementById("quiz-" + lessonId).innerHTML = `<strong>${ok ? "Certo." : "Quase."}</strong> ${lesson.quiz.explain}`;
}

function completeLesson(id) {
  if (!state.done.includes(id)) {
    state.done.push(id);
    save();
  }
  openLesson(id);
}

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
        <span class="check-text">${item}</span>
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

function renderFlash() {
  const cfg = currentConfig();
  const cards = cfg.flashcards;
  const idx = flashIndex % cards.length;
  const card = cards[idx];
  const el = document.getElementById("flashcard");
  el.classList.remove("reveal");
  el.innerHTML = `<strong class="flash-q">${card[0]}</strong><span class="flash-tap">Clica para revelar a resposta</span><div class="flash-answer">${card[1]}</div>`;
  const counter = document.getElementById("flashCount");
  if (counter) counter.textContent = `${idx + 1}/${cards.length}`;
  localStorage.setItem(cfg.flashKey, flashIndex);
}

function revealFlash() {
  document.getElementById("flashcard").classList.add("reveal");
}

function nextFlash() {
  const cards = currentConfig().flashcards;
  flashIndex = (flashIndex + 1) % cards.length;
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
  if (!confirm(`Queres mesmo limpar progresso, checklist e notas de ${cfg.name}?`)) return;
  state = {done: [], checks: {}, current: "dashboard"};
  localStorage.removeItem(cfg.notesKey);
  document.getElementById("notes").value = "";
  save();
  renderChecklist();
  showDashboard();
}

function markAllExam() {
  currentConfig().lessons.filter(l => l.exam).forEach(l => {
    if (!state.done.includes(l.id)) state.done.push(l.id);
  });
  save();
  showDashboard();
}

document.getElementById("search").addEventListener("input", e => {
  renderSidebar(e.target.value);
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
setLanguage("java");

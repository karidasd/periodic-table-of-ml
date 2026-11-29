import { ELEMENTS } from '../data/elements.js';
import { CATEGORIES } from '../data/categories.js';
import { MOLECULES } from '../data/molecules.js';
import { ROADMAPS } from '../data/roadmaps.js';
import { I18N } from '../data/i18n.js';

// App State
let currentLang = localStorage.getItem("ml_periodic_lang") || "en";
let isLightMode = localStorage.getItem("ml_periodic_theme") === "light";
let isCardsView = false;

let activeCategoryFilter = null;
let activeMolecule = null;
let activeRoadmap = null;
let searchQuery = "";
let selectedElement = null;

// Skill Mastery Tracker (persisted in localStorage)
let masteredSet = new Set(JSON.parse(localStorage.getItem("ml_periodic_mastered") || "[]"));

// Custom Stack Builder State
let stackBuilderMode = false;
let customStack = new Set(["Py"]);

// Compare State
let compareA = null;
let compareB = null;

// Quiz State
let quizScore = 0;
let quizTotal = 0;
let quizStreak = 0;
let currentQuizQuestion = null;

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  applyLanguage();
  renderGroupHeaders();
  renderRoadmapsBar();
  renderMoleculesBar();
  renderLegend();
  renderPeriodicTable();
  updateMasteredUI();
  updateStats();
  setupEventListeners();
  handleDeepLink();
});

// ==========================================
// THEME & LANGUAGE
// ==========================================
function applyTheme() {
  document.body.classList.toggle("light-mode", isLightMode);
  const btn = document.getElementById("theme-toggle-btn");
  if (btn) btn.textContent = isLightMode ? "🌙" : "☀️";
}

function toggleTheme() {
  isLightMode = !isLightMode;
  localStorage.setItem("ml_periodic_theme", isLightMode ? "light" : "dark");
  applyTheme();
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  const langBtn = document.getElementById("lang-toggle-btn");
  if (langBtn) langBtn.textContent = currentLang.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.placeholder = t("searchPlaceholder");

  const viewLabel = document.getElementById("view-toggle-label");
  if (viewLabel) viewLabel.textContent = isCardsView ? t("tableView") : t("cardsView");

  renderRoadmapsBar();
  renderLegend();
  if (activeRoadmap) renderRoadmapBanner(activeRoadmap);
  if (activeMolecule) setActiveMolecule(activeMolecule);
  updateFilteredCount();
}

function toggleLanguage() {
  currentLang = currentLang === "en" ? "el" : "en";
  localStorage.setItem("ml_periodic_lang", currentLang);
  applyLanguage();
}

// ==========================================
// DEEP-LINKING (?element=, ?stack=, ?roadmap=, ?compare=)
// ==========================================
function handleDeepLink() {
  const params = new URLSearchParams(window.location.search);

  const elSym = params.get("element");
  if (elSym) {
    const found = ELEMENTS.find(e => e.symbol.toLowerCase() === elSym.toLowerCase());
    if (found) openElementModal(found);
  }

  const roadmapId = params.get("roadmap");
  if (roadmapId) {
    const rm = ROADMAPS.find(r => r.id === roadmapId);
    if (rm) setActiveRoadmap(rm);
  }

  const stackParam = params.get("stack");
  if (stackParam) {
    const syms = stackParam.split(",").map(s => s.trim()).filter(s => ELEMENTS.some(e => e.symbol === s));
    if (syms.length > 0) {
      customStack = new Set(syms);
      if (!stackBuilderMode) toggleStackBuilderMode();
      else updateStackVisuals();
    }
  }

  const compareParam = params.get("compare");
  if (compareParam) {
    const parts = compareParam.split(",");
    if (parts.length === 2) {
      const a = ELEMENTS.find(e => e.symbol.toLowerCase() === parts[0].toLowerCase());
      const b = ELEMENTS.find(e => e.symbol.toLowerCase() === parts[1].toLowerCase());
      if (a && b) openCompareModal(a, b);
    }
  }
}

function buildShareUrl(paramsObj) {
  const url = new URL(window.location.href.split("?")[0]);
  Object.entries(paramsObj).forEach(([k, v]) => url.searchParams.set(k, v));
  return url.toString();
}

function copyShareUrl(paramsObj, buttonEl, defaultHtml) {
  const link = buildShareUrl(paramsObj);
  navigator.clipboard.writeText(link).then(() => {
    if (buttonEl) {
      buttonEl.innerHTML = `<span>✓</span> ${t("linkCopied")}`;
      setTimeout(() => { buttonEl.innerHTML = defaultHtml; }, 2000);
    }
  });
}

// ==========================================
// GROUP HEADERS (1 - 18)
// ==========================================
function renderGroupHeaders() {
  const headerContainer = document.getElementById("group-headers");
  if (!headerContainer) return;
  headerContainer.innerHTML = "";

  const groupLabels = {
    1: "Data",
    2: "Core ML",
    4: "Deep",
    5: "Learn",
    12: "Vector",
    13: "Math/DB",
    18: "XAI/Safe"
  };

  for (let g = 1; g <= 18; g++) {
    const div = document.createElement("div");
    div.className = "text-center pb-1";
    div.innerHTML = `
      <div class="text-[10px] font-mono font-bold text-slate-500">${g}</div>
      ${groupLabels[g] ? `<div class="text-[9px] text-slate-400 font-medium truncate">${groupLabels[g]}</div>` : ''}
    `;
    headerContainer.appendChild(div);
  }
}

// ==========================================
// RENDER PERIODIC TABLE & CARDS VIEW
// ==========================================
function renderPeriodicTable() {
  const mainGrid = document.getElementById("periodic-grid");
  const lanthanidesGrid = document.getElementById("lanthanides-grid");
  const actinidesGrid = document.getElementById("actinides-grid");

  mainGrid.innerHTML = "";
  lanthanidesGrid.innerHTML = "";
  actinidesGrid.innerHTML = "";

  ELEMENTS.forEach(el => {
    const tile = createElementTile(el);

    if (el.period === 6 && el.group >= 3 && el.group <= 12) {
      lanthanidesGrid.appendChild(tile);
    } else if (el.period === 7 && el.group >= 3 && el.group <= 12) {
      actinidesGrid.appendChild(tile);
    } else {
      tile.style.gridColumn = el.group;
      tile.style.gridRow = el.period;
      mainGrid.appendChild(tile);
    }
  });

  applyFilters();
}

function createElementTile(el) {
  const cat = CATEGORIES[el.category] || {};
  const tile = document.createElement("div");
  tile.className = "element-tile";
  tile.id = `el-${el.atomicNumber}`;
  tile.dataset.symbol = el.symbol;
  tile.style.setProperty("--active-color", cat.color || "#38bdf8");
  tile.style.setProperty("--glow-color", `${cat.color}66` || "rgba(56, 189, 248, 0.4)");
  tile.style.borderColor = `${cat.color}45`;

  tile.innerHTML = `
    <div class="tile-header">
      <span class="text-[10px] font-bold font-mono" style="color: ${cat.color}">${el.atomicNumber}</span>
      <span class="text-[9px] text-slate-400 font-mono">${el.year}</span>
    </div>
    <div class="tile-symbol" style="color: ${cat.color}">
      ${el.symbol}
    </div>
    <div class="tile-name" title="${el.name}">
      ${el.name}
    </div>
    ${masteredSet.has(el.symbol) ? '<div class="mastered-dot" title="Mastered"></div>' : ''}
  `;

  tile.addEventListener("click", () => {
    if (stackBuilderMode) {
      toggleStackElement(el.symbol);
    } else {
      openElementModal(el);
    }
  });

  return tile;
}

function renderCardsView() {
  const container = document.getElementById("cards-view-container");
  if (!container) return;
  container.innerHTML = "";

  const visibleElements = getFilteredElements();
  visibleElements.forEach(el => {
    const cat = CATEGORIES[el.category] || {};
    const isMastered = masteredSet.has(el.symbol);
    const isSelected = stackBuilderMode && customStack.has(el.symbol);
    const stepIndex = activeRoadmap ? activeRoadmap.steps.indexOf(el.symbol) : -1;

    const card = document.createElement("div");
    card.className = `glass-panel rounded-xl p-4 cursor-pointer transition hover:-translate-y-1 flex flex-col justify-between gap-2.5 ${isSelected ? 'border-emerald-500 border-2' : ''}`;
    card.style.borderColor = isSelected ? '#10b981' : `${cat.color}55`;

    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div class="flex items-center gap-3">
          <div class="w-11 h-11 rounded-lg flex flex-col items-center justify-center font-bold border-2 shrink-0" style="border-color: ${cat.color}; color: ${cat.color}">
            <span class="text-[9px] text-slate-400 font-mono">${el.atomicNumber}</span>
            <span class="text-base leading-none">${el.symbol}</span>
          </div>
          <div>
            <h3 class="text-sm font-bold text-white flex items-center gap-1.5">
              ${el.name}
              ${isMastered ? '<span class="text-emerald-400 text-xs" title="Mastered">✓</span>' : ''}
            </h3>
            <span class="text-[11px] font-medium" style="color: ${cat.color}">${cat.name}</span>
          </div>
        </div>
        ${stepIndex >= 0 ? `<span class="px-2 py-0.5 rounded-full bg-amber-500 text-slate-950 text-[10px] font-extrabold">Step ${stepIndex + 1}</span>` : `<span class="text-[10px] font-mono text-slate-400">${el.year}</span>`}
      </div>
      <p class="text-xs text-slate-300 line-clamp-2">${el.tagline}</p>
      <div class="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px]">
        <span class="text-emerald-400 font-medium truncate max-w-[65%]">${el.latency}</span>
        <span class="text-slate-400 font-mono">${el.difficulty}</span>
      </div>
    `;

    card.addEventListener("click", () => {
      if (stackBuilderMode) {
        toggleStackElement(el.symbol);
        renderCardsView();
      } else {
        openElementModal(el);
      }
    });

    container.appendChild(card);
  });
}

function toggleViewMode() {
  isCardsView = !isCardsView;
  const tableCont = document.getElementById("table-view-container");
  const cardsCont = document.getElementById("cards-view-container");
  const label = document.getElementById("view-toggle-label");

  if (isCardsView) {
    tableCont?.classList.add("hidden");
    cardsCont?.classList.remove("hidden");
    if (label) label.textContent = t("tableView");
    renderCardsView();
  } else {
    cardsCont?.classList.add("hidden");
    tableCont?.classList.remove("hidden");
    if (label) label.textContent = t("cardsView");
  }
}

// ==========================================
// CAREER ROADMAPS & SKILL MASTERY TRACKER
// ==========================================
function renderRoadmapsBar() {
  const bar = document.getElementById("roadmaps-bar");
  if (!bar) return;
  bar.innerHTML = "";

  ROADMAPS.forEach(rm => {
    const btn = document.createElement("button");
    btn.id = `rm-${rm.id}`;
    btn.className = `roadmap-chip px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900/90 text-slate-200 hover:text-white flex items-center gap-1.5 ${activeRoadmap?.id === rm.id ? 'active' : ''}`;
    btn.style.color = rm.color;
    btn.innerHTML = `
      <span>${rm.icon}</span>
      <span class="text-slate-100">${rm.name[currentLang] || rm.name.en}</span>
      <span class="text-[10px] font-mono bg-slate-800 px-1.5 py-0.5 rounded-full text-slate-300">${rm.steps.length}</span>
    `;
    btn.addEventListener("click", () => {
      setActiveRoadmap(activeRoadmap?.id === rm.id ? null : rm);
    });
    bar.appendChild(btn);
  });
}

function setActiveRoadmap(rm) {
  activeRoadmap = rm;
  document.querySelectorAll(".roadmap-chip").forEach(c => c.classList.remove("active"));
  const banner = document.getElementById("roadmap-banner");

  if (rm) {
    activeMolecule = null;
    activeCategoryFilter = null;
    document.querySelectorAll(".molecule-chip, .category-chip").forEach(c => c.classList.remove("active"));
    document.getElementById("molecule-banner")?.classList.add("hidden");
    document.getElementById(`rm-${rm.id}`)?.classList.add("active");
    renderRoadmapBanner(rm);
  } else {
    banner?.classList.add("hidden");
    document.getElementById("chip-all")?.classList.add("active");
  }

  applyFilters();
}

function renderRoadmapBanner(rm) {
  const banner = document.getElementById("roadmap-banner");
  if (!banner) return;

  const masteredInTrack = rm.steps.filter(s => masteredSet.has(s)).length;
  const pct = Math.round((masteredInTrack / rm.steps.length) * 100);

  banner.classList.remove("hidden");
  banner.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div class="max-w-2xl">
        <div class="flex items-center gap-2">
          <span class="text-base">${rm.icon}</span>
          <h3 class="text-sm font-bold text-white">${rm.name[currentLang] || rm.name.en}</h3>
          <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">
            ${t("roadmapReadiness")}: ${pct}% (${masteredInTrack}/${rm.steps.length})
          </span>
        </div>
        <p class="text-xs text-slate-300 mt-1">${rm.description[currentLang] || rm.description.en}</p>
        <div class="flex flex-wrap items-center gap-1.5 mt-2">
          ${rm.steps.map((sym, idx) => `
            <span class="text-[10px] font-mono px-1.5 py-0.5 rounded border ${masteredSet.has(sym) ? 'bg-emerald-950/60 border-emerald-500 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-300'}">
              ${idx + 1}.${sym}${masteredSet.has(sym) ? '✓' : ''}
            </span>
          `).join('<span class="text-slate-600 text-[10px]">→</span>')}
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button id="share-rm-btn" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition flex items-center gap-1.5">
          <span>🔗</span> ${t("shareLink")}
        </button>
        <button id="scaffold-rm-btn" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition flex items-center gap-1.5">
          <span>⚡</span> ${t("exportScaffold")}
        </button>
        <button id="clear-rm-btn" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition">
          ✕
        </button>
      </div>
    </div>
  `;

  document.getElementById("share-rm-btn")?.addEventListener("click", (e) => {
    copyShareUrl({ roadmap: rm.id }, e.currentTarget, `<span>🔗</span> ${t("shareLink")}`);
  });
  document.getElementById("scaffold-rm-btn")?.addEventListener("click", () => {
    openScaffoldModal(rm.steps, rm.name[currentLang] || rm.name.en);
  });
  document.getElementById("clear-rm-btn")?.addEventListener("click", () => setActiveRoadmap(null));
}

function toggleMastered(symbol) {
  if (masteredSet.has(symbol)) {
    masteredSet.delete(symbol);
  } else {
    masteredSet.add(symbol);
  }
  localStorage.setItem("ml_periodic_mastered", JSON.stringify(Array.from(masteredSet)));
  updateMasteredUI();
  renderPeriodicTable();
  if (activeRoadmap) renderRoadmapBanner(activeRoadmap);
}

function updateMasteredUI() {
  const count = masteredSet.size;
  const total = ELEMENTS.length;
  const pct = Math.round((count / total) * 100);
  const counterEl = document.getElementById("mastered-counter");
  const barEl = document.getElementById("mastered-progress-bar");
  if (counterEl) counterEl.textContent = `${count} / ${total}`;
  if (barEl) barEl.style.width = `${pct}%`;
}

// ==========================================
// ARCHITECTURE MOLECULES (BLUEPRINTS)
// ==========================================
function renderMoleculesBar() {
  const bar = document.getElementById("molecules-bar");
  if (!bar) return;
  bar.innerHTML = "";

  MOLECULES.forEach(mol => {
    const btn = document.createElement("button");
    btn.id = `mol-${mol.id}`;
    btn.className = "molecule-chip px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900/90 text-slate-200 hover:text-white flex items-center gap-2";
    btn.style.color = mol.color;
    btn.innerHTML = `
      <span>🧪</span>
      <span class="text-slate-100">${mol.name}</span>
      <span class="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-800" style="color: ${mol.color}">${mol.formula}</span>
    `;
    btn.addEventListener("click", () => {
      setActiveMolecule(activeMolecule?.id === mol.id ? null : mol);
    });
    bar.appendChild(btn);
  });
}

function setActiveMolecule(mol) {
  activeMolecule = mol;
  document.querySelectorAll(".molecule-chip").forEach(c => c.classList.remove("active"));
  const banner = document.getElementById("molecule-banner");

  if (mol) {
    activeRoadmap = null;
    activeCategoryFilter = null;
    document.querySelectorAll(".roadmap-chip, .category-chip").forEach(c => c.classList.remove("active"));
    document.getElementById("roadmap-banner")?.classList.add("hidden");
    document.getElementById(`mol-${mol.id}`)?.classList.add("active");

    if (banner) {
      banner.classList.remove("hidden");
      banner.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div class="flex items-center gap-2">
              <span class="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded font-mono" style="background: ${mol.color}22; color: ${mol.color}; border: 1px solid ${mol.color}55">${mol.formula}</span>
              <h3 class="text-sm font-bold text-white">${mol.name}</h3>
            </div>
            <p class="text-xs text-slate-300 mt-1">${mol.description}</p>
            <div class="text-[11px] text-slate-400 mt-1"><strong class="text-slate-200">${t("bestFor")}:</strong> ${mol.useCase}</div>
          </div>
          <div class="flex items-center gap-2">
            <button id="share-mol-btn" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition flex items-center gap-1.5">
              <span>🔗</span> ${t("shareLink")}
            </button>
            <button id="scaffold-mol-btn" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition flex items-center gap-1.5">
              <span>⚡</span> ${t("exportScaffold")}
            </button>
            <button id="clear-mol-btn" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition">
              ✕
            </button>
          </div>
        </div>
      `;

      document.getElementById("share-mol-btn")?.addEventListener("click", (e) => {
        copyShareUrl({ stack: mol.elements.join(",") }, e.currentTarget, `<span>🔗</span> ${t("shareLink")}`);
      });
      document.getElementById("scaffold-mol-btn")?.addEventListener("click", () => {
        openScaffoldModal(mol.elements, mol.name);
      });
      document.getElementById("clear-mol-btn")?.addEventListener("click", () => setActiveMolecule(null));
    }
  } else {
    banner?.classList.add("hidden");
    document.getElementById("chip-all")?.classList.add("active");
  }

  applyFilters();
}

// ==========================================
// PROJECT SCAFFOLDER MODAL (requirements.txt, Dockerfile, pip)
// ==========================================
function openScaffoldModal(symbols, stackTitle = "Custom ML Stack") {
  const modal = document.getElementById("scaffold-modal");
  const container = document.getElementById("scaffold-content");
  if (!modal || !container) return;

  const selectedObjs = symbols.map(s => ELEMENTS.find(e => e.symbol === s)).filter(Boolean);
  const pipPkgs = selectedObjs.map(e => e.pipPackage).filter(p => p && !p.startsWith("#"));

  // 1. requirements.txt
  const reqsContent = [
    `# ${stackTitle} (${symbols.join("·")})`,
    `# Generated by The Periodic Table of ML & MLOps`,
    "",
    ...selectedObjs.map(e => e.pipPackage).filter(Boolean)
  ].join("\n");

  // 2. Smart Dockerfile
  const needsGpu = symbols.some(s => ["Pt", "Jx", "Vl", "Tr", "Ts"].includes(s));
  const hasFastApi = symbols.includes("Fa");
  const hasStreamlit = symbols.includes("St");
  const baseImg = needsGpu ? "pytorch/pytorch:2.2.0-cuda12.1-cudnn8-runtime" : "python:3.11-slim";
  const exposePort = hasFastApi ? "8000" : (hasStreamlit ? "8501" : "8000");
  const startCmd = hasFastApi
    ? `CMD ["uvicorn", "src.app:app", "--host", "0.0.0.0", "--port", "8000"]`
    : hasStreamlit
      ? `CMD ["streamlit", "run", "app.py", "--server.port=8501", "--server.address=0.0.0.0"]`
      : `CMD ["python", "main.py"]`;

  const dockerContent = [
    `# Auto-configured Dockerfile for ${stackTitle}`,
    `FROM ${baseImg}`,
    "",
    "WORKDIR /app",
    "ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1",
    "",
    "COPY requirements.txt .",
    "RUN pip install --no-cache-dir --upgrade pip && \\",
    "    pip install --no-cache-dir -r requirements.txt",
    "",
    "COPY . .",
    `EXPOSE ${exposePort}`,
    "",
    startCmd
  ].join("\n");

  // 3. One-liner pip install
  const pipOneLiner = pipPkgs.length > 0
    ? `pip install --upgrade pip && pip install ${pipPkgs.map(p => `"${p}"`).join(" ")}`
    : "# No Python pip packages selected";

  const tabs = {
    requirements: { label: "requirements.txt", content: reqsContent },
    dockerfile: { label: "Dockerfile", content: dockerContent },
    cli: { label: "CLI One-Liner", content: pipOneLiner }
  };

  let activeTab = "requirements";

  function renderTabs() {
    container.innerHTML = `
      <div class="flex items-start justify-between pb-4 border-b border-slate-800 mb-4">
        <div>
          <h2 class="text-xl font-bold text-white flex items-center gap-2"><span>⚡</span> ${t("scaffoldTitle")}</h2>
          <p class="text-xs text-slate-400 mt-1">${stackTitle} — <span class="font-mono text-emerald-400">${symbols.join(" · ")}</span></p>
        </div>
        <button id="close-scaffold-btn" class="text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/60 hover:bg-slate-700">✕</button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div class="flex items-center gap-2">
          ${Object.entries(tabs).map(([key, tab]) => `
            <button class="scaffold-tab-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition border ${activeTab === key ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'}" data-tab="${key}">
              ${tab.label}
            </button>
          `).join("")}
        </div>
        <button id="copy-scaffold-content" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold transition flex items-center gap-1.5">
          <span>📋</span> ${t("copyActiveTab")}
        </button>
      </div>

      <pre class="bg-slate-950 p-4 rounded-xl text-xs font-mono text-emerald-400 overflow-x-auto border border-slate-800 leading-relaxed max-h-[50vh]"><code>${escapeHtml(tabs[activeTab].content)}</code></pre>
    `;

    document.getElementById("close-scaffold-btn")?.addEventListener("click", () => modal.classList.add("hidden"));
    document.querySelectorAll(".scaffold-tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        renderTabs();
      });
    });
    document.getElementById("copy-scaffold-content")?.addEventListener("click", (e) => {
      navigator.clipboard.writeText(tabs[activeTab].content).then(() => {
        e.currentTarget.innerHTML = `<span>✓</span> ${t("copied")}`;
        setTimeout(() => { e.currentTarget.innerHTML = `<span>📋</span> ${t("copyActiveTab")}`; }, 1800);
      });
    });
  }

  renderTabs();
  modal.classList.remove("hidden");
}

// ==========================================
// CATEGORY LEGEND & FILTERING
// ==========================================
function renderLegend() {
  const container = document.getElementById("category-legend");
  container.innerHTML = "";

  const allBtn = document.createElement("button");
  allBtn.className = `category-chip ${!activeCategoryFilter && !activeMolecule && !activeRoadmap ? 'active' : ''} px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 flex items-center gap-1.5`;
  allBtn.id = "chip-all";
  allBtn.innerHTML = `<span>⚡</span> <span>${t("allElements")} (${ELEMENTS.length})</span>`;
  allBtn.addEventListener("click", () => {
    setActiveMolecule(null);
    setActiveRoadmap(null);
    setActiveCategory(null);
  });
  container.appendChild(allBtn);

  Object.values(CATEGORIES).forEach(cat => {
    const count = ELEMENTS.filter(e => e.category === cat.id).length;
    const btn = document.createElement("button");
    btn.className = `category-chip ${activeCategoryFilter === cat.id ? 'active' : ''} px-3 py-1.5 rounded-full text-xs font-medium bg-slate-900/90 text-slate-300 hover:text-white flex items-center gap-2`;
    btn.id = `chip-${cat.id}`;
    btn.style.color = cat.color;
    btn.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full inline-block" style="background-color: ${cat.color}; box-shadow: 0 0 6px ${cat.color}"></span>
      <span class="text-slate-200">${cat.name}</span>
      <span class="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded-full font-mono">${count}</span>
    `;
    btn.addEventListener("click", () => {
      setActiveMolecule(null);
      setActiveRoadmap(null);
      setActiveCategory(activeCategoryFilter === cat.id ? null : cat.id);
    });
    container.appendChild(btn);
  });
}

function setActiveCategory(catId) {
  activeCategoryFilter = catId;
  document.querySelectorAll(".category-chip").forEach(c => c.classList.remove("active"));
  if (catId) {
    document.getElementById(`chip-${catId}`)?.classList.add("active");
  } else {
    document.getElementById("chip-all")?.classList.add("active");
  }
  applyFilters();
}

function getFilteredElements() {
  const q = searchQuery.trim().toLowerCase();
  return ELEMENTS.filter(el => {
    if (activeMolecule) return activeMolecule.elements.includes(el.symbol);
    if (activeRoadmap) return activeRoadmap.steps.includes(el.symbol);
    const matchesCategory = !activeCategoryFilter || el.category === activeCategoryFilter;
    const matchesSearch = !q ||
      el.symbol.toLowerCase().includes(q) ||
      el.name.toLowerCase().includes(q) ||
      el.tagline.toLowerCase().includes(q) ||
      el.description.toLowerCase().includes(q) ||
      (CATEGORIES[el.category]?.name || "").toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });
}

function applyFilters() {
  const q = searchQuery.trim().toLowerCase();

  ELEMENTS.forEach(el => {
    const tile = document.getElementById(`el-${el.atomicNumber}`);
    if (!tile) return;

    tile.classList.remove("dimmed", "highlighted", "molecule-active");
    tile.querySelector(".roadmap-step-badge")?.remove();

    if (activeRoadmap) {
      const stepIdx = activeRoadmap.steps.indexOf(el.symbol);
      if (stepIdx >= 0) {
        tile.classList.add("molecule-active");
        const badge = document.createElement("div");
        badge.className = "roadmap-step-badge";
        badge.textContent = `${stepIdx + 1}`;
        badge.title = `Step ${stepIdx + 1} in ${activeRoadmap.name.en}`;
        tile.appendChild(badge);
      } else {
        tile.classList.add("dimmed");
      }
      return;
    }

    if (activeMolecule) {
      if (activeMolecule.elements.includes(el.symbol)) {
        tile.classList.add("molecule-active");
      } else {
        tile.classList.add("dimmed");
      }
      return;
    }

    const matchesCategory = !activeCategoryFilter || el.category === activeCategoryFilter;
    const matchesSearch = !q || 
      el.symbol.toLowerCase().includes(q) || 
      el.name.toLowerCase().includes(q) || 
      el.tagline.toLowerCase().includes(q) ||
      el.description.toLowerCase().includes(q) ||
      (CATEGORIES[el.category]?.name || "").toLowerCase().includes(q);

    if (matchesCategory && matchesSearch) {
      tile.classList.toggle("highlighted", q.length > 0);
    } else {
      tile.classList.add("dimmed");
    }
  });

  if (isCardsView) renderCardsView();
  updateFilteredCount();
}

function updateFilteredCount() {
  const visible = getFilteredElements().length;
  const counter = document.getElementById("visible-counter");
  if (counter) {
    counter.textContent = `${visible} / ${ELEMENTS.length} ${t("elementsVisible")}`;
  }
}

function updateStats() {
  const totalCount = document.getElementById("total-elements-count");
  if (totalCount) totalCount.textContent = ELEMENTS.length;
}

// ==========================================
// CUSTOM STACK BUILDER MODE
// ==========================================
function toggleStackBuilderMode() {
  stackBuilderMode = !stackBuilderMode;
  const btn = document.getElementById("stack-builder-btn");
  const dock = document.getElementById("stack-dock");

  if (stackBuilderMode) {
    setActiveMolecule(null);
    setActiveRoadmap(null);
    btn?.classList.add("bg-emerald-600", "text-white", "border-emerald-400");
    btn?.classList.remove("bg-slate-800", "text-slate-200");
    if (btn) btn.innerHTML = `<span>✓</span> <span>${t("buildingStack")}</span>`;
    dock?.classList.remove("hidden");
  } else {
    btn?.classList.remove("bg-emerald-600", "text-white", "border-emerald-400");
    btn?.classList.add("bg-slate-800", "text-slate-200");
    if (btn) btn.innerHTML = `<span>🧪</span> <span>${t("stackBuilder")}</span>`;
    dock?.classList.add("hidden");
  }

  updateStackVisuals();
}

function toggleStackElement(symbol) {
  if (customStack.has(symbol)) {
    customStack.delete(symbol);
  } else {
    customStack.add(symbol);
  }
  updateStackVisuals();
}

function updateStackVisuals() {
  ELEMENTS.forEach(el => {
    const tile = document.getElementById(`el-${el.atomicNumber}`);
    if (!tile) return;

    tile.querySelector(".stack-badge")?.remove();
    tile.classList.remove("stack-selected");

    if (stackBuilderMode && customStack.has(el.symbol)) {
      tile.classList.add("stack-selected");
      const badge = document.createElement("div");
      badge.className = "stack-badge";
      badge.textContent = "✓";
      tile.appendChild(badge);
    }
  });

  const formulaEl = document.getElementById("custom-stack-formula");
  const countEl = document.getElementById("custom-stack-count");
  const arr = Array.from(customStack);
  if (formulaEl) {
    formulaEl.textContent = arr.length > 0 ? arr.join(" · ") : t("clickToSynthesize");
  }
  if (countEl) {
    countEl.textContent = `${arr.length} ${t("selected")}`;
  }
}

// ==========================================
// ELEMENT DETAIL MODAL
// ==========================================
function openElementModal(el) {
  selectedElement = el;
  const cat = CATEGORIES[el.category] || {};
  const modal = document.getElementById("element-modal");
  const modalContent = document.getElementById("modal-content");
  const isMastered = masteredSet.has(el.symbol);

  const diffColors = {
    Beginner: "text-emerald-400 bg-emerald-950/50 border-emerald-800/60",
    Intermediate: "text-amber-400 bg-amber-950/50 border-amber-800/60",
    Advanced: "text-rose-400 bg-rose-950/50 border-rose-800/60"
  };

  modalContent.innerHTML = `
    <div class="flex items-start justify-between pb-4 border-b border-slate-700/60 gap-4">
      <div class="flex items-center gap-4">
        <div class="w-16 h-16 shrink-0 rounded-xl flex flex-col items-center justify-center font-bold border-2" 
             style="background: var(--bg-card); border-color: ${cat.color}; box-shadow: 0 0 22px ${cat.color}40">
          <span class="text-xs text-slate-400 font-mono">${el.atomicNumber}</span>
          <span class="text-2xl" style="color: ${cat.color}">${el.symbol}</span>
        </div>
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <h2 class="text-2xl font-bold text-white">${el.name}</h2>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold" style="background: ${cat.color}20; color: ${cat.color}; border: 1px solid ${cat.color}45">
              ${cat.name}
            </span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${diffColors[el.difficulty] || ''}">
              ${el.difficulty || 'Intermediate'}
            </span>
          </div>
          <p class="text-sm text-slate-300 mt-1">${el.tagline}</p>
        </div>
      </div>
      <button id="close-modal-btn" class="text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/60 hover:bg-slate-700 transition">✕</button>
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 my-4">
      <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
        <div class="text-[11px] text-slate-400">${t("releaseYear")}</div>
        <div class="text-sm font-semibold text-white font-mono">${el.year}</div>
      </div>
      <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
        <div class="text-[11px] text-slate-400">${t("creatorOrg")}</div>
        <div class="text-sm font-semibold text-white truncate" title="${el.creator}">${el.creator}</div>
      </div>
      <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
        <div class="text-[11px] text-slate-400">${t("perfProfile")}</div>
        <div class="text-sm font-semibold text-emerald-400 truncate" title="${el.latency}">${el.latency}</div>
      </div>
      <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
        <div class="text-[11px] text-slate-400">${t("installPkg")}</div>
        <div class="text-xs font-semibold text-sky-400 font-mono truncate" title="${el.pipPackage}">${el.pipPackage}</div>
      </div>
    </div>

    <div class="text-sm text-slate-300 leading-relaxed mb-4">${el.description}</div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
      <div class="bg-emerald-950/25 border border-emerald-900/50 rounded-lg p-3.5">
        <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-2">
          <span>✓</span> ${t("optimalUseCases")}
        </h4>
        <ul class="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          ${el.whenToUse.map(u => `<li>${u}</li>`).join('')}
        </ul>
      </div>

      <div class="bg-rose-950/25 border border-rose-900/50 rounded-lg p-3.5">
        <h4 class="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5 mb-2">
          <span>⚠</span> ${t("antiPatterns")}
        </h4>
        <ul class="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          ${el.whenNotToUse.map(u => `<li>${u}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="my-4">
      <div class="flex items-center justify-between pb-1.5">
        <span class="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
          <span>💻</span> ${t("quickstartRecipe")}
        </span>
        <button id="copy-code-btn" class="text-xs px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition flex items-center gap-1">
          <span>📋</span> ${t("copyCode")}
        </button>
      </div>
      <pre class="bg-slate-950 p-3.5 rounded-lg text-xs font-mono text-emerald-400 overflow-x-auto border border-slate-800 leading-relaxed"><code>${escapeHtml(el.codeSnippet)}</code></pre>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-700/60 mt-4">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="text-xs text-slate-400 font-medium mr-1">${t("synergies")}</span>
        ${el.synergies.map(s => {
          const match = ELEMENTS.find(item => item.name.toLowerCase() === s.toLowerCase());
          if (match) {
            return `<button class="synergy-jump-btn px-2 py-0.5 rounded text-[11px] bg-slate-800 hover:bg-sky-900/60 hover:border-sky-500 text-sky-300 border border-slate-700 transition" data-num="${match.atomicNumber}">${s} ↗</button>`;
          }
          return `<span class="px-2 py-0.5 rounded text-[11px] bg-slate-800/60 text-slate-400 border border-slate-800">${s}</span>`;
        }).join('')}
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <button id="toggle-mastered-btn" class="text-xs font-bold px-3 py-2 rounded-lg transition border ${isMastered ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'}">
          ${isMastered ? t("masteredBadge") : t("markMastered")}
        </button>
        <button id="share-element-btn" class="text-xs font-semibold px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition">
          <span>🔗</span> ${t("shareLink")}
        </button>
        <button id="open-compare-from-modal" class="text-xs font-semibold px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition">
          <span>⚖️</span> ${t("compare")}
        </button>
        <a href="${el.docsUrl}" target="_blank" rel="noopener noreferrer" 
           class="text-xs font-semibold px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white transition">
          ${t("officialDocs")}
        </a>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");

  document.getElementById("close-modal-btn")?.addEventListener("click", closeModal);
  document.getElementById("copy-code-btn")?.addEventListener("click", () => {
    navigator.clipboard.writeText(el.codeSnippet).then(() => {
      const btn = document.getElementById("copy-code-btn");
      if (btn) btn.innerHTML = `<span>✓</span> ${t("copied")}`;
      setTimeout(() => { if (btn) btn.innerHTML = `<span>📋</span> ${t("copyCode")}`; }, 2000);
    });
  });

  document.getElementById("toggle-mastered-btn")?.addEventListener("click", () => {
    toggleMastered(el.symbol);
    openElementModal(el);
  });

  document.getElementById("share-element-btn")?.addEventListener("click", (e) => {
    copyShareUrl({ element: el.symbol }, e.currentTarget, `<span>🔗</span> ${t("shareLink")}`);
  });

  document.querySelectorAll(".synergy-jump-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const targetNum = parseInt(btn.dataset.num, 10);
      const nextEl = ELEMENTS.find(e => e.atomicNumber === targetNum);
      if (nextEl) openElementModal(nextEl);
    });
  });

  document.getElementById("open-compare-from-modal")?.addEventListener("click", () => {
    closeModal();
    const peer = ELEMENTS.find(e => e.category === el.category && e.atomicNumber !== el.atomicNumber) || ELEMENTS[0];
    openCompareModal(el, peer);
  });
}

function closeModal() {
  document.getElementById("element-modal")?.classList.add("hidden");
  selectedElement = null;
}

// ==========================================
// SIDE-BY-SIDE COMPARE MODAL
// ==========================================
function openCompareModal(elA, elB) {
  compareA = elA || ELEMENTS.find(e => e.symbol === "Db") || ELEMENTS[0];
  compareB = elB || ELEMENTS.find(e => e.symbol === "Pl") || ELEMENTS[1];
  document.getElementById("compare-modal")?.classList.remove("hidden");
  renderCompareContent();
}

function renderCompareContent() {
  const container = document.getElementById("compare-content");
  if (!container) return;

  const optionsHtml = (selectedSym) => ELEMENTS.map(e => 
    `<option value="${e.symbol}" ${e.symbol === selectedSym ? 'selected' : ''}>${e.name} (${e.symbol}) — ${CATEGORIES[e.category]?.name}</option>`
  ).join("");

  const renderCard = (el) => {
    const cat = CATEGORIES[el.category] || {};
    return `
      <div class="bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col gap-3">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-lg flex flex-col items-center justify-center font-bold border-2 shrink-0" style="border-color:${cat.color}; color:${cat.color}">
            <span class="text-[9px] text-slate-400 font-mono">${el.atomicNumber}</span>
            <span class="text-lg leading-none">${el.symbol}</span>
          </div>
          <div>
            <h3 class="text-lg font-bold text-white">${el.name}</h3>
            <span class="text-[11px] font-medium" style="color:${cat.color}">${cat.name}</span>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2 text-xs">
          <div class="bg-slate-950/80 p-2 rounded border border-slate-800">
            <span class="text-slate-500 block text-[10px]">${t("releaseYear")}</span>
            <span class="text-slate-200 font-semibold">${el.year} · ${el.creator}</span>
          </div>
          <div class="bg-slate-950/80 p-2 rounded border border-slate-800">
            <span class="text-slate-500 block text-[10px]">${t("perfProfile")}</span>
            <span class="text-emerald-400 font-semibold">${el.latency}</span>
          </div>
        </div>
        <p class="text-xs text-slate-300 leading-relaxed">${el.description}</p>
        <div class="bg-emerald-950/20 border border-emerald-900/40 rounded-lg p-2.5">
          <div class="text-[10px] font-bold uppercase text-emerald-400 mb-1">✓ ${t("bestFor")}</div>
          <ul class="text-[11px] text-slate-300 space-y-1 list-disc list-inside">
            ${el.whenToUse.map(u => `<li>${u}</li>`).join('')}
          </ul>
        </div>
        <div class="bg-rose-950/20 border border-rose-900/40 rounded-lg p-2.5">
          <div class="text-[10px] font-bold uppercase text-rose-400 mb-1">⚠ ${t("tradeoffs")}</div>
          <ul class="text-[11px] text-slate-300 space-y-1 list-disc list-inside">
            ${el.whenNotToUse.map(u => `<li>${u}</li>`).join('')}
          </ul>
        </div>
        <pre class="bg-slate-950 p-2.5 rounded-lg text-[11px] font-mono text-emerald-400 overflow-x-auto border border-slate-800"><code>${escapeHtml(el.codeSnippet)}</code></pre>
      </div>
    `;
  };

  container.innerHTML = `
    <div class="flex items-center justify-between pb-4 border-b border-slate-800 mb-4 gap-3">
      <div>
        <h2 class="text-xl font-bold text-white flex items-center gap-2"><span>⚖️</span> ${t("compareTitle")}</h2>
        <p class="text-xs text-slate-400">${t("compareSubtitle")}</p>
      </div>
      <div class="flex items-center gap-2">
        <button id="share-compare-btn" class="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition">
          <span>🔗</span> ${t("shareLink")}
        </button>
        <button id="close-compare-btn" class="text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/60 hover:bg-slate-700">✕</button>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
      <select id="compare-select-a" class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:border-sky-500 outline-none">
        ${optionsHtml(compareA.symbol)}
      </select>
      <select id="compare-select-b" class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:border-sky-500 outline-none">
        ${optionsHtml(compareB.symbol)}
      </select>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      ${renderCard(compareA)}
      ${renderCard(compareB)}
    </div>
  `;

  document.getElementById("close-compare-btn")?.addEventListener("click", () => {
    document.getElementById("compare-modal")?.classList.add("hidden");
  });
  document.getElementById("share-compare-btn")?.addEventListener("click", (e) => {
    copyShareUrl({ compare: `${compareA.symbol},${compareB.symbol}` }, e.currentTarget, `<span>🔗</span> ${t("shareLink")}`);
  });
  document.getElementById("compare-select-a")?.addEventListener("change", (e) => {
    compareA = ELEMENTS.find(item => item.symbol === e.target.value);
    renderCompareContent();
  });
  document.getElementById("compare-select-b")?.addEventListener("change", (e) => {
    compareB = ELEMENTS.find(item => item.symbol === e.target.value);
    renderCompareContent();
  });
}

// ==========================================
// QUIZ & FLASHCARD MODE
// ==========================================
function startQuiz() {
  quizScore = 0;
  quizTotal = 0;
  quizStreak = 0;
  document.getElementById("quiz-modal")?.classList.remove("hidden");
  nextQuizQuestion();
}

function nextQuizQuestion() {
  const target = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
  const distractors = ELEMENTS.filter(e => e.atomicNumber !== target.atomicNumber);
  const shuffled = distractors.sort(() => 0.5 - Math.random()).slice(0, 3);
  const options = [...shuffled, target].sort(() => 0.5 - Math.random());

  currentQuizQuestion = { target, options };

  const quizContainer = document.getElementById("quiz-content");
  if (!quizContainer) return;

  quizContainer.innerHTML = `
    <div class="text-center pb-4">
      <div class="text-xs font-bold text-sky-400 uppercase tracking-wider">${t("quizTitle")}</div>
      <div class="flex items-center justify-center gap-4 text-xs text-slate-400 mt-1.5">
        <span>Score: <strong class="text-emerald-400 font-mono">${quizScore} / ${quizTotal}</strong></span>
        <span>•</span>
        <span>Streak: <strong class="text-amber-400 font-mono">🔥 ${quizStreak}</strong></span>
      </div>
    </div>

    <div class="bg-slate-900/90 border border-slate-700 p-5 rounded-xl text-center my-3">
      <div class="text-[11px] text-slate-400 mb-2 font-mono uppercase">${t("identifyPrompt")}</div>
      <div class="text-base font-semibold text-white mb-2">"${target.tagline}"</div>
      <div class="text-xs text-slate-300 italic">${t("hintLabel")} ${target.whenToUse[0] || ""}</div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
      ${options.map(opt => `
        <button class="quiz-option-btn p-3 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-left transition flex items-center justify-between" data-num="${opt.atomicNumber}">
          <div>
            <div class="font-bold text-white text-sm">${opt.name}</div>
            <div class="text-[11px] text-slate-400">${CATEGORIES[opt.category]?.name || ""}</div>
          </div>
          <span class="font-bold text-base text-sky-400 font-mono px-2 py-0.5 bg-slate-900 rounded">${opt.symbol}</span>
        </button>
      `).join('')}
    </div>

    <div id="quiz-feedback" class="text-center font-semibold text-sm min-h-[24px]"></div>
  `;

  document.querySelectorAll(".quiz-option-btn").forEach(btn => {
    btn.addEventListener("click", () => handleQuizAnswer(parseInt(btn.dataset.num, 10)));
  });
}

function handleQuizAnswer(selectedNum) {
  const isCorrect = selectedNum === currentQuizQuestion.target.atomicNumber;
  quizTotal++;
  if (isCorrect) {
    quizScore++;
    quizStreak++;
  } else {
    quizStreak = 0;
  }

  const feedback = document.getElementById("quiz-feedback");
  if (feedback) {
    feedback.innerHTML = isCorrect 
      ? `<span class="text-emerald-400">✓ ${currentQuizQuestion.target.name} (${currentQuizQuestion.target.symbol})</span>` 
      : `<span class="text-rose-400">✗ ${currentQuizQuestion.target.name} (${currentQuizQuestion.target.symbol})</span>`;
  }

  document.querySelectorAll(".quiz-option-btn").forEach(btn => {
    const num = parseInt(btn.dataset.num, 10);
    if (num === currentQuizQuestion.target.atomicNumber) {
      btn.classList.add("bg-emerald-950", "border-emerald-500");
    } else if (num === selectedNum && !isCorrect) {
      btn.classList.add("bg-rose-950", "border-rose-500");
    }
    btn.disabled = true;
  });

  setTimeout(() => nextQuizQuestion(), 1500);
}

// ==========================================
// UTILITIES & EVENT LISTENERS
// ==========================================
function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function setupEventListeners() {
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      if (searchQuery.trim().length > 0) {
        if (activeMolecule) setActiveMolecule(null);
        if (activeRoadmap) setActiveRoadmap(null);
      }
      applyFilters();
    });
  }

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput?.focus();
    } else if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput?.focus();
    } else if (e.key === "Escape") {
      closeModal();
      ["quiz-modal", "compare-modal", "scaffold-modal"].forEach(id => {
        document.getElementById(id)?.classList.add("hidden");
      });
    }
  });

  document.getElementById("theme-toggle-btn")?.addEventListener("click", toggleTheme);
  document.getElementById("lang-toggle-btn")?.addEventListener("click", toggleLanguage);
  document.getElementById("view-toggle-btn")?.addEventListener("click", toggleViewMode);

  document.getElementById("random-element-btn")?.addEventListener("click", () => {
    const randomEl = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
    openElementModal(randomEl);
  });

  document.getElementById("compare-btn")?.addEventListener("click", () => openCompareModal());
  document.getElementById("stack-builder-btn")?.addEventListener("click", toggleStackBuilderMode);

  document.getElementById("open-scaffold-btn")?.addEventListener("click", () => {
    openScaffoldModal(Array.from(customStack), "Custom ML Molecule");
  });

  document.getElementById("share-custom-stack-btn")?.addEventListener("click", (e) => {
    copyShareUrl({ stack: Array.from(customStack).join(",") }, e.currentTarget, `<span>🔗</span> ${t("shareLink")}`);
  });

  document.getElementById("clear-custom-stack-btn")?.addEventListener("click", () => {
    customStack.clear();
    updateStackVisuals();
  });

  document.getElementById("start-quiz-btn")?.addEventListener("click", startQuiz);
  document.getElementById("close-quiz-btn")?.addEventListener("click", () => {
    document.getElementById("quiz-modal")?.classList.add("hidden");
  });

  ["element-modal", "quiz-modal", "compare-modal", "scaffold-modal"].forEach(id => {
    document.getElementById(id)?.addEventListener("click", (e) => {
      if (e.target.id === id) document.getElementById(id)?.classList.add("hidden");
    });
  });
}

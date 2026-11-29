import { ELEMENTS } from '../data/elements.js';
import { CATEGORIES } from '../data/categories.js';
import { MOLECULES } from '../data/molecules.js';

let activeCategoryFilter = null;
let activeMolecule = null;
let searchQuery = "";
let selectedElement = null;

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

document.addEventListener("DOMContentLoaded", () => {
  renderGroupHeaders();
  renderLegend();
  renderMoleculesBar();
  renderPeriodicTable();
  setupEventListeners();
  updateStats();
});

// ==========================================
// RENDER GROUP HEADERS (1 - 18)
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
// RENDER PERIODIC TABLE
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

// ==========================================
// RENDER CATEGORY LEGEND
// ==========================================
function renderLegend() {
  const container = document.getElementById("category-legend");
  container.innerHTML = "";

  const allBtn = document.createElement("button");
  allBtn.className = "category-chip active px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 flex items-center gap-1.5";
  allBtn.id = "chip-all";
  allBtn.innerHTML = `<span>⚡</span> <span>All (${ELEMENTS.length})</span>`;
  allBtn.addEventListener("click", () => {
    setActiveMolecule(null);
    setActiveCategory(null);
  });
  container.appendChild(allBtn);

  Object.values(CATEGORIES).forEach(cat => {
    const count = ELEMENTS.filter(e => e.category === cat.id).length;
    const btn = document.createElement("button");
    btn.className = "category-chip px-3 py-1.5 rounded-full text-xs font-medium bg-slate-900/90 text-slate-300 hover:text-white flex items-center gap-2";
    btn.id = `chip-${cat.id}`;
    btn.style.color = cat.color;
    btn.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full inline-block" style="background-color: ${cat.color}; box-shadow: 0 0 6px ${cat.color}"></span>
      <span class="text-slate-200">${cat.name}</span>
      <span class="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded-full font-mono">${count}</span>
    `;
    btn.addEventListener("click", () => {
      setActiveMolecule(null);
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
    activeCategoryFilter = null;
    document.querySelectorAll(".category-chip").forEach(c => c.classList.remove("active"));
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
            <div class="text-[11px] text-slate-400 mt-1"><strong class="text-slate-200">Best for:</strong> ${mol.useCase}</div>
          </div>
          <div class="flex items-center gap-2">
            <button id="copy-mol-reqs" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition flex items-center gap-1.5">
              <span>📋</span> Copy requirements.txt
            </button>
            <button id="clear-mol-btn" class="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition">
              ✕ Clear
            </button>
          </div>
        </div>
      `;

      document.getElementById("copy-mol-reqs")?.addEventListener("click", () => {
        const reqText = generateRequirementsText(mol.elements);
        navigator.clipboard.writeText(reqText).then(() => {
          const b = document.getElementById("copy-mol-reqs");
          if (b) b.innerHTML = `<span>✓</span> Copied requirements.txt!`;
          setTimeout(() => { if (b) b.innerHTML = `<span>📋</span> Copy requirements.txt`; }, 2000);
        });
      });

      document.getElementById("clear-mol-btn")?.addEventListener("click", () => setActiveMolecule(null));
    }
  } else {
    banner?.classList.add("hidden");
    document.getElementById("chip-all")?.classList.add("active");
  }

  applyFilters();
}

function generateRequirementsText(symbols) {
  const lines = ["# Generated by The Periodic Table of ML & MLOps"];
  symbols.forEach(sym => {
    const el = ELEMENTS.find(e => e.symbol === sym);
    if (el && el.pipPackage) {
      lines.push(el.pipPackage);
    }
  });
  return lines.join("\n");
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
    btn?.classList.add("bg-emerald-600", "text-white", "border-emerald-400");
    btn?.classList.remove("bg-slate-800", "text-slate-200");
    if (btn) btn.innerHTML = `<span>✓</span> Building Stack...`;
    dock?.classList.remove("hidden");
  } else {
    btn?.classList.remove("bg-emerald-600", "text-white", "border-emerald-400");
    btn?.classList.add("bg-slate-800", "text-slate-200");
    if (btn) btn.innerHTML = `<span>🧪</span> Stack Builder`;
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

    // Remove existing badge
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

  // Update dock content
  const formulaEl = document.getElementById("custom-stack-formula");
  const countEl = document.getElementById("custom-stack-count");
  const arr = Array.from(customStack);
  if (formulaEl) {
    formulaEl.textContent = arr.length > 0 ? arr.join(" · ") : "Click any elements on the table to synthesize your stack";
  }
  if (countEl) {
    countEl.textContent = `${arr.length} selected`;
  }
}

// ==========================================
// FILTER & SEARCH LOGIC
// ==========================================
function applyFilters() {
  const q = searchQuery.trim().toLowerCase();

  ELEMENTS.forEach(el => {
    const tile = document.getElementById(`el-${el.atomicNumber}`);
    if (!tile) return;

    tile.classList.remove("dimmed", "highlighted", "molecule-active");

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

  updateFilteredCount();
}

function updateFilteredCount() {
  const visible = document.querySelectorAll(".element-tile:not(.dimmed)").length;
  const counter = document.getElementById("visible-counter");
  if (counter) {
    counter.textContent = `${visible} / ${ELEMENTS.length} elements`;
  }
}

function updateStats() {
  const totalCount = document.getElementById("total-elements-count");
  if (totalCount) totalCount.textContent = ELEMENTS.length;
}

// ==========================================
// ELEMENT DETAIL MODAL
// ==========================================
function openElementModal(el) {
  selectedElement = el;
  const cat = CATEGORIES[el.category] || {};
  const modal = document.getElementById("element-modal");
  const modalContent = document.getElementById("modal-content");

  const diffColors = {
    Beginner: "text-emerald-400 bg-emerald-950/50 border-emerald-800/60",
    Intermediate: "text-amber-400 bg-amber-950/50 border-amber-800/60",
    Advanced: "text-rose-400 bg-rose-950/50 border-rose-800/60"
  };

  modalContent.innerHTML = `
    <!-- Header -->
    <div class="flex items-start justify-between pb-4 border-b border-slate-700/60 gap-4">
      <div class="flex items-center gap-4">
        <div class="w-16 h-16 shrink-0 rounded-xl flex flex-col items-center justify-center font-bold border-2" 
             style="background: rgba(15, 23, 42, 0.95); border-color: ${cat.color}; box-shadow: 0 0 22px ${cat.color}40">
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
      <button id="close-modal-btn" class="text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/60 hover:bg-slate-700 transition">
        ✕
      </button>
    </div>

    <!-- Key Metadata Chips -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-3 my-4">
      <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
        <div class="text-[11px] text-slate-400">Release Year</div>
        <div class="text-sm font-semibold text-white font-mono">${el.year}</div>
      </div>
      <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
        <div class="text-[11px] text-slate-400">Creator / Org</div>
        <div class="text-sm font-semibold text-white truncate" title="${el.creator}">${el.creator}</div>
      </div>
      <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
        <div class="text-[11px] text-slate-400">Performance Profile</div>
        <div class="text-sm font-semibold text-emerald-400 truncate" title="${el.latency}">${el.latency}</div>
      </div>
      <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
        <div class="text-[11px] text-slate-400">Install Package</div>
        <div class="text-xs font-semibold text-sky-400 font-mono truncate" title="${el.pipPackage}">${el.pipPackage}</div>
      </div>
    </div>

    <!-- Description -->
    <div class="text-sm text-slate-300 leading-relaxed mb-4">
      ${el.description}
    </div>

    <!-- When To Use & When NOT To Use -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
      <div class="bg-emerald-950/25 border border-emerald-900/50 rounded-lg p-3.5">
        <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-2">
          <span>✓</span> Optimal Production Use Cases
        </h4>
        <ul class="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          ${el.whenToUse.map(u => `<li>${u}</li>`).join('')}
        </ul>
      </div>

      <div class="bg-rose-950/25 border border-rose-900/50 rounded-lg p-3.5">
        <h4 class="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5 mb-2">
          <span>⚠</span> When NOT to Use / Anti-Patterns
        </h4>
        <ul class="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          ${el.whenNotToUse.map(u => `<li>${u}</li>`).join('')}
        </ul>
      </div>
    </div>

    <!-- Code Snippet -->
    <div class="my-4">
      <div class="flex items-center justify-between pb-1.5">
        <span class="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
          <span>💻</span> Quickstart &amp; Production Recipe
        </span>
        <button id="copy-code-btn" class="text-xs px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition flex items-center gap-1">
          <span>📋</span> Copy Code
        </button>
      </div>
      <pre class="bg-slate-950 p-3.5 rounded-lg text-xs font-mono text-emerald-400 overflow-x-auto border border-slate-800 leading-relaxed"><code>${escapeHtml(el.codeSnippet)}</code></pre>
    </div>

    <!-- Clickable Synergies & Actions -->
    <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-700/60 mt-4">
      <div class="flex flex-wrap items-center gap-1.5">
        <span class="text-xs text-slate-400 font-medium mr-1">Synergies:</span>
        ${el.synergies.map(s => {
          const match = ELEMENTS.find(item => item.name.toLowerCase() === s.toLowerCase());
          if (match) {
            return `<button class="synergy-jump-btn px-2 py-0.5 rounded text-[11px] bg-slate-800 hover:bg-sky-900/60 hover:border-sky-500 text-sky-300 border border-slate-700 transition" data-num="${match.atomicNumber}">${s} ↗</button>`;
          }
          return `<span class="px-2 py-0.5 rounded text-[11px] bg-slate-800/60 text-slate-400 border border-slate-800">${s}</span>`;
        }).join('')}
      </div>
      <div class="flex items-center gap-2">
        <button id="open-compare-from-modal" class="text-xs font-semibold px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition flex items-center gap-1.5">
          <span>⚖️</span> Compare
        </button>
        <a href="${el.docsUrl}" target="_blank" rel="noopener noreferrer" 
           class="text-xs font-semibold px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-1.5 transition">
          <span>Official Docs ↗</span>
        </a>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");

  document.getElementById("close-modal-btn")?.addEventListener("click", closeModal);
  document.getElementById("copy-code-btn")?.addEventListener("click", () => {
    navigator.clipboard.writeText(el.codeSnippet).then(() => {
      const btn = document.getElementById("copy-code-btn");
      if (btn) btn.innerHTML = `<span>✓</span> Copied!`;
      setTimeout(() => { if (btn) btn.innerHTML = `<span>📋</span> Copy Code`; }, 2000);
    });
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
    // Pick a peer in the same category as default compare partner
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
            <span class="text-slate-500 block text-[10px]">Release / Origin</span>
            <span class="text-slate-200 font-semibold">${el.year} · ${el.creator}</span>
          </div>
          <div class="bg-slate-950/80 p-2 rounded border border-slate-800">
            <span class="text-slate-500 block text-[10px]">Latency / Engine</span>
            <span class="text-emerald-400 font-semibold">${el.latency}</span>
          </div>
        </div>

        <p class="text-xs text-slate-300 leading-relaxed">${el.description}</p>

        <div class="bg-emerald-950/20 border border-emerald-900/40 rounded-lg p-2.5">
          <div class="text-[10px] font-bold uppercase text-emerald-400 mb-1">✓ Best For</div>
          <ul class="text-[11px] text-slate-300 space-y-1 list-disc list-inside">
            ${el.whenToUse.map(u => `<li>${u}</li>`).join('')}
          </ul>
        </div>

        <div class="bg-rose-950/20 border border-rose-900/40 rounded-lg p-2.5">
          <div class="text-[10px] font-bold uppercase text-rose-400 mb-1">⚠ Trade-offs</div>
          <ul class="text-[11px] text-slate-300 space-y-1 list-disc list-inside">
            ${el.whenNotToUse.map(u => `<li>${u}</li>`).join('')}
          </ul>
        </div>

        <pre class="bg-slate-950 p-2.5 rounded-lg text-[11px] font-mono text-emerald-400 overflow-x-auto border border-slate-800"><code>${escapeHtml(el.codeSnippet)}</code></pre>
      </div>
    `;
  };

  container.innerHTML = `
    <div class="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
      <div>
        <h2 class="text-xl font-bold text-white flex items-center gap-2"><span>⚖️</span> Side-by-Side Architecture Comparison</h2>
        <p class="text-xs text-slate-400">Evaluate performance profiles, trade-offs, and production ergonomics directly.</p>
      </div>
      <button id="close-compare-btn" class="text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/60 hover:bg-slate-700">✕</button>
    </div>

    <!-- Selectors -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
      <select id="compare-select-a" class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:border-sky-500 outline-none">
        ${optionsHtml(compareA.symbol)}
      </select>
      <select id="compare-select-b" class="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:border-sky-500 outline-none">
        ${optionsHtml(compareB.symbol)}
      </select>
    </div>

    <!-- Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      ${renderCard(compareA)}
      ${renderCard(compareB)}
    </div>
  `;

  document.getElementById("close-compare-btn")?.addEventListener("click", () => {
    document.getElementById("compare-modal")?.classList.add("hidden");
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
      <div class="text-xs font-bold text-sky-400 uppercase tracking-wider">MLOps Element Flashcard Quiz</div>
      <div class="flex items-center justify-center gap-4 text-xs text-slate-400 mt-1.5">
        <span>Score: <strong class="text-emerald-400 font-mono">${quizScore} / ${quizTotal}</strong></span>
        <span>•</span>
        <span>Streak: <strong class="text-amber-400 font-mono">🔥 ${quizStreak}</strong></span>
      </div>
    </div>

    <div class="bg-slate-900/90 border border-slate-700 p-5 rounded-xl text-center my-3">
      <div class="text-[11px] text-slate-400 mb-2 font-mono uppercase">Identify the ML Element</div>
      <div class="text-base font-semibold text-white mb-2">"${target.tagline}"</div>
      <div class="text-xs text-slate-300 italic">Hint: ${target.whenToUse[0] || ""}</div>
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
      ? `<span class="text-emerald-400">✓ Spot on! ${currentQuizQuestion.target.name} (${currentQuizQuestion.target.symbol})</span>` 
      : `<span class="text-rose-400">✗ Answer: ${currentQuizQuestion.target.name} (${currentQuizQuestion.target.symbol})</span>`;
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
      if (searchQuery.trim().length > 0 && activeMolecule) {
        setActiveMolecule(null);
      }
      applyFilters();
    });
  }

  // Cmd/Ctrl + K or '/' to focus search
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput?.focus();
    } else if (e.key === "/" && document.activeElement !== searchInput) {
      e.preventDefault();
      searchInput?.focus();
    } else if (e.key === "Escape") {
      closeModal();
      document.getElementById("quiz-modal")?.classList.add("hidden");
      document.getElementById("compare-modal")?.classList.add("hidden");
    }
  });

  document.getElementById("random-element-btn")?.addEventListener("click", () => {
    const randomEl = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
    openElementModal(randomEl);
  });

  document.getElementById("compare-btn")?.addEventListener("click", () => {
    openCompareModal();
  });

  document.getElementById("stack-builder-btn")?.addEventListener("click", toggleStackBuilderMode);

  document.getElementById("copy-custom-stack-btn")?.addEventListener("click", () => {
    const text = generateRequirementsText(Array.from(customStack));
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById("copy-custom-stack-btn");
      if (btn) btn.innerHTML = `<span>✓</span> Copied!`;
      setTimeout(() => { if (btn) btn.innerHTML = `<span>📋</span> Export requirements.txt`; }, 2000);
    });
  });

  document.getElementById("clear-custom-stack-btn")?.addEventListener("click", () => {
    customStack.clear();
    updateStackVisuals();
  });

  document.getElementById("start-quiz-btn")?.addEventListener("click", startQuiz);
  document.getElementById("close-quiz-btn")?.addEventListener("click", () => {
    document.getElementById("quiz-modal")?.classList.add("hidden");
  });

  // Backdrop clicks
  ["element-modal", "quiz-modal", "compare-modal"].forEach(id => {
    document.getElementById(id)?.addEventListener("click", (e) => {
      if (e.target.id === id) document.getElementById(id)?.classList.add("hidden");
    });
  });
}

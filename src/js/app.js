import { ELEMENTS } from '../data/elements.js';
import { CATEGORIES } from '../data/categories.js';

let activeCategoryFilter = null;
let searchQuery = "";
let selectedElement = null;

// Quiz State
let quizActive = false;
let currentQuizQuestion = null;
let quizScore = 0;
let quizTotal = 0;

document.addEventListener("DOMContentLoaded", () => {
  renderLegend();
  renderPeriodicTable();
  setupEventListeners();
  updateStats();
});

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

    // Place Lanthanides (Row 6 special) and Actinides (Row 7 special)
    if (el.period === 6 && el.group >= 3 && el.group <= 12) {
      lanthanidesGrid.appendChild(tile);
    } else if (el.period === 7 && el.group >= 3 && el.group <= 12) {
      actinidesGrid.appendChild(tile);
    } else {
      // Standard grid coordinate placement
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
  tile.id = `el-${el.symbol.toLowerCase()}`;
  tile.style.setProperty("--active-color", cat.color || "#38bdf8");
  tile.style.setProperty("--glow-color", `${cat.color}66` || "rgba(56, 189, 248, 0.4)");
  tile.style.borderColor = `${cat.color}40`;

  tile.innerHTML = `
    <div class="tile-header">
      <span class="text-[10px] font-bold" style="color: ${cat.color}">${el.atomicNumber}</span>
      <span class="text-[9px] text-slate-400 font-mono">${el.year}</span>
    </div>
    <div class="tile-symbol" style="color: ${cat.color}">
      ${el.symbol}
    </div>
    <div class="tile-name" title="${el.name}">
      ${el.name}
    </div>
  `;

  tile.addEventListener("click", () => openElementModal(el));
  return tile;
}

// ==========================================
// RENDER LEGEND & CATEGORIES
// ==========================================
function renderLegend() {
  const container = document.getElementById("category-legend");
  container.innerHTML = "";

  // 'All' chip
  const allBtn = document.createElement("button");
  allBtn.className = "category-chip active px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 flex items-center gap-1.5";
  allBtn.id = "chip-all";
  allBtn.innerHTML = `<span>⚡</span> <span>All Elements (${ELEMENTS.length})</span>`;
  allBtn.addEventListener("click", () => {
    setActiveCategory(null);
  });
  container.appendChild(allBtn);

  Object.values(CATEGORIES).forEach(cat => {
    const count = ELEMENTS.filter(e => e.category === cat.id).length;
    const btn = document.createElement("button");
    btn.className = "category-chip px-3 py-1.5 rounded-full text-xs font-medium bg-slate-900/90 text-slate-300 hover:text-white flex items-center gap-2 border border-slate-700/60";
    btn.id = `chip-${cat.id}`;
    btn.innerHTML = `
      <span class="w-2.5 h-2.5 rounded-full inline-block" style="background-color: ${cat.color}; box-shadow: 0 0 6px ${cat.color}"></span>
      <span>${cat.name}</span>
      <span class="text-[10px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded-full">${count}</span>
    `;
    btn.addEventListener("click", () => {
      setActiveCategory(activeCategoryFilter === cat.id ? null : cat.id);
    });
    container.appendChild(btn);
  });
}

function setActiveCategory(catId) {
  activeCategoryFilter = catId;
  document.querySelectorAll(".category-chip").forEach(c => c.classList.remove("active"));
  if (catId) {
    const activeChip = document.getElementById(`chip-${catId}`);
    if (activeChip) activeChip.classList.add("active");
  } else {
    document.getElementById("chip-all")?.classList.add("active");
  }
  applyFilters();
}

// ==========================================
// FILTER & SEARCH LOGIC
// ==========================================
function applyFilters() {
  const q = searchQuery.trim().toLowerCase();

  ELEMENTS.forEach(el => {
    const tile = document.getElementById(`el-${el.symbol.toLowerCase()}`);
    if (!tile) return;

    const matchesCategory = !activeCategoryFilter || el.category === activeCategoryFilter;
    const matchesSearch = !q || 
      el.symbol.toLowerCase().includes(q) || 
      el.name.toLowerCase().includes(q) || 
      el.description.toLowerCase().includes(q) ||
      (CATEGORIES[el.category]?.name || "").toLowerCase().includes(q);

    if (matchesCategory && matchesSearch) {
      tile.classList.remove("dimmed");
      tile.classList.toggle("highlighted", q.length > 0);
    } else {
      tile.classList.add("dimmed");
      tile.classList.remove("highlighted");
    }
  });

  updateFilteredCount();
}

function updateFilteredCount() {
  const visible = document.querySelectorAll(".element-tile:not(.dimmed)").length;
  const counter = document.getElementById("visible-counter");
  if (counter) {
    counter.textContent = `${visible} / ${ELEMENTS.length} elements visible`;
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

  modalContent.innerHTML = `
    <!-- Header -->
    <div class="flex items-start justify-between pb-4 border-b border-slate-700/60">
      <div class="flex items-center gap-4">
        <div class="w-16 h-16 rounded-xl flex flex-col items-center justify-center font-bold border-2" 
             style="background: rgba(15, 23, 42, 0.9); border-color: ${cat.color}; box-shadow: 0 0 20px ${cat.color}40">
          <span class="text-xs text-slate-400 font-mono">${el.atomicNumber}</span>
          <span class="text-2xl" style="color: ${cat.color}">${el.symbol}</span>
        </div>
        <div>
          <div class="flex items-center gap-2">
            <h2 class="text-2xl font-bold text-white">${el.name}</h2>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold" style="background: ${cat.color}20; color: ${cat.color}; border: 1px solid ${cat.color}40">
              ${cat.name}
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
        <div class="text-[11px] text-slate-400">Origin / Author</div>
        <div class="text-sm font-semibold text-white truncate" title="${el.creator}">${el.creator}</div>
      </div>
      <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
        <div class="text-[11px] text-slate-400">Latency / Runtime</div>
        <div class="text-sm font-semibold text-emerald-400 truncate" title="${el.latency}">${el.latency}</div>
      </div>
      <div class="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800">
        <div class="text-[11px] text-slate-400">Periodic Position</div>
        <div class="text-sm font-semibold text-sky-400 font-mono">Period ${el.period}, Group ${el.group}</div>
      </div>
    </div>

    <!-- Description -->
    <div class="text-sm text-slate-300 leading-relaxed mb-4">
      ${el.description}
    </div>

    <!-- When To Use & When NOT To Use -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
      <div class="bg-emerald-950/20 border border-emerald-900/50 rounded-lg p-3.5">
        <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 mb-2">
          <span>✓</span> Optimal Production Use Cases
        </h4>
        <ul class="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
          ${el.whenToUse.map(u => `<li>${u}</li>`).join('')}
        </ul>
      </div>

      <div class="bg-rose-950/20 border border-rose-900/50 rounded-lg p-3.5">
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
          <span>💻</span> Quickstart & Production Recipe
        </span>
        <button id="copy-code-btn" class="text-xs px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 transition flex items-center gap-1">
          <span>📋</span> Copy Code
        </button>
      </div>
      <pre class="bg-slate-950 p-3.5 rounded-lg text-xs font-mono text-emerald-400 overflow-x-auto border border-slate-800 leading-relaxed"><code>${el.codeSnippet}</code></pre>
    </div>

    <!-- Ecosystem Synergies & Docs Link -->
    <div class="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-700/60 mt-4">
      <div class="flex items-center gap-2">
        <span class="text-xs text-slate-400 font-medium">Synergies:</span>
        <div class="flex flex-wrap gap-1.5">
          ${el.synergies.map(s => `<span class="px-2 py-0.5 rounded text-[11px] bg-slate-800 text-slate-300 border border-slate-700">${s}</span>`).join('')}
        </div>
      </div>
      <a href="${el.docsUrl}" target="_blank" rel="noopener noreferrer" 
         class="text-xs font-semibold px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-1.5 transition">
        <span>Documentation ↗</span>
      </a>
    </div>
  `;

  modal.classList.remove("hidden");

  document.getElementById("close-modal-btn")?.addEventListener("click", closeModal);
  document.getElementById("copy-code-btn")?.addEventListener("click", () => {
    navigator.clipboard.writeText(el.codeSnippet).then(() => {
      const btn = document.getElementById("copy-code-btn");
      if (btn) btn.innerHTML = `<span>✓</span> Copied!`;
      setTimeout(() => {
        if (btn) btn.innerHTML = `<span>📋</span> Copy Code`;
      }, 2000);
    });
  });
}

function closeModal() {
  const modal = document.getElementById("element-modal");
  modal.classList.add("hidden");
  selectedElement = null;
}

// ==========================================
// QUIZ & FLASHCARD MODE
// ==========================================
function startQuiz() {
  quizActive = true;
  quizScore = 0;
  quizTotal = 0;
  document.getElementById("quiz-modal")?.classList.remove("hidden");
  nextQuizQuestion();
}

function nextQuizQuestion() {
  const target = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
  const cat = CATEGORIES[target.category];

  // Pick 3 random distractors
  const distractors = ELEMENTS.filter(e => e.symbol !== target.symbol);
  const shuffled = distractors.sort(() => 0.5 - Math.random()).slice(0, 3);
  const options = [...shuffled, target].sort(() => 0.5 - Math.random());

  currentQuizQuestion = { target, options };

  const quizContainer = document.getElementById("quiz-content");
  if (!quizContainer) return;

  quizContainer.innerHTML = `
    <div class="text-center pb-4">
      <div class="text-xs font-bold text-sky-400 uppercase tracking-wider">MLOps Element Flashcard Quiz</div>
      <div class="text-sm text-slate-400 mt-1">Score: <span class="font-bold text-emerald-400">${quizScore}</span> / ${quizTotal}</div>
    </div>

    <!-- Question Box -->
    <div class="bg-slate-900/90 border border-slate-700 p-5 rounded-xl text-center my-3">
      <div class="text-xs text-slate-400 mb-2 font-mono">Which element is defined by:</div>
      <div class="text-base font-semibold text-white mb-2">"${target.tagline}"</div>
      <div class="text-xs text-slate-300 italic">Key hint: ${target.whenToUse[0] || ""}</div>
    </div>

    <!-- Options -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-3 my-4">
      ${options.map(opt => `
        <button class="quiz-option-btn p-3 rounded-lg border border-slate-700 bg-slate-800 hover:bg-slate-700 text-left transition flex items-center justify-between" data-symbol="${opt.symbol}">
          <div>
            <div class="font-bold text-white text-sm">${opt.name}</div>
            <div class="text-xs text-slate-400">${CATEGORIES[opt.category]?.name || ""}</div>
          </div>
          <span class="font-bold text-base text-sky-400 font-mono px-2 py-0.5 bg-slate-900 rounded">${opt.symbol}</span>
        </button>
      `).join('')}
    </div>

    <div id="quiz-feedback" class="text-center font-semibold text-sm min-h-[24px]"></div>
  `;

  document.querySelectorAll(".quiz-option-btn").forEach(btn => {
    btn.addEventListener("click", () => handleQuizAnswer(btn.getAttribute("data-symbol")));
  });
}

function handleQuizAnswer(selectedSymbol) {
  const isCorrect = selectedSymbol === currentQuizQuestion.target.symbol;
  quizTotal++;
  if (isCorrect) quizScore++;

  const feedback = document.getElementById("quiz-feedback");
  if (feedback) {
    feedback.innerHTML = isCorrect 
      ? `<span class="text-emerald-400">✓ Correct! That is ${currentQuizQuestion.target.name} (${currentQuizQuestion.target.symbol}).</span>` 
      : `<span class="text-rose-400">✗ Incorrect. The right answer was ${currentQuizQuestion.target.name} (${currentQuizQuestion.target.symbol}).</span>`;
  }

  // Highlight buttons
  document.querySelectorAll(".quiz-option-btn").forEach(btn => {
    const sym = btn.getAttribute("data-symbol");
    if (sym === currentQuizQuestion.target.symbol) {
      btn.classList.add("bg-emerald-950", "border-emerald-500", "text-emerald-200");
    } else if (sym === selectedSymbol && !isCorrect) {
      btn.classList.add("bg-rose-950", "border-rose-500", "text-rose-200");
    }
    btn.disabled = true;
  });

  setTimeout(() => {
    nextQuizQuestion();
  }, 1600);
}

// ==========================================
// EVENT LISTENERS & SETUP
// ==========================================
function setupEventListeners() {
  const searchInput = document.getElementById("search-input");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      applyFilters();
    });
  }

  // Random Element button
  document.getElementById("random-element-btn")?.addEventListener("click", () => {
    const randomEl = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
    openElementModal(randomEl);
  });

  // Start Quiz button
  document.getElementById("start-quiz-btn")?.addEventListener("click", startQuiz);
  document.getElementById("close-quiz-btn")?.addEventListener("click", () => {
    document.getElementById("quiz-modal")?.classList.add("hidden");
    quizActive = false;
  });

  // Close modals on clicking overlay backdrop or Esc key
  document.getElementById("element-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "element-modal") closeModal();
  });
  document.getElementById("quiz-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "quiz-modal") {
      document.getElementById("quiz-modal")?.classList.add("hidden");
      quizActive = false;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      document.getElementById("quiz-modal")?.classList.add("hidden");
    }
  });
}

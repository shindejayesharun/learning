(function (ns) {
  const LEVELS = [...(ns.LEVELS_PART1 || []), ...(ns.LEVELS_PART2 || [])];
  const ALL_TOPICS = [];
  LEVELS.forEach((lvl) => {
    lvl.topics.forEach((t) => {
      ALL_TOPICS.push({ ...t, levelId: lvl.id, levelTitle: lvl.title, levelBadge: lvl.badge });
    });
  });

  const STORAGE_KEY = "asyncio_visual_mastered_v1";
  const THEME_KEY = "asyncio_visual_theme_v1";

  let masteredSet = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) masteredSet = new Set(saved);
  } catch (_) {}

  let currentTheme = "dark";
  try {
    const t = localStorage.getItem(THEME_KEY);
    if (t === "light" || t === "dark") currentTheme = t;
  } catch (_) {}

  let currentView = { type: "overview", topicId: null };
  let activeFilter = "all";
  let collapsedLevels = new Set();
  let activeSim = null;
  let sandboxCleanup = null;

  const mainStage = document.getElementById("mainStage");
  const curriculumNav = document.getElementById("curriculumNav");
  const progressCountEl = document.getElementById("progressCount");
  const progressFillEl = document.getElementById("progressFill");
  const searchInput = document.getElementById("topicSearchInput");
  const searchDropdown = document.getElementById("searchDropdown");
  const sidebar = document.getElementById("sidebar");
  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeIcon = document.getElementById("themeIcon");

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    if (themeIcon) themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...masteredSet]));
    } catch (_) {}
    updateProgressUI();
  }

  function updateProgressUI() {
    const total = ALL_TOPICS.length;
    const done = ALL_TOPICS.filter((t) => masteredSet.has(t.id)).length;
    progressCountEl.textContent = `${done} / ${total}`;
    const pct = total ? Math.round((done / total) * 100) : 0;
    progressFillEl.style.width = `${pct}%`;
  }

  function cleanupActive() {
    if (activeSim) {
      activeSim.destroy();
      activeSim = null;
    }
    if (sandboxCleanup) {
      sandboxCleanup();
      sandboxCleanup = null;
    }
  }

  function renderSidebar() {
    const overviewBtn = document.getElementById("overviewNavBtn");
    overviewBtn.classList.toggle("active", currentView.type === "overview");

    curriculumNav.innerHTML = LEVELS.map((lvl) => {
      const visibleTopics = lvl.topics.filter((t) => {
        if (activeFilter === "done") return masteredSet.has(t.id);
        if (activeFilter === "todo") return !masteredSet.has(t.id);
        return true;
      });
      if (visibleTopics.length === 0) return "";

      const masteredInLvl = lvl.topics.filter((t) => masteredSet.has(t.id)).length;
      const isCollapsed = collapsedLevels.has(lvl.id);

      return `
        <div class="level-group ${isCollapsed ? "collapsed" : ""}" data-lvl-id="${lvl.id}">
          <button class="level-header" data-toggle-lvl="${lvl.id}">
            <div class="level-header-left">
              <span class="level-badge">L${lvl.id}</span>
              <span class="level-name">${ns.escHtml(lvl.title.replace(/^Level \d+ — /, ""))}</span>
            </div>
            <span class="level-count">${masteredInLvl}/${lvl.topics.length}</span>
          </button>
          <div class="level-topics">
            ${visibleTopics
              .map((t) => {
                const isDone = masteredSet.has(t.id);
                const isActive = currentView.type === "topic" && currentView.topicId === t.id;
                return `
                  <button class="topic-nav-item ${isDone ? "mastered" : ""} ${isActive ? "active" : ""}" data-topic-id="${t.id}">
                    <span class="topic-check">${isDone ? "✓" : ""}</span>
                    <span>${ns.escHtml(t.title)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
    }).join("");

    curriculumNav.querySelectorAll("[data-toggle-lvl]").forEach((btn) => {
      btn.onclick = () => {
        const lid = Number(btn.dataset.toggleLvl);
        if (collapsedLevels.has(lid)) collapsedLevels.delete(lid);
        else collapsedLevels.add(lid);
        renderSidebar();
      };
    });

    curriculumNav.querySelectorAll("[data-topic-id]").forEach((btn) => {
      btn.onclick = () => openTopic(btn.dataset.topicId);
    });
  }

  function openOverview() {
    cleanupActive();
    currentView = { type: "overview", topicId: null };
    renderSidebar();

    const total = ALL_TOPICS.length;
    const done = ALL_TOPICS.filter((t) => masteredSet.has(t.id)).length;
    const nextTopic = ALL_TOPICS.find((t) => !masteredSet.has(t.id)) || ALL_TOPICS[0];

    mainStage.innerHTML = `
      <article class="doc-article">
        <header class="doc-hero">
          <div>
            <h1><code>asyncio</code> — Visual Documentation &amp; Execution Lab</h1>
            <p>Complete interactive reference from zero to production: inspect full runnable Python programs alongside the Event Loop (<code>_ready</code> deque, <code>_scheduled</code> timer heap) and Background I/O (<code>epoll</code>/<code>kqueue</code>/<code>IOCP</code>, ThreadPool, ProcessPool).</p>
          </div>
          <div class="hero-actions">
            <button class="btn-primary" id="heroStartBtn">${done > 0 ? `Continue: ${ns.escHtml(nextTopic.title)} →` : "Start Level 1 →"}</button>
            <button class="btn-secondary" id="heroSandboxBtn">Open Live Loop Sandbox</button>
          </div>
        </header>

        <div class="admonition note" style="margin-bottom:22px;">
          <div class="admonition-title">📘 Curriculum Progress — ${done} of ${total} Topics Mastered</div>
          <p>Select any topic below or use <kbd style="font-family:var(--font-mono);padding:1px 5px;border:1px solid var(--border);border-radius:4px;">Ctrl+K</kbd> to jump directly to any API, pattern, or production lab.</p>
        </div>

        <section class="toc-grid">
          ${LEVELS.map((lvl) => {
            const lvlDone = lvl.topics.filter((t) => masteredSet.has(t.id)).length;
            return `
              <div class="toc-card">
                <div class="toc-card-head">
                  <span>Level ${lvl.id} · ${ns.escHtml(lvl.badge)}</span>
                  <span>${lvlDone} / ${lvl.topics.length}</span>
                </div>
                <h2>${ns.escHtml(lvl.title)}</h2>
                <p>${ns.escHtml(lvl.description)}</p>
                <div class="toc-links">
                  ${lvl.topics
                    .map(
                      (t) => `<button class="toc-link ${masteredSet.has(t.id) ? "done" : ""}" data-jump-topic="${t.id}"><span>${masteredSet.has(t.id) ? "✓" : "•"}</span><span>${ns.escHtml(t.title)}</span></button>`
                    )
                    .join("")}
                </div>
              </div>
            `;
          }).join("")}
        </section>
      </article>
    `;

    mainStage.querySelector("#heroStartBtn").onclick = () => openTopic(nextTopic.id);
    mainStage.querySelector("#heroSandboxBtn").onclick = () => openSandbox();
    mainStage.querySelectorAll("[data-jump-topic]").forEach((btn) => {
      btn.onclick = () => openTopic(btn.dataset.jumpTopic);
    });
    mainStage.scrollTop = 0;
  }

  function openTopic(topicId) {
    const idx = ALL_TOPICS.findIndex((t) => t.id === topicId);
    if (idx === -1) return openOverview();

    cleanupActive();
    const topic = ALL_TOPICS[idx];
    currentView = { type: "topic", topicId };
    collapsedLevels.delete(topic.levelId);
    renderSidebar();

    const prevTopic = idx > 0 ? ALL_TOPICS[idx - 1] : null;
    const nextTopic = idx < ALL_TOPICS.length - 1 ? ALL_TOPICS[idx + 1] : null;
    const isMastered = masteredSet.has(topic.id);

    mainStage.innerHTML = `
      <article class="doc-article">
        <nav class="doc-breadcrumb" aria-label="Breadcrumb">
          <button id="bcHome">asyncio docs</button>
          <span>/</span>
          <span>${ns.escHtml(topic.levelTitle)}</span>
          <span>/</span>
          <span>Topic ${idx + 1} of ${ALL_TOPICS.length}</span>
        </nav>

        <header class="doc-title-row">
          <div>
            <h1>${ns.escHtml(topic.title)}</h1>
            <p class="doc-lead">${ns.escHtml(topic.summary)}</p>
          </div>
          <button class="master-btn ${isMastered ? "mastered" : ""}" id="toggleMasterBtn">
            ${isMastered ? "✓ Mastered" : "Mark as Mastered"}
          </button>
        </header>

        <!-- Interactive Execution Workbench: Controller + Full Runnable Code + Event Loop + Background I/O -->
        <div id="simMount"></div>

        <section class="doc-sections">
          <div class="admonition note">
            <div class="admonition-title">📘 Mental Model</div>
            <p>${topic.mentalModel}</p>
          </div>

          <div class="admonition internals">
            <div class="admonition-title">⚙️ Under the Hood (Event Loop &amp; CPython Internals)</div>
            <p>${topic.internals}</p>
          </div>

          <div class="gotcha-grid">
            <div class="doc-callout-box bad">
              <span class="callout-head">⚠️ Anti-Pattern: ${ns.escHtml(topic.gotcha.badTitle)}</span>
              <pre class="doc-code-block"><code>${ns.highlightPythonBlock(topic.gotcha.badCode)}</code></pre>
              <p style="font-size:13px;color:var(--text-secondary)">${topic.gotcha.badWhy}</p>
            </div>
            <div class="doc-callout-box good">
              <span class="callout-head">✅ Production Pattern: ${ns.escHtml(topic.gotcha.goodTitle)}</span>
              <pre class="doc-code-block"><code>${ns.highlightPythonBlock(topic.gotcha.goodCode)}</code></pre>
              <p style="font-size:13px;color:var(--text-secondary)">${topic.gotcha.goodWhy}</p>
            </div>
          </div>
        </section>

        ${
          topic.quiz
            ? `
          <section class="quiz-card">
            <h3 style="font-size:15px;">🧪 Knowledge Check</h3>
            <p style="margin-top:6px;font-size:14px;">${ns.escHtml(topic.quiz.question)}</p>
            <div class="quiz-options">
              ${topic.quiz.options.map((opt, i) => `<button class="quiz-opt" data-q-idx="${i}">${ns.escHtml(opt)}</button>`).join("")}
            </div>
            <div id="topicQuizFeedback" class="quiz-feedback hidden"></div>
          </section>
        `
            : ""
        }

        <footer class="doc-footer-nav">
          <div>
            ${prevTopic ? `<button class="btn-secondary" id="prevTopicBtn">← ${ns.escHtml(prevTopic.title)}</button>` : ""}
          </div>
          <div>
            ${nextTopic ? `<button class="btn-primary" id="nextTopicBtn">Next: ${ns.escHtml(nextTopic.title)} →</button>` : `<button class="btn-primary" id="finishAllBtn">Back to Documentation Overview →</button>`}
          </div>
        </footer>
      </article>
    `;

    activeSim = new ns.SimulatorController(mainStage.querySelector("#simMount"), topic);
    if (topic.sim.engine !== "interview") {
      setTimeout(() => {
        if (activeSim) activeSim.togglePlay();
      }, 150);
    }

    mainStage.querySelector("#bcHome").onclick = openOverview;
    mainStage.querySelector("#toggleMasterBtn").onclick = () => {
      if (masteredSet.has(topic.id)) masteredSet.delete(topic.id);
      else masteredSet.add(topic.id);
      saveProgress();
      renderSidebar();
      const btn = mainStage.querySelector("#toggleMasterBtn");
      const m = masteredSet.has(topic.id);
      btn.classList.toggle("mastered", m);
      btn.innerHTML = m ? "✓ Mastered" : "Mark as Mastered";
    };

    if (topic.quiz) {
      mainStage.querySelectorAll("[data-q-idx]").forEach((btn) => {
        btn.onclick = () => {
          const picked = Number(btn.dataset.qIdx);
          mainStage.querySelectorAll("[data-q-idx]").forEach((b, i) => {
            b.classList.remove("correct", "wrong");
            if (i === topic.quiz.correctIndex) b.classList.add("correct");
            else if (i === picked) b.classList.add("wrong");
          });
          const fb = mainStage.querySelector("#topicQuizFeedback");
          fb.classList.remove("hidden");
          const ok = picked === topic.quiz.correctIndex;
          fb.innerHTML = `${ok ? "✅ <strong>Correct.</strong>" : "❌ <strong>Not quite.</strong>"} ${ns.escHtml(topic.quiz.explanation)}`;
        };
      });
    }

    const prevBtn = mainStage.querySelector("#prevTopicBtn");
    if (prevBtn && prevTopic) prevBtn.onclick = () => openTopic(prevTopic.id);
    const nextBtn = mainStage.querySelector("#nextTopicBtn");
    if (nextBtn && nextTopic) {
      nextBtn.onclick = () => {
        masteredSet.add(topic.id);
        saveProgress();
        openTopic(nextTopic.id);
      };
    }
    const finBtn = mainStage.querySelector("#finishAllBtn");
    if (finBtn) {
      finBtn.onclick = () => {
        masteredSet.add(topic.id);
        saveProgress();
        openOverview();
      };
    }

    mainStage.scrollTop = 0;
  }

  function openSandbox() {
    cleanupActive();
    currentView = { type: "sandbox", topicId: null };
    renderSidebar();
    sandboxCleanup = ns.renderSandbox(mainStage, () => openOverview());
    mainStage.scrollTop = 0;
  }

  function handleSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchDropdown.classList.add("hidden");
      return;
    }
    const matches = ALL_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.levelTitle.toLowerCase().includes(q)
    ).slice(0, 12);

    if (matches.length === 0) {
      searchDropdown.innerHTML = `<div class="search-item"><span class="search-item-title" style="color:var(--text-muted)">No matching documentation topic</span></div>`;
    } else {
      searchDropdown.innerHTML = matches
        .map(
          (m) => `
          <div class="search-item" data-srch-id="${m.id}">
            <span class="search-item-title">${ns.escHtml(m.title)}</span>
            <span class="search-item-lvl">Level ${m.levelId}</span>
          </div>`
        )
        .join("");
      searchDropdown.querySelectorAll("[data-srch-id]").forEach((item) => {
        item.onclick = () => {
          searchDropdown.classList.add("hidden");
          searchInput.value = "";
          openTopic(item.dataset.srchId);
        };
      });
    }
    searchDropdown.classList.remove("hidden");
  }

  searchInput.addEventListener("input", handleSearch);
  searchInput.addEventListener("focus", handleSearch);
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".doc-search")) searchDropdown.classList.add("hidden");
  });

  document.getElementById("sidebarToggleBtn").onclick = () => sidebar.classList.toggle("collapsed");
  document.getElementById("homeBrandBtn").onclick = (e) => { e.preventDefault(); openOverview(); };
  document.getElementById("overviewNavBtn").onclick = openOverview;
  document.getElementById("sandboxModeBtn").onclick = openSandbox;
  themeToggleBtn.onclick = () => applyTheme(currentTheme === "dark" ? "light" : "dark");

  document.querySelectorAll(".filter-tab").forEach((chip) => {
    chip.onclick = () => {
      document.querySelectorAll(".filter-tab").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter;
      renderSidebar();
    };
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      searchInput.focus();
      return;
    }
    if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (e.code === "Space" && activeSim) {
      e.preventDefault();
      activeSim.togglePlay();
    } else if (e.key === "ArrowRight" && currentView.type === "topic") {
      const idx = ALL_TOPICS.findIndex((t) => t.id === currentView.topicId);
      if (idx >= 0 && idx < ALL_TOPICS.length - 1) openTopic(ALL_TOPICS[idx + 1].id);
    } else if (e.key === "ArrowLeft" && currentView.type === "topic") {
      const idx = ALL_TOPICS.findIndex((t) => t.id === currentView.topicId);
      if (idx > 0) openTopic(ALL_TOPICS[idx - 1].id);
    }
  });

  applyTheme(currentTheme);
  updateProgressUI();
  openOverview();
})(window.AsyncVisual);

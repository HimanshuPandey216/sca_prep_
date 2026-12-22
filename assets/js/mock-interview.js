(function () {
  "use strict";

  const THEME_KEY = "scl_hub_theme_v1";
  const STORAGE_KEY = "scl_mock_interview_v1";

  const SECTIONS = window.MOCK_INTERVIEW_SECTIONS || [];
  const QUESTIONS = window.MOCK_INTERVIEW_QUESTIONS || [];

  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");

  const searchInput = document.getElementById("miSearch");
  const clearSearchBtn = document.getElementById("miClearSearch");
  const resetSearchBtn = document.getElementById("miResetSearchBtn");
  const matchCountEl = document.getElementById("miMatchCount");
  const emptyStateEl = document.getElementById("miEmptyState");
  const sectionPillsEl = document.getElementById("miSectionPills");
  const sectionsWrapEl = document.getElementById("miSectionsWrap");
  const expandAllBtn = document.getElementById("expandAllBtn");
  const collapseAllBtn = document.getElementById("collapseAllBtn");

  const statTotalEl = document.getElementById("miStatTotal");
  const statViewedEl = document.getElementById("miStatViewed");
  const statDoneEl = document.getElementById("miStatDone");
  const statPctEl = document.getElementById("miStatPct");
  const progressBarPctEl = document.getElementById("miProgressBarPct");
  const progressFillEl = document.getElementById("miProgressFill");
  const resetProgressBtn = document.getElementById("miResetProgressBtn");

  let activeSection = "all";
  const openQuestions = new Set();

  /* ================= THEME ================= */
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    const isDark = theme === "dark";
    if (themeIconSun && themeIconMoon) {
      themeIconSun.style.display = isDark ? "block" : "none";
      themeIconMoon.style.display = isDark ? "none" : "block";
    }
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      themeToggle.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  applyTheme(getInitialTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = html.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ================= PROGRESS STATE ================= */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          done: parsed && parsed.done && typeof parsed.done === "object" ? parsed.done : {},
          viewed: parsed && parsed.viewed && typeof parsed.viewed === "object" ? parsed.viewed : {}
        };
      }
    } catch (e) {}
    return { done: {}, viewed: {} };
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function updateProgressStats() {
    const total = QUESTIONS.length;
    const viewedCount = QUESTIONS.filter(function (item) {
      return !!state.viewed[String(item.num)];
    }).length;
    const doneCount = QUESTIONS.filter(function (item) {
      return !!state.done[String(item.num)];
    }).length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    if (statTotalEl) statTotalEl.textContent = String(total);
    if (statViewedEl) statViewedEl.textContent = viewedCount + " / " + total;
    if (statDoneEl) statDoneEl.textContent = doneCount + " / " + total;
    if (statPctEl) statPctEl.textContent = pct + "%";
    if (progressBarPctEl) progressBarPctEl.textContent = doneCount + " of " + total + " completed (" + pct + "%)";
    if (progressFillEl) progressFillEl.style.width = pct + "%";
  }

  /* ================= HELPERS ================= */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function matchesQuery(item, rawQuery) {
    if (!rawQuery) return true;
    const q = rawQuery.trim().toLowerCase();
    if (!q) return true;

    const qTag = "q" + item.num;
    const aTag = "a" + item.num;
    const numStr = String(item.num);

    if (q === numStr || q === qTag || q === aTag) return true;
    if (qTag.includes(q) && /^q\d+$/.test(q)) return true;

    const plainAnswer = item.a
      ? item.a
      : (item.aHtml || "").replace(/<[^>]+>/g, " ");

    const haystack = (
      qTag + ". " + item.q + " " + aTag + ". " + plainAnswer + " " + (item.subGroup || "")
    ).toLowerCase();

    return haystack.includes(q);
  }

  function getFilteredQuestions() {
    const query = searchInput ? searchInput.value.trim() : "";
    return QUESTIONS.filter(function (item) {
      if (!query && activeSection !== "all" && item.section !== activeSection) {
        return false;
      }
      return matchesQuery(item, query);
    });
  }

  /* ================= SECTION PILLS ================= */
  function renderSectionPills() {
    if (!sectionPillsEl) return;
    const query = searchInput ? searchInput.value.trim() : "";

    const pills = [
      '<button type="button" class="mi-sec-pill' +
        (!query && activeSection === "all" ? " active" : "") +
        '" data-sec="all">All Sections <span class="mi-pill-count">' +
        QUESTIONS.length +
        "</span></button>"
    ];

    SECTIONS.forEach(function (sec) {
      const isActive = !query && activeSection === sec.id;
      pills.push(
        '<button type="button" class="mi-sec-pill' +
          (isActive ? " active" : "") +
          '" data-sec="' +
          escapeHtml(sec.id) +
          '">Section ' +
          escapeHtml(sec.code) +
          " (" +
          escapeHtml(sec.range) +
          ') <span class="mi-pill-count">' +
          sec.count +
          "</span></button>"
      );
    });

    sectionPillsEl.innerHTML = pills.join("");

    sectionPillsEl.querySelectorAll(".mi-sec-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeSection = btn.getAttribute("data-sec") || "all";
        if (searchInput && searchInput.value.trim()) {
          searchInput.value = "";
        }
        render();
      });
    });
  }

  /* ================= CARD RENDERING ================= */
  function getStatusLabel(numKey) {
    if (state.done[numKey]) {
      return { text: "Completed", cls: "completed" };
    }
    if (state.viewed[numKey]) {
      return { text: "Viewed", cls: "viewed" };
    }
    return { text: "Not viewed", cls: "" };
  }

  function renderQuestionCard(item) {
    const key = String(item.num);
    const isOpen = openQuestions.has(item.num);
    const isDone = !!state.done[key];
    const status = getStatusLabel(key);
    const answerMarkup = item.aHtml ? item.aHtml : "<p>" + escapeHtml(item.a) + "</p>";

    return (
      '<article class="qa-card' +
      (isOpen ? " open" : "") +
      (isDone ? " done" : "") +
      '" data-q-num="' +
      item.num +
      '">' +
      '  <button type="button" class="qa-trigger" aria-expanded="' +
      String(isOpen) +
      '" aria-controls="ans-' +
      item.num +
      '">' +
      '    <div class="qa-trigger-left">' +
      '      <span class="qa-num">Q' +
      item.num +
      "</span>" +
      '      <span class="qa-question-text">' +
      escapeHtml(item.q) +
      "</span>" +
      "    </div>" +
      '    <div class="qa-trigger-right">' +
      '      <span class="qa-status-pill ' +
      status.cls +
      '" data-status-pill>' +
      status.text +
      "</span>" +
      '      <span class="qa-chevron" aria-hidden="true">' +
      '        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">' +
      '          <polyline points="6 9 12 15 18 9"></polyline>' +
      "        </svg>" +
      "      </span>" +
      "    </div>" +
      "  </button>" +
      '  <div class="qa-collapse" id="ans-' +
      item.num +
      '">' +
      '    <div class="qa-collapse-inner">' +
      '      <div class="qa-answer-box">' +
      '        <div class="qa-answer-header">' +
      '          <span class="qa-answer-badge">A' +
      item.num +
      " · Answer</span>" +
      "        </div>" +
      '        <div class="qa-answer-body">' +
      answerMarkup +
      "</div>" +
      '        <div class="qa-answer-footer">' +
      '          <label class="qa-complete-label">' +
      '            <input type="checkbox" data-complete-q="' +
      item.num +
      '"' +
      (isDone ? " checked" : "") +
      ">" +
      "            <span>Mark as completed / revised</span>" +
      "          </label>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</article>"
    );
  }

  function updateCardStatusUI(cardEl, num) {
    const key = String(num);
    const status = getStatusLabel(key);
    const pill = cardEl.querySelector("[data-status-pill]");
    if (pill) {
      pill.className = "qa-status-pill" + (status.cls ? " " + status.cls : "");
      pill.textContent = status.text;
    }
    cardEl.classList.toggle("done", !!state.done[key]);
  }

  function render() {
    renderSectionPills();
    updateProgressStats();

    const query = searchInput ? searchInput.value.trim() : "";
    const filtered = getFilteredQuestions();

    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("visible", query.length > 0);
    }

    if (matchCountEl) {
      matchCountEl.textContent =
        "Showing " + filtered.length + " of " + QUESTIONS.length + " questions";
    }

    if (emptyStateEl) {
      emptyStateEl.classList.toggle("show", filtered.length === 0);
    }

    if (!sectionsWrapEl) return;

    if (filtered.length === 0) {
      sectionsWrapEl.innerHTML = "";
      return;
    }

    const htmlChunks = [];

    SECTIONS.forEach(function (sec) {
      const secItems = filtered.filter(function (item) {
        return item.section === sec.id;
      });
      if (secItems.length === 0) return;

      let lastSubGroup = null;
      const cardsHtml = secItems
        .map(function (item) {
          let prefix = "";
          if (item.subGroup && item.subGroup !== lastSubGroup) {
            lastSubGroup = item.subGroup;
            prefix = '<div class="mi-subgroup-label">' + escapeHtml(item.subGroup) + "</div>";
          }
          return prefix + renderQuestionCard(item);
        })
        .join("");

      const countLabel =
        secItems.length === sec.count
          ? sec.count + " Questions"
          : secItems.length + " of " + sec.count + " Questions";

      htmlChunks.push(
        '<section class="mi-section-block" id="' +
          escapeHtml(sec.id) +
          '">' +
          '  <div class="mi-section-heading">' +
          '    <div class="mi-section-title-wrap">' +
          '      <span class="mi-section-badge">' +
          escapeHtml(sec.code) +
          "</span>" +
          "      <h2>" +
          escapeHtml(sec.title) +
          "</h2>" +
          "    </div>" +
          '    <span class="mi-section-count">' +
          escapeHtml(countLabel) +
          "</span>" +
          "  </div>" +
          '  <div class="mi-qa-list">' +
          cardsHtml +
          "  </div>" +
          "</section>"
      );
    });

    sectionsWrapEl.innerHTML = htmlChunks.join("");

    // Bind accordion clicks
    sectionsWrapEl.querySelectorAll(".qa-card").forEach(function (cardEl) {
      const num = Number(cardEl.getAttribute("data-q-num"));
      const trigger = cardEl.querySelector(".qa-trigger");
      const checkbox = cardEl.querySelector("[data-complete-q]");

      if (trigger) {
        trigger.addEventListener("click", function () {
          const willOpen = !openQuestions.has(num);
          if (willOpen) {
            openQuestions.add(num);
            if (!state.viewed[String(num)]) {
              state.viewed[String(num)] = true;
              saveState();
              updateProgressStats();
            }
          } else {
            openQuestions.delete(num);
          }
          cardEl.classList.toggle("open", willOpen);
          trigger.setAttribute("aria-expanded", String(willOpen));
          updateCardStatusUI(cardEl, num);
        });
      }

      if (checkbox) {
        checkbox.addEventListener("change", function () {
          const key = String(num);
          if (checkbox.checked) {
            state.done[key] = true;
            state.viewed[key] = true;
          } else {
            delete state.done[key];
          }
          saveState();
          updateProgressStats();
          updateCardStatusUI(cardEl, num);
        });
      }
    });
  }

  /* ================= EVENTS ================= */
  if (searchInput) {
    searchInput.addEventListener("input", render);
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        searchInput.value = "";
        render();
        searchInput.blur();
      }
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      render();
      searchInput.focus();
    });
  }

  if (resetSearchBtn && searchInput) {
    resetSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      activeSection = "all";
      render();
      searchInput.focus();
    });
  }

  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", function () {
      const visible = getFilteredQuestions();
      visible.forEach(function (item) {
        openQuestions.add(item.num);
        state.viewed[String(item.num)] = true;
      });
      saveState();
      render();
    });
  }

  if (collapseAllBtn) {
    collapseAllBtn.addEventListener("click", function () {
      openQuestions.clear();
      render();
    });
  }

  if (resetProgressBtn) {
    resetProgressBtn.addEventListener("click", function () {
      state = { done: {}, viewed: {} };
      saveState();
      render();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (
      event.key === "/" &&
      document.activeElement &&
      document.activeElement.tagName !== "INPUT" &&
      document.activeElement.tagName !== "TEXTAREA"
    ) {
      if (searchInput) {
        event.preventDefault();
        searchInput.focus();
      }
    }
  });

  render();
})();

(function () {
  "use strict";

  const THEME_KEY = "scl_hub_theme_v1";
  const STORAGE_KEY = "scl_theory_exim_v1";
  const SECTIONS = window.THEORY_EXIM_SECTIONS || [];

  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");

  const searchInput = document.getElementById("teSearch");
  const clearSearchBtn = document.getElementById("teClearSearch");
  const resetSearchBtn = document.getElementById("teResetSearchBtn");
  const matchCountEl = document.getElementById("teMatchCount");
  const emptyStateEl = document.getElementById("teEmptyState");
  const expandAllBtn = document.getElementById("teExpandAll");
  const collapseAllBtn = document.getElementById("teCollapseAll");

  const sidebarNavEl = document.getElementById("teSidebarNav");
  const stackEl = document.getElementById("teSectionsStack");

  const statDoneEl = document.getElementById("teStatDone");
  const statPctEl = document.getElementById("teStatPct");
  const progressBarPctEl = document.getElementById("teProgressBarPct");
  const progressFillEl = document.getElementById("teProgressFill");
  const resetProgBtn = document.getElementById("teResetProgressBtn");

  const openSections = new Set(SECTIONS.map(function (s) { return s.id; }));

  /* ================= THEME ================= */
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {}
    if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
    return "light";
  }

  function applyTheme(t) {
    html.setAttribute("data-theme", t);
    const dark = t === "dark";
    if (themeIconSun && themeIconMoon) {
      themeIconSun.style.display = dark ? "block" : "none";
      themeIconMoon.style.display = dark ? "none" : "block";
    }
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
  }

  applyTheme(getInitialTheme());
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      applyTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
  }

  /* ================= PROGRESS ================= */
  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (raw && raw.done && typeof raw.done === "object") {
        return { done: raw.done };
      }
    } catch (e) {}
    return { done: {} };
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function updateProgress() {
    const total = SECTIONS.length;
    const doneCount = SECTIONS.filter(function (s) { return !!state.done[s.id]; }).length;
    const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    if (statDoneEl) statDoneEl.textContent = doneCount + " / " + total;
    if (statPctEl) statPctEl.textContent = pct + "%";
    if (progressBarPctEl) progressBarPctEl.textContent = doneCount + " of " + total + " sections completed (" + pct + "%)";
    if (progressFillEl) progressFillEl.style.width = pct + "%";
  }

  /* ================= RENDERING ================= */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderBlocks(blocks) {
    return blocks
      .map(function (b) {
        if (b.type === "paragraph") return "<p>" + b.html + "</p>";
        if (b.type === "callout") return '<div class="te-callout">' + b.html + "</div>";
        if (b.type === "list") return "<ul>" + b.items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>";
        if (b.type === "ordered") return "<ol>" + b.items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ol>";
        if (b.type === "table") {
          const ths = b.headers.map(function (h) { return "<th>" + escapeHtml(h) + "</th>"; }).join("");
          const trs = b.rows
            .map(function (r) {
              return "<tr>" + r.map(function (c) { return "<td>" + escapeHtml(c) + "</td>"; }).join("") + "</tr>";
            })
            .join("");
          return '<div class="te-table-wrap"><table class="te-table"><thead><tr>' + ths + "</tr></thead><tbody>" + trs + "</tbody></table></div>";
        }
        return "";
      })
      .join("");
  }

  function renderSidebar() {
    if (!sidebarNavEl) return;
    let lastGroup = null;
    const chunks = [];
    SECTIONS.forEach(function (sec) {
      if (sec.group !== lastGroup) {
        lastGroup = sec.group;
        chunks.push('<div class="te-nav-group-label">' + escapeHtml(sec.group) + "</div>");
      }
      const isDone = !!state.done[sec.id];
      chunks.push(
        '<a class="te-nav-link" href="#' + escapeHtml(sec.id) + '" data-nav-sec="' + escapeHtml(sec.id) + '">' +
        "  <span>" + escapeHtml(sec.navTitle) + "</span>" +
        (isDone ? '<span class="te-nav-check" aria-label="Completed">✓</span>' : "") +
        "</a>"
      );
    });
    sidebarNavEl.innerHTML = '<div class="te-nav-list">' + chunks.join("") + "</div>";

    sidebarNavEl.querySelectorAll("[data-nav-sec]").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const id = link.getAttribute("data-nav-sec");
        openSections.add(id);
        const card = document.getElementById(id);
        if (card) {
          card.classList.add("open");
          card.querySelector(".te-card-trigger").setAttribute("aria-expanded", "true");
          card.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function sectionPlainText(sec) {
    return (
      sec.title + " " + sec.kicker + " " +
      sec.blocks
        .map(function (b) {
          if (b.html) return b.html.replace(/<[^>]+>/g, " ");
          if (b.items) return b.items.join(" ").replace(/<[^>]+>/g, " ");
          if (b.rows) return b.rows.map(function (r) { return r.join(" "); }).join(" ");
          return "";
        })
        .join(" ")
    ).toLowerCase();
  }

  function renderSections() {
    updateProgress();
    renderSidebar();
    if (!stackEl) return;

    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    if (clearSearchBtn) clearSearchBtn.classList.toggle("visible", query.length > 0);

    let visibleCount = 0;

    stackEl.innerHTML = SECTIONS.map(function (sec) {
      const match = !query || sectionPlainText(sec).includes(query);
      if (match) visibleCount += 1;

      const isOpen = openSections.has(sec.id);
      const isDone = !!state.done[sec.id];

      return (
        '<article class="te-section-card' +
        (isOpen ? " open" : "") +
        (isDone ? " done" : "") +
        (match ? "" : " hidden") +
        '" id="' + escapeHtml(sec.id) + '">' +
        '  <button type="button" class="te-card-trigger" aria-expanded="' + String(isOpen) + '" data-toggle-sec="' + escapeHtml(sec.id) + '">' +
        "    <div>" +
        '      <span class="te-card-kicker">' + escapeHtml(sec.kicker) + "</span>" +
        '      <h2 class="te-card-title">' + escapeHtml(sec.title) + "</h2>" +
        "    </div>" +
        '    <div class="ex-topic-meta">' +
        (isDone ? '<span class="ex-topic-done-badge">Completed</span>' : "") +
        '      <span class="ex-topic-chev" aria-hidden="true">' +
        '        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
        "      </span>" +
        "    </div>" +
        "  </button>" +
        '  <div class="te-collapse">' +
        '    <div class="te-collapse-inner">' +
        '      <div class="te-card-body">' +
                 renderBlocks(sec.blocks) +
        '        <div class="te-card-footer">' +
        '          <label class="qa-complete-label">' +
        '            <input type="checkbox" data-done-sec="' + escapeHtml(sec.id) + '"' + (isDone ? " checked" : "") + ">" +
        "            <span>Mark section as completed</span>" +
        "          </label>" +
        "        </div>" +
        "      </div>" +
        "    </div>" +
        "  </div>" +
        "</article>"
      );
    }).join("");

    if (matchCountEl) {
      matchCountEl.textContent = "Showing " + visibleCount + " of " + SECTIONS.length + " sections";
    }
    if (emptyStateEl) {
      emptyStateEl.classList.toggle("show", visibleCount === 0);
    }

    stackEl.querySelectorAll("[data-toggle-sec]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-toggle-sec");
        const card = btn.closest(".te-section-card");
        const willOpen = !openSections.has(id);
        if (willOpen) openSections.add(id);
        else openSections.delete(id);
        if (card) card.classList.toggle("open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });

    stackEl.querySelectorAll("[data-done-sec]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        const id = cb.getAttribute("data-done-sec");
        if (cb.checked) state.done[id] = true;
        else delete state.done[id];
        saveState();
        renderSections();
      });
    });

    updateActiveNav();
  }

  function updateActiveNav() {
    const pos = window.scrollY + 140;
    let activeId = SECTIONS[0] ? SECTIONS[0].id : "";
    SECTIONS.forEach(function (sec) {
      const el = document.getElementById(sec.id);
      if (el && !el.classList.contains("hidden") && el.offsetTop <= pos) {
        activeId = sec.id;
      }
    });
    if (!sidebarNavEl) return;
    sidebarNavEl.querySelectorAll("[data-nav-sec]").forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-nav-sec") === activeId);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });

  if (searchInput) {
    searchInput.addEventListener("input", renderSections);
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        searchInput.value = "";
        renderSections();
        searchInput.blur();
      }
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      renderSections();
      searchInput.focus();
    });
  }

  if (resetSearchBtn && searchInput) {
    resetSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      renderSections();
      searchInput.focus();
    });
  }

  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", function () {
      SECTIONS.forEach(function (s) { openSections.add(s.id); });
      renderSections();
    });
  }

  if (collapseAllBtn) {
    collapseAllBtn.addEventListener("click", function () {
      openSections.clear();
      renderSections();
    });
  }

  if (resetProgBtn) {
    resetProgBtn.addEventListener("click", function () {
      state = { done: {} };
      saveState();
      renderSections();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "/" && document.activeElement && document.activeElement.tagName !== "INPUT") {
      if (searchInput) {
        e.preventDefault();
        searchInput.focus();
      }
    }
  });

  renderSections();
})();

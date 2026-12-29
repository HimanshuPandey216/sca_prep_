(function () {
  "use strict";

  const THEME_KEY = "scl_hub_theme_v1";
  const STORAGE_KEY = "scl_student_notes_v1";

  const MODULE_META = {
    mod3: { number: 3, total: 6 },
    mod10: { number: 10, total: 5 },
    mod11: { number: 11, total: 4 },
    mod12: { number: 12, total: 5 },
    mod13: { number: 13, total: 3 }
  };

  function getSavedTheme() {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === "dark" || t === "light") return t;
    } catch (_) {}
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const moon = document.getElementById("themeIconMoon");
    const sun = document.getElementById("themeIconSun");
    const btn = document.getElementById("themeToggle");
    if (moon && sun) {
      moon.style.display = theme === "dark" ? "none" : "block";
      sun.style.display = theme === "dark" ? "block" : "none";
    }
    if (btn) {
      const next = theme === "dark" ? "light" : "dark";
      btn.setAttribute("aria-label", "Switch to " + next + " mode");
      btn.setAttribute("title", "Switch to " + next + " mode");
    }
  }

  function initTheme() {
    applyTheme(getSavedTheme());
    const toggleBtn = document.getElementById("themeToggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        const next = current === "dark" ? "light" : "dark";
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (_) {}
        applyTheme(next);
      });
    }
  }

  function loadProgressState() {
    const empty = {
      completed: [],
      modules: { mod3: [], mod10: [], mod11: [], mod12: [], mod13: [] }
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return empty;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return empty;
      const modules = Object.assign({}, empty.modules, parsed.modules || {});
      const allCompleted = [];
      Object.keys(modules).forEach(function (k) {
        if (!Array.isArray(modules[k])) modules[k] = [];
        modules[k].forEach(function (id) {
          if (allCompleted.indexOf(id) === -1) allCompleted.push(id);
        });
      });
      return { completed: allCompleted, modules: modules };
    } catch (_) {
      return empty;
    }
  }

  function saveProgressState(state) {
    const allCompleted = [];
    Object.keys(state.modules).forEach(function (k) {
      (state.modules[k] || []).forEach(function (id) {
        if (allCompleted.indexOf(id) === -1) allCompleted.push(id);
      });
    });
    state.completed = allCompleted;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function initReveals() {
    const items = Array.prototype.slice.call(document.querySelectorAll(".sn-reveal"));
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });
  }

  function initHubPage() {
    const grid = document.getElementById("snChaptersGrid");
    if (!grid) return;

    const state = loadProgressState();
    let totalDone = 0;
    let totalUnits = 0;

    Object.keys(MODULE_META).forEach(function (modKey) {
      const meta = MODULE_META[modKey];
      const doneCount = Math.min((state.modules[modKey] || []).length, meta.total);
      totalDone += doneCount;
      totalUnits += meta.total;

      const tile = document.querySelector('.sn-chapter-tile[data-mod-key="' + modKey + '"]');
      if (!tile) return;
      const pct = meta.total > 0 ? Math.round((doneCount / meta.total) * 100) : 0;
      const labelEl = tile.querySelector(".sn-tile-progress-label");
      const pctEl = tile.querySelector(".sn-tile-progress-pct");
      const fillEl = tile.querySelector(".sn-tile-bar-fill");
      if (labelEl) {
        labelEl.textContent = doneCount === 0 ? "Ready to study" : doneCount + " of " + meta.total + " topics completed";
      }
      if (pctEl) pctEl.textContent = pct + "%";
      if (fillEl) fillEl.style.width = pct + "%";
    });

    const overallPct = totalUnits > 0 ? Math.round((totalDone / totalUnits) * 100) : 0;
    const hubText = document.getElementById("snHubProgressText");
    const hubPct = document.getElementById("snHubProgressPct");
    const hubFill = document.getElementById("snHubProgressFill");
    if (hubText) hubText.textContent = totalDone + " of " + totalUnits + " total study sections completed";
    if (hubPct) hubPct.textContent = overallPct + "%";
    if (hubFill) hubFill.style.width = overallPct + "%";

    const searchInput = document.getElementById("snHubSearch");
    const clearBtn = document.getElementById("snHubClearBtn");
    const emptyState = document.getElementById("snEmptyHub");
    const resetBtn = document.getElementById("snHubResetBtn");
    const countEl = document.getElementById("snHubMatchCount");
    const tiles = Array.prototype.slice.call(grid.querySelectorAll(".sn-chapter-tile"));

    function filterHub() {
      const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      let visible = 0;
      tiles.forEach(function (tile) {
        const text = (tile.getAttribute("data-search") || tile.textContent || "").toLowerCase();
        const match = !q || text.indexOf(q) !== -1;
        tile.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });
      if (clearBtn) clearBtn.style.display = q ? "inline-flex" : "none";
      if (countEl) countEl.textContent = "Showing " + visible + " of " + tiles.length + " modules (Order: 3, 10, 11, 12, 13)";
      if (emptyState) emptyState.classList.toggle("is-visible", visible === 0);
    }

    if (searchInput) {
      searchInput.addEventListener("input", filterHub);
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (searchInput) searchInput.value = "";
        filterHub();
        if (searchInput) searchInput.focus();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (searchInput) searchInput.value = "";
        filterHub();
      });
    }
    filterHub();
  }

  function initChapterPage() {
    const modKey = document.body.getAttribute("data-module-key");
    if (!modKey || !MODULE_META[modKey]) return;

    const state = loadProgressState();
    const checkboxes = Array.prototype.slice.call(document.querySelectorAll(".sn-topic-check"));
    const total = checkboxes.length || MODULE_META[modKey].total;

    function updateChapterProgress() {
      const doneSet = state.modules[modKey] || [];
      let done = 0;
      checkboxes.forEach(function (cb) {
        const checked = doneSet.indexOf(cb.value) !== -1;
        cb.checked = checked;
        const lbl = cb.closest(".sn-check-label");
        if (lbl) lbl.classList.toggle("is-done", checked);
        if (checked) done += 1;
      });
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const textEl = document.getElementById("snChapterProgressText");
      const pctEl = document.getElementById("snChapterProgressPct");
      const fillEl = document.getElementById("snChapterProgressFill");
      if (textEl) textEl.textContent = done + " of " + total + " sections completed";
      if (pctEl) pctEl.textContent = pct + "%";
      if (fillEl) fillEl.style.width = pct + "%";
    }

    checkboxes.forEach(function (cb) {
      cb.addEventListener("change", function () {
        const list = state.modules[modKey] || [];
        const idx = list.indexOf(cb.value);
        if (cb.checked && idx === -1) list.push(cb.value);
        if (!cb.checked && idx !== -1) list.splice(idx, 1);
        state.modules[modKey] = list;
        saveProgressState(state);
        updateChapterProgress();
      });
    });

    updateChapterProgress();

    // Search within chapter sections
    const searchInput = document.getElementById("snTopicSearch");
    const clearBtn = document.getElementById("snTopicClearBtn");
    const filterCount = document.getElementById("snTopicMatchCount");
    const emptyBox = document.getElementById("snTopicEmpty");
    const resetBtn = document.getElementById("snTopicResetBtn");
    const cards = Array.prototype.slice.call(document.querySelectorAll(".sn-content-col .sn-card"));

    function filterTopics() {
      const q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      let visible = 0;
      cards.forEach(function (card) {
        const match = !q || (card.textContent || "").toLowerCase().indexOf(q) !== -1;
        card.classList.toggle("is-hidden", !match);
        if (match) visible += 1;
      });
      if (clearBtn) clearBtn.style.display = q ? "inline-flex" : "none";
      if (filterCount) filterCount.textContent = "Showing " + visible + " of " + cards.length + " sections";
      if (emptyBox) emptyBox.classList.toggle("is-visible", visible === 0);
    }

    if (searchInput) searchInput.addEventListener("input", filterTopics);
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (searchInput) searchInput.value = "";
        filterTopics();
        if (searchInput) searchInput.focus();
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        if (searchInput) searchInput.value = "";
        filterTopics();
      });
    }
    filterTopics();

    // Scroll-spy for Table of Contents
    const tocLinks = Array.prototype.slice.call(document.querySelectorAll(".sn-toc-link"));
    if (tocLinks.length && cards.length) {
      function updateActiveToc() {
        const scrollPos = window.scrollY + 130;
        let currentId = cards[0].id;
        cards.forEach(function (card) {
          if (!card.classList.contains("is-hidden") && card.offsetTop <= scrollPos) {
            currentId = card.id;
          }
        });
        tocLinks.forEach(function (link) {
          const href = link.getAttribute("href");
          link.classList.toggle("is-active", href === "#" + currentId);
        });
      }

      window.addEventListener("scroll", updateActiveToc, { passive: true });
      updateActiveToc();
    }
  }

  function initImageLightbox() {
    const imgs = Array.prototype.slice.call(document.querySelectorAll(".sn-ppt-img"));
    if (!imgs.length) return;

    const modal = document.createElement("div");
    modal.className = "sn-lightbox";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Expanded slide visual");
    modal.innerHTML =
      '<div class="sn-lightbox-dialog">' +
      '  <img class="sn-lightbox-img" src="" alt="">' +
      '  <div class="sn-lightbox-bar">' +
      '    <span class="sn-lightbox-caption"></span>' +
      '    <button type="button" class="sn-lightbox-close">Close (Esc)</button>' +
      "  </div>" +
      "</div>";
    document.body.appendChild(modal);

    const modalImg = modal.querySelector(".sn-lightbox-img");
    const modalCap = modal.querySelector(".sn-lightbox-caption");
    const closeBtn = modal.querySelector(".sn-lightbox-close");

    function closeModal() {
      modal.classList.remove("is-open");
    }

    imgs.forEach(function (img) {
      img.addEventListener("click", function () {
        modalImg.src = img.src;
        modalImg.alt = img.alt || "Slide visual";
        modalCap.textContent = img.getAttribute("data-caption") || img.alt || "";
        modal.classList.add("is-open");
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initReveals();
    initHubPage();
    initChapterPage();
    initImageLightbox();
  });
})();

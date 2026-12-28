(function () {
  "use strict";

  const THEME_KEY = "scl_hub_theme_v1";
  const PROGRESS_CONFIG = [
    { cardId: "card-sca", storageKey: "scil_progress_v1", total: 62 },
    { cardId: "card-exim", storageKey: "lip_progress_v1", total: 98 },
    { cardId: "card-role", storageKey: "sca_role_progress_v1", total: 14 },
    { cardId: "card-mock-interview", storageKey: "scl_mock_interview_v1", total: 100 },
    { cardId: "card-theory-exim", storageKey: "scl_theory_exim_v1", total: 18 },
    { cardId: "card-student-notes", storageKey: "scl_student_notes_v1", total: 23 }
  ];

  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const searchInput = document.getElementById("materialSearch");
  const clearSearchBtn = document.getElementById("clearSearch");
  const resetSearchBtn = document.getElementById("resetSearchBtn");
  const matchCountEl = document.getElementById("matchCount");
  const emptyStateEl = document.getElementById("emptyState");
  const materialCards = Array.from(document.querySelectorAll(".material-card"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));

  /* ================= THEME ================= */
  function getInitialTheme() {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {
      // Ignore storage access errors in restricted contexts
    }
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
    } catch (e) {
      // Ignore storage write errors
    }
  }

  applyTheme(getInitialTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = html.getAttribute("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  /* ================= MOBILE MENU ================= */
  function setMobileMenu(open) {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mobileMenu.classList.contains("open");
      setMobileMenu(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMobileMenu(false);
      });
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        setMobileMenu(false);
      }
    });
  }

  /* ================= SMOOTH SCROLL & ACTIVE NAV ================= */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (event) {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      event.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const sections = ["home", "materials", "learning-hub", "ecosystem", "about"]
    .map(function (id) {
      return document.getElementById(id);
    })
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 130;
    let activeId = "home";
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    });
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("data-section") === activeId);
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* ================= SEARCH FILTERING ================= */
  function filterMaterials() {
    if (!searchInput) return;
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    materialCards.forEach(function (card) {
      const titleEl = card.querySelector(".card-title");
      const descEl = card.querySelector(".card-desc");
      const titleText = titleEl ? titleEl.textContent.toLowerCase() : "";
      const descText = descEl ? descEl.textContent.toLowerCase() : "";
      const isMatch = !query || titleText.includes(query) || descText.includes(query);

      card.classList.toggle("hidden", !isMatch);
      if (isMatch) visibleCount += 1;
    });

    if (matchCountEl) {
      matchCountEl.textContent =
        "Showing " + visibleCount + " of " + materialCards.length + " materials";
    }
    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("visible", query.length > 0);
    }
    if (emptyStateEl) {
      emptyStateEl.classList.toggle("show", visibleCount === 0);
    }
  }

  function resetSearch() {
    if (!searchInput) return;
    searchInput.value = "";
    filterMaterials();
    searchInput.focus();
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterMaterials);
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        searchInput.value = "";
        filterMaterials();
        searchInput.blur();
      }
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", resetSearch);
  }

  if (resetSearchBtn) {
    resetSearchBtn.addEventListener("click", resetSearch);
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

  /* ================= STUDY PROGRESS SYNC ================= */
  function syncStudyProgress() {
    PROGRESS_CONFIG.forEach(function (item) {
      const card = document.getElementById(item.cardId);
      if (!card) return;
      const statusEl = card.querySelector("[data-progress-label]");
      const pctEl = card.querySelector("[data-progress-pct]");
      const fillEl = card.querySelector("[data-progress-fill]");
      if (!statusEl || !pctEl || !fillEl) return;

      let doneCount = 0;
      try {
        const raw = localStorage.getItem(item.storageKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.done && typeof parsed.done === "object") {
            doneCount = Object.values(parsed.done).filter(Boolean).length;
          }
        }
      } catch (e) {
        doneCount = 0;
      }

      const clamped = Math.min(doneCount, item.total);
      const percent = Math.round((clamped / item.total) * 100);
      fillEl.style.width = percent + "%";

      if (clamped > 0) {
        statusEl.textContent = clamped + " / " + item.total + " completed";
        pctEl.textContent = percent + "%";
      } else {
        statusEl.textContent = "Ready to start";
        pctEl.textContent = "0%";
      }
    });
  }

  syncStudyProgress();
  window.addEventListener("focus", syncStudyProgress);

  /* ================= SCROLL REVEAL ================= */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }
})();

(function () {
  "use strict";

  /**
   * Scalable catalog for the Supply Chain Learning Hub.
   * Add new books or chapters here without changing layout or rendering code.
   */
  const LIBRARY_BOOKS = [
    {
      id: "lsc-q3201",
      title: "Supply Chain Associate",
      handbookName: "LSC Participant Handbook",
      learningMaterial: "Supply Chain Associate (Participant Handbook)",
      cover: "assets/images/lsc-participant-handbook-cover.jpg",
      coverAlt: "Supply Chain Associate — LSC Participant Handbook cover (NSQF Level 3)",
      sector: "Logistics",
      subSector: "Supply Chain",
      occupation: "In-plant Logistics, Transport Management",
      referenceId: "LSC/Q3201",
      version: "2.0",
      nsqfLevel: "3",
      storageKey: "lsc_sca_notes_v1",
      totalTopics: 68,
      chapters: [
        {
          number: "Module 1 · Chapter 1",
          title: "Supply Chain Associate – Interactive Study Notes",
          description:
            "Interactive study notes covering India's logistics sector, the associate job role, warehouse MHEs, in-plant and transport documents, 14 flashcards, and 52 practice questions across 4 units.",
          href: "Supply%20Chain%20Associate%20%E2%80%93%20Interactive%20Study%20Notes.html",
          storageKey: "lsc_sca_notes_v1",
          totalTopics: 8,
          stats: ["4 Units", "8 Topics", "14 Flashcards", "52 Practice Questions"],
          unitsSummary: "Unit 1.1 Components & Sub-Sectors · Unit 1.2 Job Role · Unit 1.3 Warehouse MHEs · Unit 1.4 Documents"
        },
        {
          number: "Module 2 · Chapter 2",
          title: "2. Loading, Unloading and Receiving",
          description:
            "Official LSC Participant Handbook (LSC/N3208) chapter covering MHE and PPE selection, 20-step unloading process, 14-step loading process, 13 operational exceptions, 14 flashcards, and 48 practice questions & exercises.",
          href: "Module_2_Loading_Unloading_and_Receiving.html",
          storageKey: "lsc_sca_mod2_v1",
          totalTopics: 6,
          stats: ["4 Units", "5 Topics + Summary", "14 Flashcards", "48 Practice Questions"],
          unitsSummary: "Unit 2.1 MHE & PPE · Unit 2.2 Unloading · Unit 2.3 Loading · Unit 2.4 Exceptions Management"
        },
        {
          number: "Module 3 · Chapter 3",
          title: "3. Handling Raw Material at in-Plant Warehouse",
          description:
            "Official LSC Participant Handbook (LSC/N3205) chapter covering Material Handling principles & MHE, in-plant warehouse operations, 9-step SOP sorting, 11-stage internal handling, inventory counting, warehouse cleaning & pest control, 14 flashcards, and 57 practice questions & exercises.",
          href: "Module_3_Handling_Raw_Material_at_In_Plant_Warehouse.html",
          storageKey: "lsc_sca_mod3_v1",
          totalTopics: 10,
          stats: ["5 Units (3.1–3.5)", "9 Topics + Summary", "14 Flashcards", "57 Practice Questions"],
          unitsSummary: "Unit 3.1 MHE · Unit 3.2 In-Plant Warehouse · Unit 3.3 Sorting · Unit 3.4 Inventory · Unit 3.5 Maintenance"
        },
        {
          number: "Module 4 · Chapter 4",
          title: "4. Line Feeding Operations",
          description:
            "Official LSC Participant Handbook (LSC/N3206) chapter covering MHE selection & types, Kitting process & advantages, JIT line feeding modes, Planning/Routing/Scheduling steps, return of empty/rejected/unused materials, MHE battery care, 14 flashcards, and 53 practice questions & exercises.",
          href: "Module_4_Line_Feeding_Operations.html",
          storageKey: "lsc_sca_mod4_v1",
          totalTopics: 8,
          stats: ["3 Units (4.1–4.3)", "7 Topics + Summary", "14 Flashcards", "53 Practice Questions"],
          unitsSummary: "Unit 4.1 Material Handling Equipment · Unit 4.2 Kitting · Unit 4.3 Line Feeding Operations"
        },
        {
          number: "Module 5 · Chapter 5",
          title: "5. Basic Order Fulfillment and Picking",
          description:
            "Official LSC Participant Handbook (LSC/N3209) chapter covering order prioritisation factors, 12 picking execution steps, Batch/Zone/Wave/Discrete picking strategies, picklists, double-wall vs. single-wall packing & H-pattern sealing, shipping labels, 14 flashcards, and 48 practice questions & exercises.",
          href: "Module_5_Basic_Order_Fulfillment_and_Picking.html",
          storageKey: "lsc_sca_mod5_v1",
          totalTopics: 8,
          stats: ["2 Units (5.1–5.2)", "7 Topics + Summary", "14 Flashcards", "48 Practice Questions"],
          unitsSummary: "Unit 5.1 Picking Process · Unit 5.2 Order Packing and Labelling"
        },
        {
          number: "Module 6 · Chapter 6",
          title: "6. Health, Safety, Security, Integrity and Ethics at the Workplace",
          description:
            "Official LSC Participant Handbook (LSC/N9911) chapter covering Ethics vs. Integrity, 7 Logistics Principles, Indian Anti-Corruption Laws, Etiquette, Cybersecurity, Escalation Matrix, Ergonomics, PPE, Biohazards, 5S, Hygiene, Fire Rescue, 16 flashcards, and 65 practice questions & exercises.",
          href: "Module_6_Health_Safety_Security_Integrity_and_Ethics.html",
          storageKey: "lsc_sca_mod6_v1",
          totalTopics: 28,
          stats: ["8 Units (6.1–6.8)", "27 Topics + Summary", "16 Flashcards", "65 Practice Questions"],
          unitsSummary: "Units 6.1–6.5 Ethics, Integrity & Cyber · Units 6.6–6.8 Personal Safety, 5S, Hygiene & Rescue"
        }
      ]
    }
  ];

  const gridEl = document.getElementById("learningHubGrid");
  const countBadgeEl = document.getElementById("hubBookCount");
  const hubSearchWrap = document.getElementById("hubSearchWrap");
  const hubSearchInput = document.getElementById("hubSearch");
  const hubClearBtn = document.getElementById("hubClearSearch");
  const hubEmptyEl = document.getElementById("hubEmptyState");
  const hubResetBtn = document.getElementById("hubResetSearchBtn");

  if (!gridEl) return;

  let activeBookId = parseBookIdFromHash();

  function parseBookIdFromHash() {
    const h = window.location.hash || "";
    const match = h.match(/^#learning-hub\/([^/]+)$/);
    return match ? decodeURIComponent(match[1]) : null;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getStorageDoneCount(storageKey, maxTotal, moduleSubKey) {
    let completed = 0;
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (moduleSubKey && parsed && parsed.modules && Array.isArray(parsed.modules[moduleSubKey])) {
          completed = parsed.modules[moduleSubKey].length;
        } else if (parsed && parsed.done && typeof parsed.done === "object") {
          completed = Object.values(parsed.done).filter(Boolean).length;
        }
      }
    } catch (e) {
      completed = 0;
    }
    return Math.min(completed, maxTotal);
  }

  function getChapterProgress(ch, book) {
    const key = ch.storageKey || book.storageKey;
    const total = ch.totalTopics || book.totalTopics || 0;
    const completed = getStorageDoneCount(key, total, ch.moduleSubKey);
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed: completed, total: total, percent: percent };
  }

  function getBookProgress(book) {
    if (Array.isArray(book.chapters) && book.chapters.length > 0) {
      let completed = 0;
      let total = 0;
      book.chapters.forEach(function (ch) {
        const cp = getChapterProgress(ch, book);
        completed += cp.completed;
        total += cp.total;
      });
      const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { completed: completed, total: total, percent: percent };
    }
    const clamped = getStorageDoneCount(book.storageKey, book.totalTopics);
    const percent = book.totalTopics > 0 ? Math.round((clamped / book.totalTopics) * 100) : 0;
    return { completed: clamped, total: book.totalTopics, percent: percent };
  }

  /* Outer Book Card: Clean library view without exposing chapters/units outside */
  function renderOuterBookCard(book) {
    const progress = getBookProgress(book);
    const chapterCount = book.chapters.length;

    return (
      '<article class="hub-book-card hub-book-card-outer" data-book-id="' + escapeHtml(book.id) + '" tabindex="0" role="button" aria-label="Open ' + escapeHtml(book.title) + '">' +
      '  <div class="hub-book-layout">' +
      '    <div class="hub-cover-col">' +
      '      <div class="hub-cover-frame">' +
      '        <img src="' + escapeHtml(book.cover) + '" alt="' + escapeHtml(book.coverAlt) + '" loading="lazy">' +
      "      </div>" +
      '      <div class="hub-cover-badges">' +
      '        <span class="hub-badge hub-badge-navy">Ref: ' + escapeHtml(book.referenceId) + "</span>" +
      '        <span class="hub-badge hub-badge-orange">NSQF Level ' + escapeHtml(book.nsqfLevel) + "</span>" +
      '        <span class="hub-badge hub-badge-teal">v' + escapeHtml(book.version) + "</span>" +
      "      </div>" +
      "    </div>" +
      '    <div class="hub-info-col">' +
      '      <div class="hub-book-top">' +
      '        <div>' +
      '          <span class="hub-kicker">' + escapeHtml(book.handbookName || "LSC Participant Handbook") + ' · ' + escapeHtml(book.referenceId) + "</span>" +
      '          <h3 class="hub-book-title">' + escapeHtml(book.title) + "</h3>" +
      "        </div>" +
      '        <button type="button" class="hub-open-btn" data-open-book="' + escapeHtml(book.id) + '">' +
      '          <span>' + (progress.completed > 0 ? "Continue Book" : "Open Book") + "</span>" +
      '          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '            <path d="M5 12h14"></path><path d="M12 5l7 7-7 7"></path>' +
      "          </svg>" +
      "        </button>" +
      "      </div>" +
      '      <dl class="hub-meta-grid">' +
      '        <div class="hub-meta-cell"><dt>Sector</dt><dd>' + escapeHtml(book.sector) + "</dd></div>" +
      '        <div class="hub-meta-cell"><dt>Sub-Sector</dt><dd>' + escapeHtml(book.subSector) + "</dd></div>" +
      '        <div class="hub-meta-cell"><dt>Occupation</dt><dd>' + escapeHtml(book.occupation) + "</dd></div>" +
      '        <div class="hub-meta-cell"><dt>Reference ID</dt><dd>' + escapeHtml(book.referenceId) + "</dd></div>" +
      '        <div class="hub-meta-cell"><dt>Version</dt><dd>' + escapeHtml(book.version) + "</dd></div>" +
      '        <div class="hub-meta-cell"><dt>NSQF Level</dt><dd>Level ' + escapeHtml(book.nsqfLevel) + "</dd></div>" +
      '        <div class="hub-meta-cell hub-meta-wide"><dt>Learning Material</dt><dd>' + escapeHtml(book.learningMaterial) + " · " + chapterCount + (chapterCount === 1 ? " Chapter" : " Chapters") + "</dd></div>" +
      "      </dl>" +
      '      <div class="hub-progress-box">' +
      '        <div class="hub-progress-row">' +
      '          <span>Overall Progress: <strong>' + progress.completed + " of " + progress.total + " topics completed</strong></span>" +
      '          <strong class="hub-progress-pct">' + progress.percent + "%</strong>" +
      "        </div>" +
      '        <div class="hub-progress-track"><div class="hub-progress-fill" style="width:' + progress.percent + '%"></div></div>' +
      "      </div>" +
      '      <div class="hub-click-hint">Click to open this Supply Chain Associate book and view Module 1, Module 2, Module 3 &amp; chapters &rarr;</div>' +
      "    </div>" +
      "  </div>" +
      "</article>"
    );
  }

  /* Inside Book View: Shown after clicking a book, displaying its chapters */
  function renderBookInterior(book) {
    const progress = getBookProgress(book);

    const chaptersHtml = book.chapters
      .map(function (ch) {
        const chProg = getChapterProgress(ch, book);
        const statsHtml = ch.stats
          .map(function (st) {
            return '<span class="hub-stat-tag">' + escapeHtml(st) + "</span>";
          })
          .join("");

        return (
          '<a class="hub-chapter-card" href="' + ch.href + '">' +
          '  <div class="hub-chapter-head">' +
          '    <div>' +
          '      <span class="hub-chapter-num">' + escapeHtml(ch.number) + "</span>" +
          '      <h4 class="hub-chapter-title">' + escapeHtml(ch.title) + "</h4>" +
          "    </div>" +
          '    <div class="hub-chapter-stats">' + statsHtml + "</div>" +
          "  </div>" +
          '  <p class="hub-chapter-desc">' + escapeHtml(ch.description) + "</p>" +
          '  <div class="hub-chapter-progress">' +
          '    <div class="hub-progress-row">' +
          '      <span>Progress: <strong>' + chProg.completed + " of " + chProg.total + " topics completed</strong></span>" +
          '      <strong class="hub-progress-pct">' + chProg.percent + "%</strong>" +
          "    </div>" +
          '    <div class="hub-progress-track"><div class="hub-progress-fill" style="width:' + chProg.percent + '%"></div></div>' +
          "  </div>" +
          '  <div class="hub-chapter-footer">' +
          '    <span class="hub-chapter-units-summary">' + escapeHtml(ch.unitsSummary) + "</span>" +
          '    <span class="hub-chapter-cta">' + (chProg.completed > 0 ? "Continue Chapter" : "Open Chapter") + " &rarr;</span>" +
          "  </div>" +
          "</a>"
        );
      })
      .join("");

    return (
      '<div class="hub-interior">' +
      '  <div class="hub-interior-topbar">' +
      '    <button type="button" class="hub-back-btn" id="hubBackToBooks">&larr; Back to All Books</button>' +
      '    <span class="hub-breadcrumb">Supply Chain Learning Hub / <strong>' + escapeHtml(book.title) + "</strong></span>" +
      "  </div>" +
      '  <div class="hub-book-card hub-interior-card">' +
      '    <div class="hub-book-layout">' +
      '      <div class="hub-cover-col">' +
      '        <div class="hub-cover-frame">' +
      '          <img src="' + escapeHtml(book.cover) + '" alt="' + escapeHtml(book.coverAlt) + '">' +
      "        </div>" +
      '        <div class="hub-cover-badges">' +
      '          <span class="hub-badge hub-badge-navy">Ref: ' + escapeHtml(book.referenceId) + "</span>" +
      '          <span class="hub-badge hub-badge-orange">NSQF Level ' + escapeHtml(book.nsqfLevel) + "</span>" +
      '          <span class="hub-badge hub-badge-teal">v' + escapeHtml(book.version) + "</span>" +
      "        </div>" +
      "      </div>" +
      '      <div class="hub-info-col">' +
      '        <div>' +
      '          <span class="hub-kicker">' + escapeHtml(book.handbookName || "LSC Participant Handbook") + " · " + escapeHtml(book.sector) + " · " + escapeHtml(book.subSector) + "</span>" +
      '          <h3 class="hub-book-title">' + escapeHtml(book.title) + "</h3>" +
      '          <p class="hub-interior-sub">Subject &amp; Qualification Details — Complete chapter modules organized in sequential order</p>' +
      "        </div>" +
      '        <dl class="hub-meta-grid">' +
      '          <div class="hub-meta-cell"><dt>Sector</dt><dd>' + escapeHtml(book.sector) + "</dd></div>" +
      '          <div class="hub-meta-cell"><dt>Sub-Sector</dt><dd>' + escapeHtml(book.subSector) + "</dd></div>" +
      '          <div class="hub-meta-cell"><dt>Occupation</dt><dd>' + escapeHtml(book.occupation) + "</dd></div>" +
      '          <div class="hub-meta-cell"><dt>Reference ID</dt><dd>' + escapeHtml(book.referenceId) + "</dd></div>" +
      '          <div class="hub-meta-cell"><dt>Version</dt><dd>' + escapeHtml(book.version) + "</dd></div>" +
      '          <div class="hub-meta-cell"><dt>NSQF Level</dt><dd>Level ' + escapeHtml(book.nsqfLevel) + "</dd></div>" +
      '          <div class="hub-meta-cell hub-meta-wide"><dt>Subject / Book Scope</dt><dd>' + escapeHtml(book.learningMaterial) + " · Modules 1, 2, 3, 4, 5 &amp; 6 (+ Electives in Student Notes)</dd></div>" +
      "        </dl>" +
      '        <div class="hub-progress-box">' +
      '          <div class="hub-progress-row">' +
      '            <span>Book Progress: <strong>' + progress.completed + " of " + progress.total + " topics completed</strong></span>" +
      '            <strong class="hub-progress-pct">' + progress.percent + "%</strong>" +
      "          </div>" +
      '          <div class="hub-progress-track"><div class="hub-progress-fill" style="width:' + progress.percent + '%"></div></div>' +
      "        </div>" +
      '        <div class="hub-chapters-wrap">' +
      '          <div class="hub-chapters-heading">Chapters (' + book.chapters.length + ") — Select a chapter to start learning</div>" +
      '          <div class="hub-chapters-list">' + chaptersHtml + "</div>" +
      "        </div>" +
      "      </div>" +
      "    </div>" +
      "  </div>" +
      "</div>"
    );
  }

  function openBook(bookId, updateHash) {
    activeBookId = bookId;
    if (updateHash) {
      try {
        history.pushState(null, "", "#learning-hub/" + encodeURIComponent(bookId));
      } catch (e) {
        window.location.hash = "learning-hub/" + encodeURIComponent(bookId);
      }
    }
    render();
  }

  function closeBook(updateHash) {
    activeBookId = null;
    if (updateHash) {
      try {
        history.pushState(null, "", "#learning-hub");
      } catch (e) {
        window.location.hash = "learning-hub";
      }
    }
    render();
  }

  function render() {
    const selectedBook = activeBookId
      ? LIBRARY_BOOKS.find(function (b) { return b.id === activeBookId; })
      : null;

    if (selectedBook) {
      if (hubSearchWrap) hubSearchWrap.style.display = "none";
      if (hubEmptyEl) hubEmptyEl.classList.remove("show");
      gridEl.innerHTML = renderBookInterior(selectedBook);

      const backBtn = document.getElementById("hubBackToBooks");
      if (backBtn) {
        backBtn.addEventListener("click", function () {
          closeBook(true);
        });
      }
      return;
    }

    if (hubSearchWrap) hubSearchWrap.style.display = "";

    const query = (hubSearchInput ? hubSearchInput.value : "").trim().toLowerCase();
    const filtered = LIBRARY_BOOKS.filter(function (book) {
      if (!query) return true;
      const chapterHay = (book.chapters || [])
        .map(function (c) { return [c.number, c.title, c.unitsSummary].join(" "); })
        .join(" ");
      const hay = [
        book.title,
        book.handbookName,
        book.learningMaterial,
        book.sector,
        book.subSector,
        book.occupation,
        book.referenceId,
        chapterHay
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(query);
    });

    gridEl.innerHTML = filtered.map(renderOuterBookCard).join("");

    gridEl.querySelectorAll(".hub-book-card-outer").forEach(function (card) {
      const id = card.getAttribute("data-book-id");
      card.addEventListener("click", function () {
        openBook(id, true);
      });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openBook(id, true);
        }
      });
    });

    if (countBadgeEl) {
      countBadgeEl.textContent =
        filtered.length + " " + (filtered.length === 1 ? "Book" : "Books") + " Available";
    }

    if (hubEmptyEl) {
      hubEmptyEl.classList.toggle("show", filtered.length === 0);
    }

    if (hubClearBtn) {
      hubClearBtn.classList.toggle("visible", query.length > 0);
    }
  }

  render();

  if (hubSearchInput) {
    hubSearchInput.addEventListener("input", render);
  }

  if (hubClearBtn && hubSearchInput) {
    hubClearBtn.addEventListener("click", function () {
      hubSearchInput.value = "";
      render();
      hubSearchInput.focus();
    });
  }

  if (hubResetBtn && hubSearchInput) {
    hubResetBtn.addEventListener("click", function () {
      hubSearchInput.value = "";
      render();
      hubSearchInput.focus();
    });
  }

  window.addEventListener("hashchange", function () {
    activeBookId = parseBookIdFromHash();
    render();
  });

  window.addEventListener("popstate", function () {
    activeBookId = parseBookIdFromHash();
    render();
  });

  window.addEventListener("focus", render);
})();

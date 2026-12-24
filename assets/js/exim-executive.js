(function () {
  "use strict";

  const THEME_KEY = "scl_hub_theme_v1";
  const STORAGE_KEY = "scl_exim_exec_v1";

  const MODULES = window.EXIM_EXECUTIVE_MODULES || [];
  const MCQ_SETS = window.EXIM_EXECUTIVE_MCQ_SETS || [];
  const MCQS = window.EXIM_EXECUTIVE_MCQS || [];
  const LETTERS = ["a", "b", "c", "d"];

  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIconSun = document.getElementById("themeIconSun");
  const themeIconMoon = document.getElementById("themeIconMoon");

  const modeNotesBtn = document.getElementById("modeNotesBtn");
  const modeMcqBtn = document.getElementById("modeMcqBtn");
  const notesWorkspace = document.getElementById("notesWorkspace");
  const mcqWorkspace = document.getElementById("mcqWorkspace");

  const searchInput = document.getElementById("exSearch");
  const clearSearchBtn = document.getElementById("exClearSearch");
  const searchResultsEl = document.getElementById("exSearchResults");

  const heroTopicsDoneEl = document.getElementById("exHeroTopicsDone");
  const heroMcqAccEl = document.getElementById("exHeroMcqAcc");

  const modSidebarEl = document.getElementById("exModuleNavList");
  const modulePaneEl = document.getElementById("exModulePane");

  const mcqScoreGridEl = document.getElementById("mcqScoreGrid");
  const mcqSetPillsEl = document.getElementById("mcqSetPills");
  const mcqContainerEl = document.getElementById("mcqContainer");
  const resetAllMcqsBtn = document.getElementById("resetAllMcqsBtn");

  let currentMode = "notes"; // "notes" | "mcqs"
  let activeModuleId = MODULES[0] ? MODULES[0].id : "map";
  let activeMcqSet = "all"; // "all" or 1..10
  const openTopics = new Set(["map-overview", "m1-1"]);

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

  /* ================= PERSISTENCE ================= */
  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (raw && typeof raw === "object") {
        return {
          topicsDone: raw.topicsDone && typeof raw.topicsDone === "object" ? raw.topicsDone : {},
          mcqAttempts: raw.mcqAttempts && typeof raw.mcqAttempts === "object" ? raw.mcqAttempts : {}
        };
      }
    } catch (e) {}
    return { topicsDone: {}, mcqAttempts: {} };
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  /* ================= HELPERS ================= */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAllTopicsCount() {
    return MODULES.reduce(function (sum, m) {
      return sum + m.topics.length;
    }, 0);
  }

  function getMcqStats() {
    const total = MCQS.length;
    let attempted = 0;
    let correct = 0;
    let incorrect = 0;

    MCQS.forEach(function (q) {
      const att = state.mcqAttempts[String(q.num)];
      if (att && att.selected) {
        attempted += 1;
        if (att.selected === q.ans) correct += 1;
        else incorrect += 1;
      }
    });

    const remaining = total - attempted;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { total, attempted, correct, incorrect, remaining, accuracy };
  }

  function updateHeroStats() {
    const totalTopics = getAllTopicsCount();
    const doneTopics = Object.values(state.topicsDone).filter(Boolean).length;
    if (heroTopicsDoneEl) {
      heroTopicsDoneEl.textContent = Math.min(doneTopics, totalTopics) + " / " + totalTopics;
    }

    const stats = getMcqStats();
    if (heroMcqAccEl) {
      heroMcqAccEl.textContent =
        stats.attempted > 0 ? stats.accuracy + "% (" + stats.correct + "/" + stats.attempted + ")" : "0% (0/120)";
    }
  }

  /* ================= MODE SWITCHING ================= */
  function setMode(mode) {
    currentMode = mode;
    if (modeNotesBtn) modeNotesBtn.classList.toggle("active", mode === "notes");
    if (modeMcqBtn) modeMcqBtn.classList.toggle("active", mode === "mcqs");
    if (notesWorkspace) notesWorkspace.style.display = mode === "notes" ? "grid" : "none";
    if (mcqWorkspace) mcqWorkspace.style.display = mode === "mcqs" ? "block" : "none";

    if (mode === "notes") renderNotes();
    else renderMcqArena();
  }

  if (modeNotesBtn) modeNotesBtn.addEventListener("click", function () { setMode("notes"); });
  if (modeMcqBtn) modeMcqBtn.addEventListener("click", function () { setMode("mcqs"); });

  /* ================= NOTES RENDERING ================= */
  function renderTopicBlocks(blocks) {
    return blocks
      .map(function (b) {
        if (b.type === "subheading") {
          return "<h4>" + escapeHtml(b.text) + "</h4>";
        }
        if (b.type === "paragraph") {
          return "<p>" + b.html + "</p>";
        }
        if (b.type === "list") {
          return "<ul>" + b.items.map(function (it) { return "<li>" + it + "</li>"; }).join("") + "</ul>";
        }
        if (b.type === "sublist") {
          return '<ul class="ex-sublist">' + b.items.map(function (it) { return "<li>" + it + "</li>"; }).join("") + "</ul>";
        }
        if (b.type === "ordered") {
          return "<ol>" + b.items.map(function (it) { return "<li>" + it + "</li>"; }).join("") + "</ol>";
        }
        return "";
      })
      .join("");
  }

  function renderSidebar() {
    if (!modSidebarEl) return;
    modSidebarEl.innerHTML = MODULES.map(function (mod) {
      const doneInMod = mod.topics.filter(function (t) { return !!state.topicsDone[t.id]; }).length;
      const isActive = mod.id === activeModuleId;
      return (
        '<button type="button" class="ex-mod-btn' + (isActive ? " active" : "") + '" data-mod-id="' + escapeHtml(mod.id) + '">' +
        "  <span>" + escapeHtml(mod.shortTitle) + "</span>" +
        '  <span class="ex-mod-prog">' + doneInMod + "/" + mod.topics.length + "</span>" +
        "</button>"
      );
    }).join("");

    modSidebarEl.querySelectorAll(".ex-mod-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeModuleId = btn.getAttribute("data-mod-id");
        const mod = MODULES.find(function (m) { return m.id === activeModuleId; });
        if (mod && mod.topics[0]) openTopics.add(mod.topics[0].id);
        renderNotes();
        if (modulePaneEl) modulePaneEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  function renderNotes() {
    updateHeroStats();
    renderSidebar();
    if (!modulePaneEl) return;

    const modIdx = MODULES.findIndex(function (m) { return m.id === activeModuleId; });
    const mod = MODULES[modIdx] || MODULES[0];
    if (!mod) return;

    const prevMod = modIdx > 0 ? MODULES[modIdx - 1] : null;
    const nextMod = modIdx < MODULES.length - 1 ? MODULES[modIdx + 1] : null;

    const topicsHtml = mod.topics
      .map(function (topic) {
        const isOpen = openTopics.has(topic.id);
        const isDone = !!state.topicsDone[topic.id];
        return (
          '<article class="ex-topic-card' + (isOpen ? " open" : "") + (isDone ? " done" : "") + '" id="topic-' + escapeHtml(topic.id) + '">' +
          '  <button type="button" class="ex-topic-trigger" aria-expanded="' + String(isOpen) + '" data-topic-toggle="' + escapeHtml(topic.id) + '">' +
          "    <span>" + escapeHtml(topic.title) + "</span>" +
          '    <span class="ex-topic-meta">' +
          (isDone ? '<span class="ex-topic-done-badge">Completed</span>' : "") +
          '      <span class="ex-topic-chev" aria-hidden="true">' +
          '        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
          "      </span>" +
          "    </span>" +
          "  </button>" +
          '  <div class="ex-topic-collapse">' +
          '    <div class="ex-topic-collapse-inner">' +
          '      <div class="ex-topic-body">' +
                   renderTopicBlocks(topic.blocks) +
          '        <div class="ex-topic-footer">' +
          '          <label class="qa-complete-label">' +
          '            <input type="checkbox" data-topic-done="' + escapeHtml(topic.id) + '"' + (isDone ? " checked" : "") + ">" +
          "            <span>Mark topic as completed</span>" +
          "          </label>" +
          "        </div>" +
          "      </div>" +
          "    </div>" +
          "  </div>" +
          "</article>"
        );
      })
      .join("");

    const oneLinerHtml = mod.examOneLiners
      ? '<div class="ex-oneliner-box"><strong>Quick Revision · </strong>' + escapeHtml(mod.examOneLiners) + "</div>"
      : "";

    const practiceSetBtn = mod.mcqSetId
      ? '<button type="button" class="btn btn-primary" id="jumpSetMcqBtn">Practice Set ' + mod.mcqSetId + " MCQs &rarr;</button>"
      : "";

    modulePaneEl.innerHTML =
      '<div class="ex-module-header">' +
      "  <div>" +
      '    <span class="ex-module-kicker">' + (mod.number === "Map" ? "Orientation" : "Module " + escapeHtml(mod.number)) + " · " + mod.topics.length + (mod.topics.length === 1 ? " Topic" : " Topics") + "</span>" +
      "    <h2>" + escapeHtml(mod.title) + "</h2>" +
      '    <p class="ex-module-sub">' + escapeHtml(mod.subtitle) + "</p>" +
      "  </div>" +
      '  <div class="ex-module-actions">' +
      '    <button type="button" class="ex-btn-soft" id="exExpandAllTopics">Expand All</button>' +
      '    <button type="button" class="ex-btn-soft" id="exCollapseAllTopics">Collapse All</button>' +
      "  </div>" +
      "</div>" +
      '<div class="ex-topics-list">' + topicsHtml + "</div>" +
      oneLinerHtml +
      '<div class="ex-module-nav">' +
      '  <div style="display:flex;gap:8px;flex-wrap:wrap">' +
      (prevMod ? '<button type="button" class="ex-btn-soft" id="prevModBtn">&larr; ' + escapeHtml(prevMod.shortTitle) + "</button>" : "") +
      (nextMod ? '<button type="button" class="ex-btn-soft" id="nextModBtn">' + escapeHtml(nextMod.shortTitle) + " &rarr;</button>" : "") +
      "  </div>" +
         practiceSetBtn +
      "</div>";

    modulePaneEl.querySelectorAll("[data-topic-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const tid = btn.getAttribute("data-topic-toggle");
        const card = btn.closest(".ex-topic-card");
        const willOpen = !openTopics.has(tid);
        if (willOpen) openTopics.add(tid);
        else openTopics.delete(tid);
        if (card) card.classList.toggle("open", willOpen);
        btn.setAttribute("aria-expanded", String(willOpen));
      });
    });

    modulePaneEl.querySelectorAll("[data-topic-done]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        const tid = cb.getAttribute("data-topic-done");
        if (cb.checked) state.topicsDone[tid] = true;
        else delete state.topicsDone[tid];
        saveState();
        renderNotes();
      });
    });

    const expBtn = document.getElementById("exExpandAllTopics");
    const colBtn = document.getElementById("exCollapseAllTopics");
    if (expBtn) {
      expBtn.addEventListener("click", function () {
        mod.topics.forEach(function (t) { openTopics.add(t.id); });
        renderNotes();
      });
    }
    if (colBtn) {
      colBtn.addEventListener("click", function () {
        mod.topics.forEach(function (t) { openTopics.delete(t.id); });
        renderNotes();
      });
    }

    const prevBtn = document.getElementById("prevModBtn");
    const nextBtn = document.getElementById("nextModBtn");
    if (prevBtn && prevMod) {
      prevBtn.addEventListener("click", function () {
        activeModuleId = prevMod.id;
        if (prevMod.topics[0]) openTopics.add(prevMod.topics[0].id);
        renderNotes();
        modulePaneEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    if (nextBtn && nextMod) {
      nextBtn.addEventListener("click", function () {
        activeModuleId = nextMod.id;
        if (nextMod.topics[0]) openTopics.add(nextMod.topics[0].id);
        renderNotes();
        modulePaneEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    const jumpMcq = document.getElementById("jumpSetMcqBtn");
    if (jumpMcq && mod.mcqSetId) {
      jumpMcq.addEventListener("click", function () {
        activeMcqSet = mod.mcqSetId;
        setMode("mcqs");
        if (mcqWorkspace) mcqWorkspace.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  /* ================= INTERACTIVE MCQ ARENA ================= */
  function renderMcqScoreboard() {
    if (!mcqScoreGridEl) return;
    const stats = getMcqStats();
    mcqScoreGridEl.innerHTML =
      '<div class="mcq-score-cell"><strong>' + stats.total + "</strong><span>Total Questions</span></div>" +
      '<div class="mcq-score-cell"><strong>' + stats.attempted + "</strong><span>Attempted</span></div>" +
      '<div class="mcq-score-cell correct"><strong>' + stats.correct + "</strong><span>Correct</span></div>" +
      '<div class="mcq-score-cell wrong"><strong>' + stats.incorrect + "</strong><span>Incorrect</span></div>" +
      '<div class="mcq-score-cell"><strong>' + stats.remaining + "</strong><span>Remaining</span></div>" +
      '<div class="mcq-score-cell accuracy"><strong>' + stats.accuracy + "%</strong><span>Overall Accuracy</span></div>";
  }

  function renderMcqPills() {
    if (!mcqSetPillsEl) return;
    const pills = [
      '<button type="button" class="mi-sec-pill' + (activeMcqSet === "all" ? " active" : "") + '" data-mcq-set="all">All Sets (1–120) <span class="mi-pill-count">120</span></button>'
    ];
    MCQ_SETS.forEach(function (s) {
      const count = MCQS.filter(function (q) { return q.setId === s.id; }).length;
      pills.push(
        '<button type="button" class="mi-sec-pill' + (activeMcqSet === s.id ? " active" : "") + '" data-mcq-set="' + s.id + '">Set ' + s.id + " (" + escapeHtml(s.range) + ') <span class="mi-pill-count">' + count + "</span></button>"
      );
    });
    mcqSetPillsEl.innerHTML = pills.join("");
    mcqSetPillsEl.querySelectorAll("[data-mcq-set]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const val = btn.getAttribute("data-mcq-set");
        activeMcqSet = val === "all" ? "all" : Number(val);
        renderMcqArena();
      });
    });
  }

  function buildMcqCardHtml(item, nextItemNum) {
    const att = state.mcqAttempts[String(item.num)];
    const isAnswered = !!(att && att.selected);
    const isRevealed = !!(att && att.revealed);
    const isCorrect = isAnswered && att.selected === item.ans;
    const correctIdx = LETTERS.indexOf(item.ans);
    const correctText = "(" + item.ans + ") " + item.options[correctIdx];

    let cardClass = "mcq-card";
    if (isAnswered) cardClass += isCorrect ? " answered-correct" : " answered-wrong";

    const optionsHtml = item.options
      .map(function (optText, idx) {
        const letter = LETTERS[idx];
        let cls = "mcq-opt-btn";
        if (isAnswered) {
          if (letter === item.ans) cls += " opt-correct";
          else if (letter === att.selected) cls += " opt-wrong";
        } else if (isRevealed && letter === item.ans) {
          cls += " opt-correct";
        }
        return (
          '<button type="button" class="' + cls + '" data-opt="' + letter + '"' + (isAnswered ? " disabled" : "") + ">" +
          '  <span class="mcq-opt-letter">(' + letter + ")</span>" +
          "  <span>" + escapeHtml(optText) + "</span>" +
          "</button>"
        );
      })
      .join("");

    let fbClass = "mcq-feedback";
    let statusBadge = "";
    if (isAnswered) {
      fbClass += " show " + (isCorrect ? "ok" : "no");
      statusBadge = isCorrect ? "CORRECT" : "INCORRECT";
    } else if (isRevealed) {
      fbClass += " show ok";
      statusBadge = "ANSWER REVEALED";
    }

    const flagHtml = item.num === 116
      ? '<div class="mcq-review-flag">Note: Flagged for review — DOCX Answer Key (10) states 116-b (3), while Section 10.2 lists four functions of labels.</div>'
      : "";

    return (
      '<article class="' + cardClass + '" id="mcq-' + item.num + '" data-mcq-num="' + item.num + '">' +
      '  <div class="mcq-q-head">' +
      '    <div class="mcq-q-title"><span class="mcq-q-num">Q' + item.num + "</span><span>" + escapeHtml(item.q) + "</span></div>" +
      "  </div>" +
      '  <div class="mcq-options">' + optionsHtml + "</div>" +
      '  <div class="' + fbClass + '">' +
      '    <span class="mcq-fb-status">' + statusBadge + "</span>" +
      "    <div><strong>Correct Answer:</strong> " + escapeHtml(correctText) + "</div>" +
      (item.exp ? '<div style="margin-top:4px">' + escapeHtml(item.exp) + "</div>" : "") +
           flagHtml +
      "  </div>" +
      '  <div class="mcq-card-controls">' +
      '    <div style="display:flex;gap:8px;flex-wrap:wrap">' +
      (!isAnswered ? '<button type="button" class="ex-btn-soft" data-reveal-mcq="' + item.num + '">Reveal Answer</button>' : "") +
      (isAnswered || isRevealed ? '<button type="button" class="ex-btn-soft" data-retry-mcq="' + item.num + '">Retry</button>' : "") +
      "    </div>" +
      (nextItemNum ? '<button type="button" class="ex-btn-soft" data-next-mcq="' + nextItemNum + '">Next Question &rarr;</button>' : "") +
      "  </div>" +
      "</article>"
    );
  }

  function renderMcqArena() {
    updateHeroStats();
    renderMcqScoreboard();
    renderMcqPills();
    if (!mcqContainerEl) return;

    const setsToShow = activeMcqSet === "all"
      ? MCQ_SETS
      : MCQ_SETS.filter(function (s) { return s.id === activeMcqSet; });

    const sectionsHtml = setsToShow
      .map(function (setObj) {
        const items = MCQS.filter(function (q) { return q.setId === setObj.id; });
        const cardsHtml = items
          .map(function (q, idx) {
            const nextInSet = items[idx + 1] ? items[idx + 1].num : null;
            const nextOverall = q.num < MCQS.length ? q.num + 1 : null;
            const nextTarget = activeMcqSet === "all" ? nextOverall : nextInSet;
            return buildMcqCardHtml(q, nextTarget);
          })
          .join("");

        return (
          '<section class="mcq-set-section" id="mcq-set-' + setObj.id + '">' +
          '  <div class="mcq-set-header">' +
          "    <h3>" + escapeHtml(setObj.title) + "</h3>" +
          '    <span class="mi-section-count">' + items.length + " Questions</span>" +
          "  </div>" +
          '  <details class="mcq-key-box">' +
          "    <summary>View Original Answer Key (" + escapeHtml(setObj.range) + ")</summary>" +
          "    <p><strong>" + escapeHtml(setObj.answerKeyText) + "</strong></p>" +
          (setObj.note ? "<p>" + escapeHtml(setObj.note) + "</p>" : "") +
          "  </details>" +
          '  <div class="mcq-list">' + cardsHtml + "</div>" +
          "</section>"
        );
      })
      .join("");

    mcqContainerEl.innerHTML = sectionsHtml;

    // Bind option clicks
    mcqContainerEl.querySelectorAll(".mcq-card").forEach(function (card) {
      const qNum = Number(card.getAttribute("data-mcq-num"));
      const qObj = MCQS.find(function (x) { return x.num === qNum; });
      if (!qObj) return;

      card.querySelectorAll(".mcq-opt-btn").forEach(function (optBtn) {
        optBtn.addEventListener("click", function () {
          const key = String(qNum);
          if (state.mcqAttempts[key] && state.mcqAttempts[key].selected) return;
          state.mcqAttempts[key] = { selected: optBtn.getAttribute("data-opt") };
          saveState();
          renderMcqArenaPreserveScroll(qNum);
        });
      });

      const revealBtn = card.querySelector("[data-reveal-mcq]");
      if (revealBtn) {
        revealBtn.addEventListener("click", function () {
          const key = String(qNum);
          state.mcqAttempts[key] = Object.assign({}, state.mcqAttempts[key], { revealed: true });
          saveState();
          renderMcqArenaPreserveScroll(qNum);
        });
      }

      const retryBtn = card.querySelector("[data-retry-mcq]");
      if (retryBtn) {
        retryBtn.addEventListener("click", function () {
          delete state.mcqAttempts[String(qNum)];
          saveState();
          renderMcqArenaPreserveScroll(qNum);
        });
      }

      const nextBtn = card.querySelector("[data-next-mcq]");
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          const targetId = "mcq-" + nextBtn.getAttribute("data-next-mcq");
          const targetEl = document.getElementById(targetId);
          if (targetEl) targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      }
    });
  }

  function renderMcqArenaPreserveScroll(qNum) {
    const y = window.scrollY;
    renderMcqArena();
    window.scrollTo(0, y);
  }

  if (resetAllMcqsBtn) {
    resetAllMcqsBtn.addEventListener("click", function () {
      state.mcqAttempts = {};
      saveState();
      renderMcqArena();
    });
  }

  /* ================= GLOBAL SEARCH (NOTES + 120 MCQs) ================= */
  function runGlobalSearch() {
    if (!searchInput || !searchResultsEl) return;
    const raw = searchInput.value.trim();
    const q = raw.toLowerCase();

    if (clearSearchBtn) clearSearchBtn.classList.toggle("visible", q.length > 0);
    if (!q) {
      searchResultsEl.classList.remove("show");
      searchResultsEl.innerHTML = "";
      return;
    }

    const hits = [];

    // Search Modules & Topics
    MODULES.forEach(function (mod) {
      mod.topics.forEach(function (topic) {
        const plain = topic.blocks
          .map(function (b) {
            if (b.text) return b.text;
            if (b.html) return b.html.replace(/<[^>]+>/g, " ");
            if (b.items) return b.items.join(" ").replace(/<[^>]+>/g, " ");
            return "";
          })
          .join(" ");
        const hay = (mod.title + " " + topic.title + " " + plain).toLowerCase();
        if (hay.includes(q)) {
          hits.push({
            kind: "note",
            badge: "Module " + mod.number,
            title: topic.title,
            snippet: plain.slice(0, 120) + "…",
            modId: mod.id,
            topicId: topic.id
          });
        }
      });
    });

    // Search MCQs
    MCQS.forEach(function (mcq) {
      const hay = ("q" + mcq.num + " " + mcq.q + " " + mcq.options.join(" ") + " " + (mcq.exp || "")).toLowerCase();
      if (hay.includes(q) || q === String(mcq.num)) {
        hits.push({
          kind: "mcq",
          badge: "MCQ Set " + mcq.setId + " · Q" + mcq.num,
          title: "Q" + mcq.num + ": " + mcq.q,
          snippet: mcq.options.map(function (o, i) { return "(" + LETTERS[i] + ") " + o; }).join(" · "),
          setId: mcq.setId,
          qNum: mcq.num
        });
      }
    });

    const limited = hits.slice(0, 18);
    if (limited.length === 0) {
      searchResultsEl.innerHTML = '<div style="color:var(--muted);font-size:14px">No matching notes or MCQs found for "' + escapeHtml(raw) + '".</div>';
    } else {
      searchResultsEl.innerHTML =
        '<div style="font-size:13px;font-weight:700;color:var(--muted)">Found ' + hits.length + " matching result" + (hits.length === 1 ? "" : "s") + (hits.length > 18 ? " (showing first 18)" : "") + ":</div>" +
        '<div class="ex-search-res-grid">' +
        limited
          .map(function (h, idx) {
            return (
              '<button type="button" class="ex-search-hit" data-hit-idx="' + idx + '">' +
              '  <span class="ex-hit-type">' + escapeHtml(h.badge) + "</span>" +
              '  <span class="ex-hit-title">' + escapeHtml(h.title) + "</span>" +
              '  <span class="ex-hit-snippet">' + escapeHtml(h.snippet) + "</span>" +
              "</button>"
            );
          })
          .join("") +
        "</div>";

      searchResultsEl.querySelectorAll("[data-hit-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          const hit = limited[Number(btn.getAttribute("data-hit-idx"))];
          if (!hit) return;
          if (hit.kind === "note") {
            activeModuleId = hit.modId;
            openTopics.add(hit.topicId);
            setMode("notes");
            setTimeout(function () {
              const el = document.getElementById("topic-" + hit.topicId);
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 60);
          } else {
            activeMcqSet = hit.setId;
            setMode("mcqs");
            setTimeout(function () {
              const el = document.getElementById("mcq-" + hit.qNum);
              if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
            }, 60);
          }
        });
      });
    }
    searchResultsEl.classList.add("show");
  }

  if (searchInput) {
    searchInput.addEventListener("input", runGlobalSearch);
    searchInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        searchInput.value = "";
        runGlobalSearch();
        searchInput.blur();
      }
    });
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      runGlobalSearch();
      searchInput.focus();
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

  setMode("notes");
})();

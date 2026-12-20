(function () {
  'use strict';

  const LEGACY_CPP_BY_SLUG = new Map();
  (window.STRIVER_SDE_PROBLEMS || []).forEach((s) => {
    const m = (s.sourceUrl || '').match(/leetcode\.com\/problems\/([^/?#]+)/i);
    if (m) LEGACY_CPP_BY_SLUG.set(m[1].toLowerCase(), s.cppSolution);
  });

  const TIER_TO_DIFF = { Basic: 'Easy', Core: 'Medium', Pro: 'Hard' };
  const PROBLEM_DETAILS = window.PROBLEM_DETAILS || {};
  const QUESTION_SUMMARIES = window.QUESTION_SUMMARIES || {};
  const RAW_180 = window.STRIVER_180_PROBLEMS || [];
  const APPLE_SDE1_DSA_IDS = new Set([
    // Arrays & Hashing (14)
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 13, 14, 15, 16,
    // Binary Search (9)
    18, 19, 20, 21, 22, 25, 27, 29, 30,
    // Sliding Window & Two Pointers (8)
    31, 32, 33, 34, 35, 36, 37, 38,
    // Recursion & Backtracking (10)
    40, 41, 42, 43, 44, 45, 46, 47, 48, 49,
    // Linked List (13)
    50, 51, 52, 53, 54, 55, 57, 58, 60, 61, 62, 63, 64,
    // Stack & Queues (11)
    66, 67, 68, 69, 71, 72, 73, 75, 76, 78, 79,
    // Greedy Algorithms (7)
    80, 81, 82, 83, 84, 85, 86,
    // Heaps (3)
    90, 91, 92,
    // Binary Trees (11)
    93, 94, 95, 97, 99, 100, 101, 102, 104, 106, 107,
    // Binary Search Trees (7)
    108, 109, 110, 112, 113, 115, 116,
    // Graphs (16)
    118, 119, 120, 122, 124, 126, 127, 128, 129, 135, 136, 137, 140, 142, 144, 146,
    // Dynamic Programming (14)
    147, 148, 150, 151, 152, 153, 155, 156, 157, 159, 160, 162, 163, 165,
    // Tries, Strings & Bit Manipulation (7)
    166, 167, 173, 174, 176, 177, 178
  ]);

  const PROBLEMS = RAW_180.map(([id, title, tier, moduleName, patternName, practiceUrl, lcUrl]) => {
    const lcMatch = (lcUrl || '').match(/leetcode\.com\/problems\/([^/?#]+)/i);
    const lcSlug = lcMatch ? lcMatch[1].toLowerCase() : '';
    const detail = PROBLEM_DETAILS[id] || null;
    const summary = QUESTION_SUMMARIES[id] || '';
    const cppSol = (detail && detail.editorial && detail.editorial.solution) || (lcSlug && LEGACY_CPP_BY_SLUG.get(lcSlug)) || '';
    const diff = TIER_TO_DIFF[tier] || 'Medium';
    const isAppleDsa = APPLE_SDE1_DSA_IDS.has(id);
    const plans = ['all180'];
    if (tier === 'Core') plans.push('core');
    if (tier === 'Pro') plans.push('pro');
    if (moduleName === 'Dynamic Programming' || moduleName === 'Graphs') plans.push('dp');
    if (isAppleDsa) plans.push('apple');
    const hash = Math.abs(Array.from(title).reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, id));
    const tags = [moduleName, patternName];
    if (isAppleDsa) tags.push('Apple DSA');
    const companies = ['Google', 'Amazon', 'Microsoft', 'Meta'].slice(0, 2 + (hash % 3));
    if (isAppleDsa) companies.push('Apple');

    const linksRow = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <a class="btn-secondary" href="${practiceUrl}" target="_blank" rel="noopener">Practice on TUF ↗</a>
        ${lcUrl ? `<a class="btn-secondary" href="${lcUrl}" target="_blank" rel="noopener">Open on LeetCode ↗</a>` : ''}
      </div>
    `;

    return {
      id,
      slug: `s180-${id}`,
      title,
      tier,
      moduleName,
      patternName,
      dayLabel: `${moduleName} • ${patternName}`,
      difficulty: diff,
      acceptance: Number((34 + (hash % 390) / 10).toFixed(1)),
      tags,
      plans,
      companies,
      likes: 1500 + (hash % 22000),
      sourceUrl: lcUrl || practiceUrl,
      practiceUrl,
      lcUrl,
      isSheetProblem: true,
      summary,
      fnName: null,
      paramNames: ['input'],
      description: detail
        ? `${detail.description}${linksRow}`
        : `
          <p style="font-size:15px;font-weight:500;color:var(--text-primary);margin-bottom:10px">${escapeHtml(summary)}</p>
          <p><strong>${escapeHtml(moduleName)}</strong> &rsaquo; <strong>${escapeHtml(patternName)}</strong> &nbsp;<span class="meta-pill">${escapeHtml(tier)}</span></p>
          <p>From <a href="https://takeuforward.org/prep-hub/strivers-180-master-dsa-patterns" target="_blank" rel="noopener">Striver's 180 – Master DSA Patterns</a>.</p>
          ${linksRow}
        `,
      examples: (detail && detail.examples) || [],
      constraints: (detail && detail.constraints) || [
        `Module: ${moduleName}`,
        `Pattern: ${patternName}`,
        `Level: ${tier} (${diff})`,
        'Use "Mark Solved" above to track your progress through Striver’s 180 Master DSA Patterns.'
      ],
      hints: (detail && detail.hints) || [
        `Focus on the "${patternName}" pattern under ${moduleName}.`,
        'Use the Notes tab to record your approach, intuition, and time/space complexity.'
      ],
      similar: [],
      editorial: (detail && detail.editorial) || {
        summary: cppSol
          ? `Reference C++ solution matched for ${title} (${moduleName} • ${patternName}).`
          : `Solve "${title}" on TakeUForward or LeetCode using the links in the Description tab, and jot down your final notes in the Notes tab.`,
        time: 'See solution',
        space: 'See solution',
        lang: 'cpp',
        solution: cppSol || `// ${title} (${moduleName} • ${patternName})\n// Practice: ${practiceUrl}\n${lcUrl ? `// LeetCode: ${lcUrl}\n` : ''}// Paste your accepted C++ solution here for revision!\n`
      },
      starter: {
        javascript: `// ${title}\n// ${moduleName} • ${patternName} (${tier})\nfunction solve(input) {\n  \n}\n`,
        python: `# ${title}\n# ${moduleName} • ${patternName} (${tier})\nclass Solution:\n    def solve(self, input):\n        pass\n`,
        java: `// ${title}\n// ${moduleName} • ${patternName} (${tier})\nclass Solution {\n    public void solve() {\n        \n    }\n}\n`,
        cpp: cppSol || `// ${title}\n// ${moduleName} • ${patternName} (${tier})\nclass Solution {\npublic:\n    void solve() {\n        \n    }\n};\n`
      },
      testCases: [],
      hiddenCases: []
    };
  });

  const EXPLORE_CARDS = [
    { kicker: 'Master Sheet', title: "Striver's 180 Patterns", desc: 'Exact 179 questions across 17 modules and 33 patterns from takeuforward.org.', chapters: 17, items: PROBLEMS.length, grad: 'linear-gradient(135deg, #f59e0b, #b45309)', plan: 'all180' },
    { kicker: 'Core Tier', title: 'Core DSA Patterns', desc: '107 essential interview questions covering every foundational pattern.', chapters: 17, items: PROBLEMS.filter((p) => p.plans.includes('core')).length, grad: 'linear-gradient(135deg, #2563eb, #1e3a8a)', plan: 'core' },
    { kicker: 'Pro Tier', title: 'Pro & Advanced Patterns', desc: '69 challenging problems for FAANG-level interview mastery.', chapters: 15, items: PROBLEMS.filter((p) => p.plans.includes('pro')).length, grad: 'linear-gradient(135deg, #0d9488, #115e59)', plan: 'pro' },
    { kicker: 'High Weightage', title: 'DP & Graphs', desc: '48 dynamic programming and graph algorithms from BFS to Partition DP.', chapters: 2, items: PROBLEMS.filter((p) => p.plans.includes('dp')).length, grad: 'linear-gradient(135deg, #7c3aed, #4c1d95)', plan: 'dp' }
  ];
  const PAST_CONTESTS = window.PAST_CONTESTS || [];
  const GLOBAL_RANKING = window.GLOBAL_RANKING || [];
  const SEED_DISCUSSIONS = window.SEED_DISCUSSIONS || [];

  const STORAGE_KEY = 'leetcode_clone_state_v1';

  const defaultState = {
    theme: 'dark',
    solved: [],
    attempted: [],
    starred: [1, 42],
    code: {},       // { `${id}_${lang}`: string }
    notes: {},      // { `${id}`: string }
    submissions: [], // [{ id, problemId, status, lang, runtime, memory, passed, total, time, code }]
    streak: 1,
    discussions: SEED_DISCUSSIONS,
    votedPosts: [],
    registeredContest: false
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return { ...structuredClone(defaultState), ...JSON.parse(raw) };
    } catch {
      return structuredClone(defaultState);
    }
  }

  let state = loadState();
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  // Runtime UI state
  let currentView = 'problems';
  let currentProblem = PROBLEMS[0];
  let currentLang = 'javascript';
  let leftTab = 'description';
  let consoleTab = 'testcase';
  let activePlan = 'all180';
  let activeTopic = 'All';
  let sortKey = 'id';
  let sortDir = 1;
  let editorFontSize = 13.5;
  let customCases = {}; // { [problemId]: [{ args, expected }] }
  let activeCaseIdx = 0;
  let lastRunResult = null;
  let discussFilter = 'All';

  // Timer state
  let timerSeconds = 0;
  let timerInterval = null;

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg, type = 'success') {
    const container = $('#toastContainer');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  // ==================== THEME ====================
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
  }
  applyTheme();

  $('#themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    saveState();
  });

  // ==================== NAVIGATION ====================
  function switchView(view) {
    currentView = view;
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${view}`));
    $$('.nav-link').forEach((b) => b.classList.toggle('active', b.dataset.view === view));

    const inWorkspace = view === 'workspace';
    $('#navLinks').hidden = inWorkspace;
    $('#workspaceNav').hidden = !inWorkspace;
    $('#workspaceActions').hidden = !inWorkspace;

    if (view === 'problems') {
      renderProblemsTable();
      renderSidebarProgress();
    } else if (view === 'explore') {
      renderExplore();
    } else if (view === 'contest') {
      renderContest();
    } else if (view === 'discuss') {
      renderDiscuss();
    } else if (view === 'interview') {
      if (window.INTERVIEW_APP) window.INTERVIEW_APP.render();
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  $('#brandBtn').addEventListener('click', () => switchView('problems'));
  $('#backToListBtn').addEventListener('click', () => switchView('problems'));
  $$('.nav-link').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  $('#premiumBtn').addEventListener('click', () => {
    showToast('LeetCode Clone Premium features are all unlocked for free!', 'warn');
  });

  $('#streakBtn').addEventListener('click', () => openProfileModal());
  $('#profileBtn').addEventListener('click', () => openProfileModal());
  $('#openProfileFromCard').addEventListener('click', () => openProfileModal());
  $('#openDailyBtn').addEventListener('click', () => openProblem(1));

  function updateStreakUI() {
    $('#streakCount').textContent = state.streak;
  }

  // ==================== PROBLEMS LIST ====================
  function getAllTopics() {
    const counts = { All: PROBLEMS.length };
    PROBLEMS.forEach((p) => {
      p.tags.forEach((t) => { counts[t] = (counts[t] || 0) + 1; });
    });
    return counts;
  }

  function renderTopics() {
    const counts = getAllTopics();
    const entries = Object.entries(counts).sort((a, b) => {
      if (a[0] === 'All') return -1;
      if (b[0] === 'All') return 1;
      if (a[0] === 'Apple DSA') return -1;
      if (b[0] === 'Apple DSA') return 1;
      return b[1] - a[1];
    });
    $('#topicBar').innerHTML = entries
      .map(
        ([topic, cnt]) =>
          `<button class="topic-pill ${activeTopic === topic ? 'active' : ''}" data-topic="${escapeHtml(topic)}">
            ${escapeHtml(topic)} <span class="topic-count">${cnt}</span>
          </button>`
      )
      .join('');
    $$('#topicBar .topic-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTopic = btn.dataset.topic;
        renderTopics();
        renderProblemsTable();
      });
    });
  }

  function renderCompanies() {
    const counts = {};
    PROBLEMS.forEach((p) => p.companies.forEach((c) => { counts[c] = (counts[c] || 0) + 1; }));
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    $('#companyPills').innerHTML = sorted
      .map(([name, cnt]) => `<button class="company-pill" data-company="${escapeHtml(name)}">${escapeHtml(name)}<span>${cnt}</span></button>`)
      .join('');
    $$('#companyPills .company-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        $('#searchInput').value = btn.dataset.company;
        renderProblemsTable();
      });
    });
  }

  function getFilteredProblems() {
    const diff = $('#difficultyFilter').value;
    const status = $('#statusFilter').value;
    const q = $('#searchInput').value.trim().toLowerCase();

    const diffRank = { Easy: 1, Medium: 2, Hard: 3 };

    return PROBLEMS.filter((p) => {
      if (activePlan !== 'all' && !p.plans.includes(activePlan)) return false;
      if (activeTopic !== 'All' && !p.tags.includes(activeTopic)) return false;
      if (diff !== 'all' && p.difficulty !== diff) return false;

      const isSolved = state.solved.includes(p.id);
      const isAttempted = state.attempted.includes(p.id) && !isSolved;
      const isStarred = state.starred.includes(p.id);
      if (status === 'solved' && !isSolved) return false;
      if (status === 'todo' && (isSolved || isAttempted)) return false;
      if (status === 'attempted' && !isAttempted) return false;
      if (status === 'starred' && !isStarred) return false;

      if (q) {
        const hay = `${p.id} ${p.title} ${p.summary || ''} ${p.tags.join(' ')} ${p.companies.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    }).sort((a, b) => {
      let av = a[sortKey];
      let bv = b[sortKey];
      if (sortKey === 'difficulty') {
        av = diffRank[a.difficulty];
        bv = diffRank[b.difficulty];
      }
      return (av - bv) * sortDir;
    });
  }

  function renderProblemsTable() {
    const list = getFilteredProblems();
    const tbody = $('#problemTableBody');
    const empty = $('#tableEmptyState');

    if (list.length === 0) {
      tbody.innerHTML = '';
      empty.hidden = false;
      return;
    }
    empty.hidden = true;

    tbody.innerHTML = list
      .map((p) => {
        const solved = state.solved.includes(p.id);
        const attempted = state.attempted.includes(p.id) && !solved;
        const starred = state.starred.includes(p.id);
        const statusIcon = solved
          ? `<span class="status-dot status-solved" title="Solved">✓</span>`
          : attempted
          ? `<span class="status-dot status-attempted" title="Attempted">◐</span>`
          : `<span class="status-dot"></span>`;

        return `<tr data-id="${p.id}">
          <td class="col-status">${statusIcon}</td>
          <td class="col-title">
            <span class="prob-title-link">${p.id}. ${escapeHtml(p.title)}</span>
            ${p.summary ? `<span class="prob-summary">${escapeHtml(p.summary)}</span>` : ''}
          </td>
          <td class="col-tags">${p.tags.slice(0, 2).map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join('')}</td>
          <td class="col-acc">${p.acceptance.toFixed(1)}%</td>
          <td class="col-diff"><span class="diff-badge diff-${p.difficulty}">${p.difficulty}</span></td>
          <td class="col-star"><button class="star-btn ${starred ? 'starred' : ''}" data-star="${p.id}" title="Toggle Favorite">${starred ? '★' : '☆'}</button></td>
        </tr>`;
      })
      .join('');

    $$('#problemTableBody tr').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('.star-btn')) return;
        openProblem(Number(row.dataset.id));
      });
    });

    $$('.star-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = Number(btn.dataset.star);
        if (state.starred.includes(id)) {
          state.starred = state.starred.filter((x) => x !== id);
        } else {
          state.starred.push(id);
        }
        saveState();
        renderProblemsTable();
      });
    });
  }

  // Study plan cards
  $$('.study-card').forEach((card) => {
    card.addEventListener('click', () => {
      activePlan = card.dataset.plan;
      $$('.study-card').forEach((c) => c.classList.toggle('active-plan', c === card));
      renderProblemsTable();
    });
  });

  $('#difficultyFilter').addEventListener('change', renderProblemsTable);
  $('#statusFilter').addEventListener('change', renderProblemsTable);
  $('#searchInput').addEventListener('input', renderProblemsTable);
  $('#resetFiltersBtn').addEventListener('click', () => {
    activePlan = 'all180';
    activeTopic = 'All';
    $('#difficultyFilter').value = 'all';
    $('#statusFilter').value = 'all';
    $('#searchInput').value = '';
    $$('.study-card').forEach((c) => c.classList.toggle('active-plan', c.dataset.plan === 'all180'));
    renderTopics();
    renderProblemsTable();
  });

  // Sort headers
  $$('.problem-table th.sortable').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (sortKey === key) sortDir *= -1;
      else { sortKey = key; sortDir = 1; }
      $$('.sort-ind').forEach((s) => (s.textContent = ''));
      th.querySelector('.sort-ind').textContent = sortDir === 1 ? '▲' : '▼';
      renderProblemsTable();
    });
  });

  function pickRandomProblem() {
    const pool = PROBLEMS.filter((p) => p.id !== (currentProblem && currentProblem.id));
    const chosen = pool[Math.floor(Math.random() * pool.length)] || PROBLEMS[0];
    openProblem(chosen.id);
  }
  $('#pickOneBtn').addEventListener('click', pickRandomProblem);
  $('#randomProblemNavBtn').addEventListener('click', pickRandomProblem);

  // ==================== SIDEBAR PROGRESS RING & CALENDAR ====================
  function buildProgressRingHTML(solved, total, size = 96) {
    const stroke = 8;
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const pct = total ? solved / total : 0;
    const dash = circ * pct;
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg)">
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--bg-surface-3)" stroke-width="${stroke}" />
        <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--green)" stroke-width="${stroke}"
          stroke-dasharray="${dash} ${circ}" stroke-linecap="round" style="transition:stroke-dasharray 0.35s ease" />
      </svg>
      <div class="ring-center">
        <strong>${solved}</strong>
        <span>/ ${total} Solved</span>
      </div>`;
  }

  function renderSidebarProgress() {
    const counts = { Easy: [0, 0], Medium: [0, 0], Hard: [0, 0] };
    PROBLEMS.forEach((p) => {
      counts[p.difficulty][1]++;
      if (state.solved.includes(p.id)) counts[p.difficulty][0]++;
    });
    const totalSolved = state.solved.filter((id) => PROBLEMS.some((p) => p.id === id)).length;
    $('#sidebarRing').innerHTML = buildProgressRingHTML(totalSolved, PROBLEMS.length, 96);

    const colors = { Easy: 'var(--green)', Medium: 'var(--yellow)', Hard: 'var(--red)' };
    $('#sidebarDiffBars').innerHTML = ['Easy', 'Medium', 'Hard']
      .map((d) => {
        const [s, t] = counts[d];
        const w = t ? (s / t) * 100 : 0;
        return `<div class="diff-bar-row">
          <div class="diff-bar-meta">
            <span style="color:${colors[d]};font-weight:600">${d}</span>
            <span>${s}/${t}</span>
          </div>
          <div class="diff-bar-track"><div class="diff-bar-fill" style="width:${w}%;background:${colors[d]}"></div></div>
        </div>`;
      })
      .join('');
  }

  function renderCalendar() {
    const now = new Date();
    const monthName = now.toLocaleString('en-US', { month: 'long', year: 'numeric' });
    $('#calendarMonthTitle').textContent = monthName;

    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).getDay();
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const today = now.getDate();

    let html = '';
    for (let i = 0; i < firstDay; i++) html += `<span class="cal-day"></span>`;
    for (let d = 1; d <= daysInMonth; d++) {
      const cls = d === today ? 'today' : d < today && d % 3 === 0 ? 'active-day' : '';
      html += `<span class="cal-day ${cls}">${d}</span>`;
    }
    $('#calendarGrid').innerHTML = html;
  }

  // ==================== WORKSPACE (IDE) ====================
  function openProblem(id) {
    const found = PROBLEMS.find((p) => p.id === id);
    if (!found) return;
    currentProblem = found;
    leftTab = 'description';
    consoleTab = 'testcase';
    activeCaseIdx = 0;
    lastRunResult = null;

    if (!customCases[id]) {
      customCases[id] = found.testCases.map((tc) => ({
        args: JSON.parse(JSON.stringify(tc.args)),
        expected: JSON.parse(JSON.stringify(tc.expected))
      }));
    }

    switchView('workspace');
    updateLeftPaneTabs();
    renderLeftPane();
    loadEditorCode();
    updateConsoleTabs();
    renderConsole();
  }

  $('#prevProblemBtn').addEventListener('click', () => {
    const idx = PROBLEMS.findIndex((p) => p.id === currentProblem.id);
    openProblem(PROBLEMS[(idx - 1 + PROBLEMS.length) % PROBLEMS.length].id);
  });

  $('#nextProblemBtn').addEventListener('click', () => {
    const idx = PROBLEMS.findIndex((p) => p.id === currentProblem.id);
    openProblem(PROBLEMS[(idx + 1) % PROBLEMS.length].id);
  });

  // Left Pane Tabs
  function updateLeftPaneTabs() {
    $$('[data-left-tab]').forEach((b) => b.classList.toggle('active', b.dataset.leftTab === leftTab));
  }
  $$('[data-left-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      leftTab = btn.dataset.leftTab;
      updateLeftPaneTabs();
      renderLeftPane();
    });
  });

  function renderLeftPane() {
    const p = currentProblem;
    const container = $('#leftPaneContent');

    if (leftTab === 'description') {
      const solved = state.solved.includes(p.id);
      container.innerHTML = `
        <h2 class="desc-title">${p.id}. ${escapeHtml(p.title)}</h2>
        <div class="desc-meta">
          <span class="diff-badge diff-${p.difficulty}">${p.difficulty}</span>
          <button class="meta-pill" id="toggleSolvedBtn" style="cursor:pointer;${solved ? 'color:var(--green);background:var(--green-soft);border:1px solid var(--green)' : 'border:1px solid var(--border)'}">
            ${solved ? 'Solved ✓' : 'Mark Solved'}
          </button>
          ${p.tags.map((t) => `<span class="meta-pill">${escapeHtml(t)}</span>`).join('')}
          <span class="meta-pill">👍 ${p.likes.toLocaleString()}</span>
        </div>
        <div class="desc-body">
          ${p.description}
          ${p.examples
            .map(
              (ex, i) => `<div class="example-block">
                <strong>Example ${i + 1}:</strong>
                <div>Input: ${escapeHtml(ex.input)}</div>
                <div>Output: ${escapeHtml(ex.output)}</div>
                ${ex.explanation ? `<div>Explanation: ${escapeHtml(ex.explanation)}</div>` : ''}
              </div>`
            )
            .join('')}
          <div class="constraints-block">
            <h4>Constraints:</h4>
            <ul>${p.constraints.map((c) => `<li><code>${escapeHtml(c)}</code></li>`).join('')}</ul>
          </div>

          ${p.hints
            .map(
              (h, i) => `<div class="hint-accordion">
                <button class="hint-toggle" data-hint-idx="${i}">💡 Hint ${i + 1} <span>+</span></button>
                <div class="hint-body" hidden>${escapeHtml(h)}</div>
              </div>`
            )
            .join('')}

          ${p.similar && p.similar.length
            ? `<div class="constraints-block">
                <h4>Similar Questions:</h4>
                <div class="similar-list">
                  ${p.similar
                    .map((sid) => PROBLEMS.find((x) => x.id === sid))
                    .filter(Boolean)
                    .map(
                      (sp) => `<button class="similar-item" data-open-id="${sp.id}">
                        <span>${sp.id}. ${escapeHtml(sp.title)}</span>
                        <span class="diff-badge diff-${sp.difficulty}">${sp.difficulty}</span>
                      </button>`
                    )
                    .join('')}
                </div>
              </div>`
            : ''}
        </div>
      `;

      $$('.hint-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
          const body = btn.nextElementSibling;
          body.hidden = !body.hidden;
          btn.querySelector('span').textContent = body.hidden ? '+' : '−';
        });
      });

      const toggleSolvedBtn = $('#toggleSolvedBtn');
      if (toggleSolvedBtn) {
        toggleSolvedBtn.addEventListener('click', () => {
          if (state.solved.includes(p.id)) {
            state.solved = state.solved.filter((x) => x !== p.id);
            showToast('Removed from solved list', 'warn');
          } else {
            state.solved.push(p.id);
            state.streak += 1;
            updateStreakUI();
            showToast('Marked as Solved! Streak updated.', 'success');
          }
          saveState();
          renderLeftPane();
          renderSidebarProgress();
        });
      }

      $$('[data-open-id]').forEach((btn) => {
        btn.addEventListener('click', () => openProblem(Number(btn.dataset.openId)));
      });
    } else if (leftTab === 'editorial') {
      const edLang = p.editorial.lang || 'javascript';
      const edTitle = edLang === 'cpp' ? 'Striver SDE Sheet C++ Solution' : 'Optimal JavaScript Solution';
      container.innerHTML = `
        <h2 class="desc-title">Official Editorial — ${escapeHtml(p.title)}</h2>
        <div class="desc-meta">
          <span class="meta-pill">Time: ${escapeHtml(p.editorial.time)}</span>
          <span class="meta-pill">Space: ${escapeHtml(p.editorial.space)}</span>
        </div>
        <div class="desc-body">
          <p>${escapeHtml(p.editorial.summary)}</p>
          <div class="editorial-code-wrap">
            <div class="editorial-code-head">
              <span>${edTitle}</span>
              <button class="tool-btn" id="loadEditorialBtn">Load in Editor</button>
            </div>
            <pre><code>${highlightSyntax(p.editorial.solution, edLang)}</code></pre>
          </div>
        </div>
      `;
      $('#loadEditorialBtn').addEventListener('click', () => {
        currentLang = edLang;
        $('#languageSelect').value = edLang;
        updateRunnerBadge();
        setEditorValue(p.editorial.solution);
        showToast('Editorial solution loaded into editor', 'success');
      });
    } else if (leftTab === 'submissions') {
      const subs = state.submissions.filter((s) => s.problemId === p.id).reverse();
      if (!subs.length) {
        container.innerHTML = `<div class="empty-state"><p>No submissions yet for this problem.</p><p class="muted-text">Click <strong>Submit</strong> to evaluate your code against all test cases.</p></div>`;
        return;
      }
      container.innerHTML = `
        <h3 style="margin-bottom:12px">Submission History (${subs.length})</h3>
        <table class="sub-table">
          <thead><tr><th>Status</th><th>Language</th><th>Passed</th><th>Runtime</th><th>Time</th></tr></thead>
          <tbody>
            ${subs
              .map(
                (s) => `<tr>
                  <td style="font-weight:600;color:${s.status === 'Accepted' ? 'var(--green)' : s.status === 'Runtime Error' ? 'var(--yellow)' : 'var(--red)'}">${escapeHtml(s.status)}</td>
                  <td>${escapeHtml(s.lang)}</td>
                  <td>${s.passed}/${s.total}</td>
                  <td>${s.runtime} ms</td>
                  <td class="muted-text">${escapeHtml(s.time)}</td>
                </tr>`
              )
              .join('')}
          </tbody>
        </table>
      `;
    } else if (leftTab === 'notes') {
      const note = state.notes[p.id] || '';
      container.innerHTML = `
        <div class="side-card-head">
          <h3>Personal Notes — #${p.id}</h3>
          <span class="muted-text" id="noteSavedLabel">Auto-saved</span>
        </div>
        <textarea class="notes-textarea" id="notesArea" placeholder="Jot down your intuition, edge cases, and complexity notes here...">${escapeHtml(note)}</textarea>
      `;
      $('#notesArea').addEventListener('input', (e) => {
        state.notes[p.id] = e.target.value;
        saveState();
        $('#noteSavedLabel').textContent = 'Saved ✓';
      });
    }
  }

  // ==================== CODE EDITOR + SYNTAX HIGHLIGHT ====================
  const codeInput = $('#codeInput');
  const codeHighlight = $('#codeHighlight');
  const lineNumbers = $('#lineNumbers');

  function highlightSyntax(code, lang) {
    let out = escapeHtml(code);
    const placeholders = [];
    const encodeIdx = (n) => n.toString(16).replace(/\d/g, (d) => String.fromCharCode(103 + Number(d)));
    const decodeIdx = (s) => parseInt(s.replace(/[g-p]/g, (c) => String(c.charCodeAt(0) - 103)), 16);
    const stash = (html) => {
      const key = `\u0000${encodeIdx(placeholders.length)}\u0000`;
      placeholders.push(html);
      return key;
    };

    // Comments
    if (lang === 'python') {
      out = out.replace(/(#[^\n]*)/g, (m) => stash(`<span class="tok-cmt">${m}</span>`));
    } else {
      out = out.replace(/(\/\*[\s\S]*?\*\/|\/\/[^\n]*)/g, (m) => stash(`<span class="tok-cmt">${m}</span>`));
    }

    // Strings
    out = out.replace(/(&quot;(?:\\.|[^&]|&(?!quot;))*?&quot;|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)/g, (m) =>
      stash(`<span class="tok-str">${m}</span>`)
    );

    // Keywords
    const kwRegex =
      lang === 'python'
        ? /\b(def|class|return|if|elif|else|for|while|in|not|and|or|pass|break|continue|import|from|True|False|None|lambda|try|except)\b/g
        : /\b(function|const|let|var|return|if|else|for|while|of|in|new|class|public|private|int|long|double|boolean|bool|void|true|false|null|undefined|continue|break|try|catch|throw|typeof|this|auto|vector|unordered_map|Map|Set|Math|Array|Infinity)\b/g;

    out = out.replace(kwRegex, '<span class="tok-kw">$1</span>');
    out = out.replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>');
    out = out.replace(/\b([a-zA-Z_]\w*)(?=\s*\()/g, '<span class="tok-fn">$1</span>');

    out = out.replace(/\u0000([a-p]+)\u0000/g, (_, idx) => placeholders[decodeIdx(idx)]);
    return out;
  }

  function syncEditorVisuals() {
    const val = codeInput.value;
    codeHighlight.innerHTML = highlightSyntax(val, currentLang) + (val.endsWith('\n') ? ' ' : '');
    const count = Math.max(1, val.split('\n').length);
    lineNumbers.textContent = Array.from({ length: count }, (_, i) => i + 1).join('\n');
    updateCursorPos();
  }

  function updateCursorPos() {
    const before = codeInput.value.slice(0, codeInput.selectionStart || 0);
    const lines = before.split('\n');
    $('#editorCursorPos').textContent = `Ln ${lines.length}, Col ${lines[lines.length - 1].length + 1}`;
  }

  function setEditorValue(val) {
    codeInput.value = val;
    const key = `${currentProblem.id}_${currentLang}`;
    state.code[key] = val;
    saveState();
    syncEditorVisuals();
  }

  function loadEditorCode() {
    const key = `${currentProblem.id}_${currentLang}`;
    const saved = state.code[key];
    codeInput.value = saved !== undefined ? saved : currentProblem.starter[currentLang];
    updateRunnerBadge();
    syncEditorVisuals();
  }

  function updateRunnerBadge() {
    const badge = $('#runnerBadge');
    if (currentLang === 'javascript') {
      badge.textContent = 'Live JS Runner';
      badge.classList.remove('preview-only');
    } else {
      badge.textContent = 'Template (Run uses JS)';
      badge.classList.add('preview-only');
    }
  }

  codeInput.addEventListener('input', () => {
    const key = `${currentProblem.id}_${currentLang}`;
    state.code[key] = codeInput.value;
    saveState();
    syncEditorVisuals();
    $('#saveStatus').textContent = 'Saved';
  });

  codeInput.addEventListener('scroll', () => {
    codeHighlight.scrollTop = codeInput.scrollTop;
    codeHighlight.scrollLeft = codeInput.scrollLeft;
    lineNumbers.scrollTop = codeInput.scrollTop;
  });

  codeInput.addEventListener('click', updateCursorPos);
  codeInput.addEventListener('keyup', updateCursorPos);

  codeInput.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const s = codeInput.selectionStart;
      const end = codeInput.selectionEnd;
      codeInput.value = codeInput.value.slice(0, s) + '  ' + codeInput.value.slice(end);
      codeInput.selectionStart = codeInput.selectionEnd = s + 2;
      codeInput.dispatchEvent(new Event('input'));
    } else if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (e.shiftKey) executeCode(true);
      else executeCode(false);
    }
  });

  $('#languageSelect').addEventListener('change', (e) => {
    currentLang = e.target.value;
    loadEditorCode();
  });

  $('#fontUpBtn').addEventListener('click', () => {
    editorFontSize = Math.min(20, editorFontSize + 1);
    $('#codeEditorShell').style.fontSize = `${editorFontSize}px`;
  });
  $('#fontDownBtn').addEventListener('click', () => {
    editorFontSize = Math.max(11, editorFontSize - 1);
    $('#codeEditorShell').style.fontSize = `${editorFontSize}px`;
  });
  $('#copyCodeBtn').addEventListener('click', () => {
    navigator.clipboard?.writeText(codeInput.value);
    showToast('Code copied to clipboard!', 'success');
  });
  $('#resetCodeBtn').addEventListener('click', () => {
    setEditorValue(currentProblem.starter[currentLang]);
    showToast('Code reset to starter template', 'warn');
  });

  // ==================== TESTCASE & CONSOLE ====================
  function updateConsoleTabs() {
    $$('[data-console-tab]').forEach((b) => b.classList.toggle('active', b.dataset.consoleTab === consoleTab));
  }
  $$('[data-console-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      consoleTab = btn.dataset.consoleTab;
      updateConsoleTabs();
      renderConsole();
    });
  });

  function renderConsole() {
    const p = currentProblem;
    const el = $('#consoleContent');

    if (consoleTab === 'testcase') {
      const cases = customCases[p.id] || [];
      if (activeCaseIdx >= cases.length) activeCaseIdx = 0;
      const cur = cases[activeCaseIdx];

      el.innerHTML = `
        <div class="case-tabs">
          ${cases.map((_, i) => `<button class="case-tab ${i === activeCaseIdx ? 'active' : ''}" data-case-idx="${i}">Case ${i + 1}</button>`).join('')}
        </div>
        ${cur
          ? p.paramNames
              .map(
                (name, pi) => `<div class="io-box">
                  <div class="io-label">${escapeHtml(name)} =</div>
                  <input class="io-input" data-param-idx="${pi}" value="${escapeHtml(JSON.stringify(cur.args[pi]))}" />
                </div>`
              )
              .join('')
          : ''}
      `;

      $$('[data-case-idx]').forEach((b) => {
        b.addEventListener('click', () => {
          activeCaseIdx = Number(b.dataset.caseIdx);
          renderConsole();
        });
      });

      $$('.io-input').forEach((inp) => {
        inp.addEventListener('change', () => {
          const pi = Number(inp.dataset.paramIdx);
          try {
            cases[activeCaseIdx].args[pi] = JSON.parse(inp.value);
            inp.style.borderColor = 'var(--border)';
          } catch {
            inp.style.borderColor = 'var(--red)';
            showToast('Invalid JSON input format', 'error');
          }
        });
      });
    } else {
      if (!lastRunResult) {
        el.innerHTML = `<div class="empty-state" style="padding:26px"><p>You must run your code first.</p></div>`;
        return;
      }
      const res = lastRunResult;
      if (res.error) {
        el.innerHTML = `
          <div class="result-banner err">
            <strong>Runtime Error</strong>
            <div class="result-stats"><span>${res.mode}</span></div>
          </div>
          <div class="io-box">
            <div class="io-label">Error Details</div>
            <div class="io-value" style="color:var(--red)">${escapeHtml(res.error)}</div>
          </div>
        `;
        return;
      }

      const idx = Math.min(activeCaseIdx, res.cases.length - 1);
      const c = res.cases[idx];
      const bannerCls = res.allPassed ? 'pass' : 'fail';
      const title = res.allPassed ? 'Accepted' : 'Wrong Answer';

      el.innerHTML = `
        <div class="result-banner ${bannerCls}">
          <strong>${title}</strong>
          <div class="result-stats">
            <span>Passed: <b>${res.passed}/${res.total}</b></span>
            <span>Runtime: <b>${res.runtime} ms</b></span>
            <span>Memory: <b>${res.memory} MB</b></span>
          </div>
        </div>
        <div class="case-tabs">
          ${res.cases
            .map(
              (tc, i) => `<button class="case-tab ${i === idx ? 'active' : ''}" data-res-idx="${i}">
                <span class="case-dot ${tc.passed ? 'pass' : 'fail'}"></span>Case ${i + 1}
              </button>`
            )
            .join('')}
        </div>
        <div class="io-box">
          <div class="io-label">Input</div>
          <div class="io-value">${escapeHtml(p.paramNames.map((n, pi) => `${n} = ${JSON.stringify(c.args[pi])}`).join(', '))}</div>
        </div>
        <div class="io-box">
          <div class="io-label">Output</div>
          <div class="io-value" style="color:${c.passed ? 'var(--green)' : 'var(--red)'}">${escapeHtml(JSON.stringify(c.actual))}</div>
        </div>
        <div class="io-box">
          <div class="io-label">Expected</div>
          <div class="io-value">${escapeHtml(JSON.stringify(c.expected))}</div>
        </div>
        ${c.logs && c.logs.length
          ? `<div class="io-box">
              <div class="io-label">Stdout</div>
              <div class="io-value">${escapeHtml(c.logs.join('\n'))}</div>
            </div>`
          : ''}
      `;

      $$('[data-res-idx]').forEach((b) => {
        b.addEventListener('click', () => {
          activeCaseIdx = Number(b.dataset.resIdx);
          renderConsole();
        });
      });
    }
  }

  // ==================== LIVE JS EXECUTION ENGINE ====================
  function deepEqual(a, b, unordered = false) {
    if (a === b) return true;
    if (Array.isArray(a) && Array.isArray(b)) {
      if (a.length !== b.length) return false;
      if (unordered && a.every((x) => typeof x !== 'object')) {
        const sa = [...a].sort((x, y) => (x > y ? 1 : -1));
        const sb = [...b].sort((x, y) => (x > y ? 1 : -1));
        return sa.every((v, i) => v === sb[i]);
      }
      return a.every((v, i) => deepEqual(v, b[i], false));
    }
    return JSON.stringify(a) === JSON.stringify(b);
  }

  function executeCode(isSubmit) {
    if (currentProblem.isSheetProblem) {
      showToast('Striver sheet problem — view C++ solution in Editorial or use "Mark Solved" to track progress.', 'warn');
      return;
    }
    if (currentLang !== 'javascript') {
      showToast('Live browser runner executes JavaScript. Switch to JavaScript to run!', 'warn');
      return;
    }

    const p = currentProblem;
    const source = codeInput.value;
    const runBtn = $('#runCodeBtn');
    const subBtn = $('#submitCodeBtn');
    runBtn.classList.add('loading');
    subBtn.classList.add('loading');

    setTimeout(() => {
      const testList = isSubmit
        ? [...(customCases[p.id] || p.testCases), ...p.hiddenCases]
        : customCases[p.id] || p.testCases;

      const t0 = performance.now();
      let result;

      try {
        // Compile user function safely
        const factory = new Function(
          'console',
          `"use strict";\n${source}\nif (typeof ${p.fnName} !== 'function') { throw new Error("Function '${p.fnName}' is not defined."); }\nreturn ${p.fnName};`
        );

        const caseResults = [];
        for (const tc of testList) {
          const logs = [];
          const mockConsole = {
            log: (...args) => logs.push(args.map((a) => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' '))
          };
          const userFn = factory(mockConsole);
          const clonedArgs = JSON.parse(JSON.stringify(tc.args));
          const actual = userFn(...clonedArgs);
          const passed = deepEqual(actual, tc.expected, Boolean(p.unorderedArray));
          caseResults.push({ args: tc.args, expected: tc.expected, actual, passed, logs });
        }

        const runtime = Math.max(1, Math.round(performance.now() - t0));
        const passedCount = caseResults.filter((c) => c.passed).length;
        const allPassed = passedCount === caseResults.length;

        result = {
          mode: isSubmit ? 'Submit' : 'Run',
          cases: caseResults,
          passed: passedCount,
          total: caseResults.length,
          allPassed,
          runtime,
          memory: (42.1 + (source.length % 7) * 0.4).toFixed(1)
        };
      } catch (err) {
        result = {
          mode: isSubmit ? 'Submit' : 'Run',
          error: err.message || String(err),
          runtime: Math.max(1, Math.round(performance.now() - t0)),
          passed: 0,
          total: testList.length,
          allPassed: false
        };
      }

      lastRunResult = result;
      activeCaseIdx = 0;
      consoleTab = 'result';
      updateConsoleTabs();
      renderConsole();

      if (isSubmit) {
        const status = result.error ? 'Runtime Error' : result.allPassed ? 'Accepted' : 'Wrong Answer';
        state.submissions.push({
          id: Date.now(),
          problemId: p.id,
          status,
          lang: 'JavaScript',
          runtime: result.runtime,
          memory: result.memory || '—',
          passed: result.passed,
          total: result.total,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        });

        if (result.allPassed) {
          if (!state.solved.includes(p.id)) {
            state.solved.push(p.id);
            state.streak += 1;
            updateStreakUI();
          }
          showToast(`Accepted! Passed ${result.passed}/${result.total} test cases.`, 'success');
        } else {
          if (!state.attempted.includes(p.id)) state.attempted.push(p.id);
          showToast(`${status} — ${result.passed}/${result.total} passed`, 'error');
        }
        saveState();
        if (leftTab === 'submissions' || leftTab === 'description') renderLeftPane();
      } else {
        showToast(
          result.error ? 'Runtime Error' : result.allPassed ? `All ${result.total} sample cases passed!` : 'Some sample cases failed',
          result.error || !result.allPassed ? 'error' : 'success'
        );
      }

      runBtn.classList.remove('loading');
      subBtn.classList.remove('loading');
    }, 180);
  }

  $('#runCodeBtn').addEventListener('click', () => executeCode(false));
  $('#submitCodeBtn').addEventListener('click', () => executeCode(true));

  // ==================== TIMER ====================
  function renderTimer() {
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
    const s = String(timerSeconds % 60).padStart(2, '0');
    $('#timerDisplay').textContent = `${m}:${s}`;
  }
  $('#timerPill').addEventListener('click', (e) => {
    if (e.target.closest('#timerResetBtn')) return;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      $('#timerPill').classList.remove('running');
    } else {
      timerInterval = setInterval(() => {
        timerSeconds++;
        renderTimer();
      }, 1000);
      $('#timerPill').classList.add('running');
    }
  });
  $('#timerResetBtn').addEventListener('click', () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 0;
    $('#timerPill').classList.remove('running');
    renderTimer();
  });

  // ==================== RESIZABLE SPLITTERS ====================
  function initResizers() {
    const vResizer = $('#verticalResizer');
    const leftPane = $('#leftPane');
    const split = $('#workspaceSplit');

    vResizer.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const onMove = (ev) => {
        const rect = split.getBoundingClientRect();
        const pct = Math.min(72, Math.max(24, ((ev.clientX - rect.left) / rect.width) * 100));
        leftPane.style.width = `${pct}%`;
      };
      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });

    const hResizer = $('#horizontalResizer');
    const editorCard = $('#editorCard');
    const rightPane = $('#rightPane');

    hResizer.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const onMove = (ev) => {
        const rect = rightPane.getBoundingClientRect();
        const pct = Math.min(82, Math.max(25, ((ev.clientY - rect.top) / rect.height) * 100));
        editorCard.style.height = `${pct}%`;
      };
      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });
  }

  // ==================== EXPLORE ====================
  function renderExplore() {
    $('#exploreGrid').innerHTML = EXPLORE_CARDS.map(
      (c) => `<div class="explore-card">
        <div class="explore-banner" style="background:${c.grad}">
          <span>${escapeHtml(c.kicker)}</span>
          <h3>${escapeHtml(c.title)}</h3>
        </div>
        <div class="explore-body">
          <p class="muted-text">${escapeHtml(c.desc)}</p>
          <div class="explore-stats">
            <span>${c.chapters} Chapters</span>
            <span>${c.items} Items</span>
          </div>
          <button class="btn-secondary" data-explore-plan="${c.plan}" style="margin-top:auto">Start Learning →</button>
        </div>
      </div>`
    ).join('');
    $$('[data-explore-plan]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activePlan = btn.dataset.explorePlan;
        switchView('problems');
      });
    });
  }

  // ==================== CONTEST ====================
  let contestTarget = Date.now() + 2 * 86400000 + 14 * 3600000 + 27 * 60000;
  function updateCountdown() {
    const diff = Math.max(0, contestTarget - Date.now());
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const box = $('#contestCountdown');
    if (!box) return;
    box.innerHTML = [
      ['Days', d], ['Hours', h], ['Mins', m], ['Secs', s]
    ].map(([l, v]) => `<div class="countdown-box"><strong>${String(v).padStart(2, '0')}</strong><span>${l}</span></div>`).join('');
  }
  setInterval(updateCountdown, 1000);

  function renderContest() {
    updateCountdown();
    $('#registerContestBtn').textContent = state.registeredContest ? 'Registered ✓' : 'Register Now';
    $('#pastContestsList').innerHTML = PAST_CONTESTS.map(
      (c) => `<div class="contest-row"><div><strong>${escapeHtml(c.name)}</strong><div class="muted-text">${escapeHtml(c.date)}</div></div><span class="meta-pill">${c.participants} joined</span></div>`
    ).join('');
    $('#rankingList').innerHTML = GLOBAL_RANKING.map(
      (r) => `<div class="contest-row"><div><strong>#${r.rank}</strong> &nbsp;${escapeHtml(r.handle)}</div><span style="color:var(--brand);font-weight:600">${r.rating}</span></div>`
    ).join('');
  }

  $('#registerContestBtn').addEventListener('click', () => {
    state.registeredContest = true;
    saveState();
    renderContest();
    showToast('You are registered for Weekly Contest 480!', 'success');
  });

  // ==================== DISCUSS ====================
  function renderDiscuss() {
    const cats = ['All', 'Interview', 'Solution', 'Study Guide', 'Career'];
    $('#discussFilters').innerHTML = cats
      .map((c) => `<button class="topic-pill ${discussFilter === c ? 'active' : ''}" data-dcat="${c}">${c}</button>`)
      .join('');
    $$('[data-dcat]').forEach((b) => {
      b.addEventListener('click', () => {
        discussFilter = b.dataset.dcat;
        renderDiscuss();
      });
    });

    const posts = state.discussions.filter((p) => discussFilter === 'All' || p.category === discussFilter);
    $('#discussList').innerHTML = posts
      .map((p) => {
        const voted = state.votedPosts.includes(p.id);
        return `<div class="discuss-card">
          <div class="vote-col">
            <button class="vote-btn ${voted ? 'voted' : ''}" data-vote="${p.id}">▲ ${p.votes + (voted ? 1 : 0)}</button>
          </div>
          <div class="discuss-body">
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.body)}</p>
            <div class="discuss-meta">
              <span class="tag-chip">${escapeHtml(p.category)}</span>
              <span>by <strong>${escapeHtml(p.author)}</strong></span>
              <span>${escapeHtml(p.time)}</span>
              <span>💬 ${p.comments}</span>
            </div>
          </div>
        </div>`;
      })
      .join('');

    $$('[data-vote]').forEach((b) => {
      b.addEventListener('click', () => {
        const id = Number(b.dataset.vote);
        if (state.votedPosts.includes(id)) state.votedPosts = state.votedPosts.filter((x) => x !== id);
        else state.votedPosts.push(id);
        saveState();
        renderDiscuss();
      });
    });
  }

  $('#newPostBtn').addEventListener('click', () => {
    $('#newPostModal').hidden = false;
  });

  $('#newPostForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const title = $('#postTitleInput').value.trim();
    const category = $('#postCategoryInput').value;
    const body = $('#postContentInput').value.trim();
    if (!title || !body) return;
    state.discussions.unshift({
      id: Date.now(),
      title,
      category,
      author: 'Ankit_Dev',
      time: 'Just now',
      votes: 1,
      comments: 0,
      body
    });
    saveState();
    $('#newPostForm').reset();
    $('#newPostModal').hidden = true;
    renderDiscuss();
    showToast('Discussion post published!', 'success');
  });

  // ==================== PROFILE MODAL ====================
  function openProfileModal() {
    const totalSolved = state.solved.filter((id) => PROBLEMS.some((p) => p.id === id)).length;
    const heatCells = Array.from({ length: 26 * 4 }, (_, i) => {
      const lvl = (i * 7 + totalSolved * 3) % 11 === 0 ? 4 : (i + totalSolved) % 7 === 0 ? 3 : i % 5 === 0 ? 2 : i % 3 === 0 ? 1 : 0;
      return `<div class="heat-cell ${lvl ? 'heat-' + lvl : ''}"></div>`;
    }).join('');

    $('#profileModalBody').innerHTML = `
      <div class="progress-body" style="margin-bottom:22px">
        <div class="ring-wrap" style="width:110px;height:110px">${buildProgressRingHTML(totalSolved, PROBLEMS.length, 110)}</div>
        <div style="flex:1">
          <h4 style="margin-bottom:8px">Coding Stats</h4>
          <p class="muted-text">Current Streak: <strong style="color:var(--brand)">${state.streak} days</strong></p>
          <p class="muted-text">Total Submissions: <strong>${state.submissions.length}</strong></p>
          <p class="muted-text">Starred Favorites: <strong>${state.starred.length}</strong></p>
        </div>
      </div>
      <div>
        <h4 style="font-size:13px;margin-bottom:4px">Submission Activity (Recent Weeks)</h4>
        <div class="heatmap-grid">${heatCells}</div>
      </div>
    `;
    $('#profileModal').hidden = false;
  }

  // Close modals
  $$('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      $(`#${btn.dataset.closeModal}`).hidden = true;
    });
  });
  $$('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) bd.hidden = true;
    });
  });

  // ==================== BRIDGE FOR INTERVIEW MODULE ====================
  window.LC_BRIDGE = {
    getProblems: () => PROBLEMS,
    isSolved: (id) => state.solved.includes(id),
    isAttempted: (id) => state.attempted.includes(id),
    openProblem: (id) => openProblem(id),
    toast: (msg, kind) => showToast(msg, kind)
  };

  // ==================== INIT ====================
  updateStreakUI();
  renderTopics();
  renderCompanies();
  renderCalendar();
  renderProblemsTable();
  renderSidebarProgress();
  initResizers();
})();

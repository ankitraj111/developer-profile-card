/* ==================== INTERVIEW PREP & AI INTERVIEWER MODULE ==================== */
(function () {
  'use strict';

  const IV_STORAGE_KEY = 'interview_prep_state_v1';
  const DATA = window.INTERVIEW_DATA || {};

  function todayStr(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function addDays(dateStr, days) {
    const d = new Date(dateStr + 'T00:00:00');
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function defaultState() {
    return {
      version: 1,
      settings: {
        dailyDsaTarget: 3,
        dailyTheoryTarget: 5,
        startDate: todayStr(),
        currentWeekIndex: 0,
        aiMode: 'offline', // 'offline' | 'live'
        aiEndpoint: 'https://api.openai.com/v1/chat/completions',
        aiModel: 'gpt-4o-mini',
        aiApiKey: ''
      },
      customQuestions: [],
      questionStatus: {}, // { qId: 'solved' | 'revisit' }
      attempts: [],       // { id, questionId, topicId, subtopic, result, timeSec, date, testId }
      tests: [],          // { id, kind, preset, weekIndex, date, score, maxScore, percent, durationSec, topicBreakdown, mistakes }
      revisionQueue: {},  // { qId: { intervalDays, dueDate, consecutiveCorrect } }
      appleChecklist: {}, // { itemId: true }
      interviews: [],     // completed Sunday mock interviews
      streak: {
        dailyPrepStreak: 0,
        lastDailyTestDate: null,
        sundayInterviewStreak: 0,
        lastSundayCompleted: null,
        makeupAvailableForWeek: null
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(IV_STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        settings: Object.assign(defaultState().settings, parsed.settings || {}),
        streak: Object.assign(defaultState().streak, parsed.streak || {})
      });
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let activeSubTab = 'dashboard';
  let activeTest = null;        // { kind, preset, title, questionIds, questions, answers, selfMarks, startedAt, durationSec, timerId, submitted, result }
  let activeInterview = null;   // Sunday AI interviewer session state
  let interviewTimerId = null;
  let bankFilters = { topic: 'all', tier: 'all', type: 'all', difficulty: 'all', status: 'all', search: '' };
  let showAddForm = false;

  function saveState() {
    try {
      localStorage.setItem(IV_STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  function bridge() {
    return window.LC_BRIDGE || {
      getProblems: () => [],
      isSolved: () => false,
      isAttempted: () => false,
      openProblem: () => {},
      toast: (msg) => console.log(msg)
    };
  }

  function toast(msg, kind = 'info') {
    bridge().toast(msg, kind);
  }

  // ==================== UNIFIED QUESTION BANK ====================
  function getDsaQuestions() {
    return bridge().getProblems().map((p) => {
      const tiers = ['faang', 'product'];
      if (p.difficulty === 'Easy' || p.difficulty === 'Medium') tiers.push('service');
      return {
        id: `dsa-${p.id}`,
        linkedProblemId: p.id,
        topicId: 'dsa',
        subtopic: p.moduleName || 'DSA',
        pattern: p.patternName || '',
        type: 'coding',
        difficulty: p.difficulty || 'Medium',
        companyTiers: tiers,
        title: p.title,
        prompt: p.summary || `${p.moduleName} • ${p.patternName} (${p.difficulty})`,
        options: [],
        answer: (p.hints && p.hints.join(' | ')) || 'Open problem workspace to solve and review editorial.'
      };
    });
  }

  function getAllQuestions() {
    return [
      ...(DATA.SEED_QUESTIONS || []),
      ...state.customQuestions,
      ...getDsaQuestions()
    ];
  }

  function getQuestionStatus(q) {
    if (q.linkedProblemId != null) {
      if (state.questionStatus[q.id] === 'revisit') return 'revisit';
      if (bridge().isSolved(q.linkedProblemId)) return 'solved';
      return state.questionStatus[q.id] || 'unsolved';
    }
    return state.questionStatus[q.id] || 'unsolved';
  }

  function setQuestionStatus(qId, status) {
    if (status === 'unsolved') delete state.questionStatus[qId];
    else state.questionStatus[qId] = status;
    saveState();
  }

  // ==================== ANALYTICS: WEAK TOPICS & LADDER ====================
  function computeSubtopicStats() {
    const cutoff = todayStr(-14);
    const map = new Map();
    state.attempts.forEach((a) => {
      if (a.date < cutoff) return;
      const key = a.subtopic || a.topicId || 'General';
      if (!map.has(key)) map.set(key, { key, topicId: a.topicId, total: 0, correct: 0 });
      const row = map.get(key);
      row.total += 1;
      if (a.result === 'correct') row.correct += 1;
    });
    return Array.from(map.values()).map((r) => ({
      ...r,
      accuracy: r.total ? Math.round((r.correct / r.total) * 100) : 0
    }));
  }

  function getWeakTopics() {
    return computeSubtopicStats().filter((s) => s.total >= 3 && s.accuracy < 60);
  }

  function getDueRevisions() {
    const t = todayStr();
    const allById = new Map(getAllQuestions().map((q) => [q.id, q]));
    return Object.entries(state.revisionQueue)
      .filter(([, meta]) => meta.dueDate <= t && allById.has(meta.questionId || ''))
      .map(([qId, meta]) => ({ q: allById.get(qId), ...meta }))
      .filter((x) => x.q);
  }

  function scheduleRevision(qId, isCorrect) {
    const existing = state.revisionQueue[qId];
    const t = todayStr();
    if (!isCorrect) {
      state.revisionQueue[qId] = {
        questionId: qId,
        intervalDays: 3,
        dueDate: addDays(t, 3),
        consecutiveCorrect: 0
      };
      return;
    }
    if (!existing) return;
    if (existing.intervalDays === 3) {
      state.revisionQueue[qId] = { questionId: qId, intervalDays: 7, dueDate: addDays(t, 7), consecutiveCorrect: 1 };
    } else if (existing.intervalDays === 7) {
      state.revisionQueue[qId] = { questionId: qId, intervalDays: 14, dueDate: addDays(t, 14), consecutiveCorrect: 2 };
    } else {
      delete state.revisionQueue[qId];
    }
  }

  function getCurrentLadder() {
    const w = state.settings.currentWeekIndex + 1;
    const ladder = DATA.DIFFICULTY_LADDER || [];
    if (w <= 4) return ladder[0];
    if (w <= 6) return ladder[1];
    if (w <= 8) return ladder[2];
    return ladder[3] || ladder[0];
  }

  function getCurrentWeekMeta() {
    const syl = DATA.WEEKLY_SYLLABUS || [];
    return syl[state.settings.currentWeekIndex % syl.length] || { week: 1, title: 'SDE-1 Core', focusTopics: ['dsa', 'cs'], dsaModules: ['Arrays'] };
  }

  function getSundayStatus() {
    const now = new Date();
    const dow = now.getDay(); // 0 = Sun, 1 = Mon
    const t = todayStr();
    const completedThisSunday = state.streak.lastSundayCompleted === t;
    if (dow === 0) {
      return { showBanner: !completedThisSunday, isMakeup: false, completedToday: completedThisSunday };
    }
    // Check if Sunday was skipped and today is Monday
    const yesterday = todayStr(-1);
    if (dow === 1 && state.streak.lastSundayCompleted !== yesterday) {
      return { showBanner: true, isMakeup: true, completedToday: false };
    }
    return { showBanner: false, isMakeup: false, completedToday: false };
  }

  function recordAttempts(questionList, resultMap, testId, elapsedSec) {
    const t = todayStr();
    const perQ = Math.max(10, Math.round((elapsedSec || 0) / Math.max(1, questionList.length)));
    const breakdown = {};
    const mistakes = [];

    questionList.forEach((q) => {
      const res = resultMap[q.id] || 'wrong';
      state.attempts.push({
        id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        questionId: q.id,
        topicId: q.topicId,
        subtopic: q.subtopic,
        result: res,
        timeSec: perQ,
        date: t,
        testId
      });
      if (!breakdown[q.subtopic]) breakdown[q.subtopic] = { total: 0, correct: 0 };
      breakdown[q.subtopic].total += 1;
      if (res === 'correct') {
        breakdown[q.subtopic].correct += 1;
        setQuestionStatus(q.id, 'solved');
        scheduleRevision(q.id, true);
      } else {
        mistakes.push(q.id);
        setQuestionStatus(q.id, 'revisit');
        scheduleRevision(q.id, false);
      }
    });

    return { breakdown, mistakes };
  }

  // ==================== GENERATORS ====================
  function pickSample(arr, n, excludeSet) {
    const pool = arr.filter((x) => !excludeSet.has(x.id));
    const copy = pool.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    const chosen = copy.slice(0, n);
    chosen.forEach((x) => excludeSet.add(x.id));
    return chosen;
  }

  function startGeneratedTest(kind, presetId = null) {
    const all = getAllQuestions();
    const used = new Set();
    const weakNames = new Set(getWeakTopics().map((w) => w.key));
    const dueIds = new Set(getDueRevisions().map((r) => r.q.id));
    const week = getCurrentWeekMeta();
    const dow = new Date().getDay();
    const rot = (DATA.DAILY_ROTATION || []).find((r) => r.day === dow) || { topicId: 'dsa', focus: 'DSA & CS' };

    let chosen = [];
    let title = '';
    let durationSec = 0;

    if (kind === 'daily') {
      const targetTopic = rot.topicId === 'weekly' || rot.topicId === 'interview' ? 'dsa' : rot.topicId;
      chosen.push(...pickSample(all.filter((q) => q.topicId === targetTopic), 5, used));
      chosen.push(...pickSample(all.filter((q) => weakNames.has(q.subtopic)), 2, used));
      chosen.push(...pickSample(all.filter((q) => dueIds.has(q.id)), 2, used));
      chosen.push(...pickSample(all, 10 - chosen.length, used));
      title = `Daily Test — ${rot.focus} (10 Questions)`;
      durationSec = 20 * 60;
    } else if (kind === 'weekly') {
      if (presetId === 'apple_weekly') {
        const appleTopics = ['cs', 'lld', 'stack', 'hld', 'hr'];
        const applePool = all.filter((q) => appleTopics.includes(q.topicId) || (q.companyTiers || []).includes('faang'));
        chosen.push(...pickSample(applePool.filter((q) => q.topicId === 'cs'), 3, used));
        chosen.push(...pickSample(applePool.filter((q) => q.topicId === 'stack'), 3, used));
        chosen.push(...pickSample(applePool.filter((q) => q.topicId === 'lld' || q.topicId === 'hld'), 3, used));
        chosen.push(...pickSample(all.filter((q) => weakNames.has(q.subtopic)), 2, used));
        chosen.push(...pickSample(all.filter((q) => q.topicId === 'dsa'), 12 - chosen.length, used));
        chosen.push(...pickSample(all, 12 - chosen.length, used));
        title = `Apple SDE-1 Weekly Test (DBMS, OS, CN, OOPS, SOLID, Java, LLD & ML)`;
        durationSec = 40 * 60;
      } else {
        const weekPool = all.filter((q) =>
          week.focusTopics.includes(q.topicId) || (week.dsaModules || []).includes(q.subtopic)
        );
        chosen.push(...pickSample(weekPool, 7, used));
        chosen.push(...pickSample(all.filter((q) => weakNames.has(q.subtopic)), 3, used));
        chosen.push(...pickSample(all, 12 - chosen.length, used));
        title = `Saturday Weekly Test — Week ${week.week}: ${week.title}`;
        durationSec = 35 * 60;
      }
    } else if (kind === 'mock') {
      const preset = (DATA.MOCK_PRESETS || []).find((p) => p.id === presetId) || DATA.MOCK_PRESETS[0];
      const dsaPool = all.filter((q) => q.topicId === 'dsa' && preset.config.dsaDiff.includes(q.difficulty));
      chosen.push(...pickSample(dsaPool, preset.config.dsaCount, used));
      const otherPool = all.filter((q) => preset.config.otherTopics.includes(q.topicId));
      chosen.push(...pickSample(otherPool, preset.config.otherCount, used));
      title = `Mock Test — ${preset.name} (${preset.durationMin} min)`;
      durationSec = preset.durationMin * 60;
    }

    stopTestTimer();
    activeTest = {
      id: `test-${kind}-${Date.now()}`,
      kind,
      preset: presetId,
      title,
      questions: chosen,
      answers: {},     // { qId: optionIndex }
      selfMarks: {},   // { qId: 'correct' | 'wrong' }
      startedAt: Date.now(),
      remainingSec: durationSec,
      durationSec,
      submitted: false,
      result: null
    };
    activeSubTab = kind === 'daily' ? 'daily' : kind === 'weekly' ? 'weekly' : 'mock';
    startTestTimer();
    render();
  }

  function stopTestTimer() {
    if (activeTest && activeTest.timerId) {
      clearInterval(activeTest.timerId);
      activeTest.timerId = null;
    }
  }

  function startTestTimer() {
    if (!activeTest) return;
    activeTest.timerId = setInterval(() => {
      if (!activeTest || activeTest.submitted) {
        stopTestTimer();
        return;
      }
      activeTest.remainingSec = Math.max(0, activeTest.remainingSec - 1);
      const el = document.getElementById('ivTestTimer');
      if (el) {
        el.textContent = formatClock(activeTest.remainingSec);
        el.classList.toggle('low', activeTest.remainingSec < 120);
      }
      if (activeTest.remainingSec === 0) {
        submitActiveTest();
      }
    }, 1000);
  }

  function formatClock(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
  }

  function submitActiveTest() {
    if (!activeTest || activeTest.submitted) return;
    stopTestTimer();

    const resultMap = {};
    let correct = 0;
    activeTest.questions.forEach((q) => {
      let ok = false;
      if (q.type === 'mcq' && Array.isArray(q.options) && q.options.length > 0) {
        ok = activeTest.answers[q.id] === q.answerIndex;
      } else {
        ok = activeTest.selfMarks[q.id] === 'correct';
      }
      resultMap[q.id] = ok ? 'correct' : 'wrong';
      if (ok) correct += 1;
    });

    const elapsedSec = Math.max(1, Math.round((Date.now() - activeTest.startedAt) / 1000));
    const maxScore = activeTest.questions.length;
    const percent = Math.round((correct / Math.max(1, maxScore)) * 100);
    const { breakdown, mistakes } = recordAttempts(activeTest.questions, resultMap, activeTest.id, elapsedSec);

    const testRecord = {
      id: activeTest.id,
      kind: activeTest.kind,
      preset: activeTest.preset,
      weekIndex: state.settings.currentWeekIndex,
      date: todayStr(),
      score: correct,
      maxScore,
      percent,
      durationSec: elapsedSec,
      topicBreakdown: breakdown,
      mistakes
    };
    state.tests.unshift(testRecord);

    if (activeTest.kind === 'daily') {
      const t = todayStr();
      const y = todayStr(-1);
      if (state.streak.lastDailyTestDate !== t) {
        state.streak.dailyPrepStreak = state.streak.lastDailyTestDate === y
          ? state.streak.dailyPrepStreak + 1
          : 1;
        state.streak.lastDailyTestDate = t;
      }
    }

    activeTest.submitted = true;
    activeTest.result = testRecord;
    activeTest.resultMap = resultMap;
    saveState();
    toast(`Test submitted! Score: ${correct}/${maxScore} (${percent}%)`, percent >= 70 ? 'success' : 'warn');
    render();
  }

  // ==================== SUNDAY AI INTERVIEWER ====================
  function buildSystemPrompt(session, roundMeta, remainingMin) {
    const weakList = getWeakTopics().map((w) => `${w.key} (${w.accuracy}%)`).join(', ') || 'None flagged yet';
    const week = getCurrentWeekMeta();
    return [
      `You are a calibrated SDE-1 technical interviewer conducting a ${session.durationMin}-minute ${session.companyPreset} mock interview (difficulty: ${session.difficulty}).`,
      `Week focus: ${week.title}. Weak topics: ${weakList}.`,
      `Current round: ${roundMeta.label} (${remainingMin} min left). Hints used this round: ${session.roundHints[session.roundIndex] || 0}/3.`,
      `Rules: Ask ONE question or follow-up at a time. Never reveal the full solution. Give tiered hints only when asked.`
    ].join('\n');
  }

  function startSundayInterview(durationMin) {
    const dur = (DATA.INTERVIEW_DURATIONS || []).find((d) => d.id === Number(durationMin)) || DATA.INTERVIEW_DURATIONS[0];
    const ladder = getCurrentLadder();
    const all = getAllQuestions();
    const week = getCurrentWeekMeta();
    const weak = getWeakTopics().map((w) => w.key);

    const dsaWeek = all.filter((q) => q.topicId === 'dsa' && (week.dsaModules || []).includes(q.subtopic));
    const dsaWeak = all.filter((q) => q.topicId === 'dsa' && weak.includes(q.subtopic));
    const used = new Set();
    const qDsa1 = pickSample(dsaWeek.length ? dsaWeek : all.filter((q) => q.topicId === 'dsa'), 1, used)[0];
    const qDsa2 = pickSample(dsaWeak.length ? dsaWeak : all.filter((q) => q.topicId === 'dsa'), 1, used)[0];
    const qCs = pickSample(all.filter((q) => q.topicId === 'cs' || q.topicId === 'stack'), 2, used);
    const qLld = pickSample(all.filter((q) => q.topicId === 'lld' || q.topicId === 'hld'), 1, used)[0];
    const qHr = pickSample(all.filter((q) => q.topicId === 'hr'), 1, used)[0];

    const roundPrompts = [
      {
        title: 'Resume Deep-Dive & Intro',
        prompt: 'Give a 90-second overview of your strongest project, its architecture, the hardest bug you solved, and one tradeoff you made.',
        hints: ['Start with problem & scale metrics.', 'Mention DB/API/cache choices and why.', 'End with what you would improve for 10x traffic.']
      },
      {
        title: qDsa1 ? qDsa1.title : 'DSA 1',
        prompt: qDsa1 ? `${qDsa1.prompt} — Walk through brute force → optimal approach and state Time/Space complexity.` : 'Solve an array/hashing medium problem.',
        hints: ['Clarify constraints & edge cases first.', 'Think which data structure eliminates nested loops.', 'Dry run with a small example before coding.'],
        linkedProblemId: qDsa1 && qDsa1.linkedProblemId
      },
      {
        title: qDsa2 ? qDsa2.title : 'DSA 2 (Weak Topic Focus)',
        prompt: qDsa2 ? `${qDsa2.prompt} — Focus on clean invariants and edge cases.` : 'Solve a graph/DP/tree problem from your weak topics.',
        hints: ['Identify the state or traversal order.', 'Write down the recurrence / transition.', 'Check base cases and overflow.'],
        linkedProblemId: qDsa2 && qDsa2.linkedProblemId
      },
      {
        title: 'CS Fundamentals + Java / Spring Boot',
        prompt: qCs.map((x, i) => `${i + 1}) ${x.prompt}`).join('  |  '),
        hints: ['Compare tradeoffs (e.g. memory vs latency).', 'Tie theory back to a real Spring Boot / SQL example.', 'Keep answers crisp under 2 minutes each.']
      },
      {
        title: qLld ? qLld.title : 'LLD / HLD Design',
        prompt: qLld ? qLld.prompt : 'Design a Parking Lot / Rate Limiter with entities, APIs, and concurrency handling.',
        hints: ['List functional requirements first.', 'Identify core entities and design patterns (Strategy/Factory).', 'Discuss locking / caching / failure modes.']
      },
      {
        title: qHr ? qHr.title : 'HR / Behavioral (STAR)',
        prompt: qHr ? qHr.prompt : 'Tell me about a time you faced a tight deadline or technical disagreement.',
        hints: ['Set Situation & Task in 20 seconds.', 'Focus 60% on YOUR Actions.', 'Close with a quantified Result & lesson learned.']
      }
    ];

    const sunday = getSundayStatus();
    activeInterview = {
      id: `int-${Date.now()}`,
      date: todayStr(),
      isMakeup: sunday.isMakeup,
      durationMin: dur.id,
      budgets: dur.budgets,
      companyPreset: ladder.preset,
      difficulty: ladder.difficulty,
      roundIndex: 0,
      roundRemainingSec: dur.budgets[0] * 60,
      roundHints: [0, 0, 0, 0, 0, 0],
      roundPrompts,
      chat: [
        { role: 'interviewer', text: `[Round 1: ${roundPrompts[0].title}] ${roundPrompts[0].prompt}` }
      ],
      rubricDraft: { dsa: 3, problemSolving: 3, csStack: 3, lldHld: 3, communication: 3 },
      phase: 'active', // 'active' | 'evaluate' | 'report'
      finalReport: null
    };

    startInterviewTimer();
    render();
  }

  function startInterviewTimer() {
    if (interviewTimerId) clearInterval(interviewTimerId);
    interviewTimerId = setInterval(() => {
      if (!activeInterview || activeInterview.phase !== 'active') {
        clearInterval(interviewTimerId);
        interviewTimerId = null;
        return;
      }
      activeInterview.roundRemainingSec = Math.max(0, activeInterview.roundRemainingSec - 1);
      const el = document.getElementById('ivRoundTimer');
      if (el) {
        el.textContent = formatClock(activeInterview.roundRemainingSec);
        el.classList.toggle('low', activeInterview.roundRemainingSec < 60);
      }
    }, 1000);
  }

  function advanceInterviewRound() {
    if (!activeInterview) return;
    if (activeInterview.roundIndex < 5) {
      activeInterview.roundIndex += 1;
      const idx = activeInterview.roundIndex;
      activeInterview.roundRemainingSec = activeInterview.budgets[idx] * 60;
      const rp = activeInterview.roundPrompts[idx];
      activeInterview.chat.push({
        role: 'interviewer',
        text: `[Round ${idx + 1}: ${rp.title}] ${rp.prompt}`
      });
    } else {
      activeInterview.phase = 'evaluate';
      if (interviewTimerId) {
        clearInterval(interviewTimerId);
        interviewTimerId = null;
      }
    }
    render();
  }

  function requestInterviewHint() {
    if (!activeInterview || activeInterview.phase !== 'active') return;
    const idx = activeInterview.roundIndex;
    const used = activeInterview.roundHints[idx] || 0;
    const hints = activeInterview.roundPrompts[idx].hints || [];
    if (used >= hints.length) {
      toast('All 3 hints already used in this round.', 'warn');
      return;
    }
    activeInterview.roundHints[idx] = used + 1;
    activeInterview.chat.push({
      role: 'interviewer',
      text: `Hint ${used + 1}/${hints.length}: ${hints[used]}`
    });
    render();
  }

  async function sendInterviewReply(text) {
    if (!activeInterview || !text.trim()) return;
    activeInterview.chat.push({ role: 'candidate', text: text.trim() });
    const idx = activeInterview.roundIndex;
    const rp = activeInterview.roundPrompts[idx];
    const remainingMin = Math.ceil(activeInterview.roundRemainingSec / 60);

    if (state.settings.aiMode === 'live' && state.settings.aiApiKey && state.settings.aiEndpoint) {
      render();
      try {
        const sysPrompt = buildSystemPrompt(activeInterview, DATA.INTERVIEW_ROUNDS_META[idx], remainingMin);
        const resp = await fetch(state.settings.aiEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${state.settings.aiApiKey}`
          },
          body: JSON.stringify({
            model: state.settings.aiModel || 'gpt-4o-mini',
            messages: [
              { role: 'system', content: sysPrompt },
              ...activeInterview.chat.slice(-8).map((m) => ({
                role: m.role === 'candidate' ? 'user' : 'assistant',
                content: m.text
              }))
            ]
          })
        });
        const json = await resp.json();
        const reply = json && json.choices && json.choices[0] && json.choices[0].message && json.choices[0].message.content;
        activeInterview.chat.push({
          role: 'interviewer',
          text: reply || 'Good point. Can you state time/space complexity or one key edge case?'
        });
      } catch {
        activeInterview.chat.push({
          role: 'interviewer',
          text: 'Live AI request failed — continuing in guided mode. Good effort! Check edge cases, complexity, and move to the next round when ready.'
        });
      }
    } else {
      const followUps = [
        'Good start. What is the time and space complexity, and which edge case could break this?',
        'Interesting approach. How would you optimize it further or make it thread-safe?',
        'Clear explanation! Feel free to ask for a hint or click "Next Round" to proceed.'
      ];
      activeInterview.chat.push({
        role: 'interviewer',
        text: followUps[activeInterview.chat.length % followUps.length]
      });
    }
    render();
  }

  function finalizeInterviewReport() {
    if (!activeInterview) return;
    const dims = DATA.RUBRIC_DIMENSIONS || [];
    const r = activeInterview.rubricDraft;
    let weighted = 0;
    let minDim = 5;
    dims.forEach((d) => {
      const val = Number(r[d.key] || 3);
      weighted += (val / 5) * 100 * d.weight;
      if (val < minDim) minDim = val;
    });
    const totalHints = activeInterview.roundHints.reduce((a, b) => a + b, 0);
    const hintPenalty = Math.min(10, totalHints * 2);
    const overallScore = Math.max(0, Math.round(weighted - hintPenalty));
    const verdict = overallScore >= 75 && minDim >= 3
      ? 'Hire'
      : overallScore >= 55
        ? 'Borderline'
        : 'No Hire';

    const report = {
      id: activeInterview.id,
      date: activeInterview.date,
      isMakeup: activeInterview.isMakeup,
      durationMin: activeInterview.durationMin,
      companyPreset: activeInterview.companyPreset,
      difficulty: activeInterview.difficulty,
      hintsUsed: totalHints,
      hintPenalty,
      rubric: { ...r },
      overallScore,
      verdict,
      weakTopics: getWeakTopics().map((w) => w.key)
    };

    state.interviews.unshift(report);
    const t = todayStr();
    const dow = new Date().getDay();
    if (dow === 0) {
      state.streak.sundayInterviewStreak = state.streak.sundayInterviewStreak + 1;
      state.streak.lastSundayCompleted = t;
    } else if (activeInterview.isMakeup) {
      // Skip rule: Monday make-up completes the interview but resets Sunday streak to 1
      state.streak.sundayInterviewStreak = 1;
      state.streak.lastSundayCompleted = todayStr(-1);
    }

    activeInterview.phase = 'report';
    activeInterview.finalReport = report;
    saveState();
    toast(`Interview Report ready — ${verdict} (${overallScore}/100)`, verdict === 'Hire' ? 'success' : 'warn');
    render();
  }

  // ==================== SVG TREND CHART ====================
  function renderTrendChart() {
    const satTests = state.tests.filter((t) => t.kind === 'weekly').slice(0, 8).reverse();
    const sunInts = state.interviews.slice(0, 8).reverse();
    const count = Math.max(satTests.length, sunInts.length);
    if (count === 0) {
      return `<div class="iv-empty">Complete a Saturday Weekly Test or Sunday AI Interview to see your weekly trend chart.</div>`;
    }

    const W = 560;
    const H = 190;
    const padL = 38;
    const padR = 20;
    const padT = 18;
    const padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xStep = count > 1 ? plotW / (count - 1) : 0;

    const toY = (pct) => padT + plotH - (Math.max(0, Math.min(100, pct)) / 100) * plotH;
    const toX = (i) => padL + (count > 1 ? i * xStep : plotW / 2);

    const gridLines = [0, 25, 50, 75, 100].map((v) => {
      const y = toY(v);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border-subtle)" stroke-dasharray="3,3" />
              <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="var(--text-muted)">${v}%</text>`;
    }).join('');

    const satPts = satTests.map((t, i) => `${toX(i)},${toY(t.percent)}`).join(' ');
    const sunPts = sunInts.map((iv, i) => `${toX(i)},${toY(iv.overallScore)}`).join(' ');

    const satDots = satTests.map((t, i) =>
      `<circle cx="${toX(i)}" cy="${toY(t.percent)}" r="4.5" fill="#ffa116"><title>Sat ${t.date}: ${t.percent}%</title></circle>`
    ).join('');
    const sunDots = sunInts.map((iv, i) =>
      `<circle cx="${toX(i)}" cy="${toY(iv.overallScore)}" r="4.5" fill="#b388ff"><title>Sun ${iv.date}: ${iv.overallScore}/100 (${iv.verdict})</title></circle>`
    ).join('');

    const xLabels = Array.from({ length: count }, (_, i) =>
      `<text x="${toX(i)}" y="${H - 10}" text-anchor="middle" font-size="10" fill="var(--text-muted)">W${i + 1}</text>`
    ).join('');

    return `
      <div class="iv-chart-wrap">
        <svg viewBox="0 0 ${W} ${H}" width="100%" height="${H}" role="img" aria-label="Weekly Saturday and Sunday score trend">
          ${gridLines}
          ${satTests.length > 1 ? `<polyline fill="none" stroke="#ffa116" stroke-width="2.5" points="${satPts}" />` : ''}
          ${sunInts.length > 1 ? `<polyline fill="none" stroke="#b388ff" stroke-width="2.5" points="${sunPts}" />` : ''}
          ${satDots}
          ${sunDots}
          ${xLabels}
        </svg>
        <div style="display:flex;gap:16px;font-size:12px;color:var(--text-secondary);margin-top:4px">
          <span><strong style="color:#ffa116">●</strong> Saturday Weekly Test %</span>
          <span><strong style="color:#b388ff">●</strong> Sunday AI Interview Score</span>
        </div>
      </div>
    `;
  }

  // ==================== VIEW RENDERERS ====================
  function renderDashboard() {
    const all = getAllQuestions();
    const solvedCount = all.filter((q) => getQuestionStatus(q) === 'solved').length;
    const revisitCount = all.filter((q) => getQuestionStatus(q) === 'revisit').length;
    const weak = getWeakTopics();
    const due = getDueRevisions();
    const ladder = getCurrentLadder();
    const week = getCurrentWeekMeta();
    const dow = new Date().getDay();
    const sunday = getSundayStatus();
    const dailyTests = state.tests.filter((t) => t.kind === 'daily').slice(0, 7);

    const bannerHtml = sunday.showBanner
      ? `<div class="iv-banner ${sunday.isMakeup ? 'makeup' : ''}">
          <div>
            <h3>${sunday.isMakeup ? 'Monday Make-up Interview Slot' : 'Sunday is AI Interview Day!'}</h3>
            <p>${sunday.isMakeup ? 'Sunday was skipped — complete your make-up interview today. (Sunday streak resets for discipline.)' : `Full SDE-1 mock interview connected to Week ${week.week}: ${escapeHtml(week.title)} & your weak topics.`}</p>
          </div>
          <button class="iv-btn primary" data-iv-nav="interviewer">Start AI Interview →</button>
        </div>`
      : '';

    const cycleHtml = (DATA.DAILY_ROTATION || []).map((r) => `
      <div class="iv-day-box ${r.day === dow ? 'today' : ''} ${r.day === 0 ? 'sunday' : ''}">
        <div class="iv-day-label">${r.label}</div>
        <div class="iv-day-topic">${r.day === 0 ? 'AI Interview' : r.day === 6 ? 'Weekly Test' : r.topicId.toUpperCase()}</div>
        <div class="iv-muted" style="margin-top:3px;font-size:11px">${escapeHtml(r.focus)}</div>
      </div>
    `).join('');

    const progressHtml = (DATA.INTERVIEW_TOPICS || []).map((t) => {
      const qs = all.filter((q) => q.topicId === t.id);
      const s = qs.filter((q) => getQuestionStatus(q) === 'solved').length;
      const pct = qs.length ? Math.round((s / qs.length) * 100) : 0;
      return `
        <div class="iv-progress-row">
          <div class="iv-progress-meta">
            <strong>${escapeHtml(t.name)}</strong>
            <span>${s} / ${qs.length} solved (${pct}%)</span>
          </div>
          <div class="iv-progress-track">
            <div class="iv-progress-fill" style="width:${pct}%;background:${t.color}"></div>
          </div>
        </div>
      `;
    }).join('');

    const weakHtml = weak.length
      ? weak.map((w) => `<span class="iv-pill red">${escapeHtml(w.key)} &bull; ${w.accuracy}% (${w.correct}/${w.total})</span>`).join(' ')
      : `<p class="iv-muted" style="margin:0">No weak topics flagged yet (triggers automatically when accuracy &lt; 60% with ≥ 3 attempts).</p>`;

    return `
      ${bannerHtml}
      <div class="iv-grid-4">
        <div class="iv-card">
          <div class="iv-kpi-label">Daily Prep Streak</div>
          <div class="iv-kpi-val" style="color:var(--brand)">${state.streak.dailyPrepStreak} days</div>
          <div class="iv-kpi-sub">Target: ${state.settings.dailyDsaTarget} DSA + ${state.settings.dailyTheoryTarget} Theory / day</div>
        </div>
        <div class="iv-card">
          <div class="iv-kpi-label">Sunday Interview Streak</div>
          <div class="iv-kpi-val" style="color:var(--purple)">${state.streak.sundayInterviewStreak} wks</div>
          <div class="iv-kpi-sub">${state.interviews.length} interviews completed</div>
        </div>
        <div class="iv-card">
          <div class="iv-kpi-label">Question Bank Progress</div>
          <div class="iv-kpi-val" style="color:var(--green)">${solvedCount} / ${all.length}</div>
          <div class="iv-kpi-sub">${revisitCount} marked Revisit</div>
        </div>
        <div class="iv-card">
          <div class="iv-kpi-label">Spaced Revision Due</div>
          <div class="iv-kpi-val" style="color:${due.length ? 'var(--red)' : 'var(--text-primary)'}">${due.length}</div>
          <div class="iv-kpi-sub">3 → 7 → 14 day cycle</div>
        </div>
      </div>

      <div class="iv-card" style="margin-bottom:18px">
        <div class="iv-card-head">
          <h3>Weekly Cycle — Week ${week.week}: ${escapeHtml(week.title)}</h3>
          <div class="iv-badge-row">
            <span class="iv-pill blue">${escapeHtml(ladder.label)} &bull; ${escapeHtml(ladder.difficulty)}</span>
            <button class="iv-btn sm" id="ivNextWeekBtn">Advance Week →</button>
          </div>
        </div>
        <div class="iv-cycle-strip">${cycleHtml}</div>
      </div>

      <div class="iv-grid-2">
        <div class="iv-card">
          <div class="iv-card-head">
            <h3>Saturday % + Sunday Interview Trend</h3>
          </div>
          ${renderTrendChart()}
        </div>
        <div class="iv-card">
          <div class="iv-card-head">
            <h3>Topic Progress</h3>
            <button class="iv-btn sm" data-iv-nav="bank">Open Bank →</button>
          </div>
          ${progressHtml}
        </div>
      </div>

      <div class="iv-grid-2">
        <div class="iv-card">
          <div class="iv-card-head">
            <h3>Weak Topics (&lt; 60% Accuracy)</h3>
            <span class="iv-muted">Auto-added to next test &amp; Sunday interview</span>
          </div>
          <div class="iv-badge-row">${weakHtml}</div>
        </div>
        <div class="iv-card">
          <div class="iv-card-head">
            <h3>Recent Daily Scores</h3>
            <button class="iv-btn sm primary" id="ivQuickDailyBtn">Start Daily Test</button>
          </div>
          ${dailyTests.length
            ? `<div class="iv-badge-row">${dailyTests.map((t) => `<span class="iv-pill ${t.percent >= 70 ? 'green' : t.percent >= 50 ? 'yellow' : 'red'}">${t.date.slice(5)}: ${t.score}/${t.maxScore}</span>`).join('')}</div>`
            : `<p class="iv-muted" style="margin:0">No daily tests taken yet. Start today's 10-question test!</p>`}
        </div>
      </div>
    `;
  }

  function renderBank() {
    const all = getAllQuestions();
    const filtered = all.filter((q) => {
      const st = getQuestionStatus(q);
      if (bankFilters.topic !== 'all' && q.topicId !== bankFilters.topic) return false;
      if (bankFilters.tier !== 'all' && !(q.companyTiers || []).includes(bankFilters.tier)) return false;
      if (bankFilters.type !== 'all' && q.type !== bankFilters.type) return false;
      if (bankFilters.difficulty !== 'all' && q.difficulty !== bankFilters.difficulty) return false;
      if (bankFilters.status !== 'all' && st !== bankFilters.status) return false;
      if (bankFilters.search) {
        const s = bankFilters.search.toLowerCase();
        if (!`${q.title} ${q.subtopic} ${q.prompt}`.toLowerCase().includes(s)) return false;
      }
      return true;
    });

    const addFormHtml = showAddForm ? `
      <div class="iv-card" style="margin-bottom:16px">
        <div class="iv-card-head">
          <h3>Add Custom Question</h3>
          <button class="iv-btn sm" id="ivCloseAddBtn">&times;</button>
        </div>
        <form id="ivAddQuestionForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px">
          <input class="iv-input" id="ivNewTitle" required placeholder="Question title..." />
          <select class="iv-select" id="ivNewTopic">
            ${(DATA.INTERVIEW_TOPICS || []).map((t) => `<option value="${t.id}">${escapeHtml(t.name)}</option>`).join('')}
          </select>
          <input class="iv-input" id="ivNewSubtopic" required placeholder="Subtopic (e.g. OS, Spring Boot)" />
          <select class="iv-select" id="ivNewType">
            <option value="theory">Theory</option>
            <option value="coding">Coding</option>
            <option value="mcq">MCQ</option>
          </select>
          <select class="iv-select" id="ivNewDiff">
            <option value="Easy">Easy</option>
            <option value="Medium" selected>Medium</option>
            <option value="Hard">Hard</option>
          </select>
          <select class="iv-select" id="ivNewTier">
            <option value="faang">Google / Amazon</option>
            <option value="product" selected>Product / Startup</option>
            <option value="service">Service Company</option>
          </select>
          <textarea class="iv-textarea" id="ivNewPrompt" required style="grid-column:1/-1" placeholder="Question prompt..."></textarea>
          <textarea class="iv-textarea" id="ivNewAnswer" style="grid-column:1/-1" placeholder="Reference answer / notes (optional)..."></textarea>
          <div style="grid-column:1/-1;display:flex;justify-content:flex-end;gap:8px">
            <button type="submit" class="iv-btn primary">Save Question</button>
          </div>
        </form>
      </div>
    ` : '';

    const rows = filtered.slice(0, 120).map((q) => {
      const st = getQuestionStatus(q);
      const diffCls = q.difficulty === 'Easy' ? 'iv-diff-easy' : q.difficulty === 'Hard' ? 'iv-diff-hard' : 'iv-diff-medium';
      const stBadge = st === 'solved'
        ? `<span class="iv-pill green">Solved</span>`
        : st === 'revisit'
          ? `<span class="iv-pill yellow">Revisit</span>`
          : `<span class="iv-pill">Unsolved</span>`;
      const actionBtn = q.linkedProblemId != null
        ? `<button class="iv-btn sm" data-open-lc="${q.linkedProblemId}">Solve ↗</button>`
        : `<button class="iv-btn sm" data-cycle-status="${escapeHtml(q.id)}">Mark</button>`;
      return `
        <tr>
          <td>${stBadge}</td>
          <td>
            <div style="font-weight:600">${escapeHtml(q.title)}</div>
            <div class="iv-muted">${escapeHtml(q.subtopic)}${q.pattern ? ' • ' + escapeHtml(q.pattern) : ''}</div>
          </td>
          <td><span class="iv-pill">${escapeHtml(q.type.toUpperCase())}</span></td>
          <td>${(q.companyTiers || []).map((t) => `<span class="iv-pill">${t === 'faang' ? 'FAANG' : t === 'product' ? 'Product' : 'Service'}</span>`).join(' ')}</td>
          <td class="${diffCls}">${escapeHtml(q.difficulty)}</td>
          <td>${actionBtn}</td>
        </tr>
      `;
    }).join('');

    return `
      <div class="iv-toolbar">
        <div class="iv-filter-group">
          <select class="iv-select" id="ivFilterTopic">
            <option value="all">All Topics</option>
            ${(DATA.INTERVIEW_TOPICS || []).map((t) => `<option value="${t.id}" ${bankFilters.topic === t.id ? 'selected' : ''}>${escapeHtml(t.name)}</option>`).join('')}
          </select>
          <select class="iv-select" id="ivFilterTier">
            <option value="all">All Tiers</option>
            ${(DATA.COMPANY_TIERS || []).map((c) => `<option value="${c.id}" ${bankFilters.tier === c.id ? 'selected' : ''}>${escapeHtml(c.label)}</option>`).join('')}
          </select>
          <select class="iv-select" id="ivFilterType">
            <option value="all">All Types</option>
            <option value="coding" ${bankFilters.type === 'coding' ? 'selected' : ''}>Coding</option>
            <option value="mcq" ${bankFilters.type === 'mcq' ? 'selected' : ''}>MCQ</option>
            <option value="theory" ${bankFilters.type === 'theory' ? 'selected' : ''}>Theory</option>
          </select>
          <select class="iv-select" id="ivFilterDiff">
            <option value="all">All Difficulty</option>
            <option value="Easy" ${bankFilters.difficulty === 'Easy' ? 'selected' : ''}>Easy</option>
            <option value="Medium" ${bankFilters.difficulty === 'Medium' ? 'selected' : ''}>Medium</option>
            <option value="Hard" ${bankFilters.difficulty === 'Hard' ? 'selected' : ''}>Hard</option>
          </select>
          <select class="iv-select" id="ivFilterStatus">
            <option value="all">All Status</option>
            <option value="solved" ${bankFilters.status === 'solved' ? 'selected' : ''}>Solved</option>
            <option value="unsolved" ${bankFilters.status === 'unsolved' ? 'selected' : ''}>Unsolved</option>
            <option value="revisit" ${bankFilters.status === 'revisit' ? 'selected' : ''}>Revisit</option>
          </select>
          <input class="iv-input" id="ivFilterSearch" placeholder="Search questions..." value="${escapeHtml(bankFilters.search)}" />
        </div>
        <button class="iv-btn primary" id="ivToggleAddBtn">+ Add Question</button>
      </div>
      ${addFormHtml}
      <div class="iv-table-wrap">
        <table class="iv-table">
          <thead>
            <tr>
              <th>Status</th>
              <th>Question</th>
              <th>Type</th>
              <th>Company Tier</th>
              <th>Difficulty</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>${rows || `<tr><td colspan="6" class="iv-empty">No questions match your filters.</td></tr>`}</tbody>
        </table>
      </div>
      <div class="iv-muted" style="margin-top:8px">Showing ${Math.min(120, filtered.length)} of ${filtered.length} matching questions (includes 179 Striver 180 DSA problems).</div>
    `;
  }

  function renderTestRunner(kind) {
    if (!activeTest || activeTest.kind !== kind) {
      if (kind === 'daily') {
        const hist = state.tests.filter((t) => t.kind === 'daily').slice(0, 10);
        return `
          <div class="iv-card">
            <div class="iv-card-head">
              <h3>Daily Test (10 Questions &bull; Score / 10)</h3>
              <button class="iv-btn primary" data-start-test="daily">Generate Today's Test</button>
            </div>
            <p class="iv-muted">Auto-picks 5 from today's topic, 2 from flagged weak topics (&lt;60%), 2 due revisions, and 1 wildcard.</p>
            ${hist.length ? `<div class="iv-table-wrap" style="margin-top:12px"><table class="iv-table"><thead><tr><th>Date</th><th>Score</th><th>Percentage</th><th>Time</th></tr></thead><tbody>${hist.map((t) => `<tr><td>${t.date}</td><td><strong>${t.score}/${t.maxScore}</strong></td><td>${t.percent}%</td><td>${formatClock(t.durationSec)}</td></tr>`).join('')}</tbody></table></div>` : ''}
          </div>
        `;
      }
      if (kind === 'weekly') {
        const week = getCurrentWeekMeta();
        const hist = state.tests.filter((t) => t.kind === 'weekly').slice(0, 10);
        return `
          <div class="iv-grid-2">
            <div class="iv-card">
              <div class="iv-card-head">
                <h3>Week ${week.week}: ${escapeHtml(week.title)}</h3>
                <span class="iv-pill brand">Regular</span>
              </div>
              <p class="iv-muted">Auto-generated from this week's chapter + revision from earlier weeks + flagged weak topics. Tracked as % on your weekly trend chart.</p>
              <button class="iv-btn primary" style="margin-top:10px" data-start-test="weekly">Start Weekly Test (35 min)</button>
            </div>
            <div class="iv-card" style="border-color:rgba(77,166,255,0.45)">
              <div class="iv-card-head">
                <h3>Apple SDE-1 Weekly Test</h3>
                <span class="iv-pill blue">Apple • 1.5 Yrs</span>
              </div>
              <p class="iv-muted">Covers your full Mon–Sun Apple schedule: DBMS, OOPS, OS, SOLID, CN, UML, Design Patterns, Java, LLD, ML + weak topics (12 Qs).</p>
              <button class="iv-btn primary" style="margin-top:10px" data-start-weekly-preset="apple_weekly">Start Apple Weekly Test (40 min)</button>
            </div>
          </div>
          ${hist.length ? `<div class="iv-card"><div class="iv-card-head"><h3>Weekly Test History</h3></div><div class="iv-table-wrap"><table class="iv-table"><thead><tr><th>Date</th><th>Track</th><th>Week</th><th>Score</th><th>Percentage</th></tr></thead><tbody>${hist.map((t) => `<tr><td>${t.date}</td><td><span class="iv-pill ${t.preset === 'apple_weekly' ? 'blue' : ''}">${t.preset === 'apple_weekly' ? 'Apple SDE-1' : 'Regular'}</span></td><td>W${(t.weekIndex || 0) + 1}</td><td>${t.score}/${t.maxScore}</td><td><strong>${t.percent}%</strong></td></tr>`).join('')}</tbody></table></div></div>` : ''}
        `;
      }
      // mock presets
      return `
        <div class="iv-grid-3">
          ${(DATA.MOCK_PRESETS || []).map((p) => `
            <div class="iv-card">
              <div class="iv-card-head">
                <h3>${escapeHtml(p.name)}</h3>
                <span class="iv-pill ${p.tier === 'faang' ? 'purple' : 'blue'}">${escapeHtml(p.badge)}</span>
              </div>
              <p class="iv-muted" style="min-height:40px">${escapeHtml(p.desc)}</p>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px">
                <span class="iv-pill">${p.durationMin} min</span>
                <button class="iv-btn primary" data-start-mock="${escapeHtml(p.id)}">Start Mock</button>
              </div>
            </div>
          `).join('')}
        </div>
        ${state.tests.filter((t) => t.kind === 'mock').length ? `
          <div class="iv-card">
            <div class="iv-card-head"><h3>Past Mock Tests</h3></div>
            <div class="iv-table-wrap"><table class="iv-table"><thead><tr><th>Date</th><th>Preset</th><th>Score</th><th>Time</th></tr></thead><tbody>
              ${state.tests.filter((t) => t.kind === 'mock').slice(0, 10).map((t) => `<tr><td>${t.date}</td><td>${escapeHtml(t.preset || 'Mock')}</td><td><strong>${t.score}/${t.maxScore} (${t.percent}%)</strong></td><td>${formatClock(t.durationSec)}</td></tr>`).join('')}
            </tbody></table></div>
          </div>
        ` : ''}
      `;
    }

    const qCards = activeTest.questions.map((q, idx) => {
      const submitted = activeTest.submitted;
      const isOk = submitted && activeTest.resultMap && activeTest.resultMap[q.id] === 'correct';
      let bodyHtml = '';
      if (q.type === 'mcq' && Array.isArray(q.options) && q.options.length > 0) {
        bodyHtml = `<div class="iv-options">${q.options.map((opt, oi) => {
          const sel = activeTest.answers[q.id] === oi;
          let cls = 'iv-opt';
          if (submitted) {
            if (oi === q.answerIndex) cls += ' correct';
            else if (sel && oi !== q.answerIndex) cls += ' wrong';
          } else if (sel) cls += ' selected';
          return `<div class="${cls}" data-mcq-q="${escapeHtml(q.id)}" data-mcq-opt="${oi}">${String.fromCharCode(65 + oi)}. ${escapeHtml(opt)}</div>`;
        }).join('')}</div>`;
      } else {
        const mark = activeTest.selfMarks[q.id];
        bodyHtml = `
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="iv-btn sm ${mark === 'correct' ? 'success' : ''}" data-self-q="${escapeHtml(q.id)}" data-self-val="correct">Got It (Correct)</button>
            <button class="iv-btn sm ${mark === 'wrong' ? 'danger' : ''}" data-self-q="${escapeHtml(q.id)}" data-self-val="wrong">Need Revision</button>
            ${q.linkedProblemId != null ? `<button class="iv-btn sm" data-open-lc="${q.linkedProblemId}">Open in IDE ↗</button>` : ''}
          </div>
        `;
      }
      const ansHtml = submitted
        ? `<div class="iv-answer-box"><strong style="color:${isOk ? 'var(--green)' : 'var(--red)'}">${isOk ? '✓ Correct' : '✗ Added to 3-day Revision Queue'}</strong> — ${escapeHtml(q.answer)}</div>`
        : '';

      return `
        <div class="iv-q-card">
          <div class="iv-badge-row">
            <span class="iv-pill brand">Q${idx + 1}</span>
            <span class="iv-pill">${escapeHtml(q.subtopic)}</span>
            <span class="iv-pill">${escapeHtml(q.difficulty)}</span>
          </div>
          <div class="iv-q-prompt"><strong>${escapeHtml(q.title)}:</strong> ${escapeHtml(q.prompt)}</div>
          ${bodyHtml}
          ${ansHtml}
        </div>
      `;
    }).join('');

    const summaryHtml = activeTest.submitted && activeTest.result
      ? `<div class="iv-card" style="margin-bottom:16px;border-color:var(--brand)">
          <div class="iv-card-head">
            <h3>Result: ${activeTest.result.score} / ${activeTest.result.maxScore} (${activeTest.result.percent}%)</h3>
            <span class="iv-pill blue">Time: ${formatClock(activeTest.result.durationSec)}</span>
          </div>
          <div class="iv-badge-row">
            ${Object.entries(activeTest.result.topicBreakdown).map(([k, v]) => {
              const p = Math.round((v.correct / Math.max(1, v.total)) * 100);
              return `<span class="iv-pill ${p >= 60 ? 'green' : 'red'}">${escapeHtml(k)}: ${v.correct}/${v.total} (${p}%)</span>`;
            }).join('')}
          </div>
          <div style="margin-top:12px"><button class="iv-btn primary" id="ivCloseTestBtn">Done &amp; Return</button></div>
        </div>`
      : '';

    return `
      <div class="iv-toolbar">
        <div>
          <h3 style="margin:0;font-size:16px;color:var(--text-primary)">${escapeHtml(activeTest.title)}</h3>
        </div>
        <div style="display:flex;gap:10px;align-items:center">
          <span class="iv-timer-chip ${activeTest.remainingSec < 120 ? 'low' : ''}" id="ivTestTimer">${formatClock(activeTest.remainingSec)}</span>
          ${!activeTest.submitted ? `<button class="iv-btn primary" id="ivSubmitTestBtn">Submit Test</button>` : ''}
          <button class="iv-btn" id="ivDiscardTestBtn">Close</button>
        </div>
      </div>
      ${summaryHtml}
      ${qCards}
    `;
  }

  function renderInterviewer() {
    if (!activeInterview) {
      const ladder = getCurrentLadder();
      const sunday = getSundayStatus();
      return `
        <div class="iv-grid-2">
          <div class="iv-card">
            <div class="iv-card-head">
              <h3>Sunday Full-Length AI Interviewer</h3>
              <span class="iv-pill purple">${escapeHtml(ladder.preset.toUpperCase())} &bull; ${escapeHtml(ladder.difficulty)}</span>
            </div>
            <p class="iv-muted">6-round interview loop connected directly to this week's syllabus and your flagged weak topics: Resume Deep-Dive → DSA 1 → DSA 2 → CS + Java/Spring → LLD/HLD → HR/STAR.</p>
            ${sunday.isMakeup ? `<div class="iv-pill red" style="margin-bottom:10px">Monday Make-up Slot Active</div>` : ''}
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:14px">
              ${(DATA.INTERVIEW_DURATIONS || []).map((d) =>
                `<button class="iv-btn primary" data-start-iv="${d.id}">Start ${escapeHtml(d.label)}</button>`
              ).join('')}
            </div>
          </div>
          <div class="iv-card">
            <div class="iv-card-head"><h3>AI Mode Settings</h3></div>
            <div style="display:grid;gap:8px">
              <select class="iv-select" id="ivAiMode">
                <option value="offline" ${state.settings.aiMode === 'offline' ? 'selected' : ''}>Offline Guided Mode (Zero Backend)</option>
                <option value="live" ${state.settings.aiMode === 'live' ? 'selected' : ''}>Live AI Mode (BYO API Key / Proxy)</option>
              </select>
              ${state.settings.aiMode === 'live' ? `
                <input class="iv-input" id="ivAiEndpoint" value="${escapeHtml(state.settings.aiEndpoint)}" placeholder="OpenAI-compatible endpoint URL" />
                <input class="iv-input" id="ivAiModel" value="${escapeHtml(state.settings.aiModel)}" placeholder="Model (e.g. gpt-4o-mini)" />
                <input class="iv-input" type="password" id="ivAiKey" value="${escapeHtml(state.settings.aiApiKey)}" placeholder="API Key (stored locally)" />
              ` : `<div class="iv-muted">Works out of the box with curated prompts, progressive 3-tier hints, timer, and rubric evaluation.</div>`}
              <button class="iv-btn sm" id="ivSaveAiBtn" style="justify-self:start">Save Settings</button>
            </div>
          </div>
        </div>
        ${state.interviews.length ? `
          <div class="iv-card">
            <div class="iv-card-head"><h3>Past Sunday Interview Reports</h3></div>
            <div class="iv-table-wrap"><table class="iv-table"><thead><tr><th>Date</th><th>Duration</th><th>Preset</th><th>Hints</th><th>Score</th><th>Verdict</th></tr></thead><tbody>
              ${state.interviews.map((iv) => `<tr><td>${iv.date}${iv.isMakeup ? ' (Make-up)' : ''}</td><td>${iv.durationMin}m</td><td>${escapeHtml(iv.companyPreset)}</td><td>${iv.hintsUsed}</td><td><strong>${iv.overallScore}/100</strong></td><td><span class="iv-pill ${iv.verdict === 'Hire' ? 'green' : iv.verdict === 'Borderline' ? 'yellow' : 'red'}">${iv.verdict}</span></td></tr>`).join('')}
            </tbody></table></div>
          </div>
        ` : ''}
      `;
    }

    if (activeInterview.phase === 'evaluate') {
      return `
        <div class="iv-card">
          <div class="iv-card-head">
            <h3>Round Evaluation — Rubric Scoring</h3>
            <span class="iv-pill yellow">Hints used: ${activeInterview.roundHints.reduce((a, b) => a + b, 0)} (penalty: -${Math.min(10, activeInterview.roundHints.reduce((a, b) => a + b, 0) * 2)} pts)</span>
          </div>
          <p class="iv-muted">Score each dimension from 1 (Weak) to 5 (Strong Hire). Final verdict uses exact weighted rubric thresholds.</p>
          <div style="display:grid;gap:12px;margin:14px 0">
            ${(DATA.RUBRIC_DIMENSIONS || []).map((d) => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                <label style="font-size:13.5px;color:var(--text-primary)"><strong>${escapeHtml(d.label)}</strong> <span class="iv-muted">(${Math.round(d.weight * 100)}%)</span></label>
                <input type="range" min="1" max="5" step="0.5" value="${activeInterview.rubricDraft[d.key]}" data-rubric-key="${d.key}" />
                <span class="iv-pill brand" id="ivRubVal-${d.key}">${activeInterview.rubricDraft[d.key]} / 5</span>
              </div>
            `).join('')}
          </div>
          <button class="iv-btn primary" id="ivFinalizeReportBtn">Generate Hire / No-Hire Report</button>
        </div>
      `;
    }

    if (activeInterview.phase === 'report' && activeInterview.finalReport) {
      const rep = activeInterview.finalReport;
      const vCls = rep.verdict === 'Hire' ? 'hire' : rep.verdict === 'Borderline' ? 'borderline' : 'no-hire';
      return `
        <div class="iv-card" style="text-align:center;padding:28px 20px">
          <div class="iv-muted" style="margin-bottom:8px">Sunday AI Interview Report &bull; ${rep.date} &bull; ${rep.durationMin} min</div>
          <div class="iv-verdict ${vCls}">${rep.verdict}</div>
          <div style="font-size:32px;font-weight:700;margin:12px 0;color:var(--text-primary)">${rep.overallScore} / 100</div>
          <div class="iv-badge-row" style="justify-content:center;margin-bottom:16px">
            <span class="iv-pill">Hints Used: ${rep.hintsUsed} (-${rep.hintPenalty} pts)</span>
            <span class="iv-pill purple">Preset: ${escapeHtml(rep.companyPreset)}</span>
          </div>
          <div style="max-width:460px;margin:0 auto 18px;text-align:left">
            ${(DATA.RUBRIC_DIMENSIONS || []).map((d) => {
              const v = rep.rubric[d.key] || 3;
              return `<div class="iv-progress-row"><div class="iv-progress-meta"><strong>${escapeHtml(d.label)}</strong><span>${v} / 5</span></div><div class="iv-progress-track"><div class="iv-progress-fill" style="width:${(v / 5) * 100}%;background:var(--brand)"></div></div></div>`;
            }).join('')}
          </div>
          <button class="iv-btn primary" id="ivExitInterviewBtn">Back to Interview Lobby</button>
        </div>
      `;
    }

    const idx = activeInterview.roundIndex;
    const rp = activeInterview.roundPrompts[idx];
    const stepperHtml = (DATA.INTERVIEW_ROUNDS_META || []).map((m, i) => `
      <div class="iv-step ${i === idx ? 'active' : i < idx ? 'done' : ''}">
        <div style="font-weight:700">R${i + 1}: ${escapeHtml(m.label)}</div>
        <div style="font-size:10.5px;opacity:0.8">${activeInterview.budgets[i]} min</div>
      </div>
    `).join('');

    return `
      <div class="iv-stepper">${stepperHtml}</div>
      <div class="iv-card">
        <div class="iv-card-head">
          <div>
            <h3>Round ${idx + 1}: ${escapeHtml(rp.title)}</h3>
            <span class="iv-muted">Hints used: ${activeInterview.roundHints[idx]}/3</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <span class="iv-timer-chip" id="ivRoundTimer">${formatClock(activeInterview.roundRemainingSec)}</span>
            <button class="iv-btn sm" id="ivHintBtn">Request Hint</button>
            ${rp.linkedProblemId != null ? `<button class="iv-btn sm" data-open-lc="${rp.linkedProblemId}">Open IDE ↗</button>` : ''}
            <button class="iv-btn sm primary" id="ivNextRoundBtn">${idx === 5 ? 'Finish & Evaluate →' : 'Next Round →'}</button>
          </div>
        </div>
        <div class="iv-chat-box" id="ivChatBox">
          ${activeInterview.chat.map((m) => `<div class="iv-msg ${m.role}">${escapeHtml(m.text)}</div>`).join('')}
        </div>
        <form id="ivChatForm" style="display:flex;gap:8px">
          <input class="iv-input" id="ivChatInput" style="flex:1" placeholder="Explain your approach, complexity, or answer..." />
          <button type="submit" class="iv-btn primary">Send</button>
        </form>
      </div>
    `;
  }

  function renderApplePlan() {
    const plan = DATA.APPLE_SDE1_PLAN;
    if (!plan) return `<div class="iv-empty">Apple SDE-1 roadmap data not loaded.</div>`;

    const allItems = plan.schedule.flatMap((d) => d.items);
    const doneCount = allItems.filter((it) => !!state.appleChecklist[it.id]).length;
    const totalPct = allItems.length ? Math.round((doneCount / allItems.length) * 100) : 0;
    const todayDow = new Date().getDay();
    const dayIndexMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 0: 7 };
    const activeDayNum = dayIndexMap[todayDow] || 1;

    const tipsHtml = (plan.experienceTips || [])
      .map((t) => `<li style="margin-bottom:6px;color:var(--text-secondary);font-size:13px;line-height:1.5">${escapeHtml(t)}</li>`)
      .join('');

    const dayCardsHtml = plan.schedule.map((d) => {
      const dDone = d.items.filter((it) => !!state.appleChecklist[it.id]).length;
      const dPct = d.items.length ? Math.round((dDone / d.items.length) * 100) : 0;
      const isToday = d.day === activeDayNum;
      const isSun = d.day === 7;
      return `
        <div class="iv-card" style="margin-bottom:14px;${isToday ? 'border-color:var(--brand);' : isSun ? 'border-color:rgba(179,136,255,0.5);' : ''}">
          <div class="iv-card-head" style="flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="iv-pill ${isToday ? 'brand' : isSun ? 'purple' : ''}">${escapeHtml(d.dayLabel)}${isToday ? ' • Today' : ''}</span>
              <h3>${escapeHtml(d.focus)}</h3>
            </div>
            <span class="iv-pill ${dPct === 100 ? 'green' : 'blue'}">${dDone} / ${d.items.length} (${dPct}%)</span>
          </div>
          <div class="iv-progress-track" style="margin-bottom:12px">
            <div class="iv-progress-fill" style="width:${dPct}%;background:${isSun ? 'var(--purple)' : 'var(--brand)'}"></div>
          </div>
          <div style="display:grid;gap:8px">
            ${d.items.map((it) => {
              const checked = !!state.appleChecklist[it.id];
              return `
                <label style="display:flex;align-items:flex-start;gap:10px;padding:10px 12px;border-radius:var(--radius-sm);border:1px solid ${checked ? 'rgba(44,187,93,0.4)' : 'var(--border-subtle)'};background:${checked ? 'var(--green-soft)' : 'var(--bg-surface-2)'};cursor:pointer">
                  <input type="checkbox" data-apple-check="${escapeHtml(it.id)}" ${checked ? 'checked' : ''} style="margin-top:3px;accent-color:var(--brand)" />
                  <div style="flex:1">
                    <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                      <span class="iv-pill" style="padding:2px 8px;font-size:11px">${escapeHtml(it.topic)}</span>
                      <strong style="font-size:13.5px;color:var(--text-primary);${checked ? 'text-decoration:line-through;opacity:0.8' : ''}">${escapeHtml(it.title)}</strong>
                    </div>
                    <div class="iv-muted" style="margin-top:4px;font-size:12px">${escapeHtml(it.depth)}</div>
                  </div>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="iv-banner" style="border-color:rgba(77,166,255,0.4);background:linear-gradient(135deg, rgba(77,166,255,0.12), rgba(179,136,255,0.08))">
        <div>
          <h3>${escapeHtml(plan.title)}</h3>
          <p>${escapeHtml(plan.subtitle)}</p>
        </div>
        <div class="iv-badge-row">
          <button class="iv-btn sm" data-iv-nav="bank">Practice Questions →</button>
          <button class="iv-btn primary sm" data-iv-nav="interviewer">Start Mock Interview</button>
        </div>
      </div>

      <div class="iv-grid-2">
        <div class="iv-card">
          <div class="iv-card-head">
            <h3>Overall Weekly Progress</h3>
            <button class="iv-btn sm" id="ivAppleResetBtn">Reset Checklist</button>
          </div>
          <div class="iv-kpi-val" style="color:var(--brand);margin-bottom:8px">${doneCount} / ${allItems.length} (${totalPct}%)</div>
          <div class="iv-progress-track" style="height:10px;margin-bottom:10px">
            <div class="iv-progress-fill" style="width:${totalPct}%;background:var(--brand)"></div>
          </div>
          <div class="iv-muted">Tick off each topic as you finish it — progress saves automatically in your browser.</div>
        </div>
        <div class="iv-card">
          <div class="iv-card-head"><h3>1.5 Years Experience Focus (Apple SDE-1)</h3></div>
          <ul style="margin:0;padding-left:18px">${tipsHtml}</ul>
        </div>
      </div>

      ${dayCardsHtml}
    `;
  }

  function renderRevisionQueue() {
    const due = getDueRevisions();
    const allUpcoming = Object.entries(state.revisionQueue).map(([qId, meta]) => {
      const q = getAllQuestions().find((x) => x.id === qId);
      return q ? { q, ...meta } : null;
    }).filter(Boolean).sort((a, b) => a.dueDate.localeCompare(b.dueDate));

    return `
      <div class="iv-card" style="margin-bottom:16px">
        <div class="iv-card-head">
          <h3>Due Today (${due.length})</h3>
          <span class="iv-muted">Spaced Repetition: Wrong → 3d → 7d → 14d → Mastered</span>
        </div>
        ${due.length
          ? due.map((item) => `
            <div class="iv-q-card">
              <div class="iv-badge-row">
                <span class="iv-pill yellow">Interval: ${item.intervalDays}d</span>
                <span class="iv-pill">${escapeHtml(item.q.subtopic)}</span>
              </div>
              <div class="iv-q-prompt"><strong>${escapeHtml(item.q.title)}:</strong> ${escapeHtml(item.q.prompt)}</div>
              <div class="iv-answer-box">${escapeHtml(item.q.answer)}</div>
              <div style="display:flex;gap:8px;margin-top:10px">
                <button class="iv-btn sm success" data-rev-id="${escapeHtml(item.q.id)}" data-rev-ok="1">Remembered (Advance)</button>
                <button class="iv-btn sm danger" data-rev-id="${escapeHtml(item.q.id)}" data-rev-ok="0">Forgot (Reset 3d)</button>
              </div>
            </div>
          `).join('')
          : `<div class="iv-empty">All caught up! No questions due for revision today.</div>`}
      </div>
      <div class="iv-card">
        <div class="iv-card-head"><h3>Upcoming Schedule (${allUpcoming.length})</h3></div>
        ${allUpcoming.length
          ? `<div class="iv-table-wrap"><table class="iv-table"><thead><tr><th>Question</th><th>Topic</th><th>Interval</th><th>Due Date</th></tr></thead><tbody>
              ${allUpcoming.map((x) => `<tr><td>${escapeHtml(x.q.title)}</td><td>${escapeHtml(x.q.subtopic)}</td><td>${x.intervalDays} days</td><td>${x.dueDate}</td></tr>`).join('')}
            </tbody></table></div>`
          : `<p class="iv-muted" style="margin:0">Questions you get wrong in tests automatically enter this 3/7/14-day queue.</p>`}
      </div>
    `;
  }

  // ==================== MAIN RENDER ====================
  function render() {
    const root = document.getElementById('view-interview');
    if (!root) return;

    const dueCount = getDueRevisions().length;
    const tabs = [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'apple', label: 'Apple SDE-1' },
      { id: 'bank', label: 'Question Bank' },
      { id: 'daily', label: 'Daily Test' },
      { id: 'weekly', label: 'Weekly Test (Sat)' },
      { id: 'mock', label: 'Mock Tests' },
      { id: 'interviewer', label: 'AI Interviewer (Sun)' },
      { id: 'revision', label: 'Revision Queue', count: dueCount }
    ];

    let body = '';
    if (activeSubTab === 'dashboard') body = renderDashboard();
    else if (activeSubTab === 'apple') body = renderApplePlan();
    else if (activeSubTab === 'bank') body = renderBank();
    else if (activeSubTab === 'daily') body = renderTestRunner('daily');
    else if (activeSubTab === 'weekly') body = renderTestRunner('weekly');
    else if (activeSubTab === 'mock') body = renderTestRunner('mock');
    else if (activeSubTab === 'interviewer') body = renderInterviewer();
    else if (activeSubTab === 'revision') body = renderRevisionQueue();

    root.innerHTML = `
      <div class="iv-shell">
        <div class="iv-hero-header">
          <div>
            <h1>SDE-1 Interview Prep Hub</h1>
            <p>Mon–Sat daily &amp; weekly drills connected to your Sunday full-length AI Interviewer.</p>
          </div>
          <div class="iv-badge-row">
            <span class="iv-pill brand">Week ${getCurrentWeekMeta().week}</span>
            <span class="iv-pill purple">${escapeHtml(getCurrentLadder().difficulty)} Ladder</span>
          </div>
        </div>
        <div class="iv-subnav">
          ${tabs.map((t) => `
            <button class="iv-tab-btn ${activeSubTab === t.id ? 'active' : ''}" data-iv-tab="${t.id}">
              <span>${t.label}</span>
              ${t.count ? `<span class="iv-tab-count">${t.count}</span>` : ''}
            </button>
          `).join('')}
        </div>
        ${body}
      </div>
    `;

    bindEvents(root);
    const chatBox = document.getElementById('ivChatBox');
    if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;
  }

  function bindEvents(root) {
    root.querySelectorAll('[data-iv-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSubTab = btn.dataset.ivTab;
        render();
      });
    });
    root.querySelectorAll('[data-iv-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSubTab = btn.dataset.ivNav;
        render();
      });
    });
    root.querySelectorAll('[data-open-lc]').forEach((btn) => {
      btn.addEventListener('click', () => bridge().openProblem(Number(btn.dataset.openLc)));
    });
    root.querySelectorAll('[data-start-test]').forEach((btn) => {
      btn.addEventListener('click', () => startGeneratedTest(btn.dataset.startTest));
    });
    root.querySelectorAll('[data-start-weekly-preset]').forEach((btn) => {
      btn.addEventListener('click', () => startGeneratedTest('weekly', btn.dataset.startWeeklyPreset));
    });
    root.querySelectorAll('[data-start-mock]').forEach((btn) => {
      btn.addEventListener('click', () => startGeneratedTest('mock', btn.dataset.startMock));
    });
    root.querySelectorAll('[data-start-iv]').forEach((btn) => {
      btn.addEventListener('click', () => startSundayInterview(Number(btn.dataset.startIv)));
    });

    const quickDaily = root.querySelector('#ivQuickDailyBtn');
    if (quickDaily) quickDaily.addEventListener('click', () => startGeneratedTest('daily'));

    const nextWeek = root.querySelector('#ivNextWeekBtn');
    if (nextWeek) nextWeek.addEventListener('click', () => {
      state.settings.currentWeekIndex += 1;
      saveState();
      toast(`Moved to Week ${getCurrentWeekMeta().week}: ${getCurrentWeekMeta().title}`, 'success');
      render();
    });

    // Bank filters
    const bindSelect = (sel, key) => {
      const el = root.querySelector(sel);
      if (el) el.addEventListener('change', () => { bankFilters[key] = el.value; render(); });
    };
    bindSelect('#ivFilterTopic', 'topic');
    bindSelect('#ivFilterTier', 'tier');
    bindSelect('#ivFilterType', 'type');
    bindSelect('#ivFilterDiff', 'difficulty');
    bindSelect('#ivFilterStatus', 'status');
    const searchEl = root.querySelector('#ivFilterSearch');
    if (searchEl) searchEl.addEventListener('input', (e) => {
      bankFilters.search = e.target.value;
      render();
      const ref = document.getElementById('ivFilterSearch');
      if (ref) { ref.focus(); ref.setSelectionRange(ref.value.length, ref.value.length); }
    });

    const toggleAdd = root.querySelector('#ivToggleAddBtn');
    if (toggleAdd) toggleAdd.addEventListener('click', () => { showAddForm = !showAddForm; render(); });
    const closeAdd = root.querySelector('#ivCloseAddBtn');
    if (closeAdd) closeAdd.addEventListener('click', () => { showAddForm = false; render(); });

    const addForm = root.querySelector('#ivAddQuestionForm');
    if (addForm) addForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.customQuestions.unshift({
        id: `custom-${Date.now()}`,
        topicId: root.querySelector('#ivNewTopic').value,
        subtopic: root.querySelector('#ivNewSubtopic').value.trim(),
        type: root.querySelector('#ivNewType').value,
        difficulty: root.querySelector('#ivNewDiff').value,
        companyTiers: [root.querySelector('#ivNewTier').value],
        title: root.querySelector('#ivNewTitle').value.trim(),
        prompt: root.querySelector('#ivNewPrompt').value.trim(),
        options: [],
        answer: root.querySelector('#ivNewAnswer').value.trim() || 'Review your notes.'
      });
      saveState();
      showAddForm = false;
      toast('Custom question added!', 'success');
      render();
    });

    root.querySelectorAll('[data-cycle-status]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.cycleStatus;
        const cur = state.questionStatus[qId] || 'unsolved';
        const next = cur === 'unsolved' ? 'solved' : cur === 'solved' ? 'revisit' : 'unsolved';
        setQuestionStatus(qId, next);
        render();
      });
    });

    // Test interactions
    root.querySelectorAll('[data-mcq-q]').forEach((el) => {
      el.addEventListener('click', () => {
        if (!activeTest || activeTest.submitted) return;
        activeTest.answers[el.dataset.mcqQ] = Number(el.dataset.mcqOpt);
        render();
      });
    });
    root.querySelectorAll('[data-self-q]').forEach((el) => {
      el.addEventListener('click', () => {
        if (!activeTest || activeTest.submitted) return;
        activeTest.selfMarks[el.dataset.selfQ] = el.dataset.selfVal;
        render();
      });
    });
    const submitBtn = root.querySelector('#ivSubmitTestBtn');
    if (submitBtn) submitBtn.addEventListener('click', submitActiveTest);
    const discardBtn = root.querySelector('#ivDiscardTestBtn');
    if (discardBtn) discardBtn.addEventListener('click', () => { stopTestTimer(); activeTest = null; render(); });
    const closeTestBtn = root.querySelector('#ivCloseTestBtn');
    if (closeTestBtn) closeTestBtn.addEventListener('click', () => { activeTest = null; render(); });

    // AI Interviewer interactions
    const aiModeSel = root.querySelector('#ivAiMode');
    if (aiModeSel) aiModeSel.addEventListener('change', () => {
      state.settings.aiMode = aiModeSel.value;
      saveState();
      render();
    });
    const saveAiBtn = root.querySelector('#ivSaveAiBtn');
    if (saveAiBtn) saveAiBtn.addEventListener('click', () => {
      const ep = root.querySelector('#ivAiEndpoint');
      const md = root.querySelector('#ivAiModel');
      const ky = root.querySelector('#ivAiKey');
      if (ep) state.settings.aiEndpoint = ep.value.trim();
      if (md) state.settings.aiModel = md.value.trim();
      if (ky) state.settings.aiApiKey = ky.value.trim();
      saveState();
      toast('AI Interviewer settings saved.', 'success');
    });
    const hintBtn = root.querySelector('#ivHintBtn');
    if (hintBtn) hintBtn.addEventListener('click', requestInterviewHint);
    const nextRoundBtn = root.querySelector('#ivNextRoundBtn');
    if (nextRoundBtn) nextRoundBtn.addEventListener('click', advanceInterviewRound);
    const chatForm = root.querySelector('#ivChatForm');
    if (chatForm) chatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = root.querySelector('#ivChatInput');
      if (inp && inp.value.trim()) {
        const val = inp.value;
        inp.value = '';
        sendInterviewReply(val);
      }
    });
    root.querySelectorAll('[data-rubric-key]').forEach((inp) => {
      inp.addEventListener('input', () => {
        if (!activeInterview) return;
        activeInterview.rubricDraft[inp.dataset.rubricKey] = Number(inp.value);
        const badge = document.getElementById(`ivRubVal-${inp.dataset.rubricKey}`);
        if (badge) badge.textContent = `${inp.value} / 5`;
      });
    });
    const finBtn = root.querySelector('#ivFinalizeReportBtn');
    if (finBtn) finBtn.addEventListener('click', finalizeInterviewReport);
    const exitIvBtn = root.querySelector('#ivExitInterviewBtn');
    if (exitIvBtn) exitIvBtn.addEventListener('click', () => { activeInterview = null; render(); });

    // Revision queue
    root.querySelectorAll('[data-rev-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qId = btn.dataset.revId;
        const ok = btn.dataset.revOk === '1';
        scheduleRevision(qId, ok);
        saveState();
        toast(ok ? 'Advanced revision interval!' : 'Reset to 3-day revision.', ok ? 'success' : 'warn');
        render();
      });
    });

    // Apple SDE-1 checklist
    root.querySelectorAll('[data-apple-check]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const id = cb.dataset.appleCheck;
        if (cb.checked) state.appleChecklist[id] = true;
        else delete state.appleChecklist[id];
        saveState();
        render();
      });
    });
    const appleReset = root.querySelector('#ivAppleResetBtn');
    if (appleReset) appleReset.addEventListener('click', () => {
      state.appleChecklist = {};
      saveState();
      toast('Apple SDE-1 weekly checklist reset.', 'info');
      render();
    });
  }

  window.INTERVIEW_APP = { render };
})();

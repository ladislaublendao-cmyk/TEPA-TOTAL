/**
 * TEPA Performance Award 2026 ("Light Up") — Local Demo / Rehearsal Adapter
 * Loaded ONLY when Force Demo Mode is enabled, ?demo=1 is active, or inside WP-Admin.
 * Contains generic rehearsal-only sample data (never production quiz questions or answers).
 */
(function (global) {
  'use strict';

  var DEFAULT_QUIZ_ID = '00000000-0000-0000-0000-000000002026';
  var DEFAULT_POLL_ID = '00000000-0000-0000-0000-000000002027';

  var DEFAULT_POLLS = [
    {
      id: DEFAULT_POLL_ID,
      title: 'TEPA 2026: Best of the Best (Rehearsal)',
      voting_headline: 'Which finalist project deserves the Best of the Best?',
      voting_subtitle: 'You have 15 finalist projects · Choose one for Best of the Best',
      poll_type: 'projects',
      is_archived: false,
      created_at: '2026-11-18T09:00:00.000Z',
      updated_at: '2026-11-18T09:00:00.000Z'
    }
  ];

  var DEFAULT_PROJECTS = [
    { id: 1,  poll_id: DEFAULT_POLL_ID, slot_number: 1,  sort_order: 1,  category_name: 'Safety & HSE',                 project_title: 'Zero Harm Smart Field Monitor',        team_name: 'HSE Operations',    is_active: true, is_archived: false },
    { id: 2,  poll_id: DEFAULT_POLL_ID, slot_number: 2,  sort_order: 2,  category_name: 'Operational Excellence',       project_title: 'Offshore Turnaround FastTrack',        team_name: 'Production Ops',    is_active: true, is_archived: false },
    { id: 3,  poll_id: DEFAULT_POLL_ID, slot_number: 3,  sort_order: 3,  category_name: 'Energy Transition',            project_title: 'Solar Microgrid Hybrid Hub',           team_name: 'New Energies',      is_active: true, is_archived: false },
    { id: 4,  poll_id: DEFAULT_POLL_ID, slot_number: 4,  sort_order: 4,  category_name: 'Digital Innovation',           project_title: 'AI Predictive Valve Guardian',         team_name: 'Digital & IT',      is_active: true, is_archived: false },
    { id: 5,  poll_id: DEFAULT_POLL_ID, slot_number: 5,  sort_order: 5,  category_name: 'Environmental Sustainability', project_title: 'Closed-Loop Water Recovery',           team_name: 'Environment Team',  is_active: true, is_archived: false },
    { id: 6,  poll_id: DEFAULT_POLL_ID, slot_number: 6,  sort_order: 6,  category_name: 'Customer Experience',          project_title: 'Bonjour Express Mobile Order',         team_name: 'Retail Marketing',  is_active: true, is_archived: false },
    { id: 7,  poll_id: DEFAULT_POLL_ID, slot_number: 7,  sort_order: 7,  category_name: 'Supply Chain & Logistics',     project_title: 'Fleet Route & Fuel Optimizer',         team_name: 'Logistics Angola',  is_active: true, is_archived: false },
    { id: 8,  poll_id: DEFAULT_POLL_ID, slot_number: 8,  sort_order: 8,  category_name: 'Retail & Service Stations',    project_title: 'Smart Forecourt EV & Solar Ready',     team_name: 'Retail Network',    is_active: true, is_archived: false },
    { id: 9,  poll_id: DEFAULT_POLL_ID, slot_number: 9,  sort_order: 9,  category_name: 'Cost Optimization',            project_title: 'Procurement Consolidation Engine',     team_name: 'Finance & Supply',  is_active: true, is_archived: false },
    { id: 10, poll_id: DEFAULT_POLL_ID, slot_number: 10, sort_order: 10, category_name: 'Talent & Culture',             project_title: 'NextGen Technical Mentorship',         team_name: 'Human Resources',   is_active: true, is_archived: false },
    { id: 11, poll_id: DEFAULT_POLL_ID, slot_number: 11, sort_order: 11, category_name: 'Asset Integrity',              project_title: 'Drone Corrosion Twin Inspection',      team_name: 'Maintenance Eng.',  is_active: true, is_archived: false },
    { id: 12, poll_id: DEFAULT_POLL_ID, slot_number: 12, sort_order: 12, category_name: 'Community Impact',             project_title: 'Luanda Youth STEM Academy',            team_name: 'CSR & Comms',       is_active: true, is_archived: false },
    { id: 13, poll_id: DEFAULT_POLL_ID, slot_number: 13, sort_order: 13, category_name: 'Process Automation',           project_title: 'Automated Permit-to-Work Flow',        team_name: 'Field Digital',     is_active: true, is_archived: false },
    { id: 14, poll_id: DEFAULT_POLL_ID, slot_number: 14, sort_order: 14, category_name: 'Renewable Solutions',          project_title: 'Off-Grid Clean Power Access',          team_name: 'Renewables Unit',   is_active: true, is_archived: false },
    { id: 15, poll_id: DEFAULT_POLL_ID, slot_number: 15, sort_order: 15, category_name: 'Smart Mobility',               project_title: 'Connected Eco-Fleet Telemetry',        team_name: 'Mobility Services', is_active: true, is_archived: false }
  ];

  var DEFAULT_QUIZZES = [
    {
      id: DEFAULT_QUIZ_ID,
      title: 'TEPA Rehearsal Quiz (Demo)',
      subtitle: 'Local rehearsal quiz to test mobile flow, timer, and prize desk verification.',
      min_score: 2,
      voucher_enabled: true,
      voucher_title: 'Sample Event Voucher',
      max_vouchers: 10,
      questions_per_page: 2,
      is_archived: false,
      created_at: '2026-11-18T09:00:00.000Z',
      updated_at: '2026-11-23T09:00:00.000Z'
    }
  ];

  // Generic rehearsal-only placeholder questions (never production answer keys)
  var DEFAULT_QUESTIONS = [
    { id: 1, quiz_id: DEFAULT_QUIZ_ID, question_number: 1, sort_order: 1, question_text: 'Sample Rehearsal Q1: Which option tests multiple-choice selection in Demo mode?', question_type: 'multiple_choice', options: ['Sample Option A', 'Sample Option B', 'Sample Option C', 'Sample Option D'], correct_answer: true, correct_option: 0, is_active: true, is_archived: false },
    { id: 2, quiz_id: DEFAULT_QUIZ_ID, question_number: 2, sort_order: 2, question_text: 'Sample Rehearsal Q2: Is this rehearsal session running locally in your browser?', question_type: 'yes_no', options: [], correct_answer: true, correct_option: 0, is_active: true, is_archived: false },
    { id: 3, quiz_id: DEFAULT_QUIZ_ID, question_number: 3, sort_order: 3, question_text: 'Sample Rehearsal Q3: Select the second choice to test multi-page progression.', question_type: 'multiple_choice', options: ['First Choice', 'Second Choice', 'Third Choice'], correct_answer: true, correct_option: 1, is_active: true, is_archived: false },
    { id: 4, quiz_id: DEFAULT_QUIZ_ID, question_number: 4, sort_order: 4, question_text: 'Sample Rehearsal Q4: Should Force Demo Mode be turned OFF before going live?', question_type: 'yes_no', options: [], correct_answer: true, correct_option: 0, is_active: true, is_archived: false }
  ];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function buildSeededDemoState(withSampleActivity) {
    var sampleVotes = [];
    if (withSampleActivity !== false) {
      var distribution = [6, 9, 14, 18, 7, 11, 5, 8, 4, 6, 9, 12, 7, 5, 8];
      var idx = 1;
      for (var p = 0; p < distribution.length; p++) {
        for (var k = 0; k < distribution[p]; k++) {
          sampleVotes.push({
            id: 'seed-v-' + idx,
            poll_id: DEFAULT_POLL_ID,
            epoch: 1,
            project_id: p + 1,
            device_id: 'seed-device-' + idx,
            vote_code: 'VOTE-S' + String(idx).padStart(5, '0'),
            created_at: new Date(Date.now() - (200 - idx) * 1000).toISOString()
          });
          idx++;
        }
      }
    }

    var sampleQuiz = [];
    if (withSampleActivity !== false) {
      var demoWinners = [
        'Beatriz Domingos',
        'Carlos Manuel Silva',
        'Mateus Kiala',
        'Sofia Mendes'
      ];
      for (var i = 0; i < demoWinners.length; i++) {
        sampleQuiz.push({
          id: 'seed-q-' + (i + 1),
          full_name: demoWinners[i],
          device_id: 'seed-qdev-' + (i + 1),
          answers: { '1': 0, '2': true, '3': 1, '4': true },
          score: 4,
          total_questions: 4,
          passed_criteria: true,
          is_voucher_winner: true,
          winner_rank: i + 1,
          unique_code: 'TEPA-DEMO0' + (i + 1),
          voucher_claimed: i === 0,
          created_at: new Date(Date.now() - (300 - i * 10) * 1000).toISOString()
        });
      }
    }

    return {
      settings: {
        id: 1,
        event_title: 'TEPA Performance Award 2026',
        active_quiz_id: DEFAULT_QUIZ_ID,
        active_poll_id: DEFAULT_POLL_ID,
        voting_headline: 'Which finalist project deserves the Best of the Best?',
        voting_subtitle: 'You have 15 finalist projects · Choose one for Best of the Best',
        quiz_open: true,
        voting_open: true,
        voting_ends_at: null,
        voting_timer_seconds: null,
        quiz_page_enabled: true,
        vote_page_enabled: true,
        live_page_enabled: true,
        live_quiz_qr_enabled: true,
        live_vote_qr_enabled: true,
        live_voting_enabled: true,
        live_winner_enabled: true,
        reveal_winner: false,
        reveal_quiz_winners: false,
        stage_mode: 'live_voting',
        live_theme: 'light',
        live_chart_type: 'horizontal',
        live_vertical_scope: 'top5',
        live_sort_mode: 'votes',
        live_show_qr: true,
        live_hide_results: false,
        min_quiz_score: 2,
        max_vouchers: 10,
        quiz_epoch: 1,
        vote_epoch: 1,
        updated_at: new Date().toISOString()
      },
      quizzes: clone(DEFAULT_QUIZZES),
      polls: clone(DEFAULT_POLLS),
      projects: clone(DEFAULT_PROJECTS),
      questions: clone(DEFAULT_QUESTIONS),
      quiz_submissions: sampleQuiz,
      votes: sampleVotes
    };
  }

  function ensureDemoMigrated(state) {
    if (!state.settings) state.settings = {};
    if (!state.settings.active_quiz_id) state.settings.active_quiz_id = DEFAULT_QUIZ_ID;
    if (!state.settings.active_poll_id) state.settings.active_poll_id = DEFAULT_POLL_ID;
    if (!state.settings.voting_headline) state.settings.voting_headline = 'Which finalist project deserves the Best of the Best?';
    if (!state.settings.voting_subtitle) state.settings.voting_subtitle = 'You have 15 finalist projects · Choose one for Best of the Best';
    if (state.settings.reveal_quiz_winners == null) state.settings.reveal_quiz_winners = false;
    if (!state.settings.live_theme) state.settings.live_theme = 'light';
    if (!state.settings.live_chart_type) state.settings.live_chart_type = 'horizontal';
    if (!state.settings.live_vertical_scope) state.settings.live_vertical_scope = 'top5';
    if (!state.settings.live_sort_mode) state.settings.live_sort_mode = 'votes';
    if (state.settings.live_show_qr == null) state.settings.live_show_qr = true;
    if (state.settings.live_hide_results == null) state.settings.live_hide_results = false;
    if (state.settings.quiz_page_enabled == null) state.settings.quiz_page_enabled = true;
    if (state.settings.vote_page_enabled == null) state.settings.vote_page_enabled = true;
    if (state.settings.live_page_enabled == null) state.settings.live_page_enabled = true;
    if (state.settings.live_quiz_qr_enabled == null) state.settings.live_quiz_qr_enabled = true;
    if (state.settings.live_vote_qr_enabled == null) state.settings.live_vote_qr_enabled = true;
    if (state.settings.live_voting_enabled == null) state.settings.live_voting_enabled = true;
    if (state.settings.live_winner_enabled == null) state.settings.live_winner_enabled = true;
    if (state.settings.voting_ends_at === undefined) state.settings.voting_ends_at = null;
    if (state.settings.voting_timer_seconds === undefined) state.settings.voting_timer_seconds = null;
    if (!Array.isArray(state.quizzes) || !state.quizzes.length) {
      state.quizzes = clone(DEFAULT_QUIZZES);
    }
    if (!Array.isArray(state.polls) || !state.polls.length) {
      state.polls = clone(DEFAULT_POLLS);
    }
    if (Array.isArray(state.projects)) {
      state.projects.forEach(function (p, i) {
        if (!p.poll_id) p.poll_id = state.settings.active_poll_id || DEFAULT_POLL_ID;
        if (p.sort_order == null) p.sort_order = p.slot_number || (i + 1);
        if (p.is_archived == null) p.is_archived = false;
      });
    }
    if (!Array.isArray(state.questions) || !state.questions.length) {
      state.questions = clone(DEFAULT_QUESTIONS);
    } else {
      state.questions.forEach(function (q, i) {
        if (!q.quiz_id) q.quiz_id = state.settings.active_quiz_id || DEFAULT_QUIZ_ID;
        if (!q.question_type) q.question_type = 'yes_no';
        if (!Array.isArray(q.options)) q.options = [];
        if (q.correct_option == null) q.correct_option = 0;
        if (q.sort_order == null) q.sort_order = q.question_number || (i + 1);
        if (q.is_archived == null) q.is_archived = false;
      });
    }
    if (!Array.isArray(state.quiz_submissions)) state.quiz_submissions = [];
    if (!Array.isArray(state.votes)) state.votes = [];
    return state;
  }

  function loadDemoState(ctx) {
    try {
      var raw = global.localStorage.getItem(ctx.STORAGE_STATE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && parsed.projects && parsed.settings) {
          return ensureDemoMigrated(parsed);
        }
      }
    } catch (e) {}
    var seeded = buildSeededDemoState(true);
    saveDemoState(ctx, seeded, false);
    return seeded;
  }

  function saveDemoState(ctx, state, broadcast) {
    state.settings.updated_at = new Date().toISOString();
    try {
      global.localStorage.setItem(ctx.STORAGE_STATE_KEY, JSON.stringify(state));
    } catch (e) {}
    if (broadcast !== false) {
      ctx.notifyLocalAndTabs('demo_update', { ts: Date.now() });
    }
  }

  function computeVoteRankings(projectsList, totalVotes) {
    var list = projectsList.slice();
    list.forEach(function (p) {
      var v = Number(p.votes || 0);
      p.vote_pct = totalVotes > 0 ? Math.round((v / totalVotes) * 100) : 0;
    });
    list.forEach(function (p) {
      var v = Number(p.votes || 0);
      var higherCount = 0;
      for (var i = 0; i < list.length; i++) {
        if (Number(list[i].votes || 0) > v) higherCount++;
      }
      p.rank = higherCount + 1;
    });
    return list;
  }

  function buildWinnerSummary(rankedProjects, totalVotes) {
    var maxVotes = rankedProjects.length ? Number(rankedProjects[0].votes || 0) : 0;
    var hasWinner = totalVotes > 0 && maxVotes > 0;
    var tiedLeaders = hasWinner
      ? rankedProjects.filter(function (p) { return Number(p.votes || 0) === maxVotes; })
      : [];
    var runnersUp = hasWinner
      ? rankedProjects.filter(function (p) { return Number(p.votes || 0) < maxVotes; }).slice(0, 3)
      : [];
    return {
      has_winner: hasWinner,
      is_tie: hasWinner && tiedLeaders.length > 1,
      tied_count: tiedLeaders.length,
      max_votes: maxVotes,
      total_votes: totalVotes,
      leader: tiedLeaders.length ? tiedLeaders[0] : null,
      tied_leaders: tiedLeaders,
      runners_up: runnersUp
    };
  }

  function computeDemoDashboard(state) {
    var activePoll = (state.polls || []).find(function (pl) {
      return !pl.is_archived && pl.id === state.settings.active_poll_id;
    }) || (state.polls || []).find(function (pl) { return !pl.is_archived; }) || null;
    var activePollId = activePoll ? activePoll.id : state.settings.active_poll_id;
    var curVoteEpoch = Number(state.settings.vote_epoch || 1);

    var counts = {};
    for (var i = 0; i < state.votes.length; i++) {
      var vRow = state.votes[i];
      if ((Number(vRow.epoch || 1)) !== curVoteEpoch) continue;
      var pid = vRow.project_id;
      counts[pid] = (counts[pid] || 0) + 1;
    }

    var projectsWithVotes = state.projects
      .filter(function (p) {
        return p.is_active !== false && !p.is_archived && (!activePollId || p.poll_id === activePollId);
      })
      .sort(function (a, b) {
        return (a.sort_order || a.slot_number) - (b.sort_order || b.slot_number) || a.slot_number - b.slot_number;
      })
      .map(function (p) {
        return {
          id: p.id,
          poll_id: p.poll_id || activePollId,
          slot_number: p.slot_number,
          sort_order: p.sort_order || p.slot_number,
          category_name: p.category_name,
          project_title: p.project_title,
          team_name: p.team_name,
          is_active: p.is_active,
          votes: counts[p.id] || 0
        };
      });

    var activeVotesTotal = projectsWithVotes.reduce(function (acc, p) {
      return acc + (Number(p.votes) || 0);
    }, 0);

    computeVoteRankings(projectsWithVotes, activeVotesTotal);

    var rankedProjects = projectsWithVotes.slice().sort(function (a, b) {
      if ((b.votes || 0) !== (a.votes || 0)) return (b.votes || 0) - (a.votes || 0);
      return (a.sort_order || a.slot_number) - (b.sort_order || b.slot_number);
    });

    var winnerSummary = buildWinnerSummary(rankedProjects, activeVotesTotal);

    var activeQuiz = (state.quizzes || []).find(function (q) {
      return !q.is_archived && q.id === state.settings.active_quiz_id;
    }) || (state.quizzes || []).find(function (q) { return !q.is_archived; }) || null;

    var allWinners = state.quiz_submissions
      .filter(function (s) { return s.is_voucher_winner; })
      .sort(function (a, b) { return (a.winner_rank || 999) - (b.winner_rank || 999); });

    var revealQuizWinners = Boolean(state.settings.reveal_quiz_winners);
    var winners = revealQuizWinners
      ? allWinners.map(function (s) {
          return {
            winner_rank: s.winner_rank,
            display_name: s.full_name,
            code_suffix: String(s.unique_code || '').slice(-4),
            created_at: s.created_at
          };
        })
      : [];

    var nowMs = Date.now();
    var endsMs = state.settings.voting_ends_at ? Date.parse(state.settings.voting_ends_at) : NaN;
    var votingExpired = Number.isFinite(endsMs) && nowMs >= endsMs;
    var votingEffectivelyOpen = Boolean(state.settings.voting_open) && !votingExpired;

    return {
      server_now: new Date(nowMs).toISOString(),
      voting_expired: votingExpired,
      voting_effectively_open: votingEffectivelyOpen,
      settings: clone(state.settings),
      active_quiz: activeQuiz ? clone(activeQuiz) : null,
      active_poll: activePoll ? clone(activePoll) : null,
      projects_with_votes: projectsWithVotes,
      ranked_projects: rankedProjects,
      total_votes: activeVotesTotal,
      winner_summary: winnerSummary,
      quiz_stats: {
        total_participants: state.quiz_submissions.length,
        vouchers_awarded: allWinners.length,
        max_vouchers: (activeQuiz && activeQuiz.max_vouchers) || state.settings.max_vouchers || 10,
        reveal_quiz_winners: revealQuizWinners,
        winners: winners
      }
    };
  }

  function sanitizeOptions(rawOpts) {
    if (!Array.isArray(rawOpts)) return [];
    return rawOpts
      .map(function (o) { return String(o == null ? '' : o).trim(); })
      .filter(Boolean);
  }

  var TepaDemoAdapter = {
    getPublicQuestions: function (ctx) {
      var state = loadDemoState(ctx);
      var activeQid = state.settings.active_quiz_id;
      return state.questions
        .filter(function (q) {
          return q.is_active !== false && !q.is_archived && (!activeQid || q.quiz_id === activeQid);
        })
        .sort(function (a, b) {
          return (a.sort_order || a.question_number) - (b.sort_order || b.question_number) || a.question_number - b.question_number;
        })
        .map(function (q) {
          return {
            id: q.id,
            question_number: q.question_number,
            question_text: q.question_text,
            is_active: q.is_active,
            quiz_id: q.quiz_id,
            question_type: q.question_type || 'yes_no',
            options: Array.isArray(q.options) ? clone(q.options) : [],
            sort_order: q.sort_order || q.question_number
          };
        });
    },

    getDashboardState: function (ctx) {
      return computeDemoDashboard(loadDemoState(ctx));
    },

    submitQuizAttempt: function (ctx, cleanName, cleanEmail, privacyConsent, deviceId, answersMap) {
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (privacyConsent !== true) {
        return { ok: false, error: 'Please accept the privacy notice to continue.' };
      }

      var state = loadDemoState(ctx);
      var activeQid = state.settings.active_quiz_id;
      var activeQuiz = (state.quizzes || []).find(function (qz) { return !qz.is_archived && qz.id === activeQid; }) || null;
      var voucherTitle = (activeQuiz && activeQuiz.voucher_title) || 'Sample Event Voucher';
      var existing = state.quiz_submissions.find(function (s) { return s.device_id === deviceId; });
      if (existing) {
        return {
          ok: true,
          already_submitted: true,
          epoch: existing.epoch || state.settings.quiz_epoch || 1,
          full_name: existing.full_name,
          email: existing.email || cleanEmail || '',
          unique_code: existing.unique_code,
          voucher_title: voucherTitle,
          created_at: existing.created_at
        };
      }

      if (!state.settings.quiz_open) {
        return { ok: false, error: 'The Welcome Quiz is currently closed.' };
      }

      var activeQs = state.questions
        .filter(function (q) {
          return q.is_active !== false && !q.is_archived && (!activeQid || q.quiz_id === activeQid);
        })
        .sort(function (a, b) {
          return (a.sort_order || a.question_number) - (b.sort_order || b.question_number);
        });

      if (!activeQs.length) {
        return { ok: false, error: 'No active quiz questions found.' };
      }

      var score = 0;
      var missing = 0;
      for (var i = 0; i < activeQs.length; i++) {
        var q = activeQs[i];
        var ans = answersMap && answersMap[String(q.id)] !== undefined
          ? answersMap[String(q.id)]
          : (answersMap ? answersMap[String(q.question_number)] : undefined);
        if (q.question_type === 'multiple_choice') {
          var optCount = Math.max(1, Array.isArray(q.options) ? q.options.length : 0);
          if (ans !== undefined && ans !== null && String(ans) !== '' && /^\d+$/.test(String(ans))) {
            var optIdx = Number(ans);
            if (optIdx >= 0 && optIdx < optCount) {
              if (optIdx === Number(q.correct_option || 0)) score++;
            } else {
              missing++;
            }
          } else {
            missing++;
          }
        } else {
          if (typeof ans === 'boolean') {
            if (ans === q.correct_answer) score++;
          } else {
            missing++;
          }
        }
      }

      if (missing > 0) {
        return { ok: false, error: 'Please answer all quiz questions before submitting.' };
      }

      var minScoreCfg = (activeQuiz && activeQuiz.min_score) || state.settings.min_quiz_score || 2;
      var threshold = Math.min(minScoreCfg, activeQs.length);
      var passed = score >= threshold;
      var voucherEnabled = activeQuiz ? activeQuiz.voucher_enabled !== false : true;
      var currentWinners = state.quiz_submissions.filter(function (s) { return s.is_voucher_winner; }).length;
      var maxVouchers = (activeQuiz && activeQuiz.max_vouchers) || state.settings.max_vouchers || 10;
      var isWinner = passed && voucherEnabled && currentWinners < maxVouchers;
      var rank = isWinner ? currentWinners + 1 : null;
      var code;
      do {
        code = ctx.randomCode('TEPA', 6);
      } while (state.quiz_submissions.some(function (s) { return s.unique_code === code; }));

      var record = {
        id: ctx.generateUuidLike(),
        epoch: state.settings.quiz_epoch || 1,
        full_name: cleanName,
        email: cleanEmail,
        device_id: deviceId,
        answers: answersMap || {},
        score: score,
        total_questions: activeQs.length,
        passed_criteria: passed,
        is_voucher_winner: isWinner,
        winner_rank: rank,
        unique_code: code,
        voucher_title: voucherTitle,
        voucher_claimed: false,
        privacy_consent_at: new Date().toISOString(),
        created_at: new Date().toISOString()
      };

      state.quiz_submissions.push(record);
      saveDemoState(ctx, state, true);

      var result = {
        ok: true,
        already_submitted: false,
        epoch: record.epoch,
        full_name: record.full_name,
        email: record.email,
        unique_code: record.unique_code,
        voucher_title: record.voucher_title,
        created_at: record.created_at
      };
      try {
        global.localStorage.setItem(ctx.QUIZ_CACHE_KEY, JSON.stringify(Object.assign({ device_id: deviceId }, result)));
      } catch (e) {}
      return result;
    },

    submitProjectVote: function (ctx, pid, voterName, deviceId) {
      var state = loadDemoState(ctx);
      var activePollId = state.settings.active_poll_id || DEFAULT_POLL_ID;
      var curEpoch = Number(state.settings.vote_epoch || 1);
      var existing = state.votes.find(function (v) {
        if (v.device_id !== deviceId || Number(v.epoch || 1) !== curEpoch) return false;
        if (v.poll_id) return v.poll_id === activePollId;
        var vp = state.projects.find(function (pr) { return pr.id === v.project_id; });
        return !vp || !vp.poll_id || vp.poll_id === activePollId;
      });
      if (existing) {
        return Object.assign({ ok: true, already_voted: true, poll_id: activePollId, epoch: curEpoch }, existing);
      }
      if (!state.settings.voting_open) {
        return { ok: false, error: 'Voting is currently closed.' };
      }
      if (state.settings.voting_ends_at && Date.now() >= Date.parse(state.settings.voting_ends_at)) {
        return { ok: false, code: 'voting_expired', error: 'Voting time has ended.' };
      }
      var project = state.projects.find(function (p) {
        return p.id === pid && p.is_active !== false && !p.is_archived && (!activePollId || p.poll_id === activePollId);
      });
      if (!project) {
        return { ok: false, error: 'Selected project or option was not found.' };
      }

      var voteCode;
      do {
        voteCode = ctx.randomCode('VOTE', 6);
      } while (state.votes.some(function (v) { return v.vote_code === voteCode; }));

      var voteRecord = {
        id: ctx.generateUuidLike(),
        poll_id: activePollId,
        epoch: curEpoch,
        project_id: pid,
        device_id: deviceId,
        voter_name: voterName || null,
        vote_code: voteCode,
        created_at: new Date().toISOString()
      };

      state.votes.push(voteRecord);
      saveDemoState(ctx, state, true);

      var out = Object.assign({ ok: true, already_voted: false }, voteRecord);
      try {
        global.localStorage.setItem(ctx.VOTE_CACHE_KEY, JSON.stringify(out));
      } catch (e) {}
      return out;
    },

    adminAction: function (ctx, action, payload) {
      payload = payload || {};

      if (action === 'simulate_votes') {
        var count = Math.max(1, Math.min(30, Number(payload.count || 5)));
        var stSim = loadDemoState(ctx);
        var activeSimPollId = stSim.settings.active_poll_id || DEFAULT_POLL_ID;
        var simEpoch = Number(stSim.settings.vote_epoch || 1);
        var activePrj = stSim.projects.filter(function (p) {
          return p.is_active !== false && !p.is_archived && (!activeSimPollId || p.poll_id === activeSimPollId);
        });
        if (!activePrj.length) return { ok: false, error: 'No active options or projects.' };
        for (var j = 0; j < count; j++) {
          var chosen = activePrj[Math.floor(Math.random() * activePrj.length)];
          stSim.votes.push({
            id: ctx.generateUuidLike(),
            poll_id: chosen.poll_id || activeSimPollId,
            epoch: simEpoch,
            project_id: chosen.id,
            device_id: 'sim-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8),
            voter_name: null,
            vote_code: ctx.randomCode('VOTE', 6),
            created_at: new Date().toISOString()
          });
        }
        saveDemoState(ctx, stSim, true);
        return { ok: true, added: count };
      }

      if (action === 'save_projects_bulk') {
        var projItems = Array.isArray(payload.items) ? payload.items : [];
        if (!projItems.length) return { ok: true, count: 0 };
        var stPBulk = loadDemoState(ctx);
        projItems.forEach(function (it) {
          var pMatch = stPBulk.projects.find(function (p) { return p.id === Number(it.id); });
          if (pMatch) {
            if (it.category_name !== undefined) pMatch.category_name = String(it.category_name).trim();
            if (it.project_title !== undefined) pMatch.project_title = String(it.project_title).trim() || pMatch.project_title;
            if (it.team_name !== undefined) pMatch.team_name = String(it.team_name).trim();
            if (it.sort_order !== undefined) pMatch.sort_order = Number(it.sort_order) || pMatch.sort_order;
            if (it.is_active !== undefined) pMatch.is_active = Boolean(it.is_active);
          }
        });
        saveDemoState(ctx, stPBulk, true);
        return { ok: true, count: projItems.length };
      }

      if (action === 'save_questions_bulk') {
        var qItems = Array.isArray(payload.items) ? payload.items : [];
        if (!qItems.length) return { ok: true, count: 0 };
        var stQBulk = loadDemoState(ctx);
        var updatedQ = [];
        for (var bi = 0; bi < qItems.length; bi++) {
          var qIt = qItems[bi];
          var qMatch = stQBulk.questions.find(function (q) { return q.id === Number(qIt.id); });
          if (!qMatch) continue;
          var effType = qIt.question_type !== undefined
            ? (qIt.question_type === 'multiple_choice' ? 'multiple_choice' : 'yes_no')
            : (qMatch.question_type || 'yes_no');
          var effOpts = Array.isArray(qIt.options) ? sanitizeOptions(qIt.options) : (qMatch.options || []);
          if (effType === 'multiple_choice' && (effOpts.length < 2 || effOpts.length > 4)) {
            return { ok: false, error: 'Multiple choice questions must have between 2 and 4 options.' };
          }
          var effCorrOpt = effType === 'multiple_choice'
            ? Math.max(0, Math.min(effOpts.length - 1, Number(qIt.correct_option !== undefined ? qIt.correct_option : (qMatch.correct_option || 0)) || 0))
            : Number(qIt.correct_option !== undefined ? qIt.correct_option : (qMatch.correct_option || 0));
          updatedQ.push({
            target: qMatch,
            question_text: qIt.question_text !== undefined ? (String(qIt.question_text).trim() || qMatch.question_text) : qMatch.question_text,
            question_type: effType,
            options: effOpts,
            correct_answer: qIt.correct_answer !== undefined ? Boolean(qIt.correct_answer) : qMatch.correct_answer,
            correct_option: effCorrOpt,
            sort_order: qIt.sort_order !== undefined ? (Number(qIt.sort_order) || qMatch.sort_order) : qMatch.sort_order,
            is_active: qIt.is_active !== undefined ? Boolean(qIt.is_active) : qMatch.is_active
          });
        }
        updatedQ.forEach(function (u) {
          u.target.question_text = u.question_text;
          u.target.question_type = u.question_type;
          u.target.options = u.options;
          u.target.correct_answer = u.correct_answer;
          u.target.correct_option = u.correct_option;
          u.target.sort_order = u.sort_order;
          u.target.is_active = u.is_active;
        });
        saveDemoState(ctx, stQBulk, true);
        return { ok: true, count: updatedQ.length };
      }

      var state = loadDemoState(ctx);
      if (action === 'get_admin_data') {
        var curEpoch = Number(state.settings.vote_epoch || 1);
        var voteCounts = {};
        state.votes.forEach(function (v) {
          if (Number(v.epoch || 1) === curEpoch) {
            voteCounts[v.project_id] = (voteCounts[v.project_id] || 0) + 1;
          }
        });
        var activePoll = (state.polls || []).find(function (pl) {
          return !pl.is_archived && pl.id === state.settings.active_poll_id;
        }) || (state.polls || []).find(function (pl) { return !pl.is_archived; }) || null;
        var activePollId = activePoll ? activePoll.id : state.settings.active_poll_id;

        var adminProjects = clone((state.projects || []).filter(function (p) { return !p.is_archived; }))
          .sort(function (a, b) {
            return (a.sort_order || a.slot_number) - (b.sort_order || b.slot_number) || a.slot_number - b.slot_number;
          })
          .map(function (p) {
            p.votes = voteCounts[p.id] || 0;
            p.vote_pct = 0;
            p.rank = null;
            return p;
          });

        var pollProjs = adminProjects.filter(function (p) { return !activePollId || p.poll_id === activePollId; });
        var activePollProjs = pollProjs.filter(function (p) { return p.is_active !== false; });
        var totalVotes = activePollProjs.reduce(function (acc, p) { return acc + (Number(p.votes) || 0); }, 0);
        computeVoteRankings(activePollProjs, totalVotes);

        var rankedAdmin = activePollProjs.slice().sort(function (a, b) {
          if ((b.votes || 0) !== (a.votes || 0)) return (b.votes || 0) - (a.votes || 0);
          return (a.sort_order || a.slot_number) - (b.sort_order || b.slot_number);
        });
        var winSum = buildWinnerSummary(rankedAdmin, totalVotes);

        var activeQuiz = (state.quizzes || []).find(function (qz) {
          return !qz.is_archived && qz.id === state.settings.active_quiz_id;
        }) || (state.quizzes || []).find(function (qz) { return !qz.is_archived; }) || null;

        var subs = clone(state.quiz_submissions).sort(function (a, b) {
          if (a.is_voucher_winner !== b.is_voucher_winner) return a.is_voucher_winner ? -1 : 1;
          return (a.winner_rank || 9999) - (b.winner_rank || 9999);
        });
        var voucherWinners = subs.filter(function (x) { return x.is_voucher_winner; });
        var redeemedCnt = voucherWinners.filter(function (x) { return x.voucher_claimed; }).length;
        var passedCnt = subs.filter(function (x) { return x.passed_criteria; }).length;
        var maxV = Number((activeQuiz && activeQuiz.max_vouchers) || state.settings.max_vouchers || 10);
        var activeQuizQsCnt = (state.questions || []).filter(function (q) {
          return !q.is_archived && q.is_active !== false && (!activeQuiz || !q.quiz_id || q.quiz_id === activeQuiz.id);
        }).length;
        var activeQuizMinScore = Number((activeQuiz && activeQuiz.min_score) || state.settings.min_quiz_score || 1);

        var nowMsAdmin = Date.now();
        var endsMsAdmin = state.settings.voting_ends_at ? Date.parse(state.settings.voting_ends_at) : NaN;
        var votingNotExpired = !Number.isFinite(endsMsAdmin) || nowMsAdmin < endsMsAdmin;

        return {
          ok: true,
          server_now: new Date(nowMsAdmin).toISOString(),
          settings: clone(state.settings),
          quizzes: clone((state.quizzes || []).filter(function (qz) { return !qz.is_archived; })),
          polls: clone((state.polls || []).filter(function (pl) { return !pl.is_archived; })),
          submissions: subs,
          questions: clone((state.questions || []).filter(function (q) { return !q.is_archived; }))
            .sort(function (a, b) {
              return (a.sort_order || a.question_number) - (b.sort_order || b.question_number) || a.question_number - b.question_number;
            }),
          projects: adminProjects,
          kpis: {
            total_votes: totalVotes,
            active_project_count: activePollProjs.length,
            poll_project_count: pollProjs.length,
            leader: winSum.leader,
            is_tie: winSum.is_tie,
            tied_count: winSum.tied_count,
            tied_leaders: winSum.tied_leaders,
            leader_pct: winSum.leader ? Number(winSum.leader.vote_pct || 0) : 0,
            quiz_participants: subs.length,
            passed_count: passedCnt,
            voucher_winners_count: voucherWinners.length,
            redeemed_count: redeemedCnt,
            max_vouchers: maxV,
            voucher_pct: maxV > 0 ? Math.min(100, Math.round((voucherWinners.length / maxV) * 100)) : 0
          },
          audit: {
            active_quiz_questions_count: activeQuizQsCnt,
            min_score_valid: activeQuizQsCnt > 0 && activeQuizMinScore <= activeQuizQsCnt,
            active_projects_ready: activePollProjs.length >= 2,
            gates_open: Boolean(state.settings.quiz_open && state.settings.voting_open && votingNotExpired)
          }
        };
      }

      if (action === 'update_settings') {
        [
          'event_title', 'voting_headline', 'voting_subtitle',
          'quiz_open', 'voting_open',
          'quiz_page_enabled', 'vote_page_enabled', 'live_page_enabled',
          'live_quiz_qr_enabled', 'live_vote_qr_enabled', 'live_voting_enabled', 'live_winner_enabled',
          'reveal_winner', 'reveal_quiz_winners',
          'stage_mode', 'live_theme', 'live_chart_type', 'live_vertical_scope',
          'live_sort_mode', 'live_show_qr', 'live_hide_results',
          'min_quiz_score', 'max_vouchers'
        ].forEach(function (k) {
          if (payload[k] !== undefined && payload[k] !== null) {
            state.settings[k] = payload[k];
          }
        });
        if (payload.reveal_quiz_winners === true) {
          state.settings.stage_mode = 'quiz_qr';
          state.settings.reveal_winner = false;
        } else if (payload.stage_mode !== undefined && payload.reveal_winner === undefined) {
          state.settings.reveal_winner = state.settings.stage_mode === 'winner_reveal';
        }
        if (payload.live_vertical_scope !== undefined && payload.live_chart_type === undefined) {
          state.settings.live_chart_type = 'vertical';
        }
        state.settings.min_quiz_score = Math.max(1, Number(state.settings.min_quiz_score) || 1);
        state.settings.max_vouchers = Math.max(1, Number(state.settings.max_vouchers) || 1);

        var timerAct = String(payload.voting_timer_action || '').trim().toLowerCase();
        var nowMsUpd = Date.now();
        if (timerAct === 'start') {
          var timerSecs = Math.max(10, Math.min(86400, Math.round(Number(payload.voting_timer_seconds) || 300)));
          state.settings.voting_ends_at = new Date(nowMsUpd + timerSecs * 1000).toISOString();
          state.settings.voting_timer_seconds = timerSecs;
          if (payload.voting_open === undefined) {
            state.settings.voting_open = true;
          }
        } else if (timerAct === 'extend') {
          var addSecs = Math.max(10, Math.min(3600, Math.round(Number(payload.add_seconds) || 60)));
          var baseMs = state.settings.voting_ends_at ? Math.max(nowMsUpd, Date.parse(state.settings.voting_ends_at) || nowMsUpd) : nowMsUpd;
          state.settings.voting_ends_at = new Date(baseMs + addSecs * 1000).toISOString();
          state.settings.voting_timer_seconds = Math.min(86400, (Number(state.settings.voting_timer_seconds) || 0) + addSecs);
          state.settings.voting_open = true;
        } else if (timerAct === 'stop') {
          state.settings.voting_ends_at = new Date(nowMsUpd).toISOString();
          state.settings.voting_open = false;
        } else if (timerAct === 'clear') {
          state.settings.voting_ends_at = null;
          state.settings.voting_timer_seconds = null;
        } else if (payload.voting_open === true && state.settings.voting_ends_at) {
          var prevEndsMs = Date.parse(state.settings.voting_ends_at);
          if (Number.isFinite(prevEndsMs) && prevEndsMs <= nowMsUpd) {
            state.settings.voting_ends_at = null;
            state.settings.voting_timer_seconds = null;
          }
        }

        if (state.settings.active_quiz_id && (payload.min_quiz_score !== undefined || payload.max_vouchers !== undefined)) {
          var actQz = (state.quizzes || []).find(function (qz) { return qz.id === state.settings.active_quiz_id && !qz.is_archived; });
          if (actQz) {
            if (payload.min_quiz_score !== undefined) actQz.min_score = state.settings.min_quiz_score;
            if (payload.max_vouchers !== undefined) actQz.max_vouchers = state.settings.max_vouchers;
          }
        }
        if (state.settings.active_poll_id && (payload.voting_headline !== undefined || payload.voting_subtitle !== undefined)) {
          var actPl = (state.polls || []).find(function (pl) { return pl.id === state.settings.active_poll_id && !pl.is_archived; });
          if (actPl) {
            if (payload.voting_headline !== undefined) actPl.voting_headline = state.settings.voting_headline;
            if (payload.voting_subtitle !== undefined) actPl.voting_subtitle = state.settings.voting_subtitle;
            actPl.updated_at = new Date().toISOString();
          }
        }
        saveDemoState(ctx, state, true);
        return { ok: true, server_now: new Date().toISOString(), settings: clone(state.settings) };
      }

      if (action === 'create_quiz') {
        var newQuiz = {
          id: ctx.generateUuidLike(),
          title: String(payload.title || '').trim() || 'New Quiz',
          subtitle: String(payload.subtitle || '').trim() || 'Answer the questions below and see your score live!',
          min_score: Math.max(1, Number(payload.min_score || 2)),
          voucher_enabled: payload.voucher_enabled !== undefined ? Boolean(payload.voucher_enabled) : true,
          voucher_title: String(payload.voucher_title || '').trim() || 'Sample Event Voucher',
          max_vouchers: Math.max(1, Number(payload.max_vouchers || 10)),
          questions_per_page: Math.max(1, Math.min(10, Number(payload.questions_per_page || 2))),
          is_archived: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        state.quizzes.push(newQuiz);
        var maxQId = state.questions.reduce(function (m, q) { return Math.max(m, Number(q.id) || 0, Number(q.question_number) || 0); }, 0);
        if (payload.source_quiz_id) {
          var srcQs = state.questions.filter(function (q) { return q.quiz_id === payload.source_quiz_id && !q.is_archived; })
            .sort(function (a, b) { return (a.sort_order || a.question_number) - (b.sort_order || b.question_number); });
          srcQs.forEach(function (sq, idx) {
            maxQId++;
            state.questions.push({
              id: maxQId,
              quiz_id: newQuiz.id,
              question_number: maxQId,
              sort_order: idx + 1,
              question_text: sq.question_text,
              question_type: sq.question_type || 'yes_no',
              options: clone(sq.options || []),
              correct_answer: Boolean(sq.correct_answer),
              correct_option: Number(sq.correct_option || 0),
              is_active: sq.is_active !== false,
              is_archived: false
            });
          });
        } else {
          maxQId++;
          state.questions.push({
            id: maxQId,
            quiz_id: newQuiz.id,
            question_number: maxQId,
            sort_order: 1,
            question_text: 'Sample Rehearsal Question: Is this quiz working in Demo mode?',
            question_type: 'yes_no',
            options: [],
            correct_answer: true,
            correct_option: 0,
            is_active: true,
            is_archived: false
          });
        }
        saveDemoState(ctx, state, true);
        return { ok: true, quiz: clone(newQuiz) };
      }

      if (action === 'save_quiz') {
        var qz = (state.quizzes || []).find(function (item) { return item.id === payload.id && !item.is_archived; });
        if (!qz) return { ok: false, error: 'Quiz not found.' };
        if (payload.title !== undefined) qz.title = String(payload.title).trim() || qz.title;
        if (payload.subtitle !== undefined) qz.subtitle = String(payload.subtitle).trim() || qz.subtitle;
        if (payload.min_score !== undefined) qz.min_score = Math.max(1, Number(payload.min_score) || 1);
        if (payload.voucher_enabled !== undefined) qz.voucher_enabled = Boolean(payload.voucher_enabled);
        if (payload.voucher_title !== undefined) qz.voucher_title = String(payload.voucher_title).trim() || qz.voucher_title;
        if (payload.max_vouchers !== undefined) qz.max_vouchers = Math.max(1, Number(payload.max_vouchers) || 1);
        if (payload.questions_per_page !== undefined) qz.questions_per_page = Math.max(1, Math.min(10, Number(payload.questions_per_page) || 2));
        qz.updated_at = new Date().toISOString();
        if (qz.id === state.settings.active_quiz_id) {
          state.settings.min_quiz_score = qz.min_score;
          state.settings.max_vouchers = qz.max_vouchers;
        }
        saveDemoState(ctx, state, true);
        return { ok: true, quiz: clone(qz) };
      }

      if (action === 'activate_quiz') {
        var actQ = (state.quizzes || []).find(function (item) { return item.id === payload.id && !item.is_archived; });
        if (!actQ) return { ok: false, error: 'Selected quiz was not found.' };
        state.settings.active_quiz_id = actQ.id;
        state.settings.min_quiz_score = actQ.min_score || 2;
        state.settings.max_vouchers = actQ.max_vouchers || 10;
        if (payload.reset_round) {
          state.quiz_submissions = [];
          state.settings.quiz_epoch = (state.settings.quiz_epoch || 1) + 1;
          state.settings.reveal_quiz_winners = false;
          try { global.localStorage.removeItem(ctx.QUIZ_CACHE_KEY); } catch (e) {}
        }
        saveDemoState(ctx, state, true);
        return { ok: true, server_now: new Date().toISOString(), settings: clone(state.settings) };
      }

      if (action === 'archive_quiz') {
        var activeQuizzes = (state.quizzes || []).filter(function (item) { return !item.is_archived; });
        if (activeQuizzes.length <= 1) {
          return { ok: false, error: 'At least one quiz must remain active in the studio.' };
        }
        var targetQ = activeQuizzes.find(function (item) { return item.id === payload.id; });
        if (targetQ) {
          targetQ.is_archived = true;
          if (state.settings.active_quiz_id === targetQ.id) {
            var nextQ = state.quizzes.find(function (item) { return !item.is_archived; });
            if (nextQ) state.settings.active_quiz_id = nextQ.id;
          }
          saveDemoState(ctx, state, true);
        }
        return { ok: true };
      }

      if (action === 'create_poll') {
        var pType = payload.poll_type === 'simple' ? 'simple' : 'projects';
        var newPoll = {
          id: ctx.generateUuidLike(),
          title: String(payload.title || '').trim() || 'New Voting Poll',
          voting_headline: String(payload.voting_headline || '').trim() || 'What should we prioritize moving forward?',
          voting_subtitle: String(payload.voting_subtitle || '').trim() || 'Choose your preferred option below',
          poll_type: pType,
          is_archived: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        state.polls.push(newPoll);
        var maxPId = state.projects.reduce(function (m, p) { return Math.max(m, Number(p.id) || 0); }, 0);
        if (payload.source_poll_id) {
          var srcPrjs = state.projects
            .filter(function (p) { return p.poll_id === payload.source_poll_id && !p.is_archived; })
            .sort(function (a, b) { return (a.sort_order || a.slot_number) - (b.sort_order || b.slot_number); });
          srcPrjs.forEach(function (sp, idx) {
            maxPId++;
            state.projects.push({
              id: maxPId,
              poll_id: newPoll.id,
              slot_number: idx + 1,
              sort_order: idx + 1,
              category_name: sp.category_name || '',
              project_title: sp.project_title,
              team_name: sp.team_name || '',
              is_active: sp.is_active !== false,
              is_archived: false
            });
          });
        } else if (pType === 'simple') {
          ['Option 1', 'Option 2', 'Option 3'].forEach(function (lbl, idx) {
            maxPId++;
            state.projects.push({
              id: maxPId,
              poll_id: newPoll.id,
              slot_number: idx + 1,
              sort_order: idx + 1,
              category_name: '',
              project_title: lbl,
              team_name: '',
              is_active: true,
              is_archived: false
            });
          });
        } else {
          [
            { cat: 'Safety & HSE', title: 'Finalist Project 1', team: 'Project Team' },
            { cat: 'Digital Innovation', title: 'Finalist Project 2', team: 'Project Team' }
          ].forEach(function (it, idx) {
            maxPId++;
            state.projects.push({
              id: maxPId,
              poll_id: newPoll.id,
              slot_number: idx + 1,
              sort_order: idx + 1,
              category_name: it.cat,
              project_title: it.title,
              team_name: it.team,
              is_active: true,
              is_archived: false
            });
          });
        }
        saveDemoState(ctx, state, true);
        return { ok: true, poll: clone(newPoll) };
      }

      if (action === 'save_poll') {
        var pl = (state.polls || []).find(function (item) { return item.id === payload.id && !item.is_archived; });
        if (!pl) return { ok: false, error: 'Selected voting poll was not found.' };
        if (payload.title !== undefined) pl.title = String(payload.title).trim() || pl.title;
        if (payload.voting_headline !== undefined) pl.voting_headline = String(payload.voting_headline).trim() || pl.voting_headline;
        if (payload.voting_subtitle !== undefined) pl.voting_subtitle = String(payload.voting_subtitle).trim() || pl.voting_subtitle;
        if (payload.poll_type === 'projects' || payload.poll_type === 'simple') pl.poll_type = payload.poll_type;
        pl.updated_at = new Date().toISOString();
        if (pl.id === state.settings.active_poll_id) {
          state.settings.voting_headline = pl.voting_headline;
          state.settings.voting_subtitle = pl.voting_subtitle;
        }
        saveDemoState(ctx, state, true);
        return { ok: true, poll: clone(pl) };
      }

      if (action === 'activate_poll') {
        var actP = (state.polls || []).find(function (item) { return item.id === payload.id && !item.is_archived; });
        if (!actP) return { ok: false, error: 'Selected voting poll was not found.' };
        state.settings.active_poll_id = actP.id;
        state.settings.voting_headline = actP.voting_headline;
        state.settings.voting_subtitle = actP.voting_subtitle;
        state.settings.reveal_winner = false;
        if (payload.reset_round) {
          state.settings.vote_epoch = (state.settings.vote_epoch || 1) + 1;
          try { global.localStorage.removeItem(ctx.VOTE_CACHE_KEY); } catch (e) {}
        }
        saveDemoState(ctx, state, true);
        return { ok: true, server_now: new Date().toISOString(), settings: clone(state.settings) };
      }

      if (action === 'archive_poll') {
        var activePolls = (state.polls || []).filter(function (item) { return !item.is_archived; });
        if (activePolls.length <= 1) {
          return { ok: false, error: 'At least one voting poll must remain active in the studio.' };
        }
        var targetP = activePolls.find(function (item) { return item.id === payload.id; });
        if (targetP) {
          targetP.is_archived = true;
          if (state.settings.active_poll_id === targetP.id) {
            var nextP = state.polls.find(function (item) { return !item.is_archived; });
            if (nextP) {
              state.settings.active_poll_id = nextP.id;
              state.settings.voting_headline = nextP.voting_headline;
              state.settings.voting_subtitle = nextP.voting_subtitle;
            }
            state.settings.reveal_winner = false;
          }
          saveDemoState(ctx, state, true);
        }
        return { ok: true };
      }

      if (action === 'create_question') {
        var targetQuizId = payload.quiz_id || state.settings.active_quiz_id;
        var cqType = payload.question_type === 'multiple_choice' ? 'multiple_choice' : 'yes_no';
        var cqOpts = cqType === 'multiple_choice'
          ? sanitizeOptions(Array.isArray(payload.options) ? payload.options : ['Option A', 'Option B', 'Option C'])
          : [];
        if (cqType === 'multiple_choice' && (cqOpts.length < 2 || cqOpts.length > 4)) {
          return { ok: false, error: 'Multiple choice questions must have between 2 and 4 options.' };
        }
        var cqCorrOpt = cqType === 'multiple_choice'
          ? Math.max(0, Math.min(cqOpts.length - 1, Number(payload.correct_option || 0) || 0))
          : 0;
        var nextQNum = state.questions.reduce(function (m, q) { return Math.max(m, Number(q.id) || 0, Number(q.question_number) || 0); }, 0) + 1;
        var nextQSort = state.questions
          .filter(function (q) { return q.quiz_id === targetQuizId && !q.is_archived; })
          .reduce(function (m, q) { return Math.max(m, Number(q.sort_order) || 0); }, 0) + 1;
        var createdQ = {
          id: nextQNum,
          quiz_id: targetQuizId,
          question_number: nextQNum,
          sort_order: nextQSort,
          question_text: String(payload.question_text || '').trim() || 'New Quiz Question?',
          question_type: cqType,
          options: cqOpts,
          correct_answer: payload.correct_answer !== undefined ? Boolean(payload.correct_answer) : true,
          correct_option: cqCorrOpt,
          is_active: true,
          is_archived: false
        };
        state.questions.push(createdQ);
        saveDemoState(ctx, state, true);
        return { ok: true, question: clone(createdQ) };
      }

      if (action === 'save_question') {
        var qn = state.questions.find(function (q) { return q.id === Number(payload.id); });
        if (!qn) return { ok: false, error: 'Question not found.' };
        var sqType = payload.question_type !== undefined
          ? (payload.question_type === 'multiple_choice' ? 'multiple_choice' : 'yes_no')
          : (qn.question_type || 'yes_no');
        var sqOpts = Array.isArray(payload.options) ? sanitizeOptions(payload.options) : (qn.options || []);
        if (sqType === 'multiple_choice' && (sqOpts.length < 2 || sqOpts.length > 4)) {
          return { ok: false, error: 'Multiple choice questions must have between 2 and 4 options.' };
        }
        if (payload.question_text !== undefined) qn.question_text = String(payload.question_text).trim() || qn.question_text;
        qn.question_type = sqType;
        qn.options = sqOpts;
        if (payload.correct_answer !== undefined) qn.correct_answer = Boolean(payload.correct_answer);
        if (sqType === 'multiple_choice') {
          qn.correct_option = Math.max(0, Math.min(sqOpts.length - 1, Number(payload.correct_option !== undefined ? payload.correct_option : (qn.correct_option || 0)) || 0));
        } else if (payload.correct_option !== undefined) {
          qn.correct_option = Math.max(0, Number(payload.correct_option) || 0);
        }
        if (payload.sort_order !== undefined) qn.sort_order = Number(payload.sort_order) || qn.sort_order;
        if (payload.is_active !== undefined) qn.is_active = Boolean(payload.is_active);
        saveDemoState(ctx, state, true);
        return { ok: true };
      }

      if (action === 'archive_question') {
        var aq = state.questions.find(function (q) { return q.id === Number(payload.id); });
        if (aq) {
          aq.is_archived = true;
          aq.is_active = false;
          saveDemoState(ctx, state, true);
        }
        return { ok: true };
      }

      if (action === 'reorder_questions') {
        var qIds = Array.isArray(payload.ordered_ids) ? payload.ordered_ids : [];
        qIds.forEach(function (idVal, idx) {
          var qObj = state.questions.find(function (q) { return q.id === Number(idVal); });
          if (qObj) qObj.sort_order = idx + 1;
        });
        saveDemoState(ctx, state, true);
        return { ok: true };
      }

      if (action === 'create_project') {
        var targetPollId = payload.poll_id || state.settings.active_poll_id || DEFAULT_POLL_ID;
        var pollPrjs = state.projects.filter(function (p) { return p.poll_id === targetPollId && !p.is_archived; });
        var nextSlot = pollPrjs.reduce(function (m, p) { return Math.max(m, Number(p.slot_number) || 0); }, 0) + 1;
        var nextPSort = pollPrjs.reduce(function (m, p) { return Math.max(m, Number(p.sort_order) || 0); }, 0) + 1;
        var maxPId2 = state.projects.reduce(function (m, p) { return Math.max(m, Number(p.id) || 0); }, 0);
        var createdP = {
          id: maxPId2 + 1,
          poll_id: targetPollId,
          slot_number: nextSlot,
          sort_order: nextPSort,
          category_name: payload.category_name !== undefined ? String(payload.category_name).trim() : 'Innovation',
          project_title: String(payload.project_title || '').trim() || 'New Option',
          team_name: payload.team_name !== undefined ? String(payload.team_name).trim() : '',
          is_active: true,
          is_archived: false
        };
        state.projects.push(createdP);
        saveDemoState(ctx, state, true);
        return { ok: true, project: clone(createdP) };
      }

      if (action === 'save_project') {
        var prj = state.projects.find(function (p) { return p.id === Number(payload.id); });
        if (prj) {
          if (payload.category_name !== undefined) prj.category_name = String(payload.category_name).trim();
          if (payload.project_title !== undefined) prj.project_title = String(payload.project_title).trim() || prj.project_title;
          if (payload.team_name !== undefined) prj.team_name = String(payload.team_name).trim();
          if (payload.sort_order !== undefined) prj.sort_order = Number(payload.sort_order) || prj.sort_order;
          if (payload.is_active !== undefined) prj.is_active = Boolean(payload.is_active);
          saveDemoState(ctx, state, true);
        }
        return { ok: true };
      }

      if (action === 'archive_project') {
        var ap = state.projects.find(function (p) { return p.id === Number(payload.id); });
        if (ap) {
          ap.is_archived = true;
          ap.is_active = false;
          saveDemoState(ctx, state, true);
        }
        return { ok: true };
      }

      if (action === 'reorder_projects') {
        var pIds = Array.isArray(payload.ordered_ids) ? payload.ordered_ids : [];
        pIds.forEach(function (idVal, idx) {
          var pObj = state.projects.find(function (p) { return p.id === Number(idVal); });
          if (pObj) pObj.sort_order = idx + 1;
        });
        saveDemoState(ctx, state, true);
        return { ok: true };
      }

      if (action === 'toggle_voucher_claimed') {
        var sub = state.quiz_submissions.find(function (s) { return s.id === payload.id; });
        if (sub) {
          sub.voucher_claimed = payload.voucher_claimed !== undefined ? Boolean(payload.voucher_claimed) : !sub.voucher_claimed;
          saveDemoState(ctx, state, true);
        }
        return { ok: true };
      }

      if (action === 'reset_event_data') {
        var scope = payload.scope || 'all';
        if (scope === 'votes' || scope === 'all') {
          state.votes = [];
          state.settings.vote_epoch = (state.settings.vote_epoch || 1) + 1;
        }
        if (scope === 'quiz' || scope === 'all') {
          state.quiz_submissions = [];
          state.settings.quiz_epoch = (state.settings.quiz_epoch || 1) + 1;
          state.settings.reveal_quiz_winners = false;
        }
        if (scope === 'seed') {
          state = buildSeededDemoState(true);
        } else {
          state.settings.reveal_winner = false;
        }
        try {
          if (scope === 'quiz' || scope === 'all' || scope === 'seed') global.localStorage.removeItem(ctx.QUIZ_CACHE_KEY);
          if (scope === 'votes' || scope === 'all' || scope === 'seed') global.localStorage.removeItem(ctx.VOTE_CACHE_KEY);
        } catch (e) {}
        saveDemoState(ctx, state, true);
        return { ok: true, scope: scope };
      }

      if (action === 'change_pin') {
        var nextPin = String(payload.new_pin || '').trim();
        if (nextPin.length < 4) {
          return { ok: false, error: 'New PIN must have at least 4 characters.' };
        }
        return { ok: true };
      }

      if (action === 'start_tiebreaker_round') {
        var srcPoll = (state.polls || []).find(function (pl) {
          return !pl.is_archived && pl.id === state.settings.active_poll_id;
        }) || (state.polls || []).find(function (pl) { return !pl.is_archived; }) || null;
        var srcPollId = srcPoll ? srcPoll.id : state.settings.active_poll_id;
        var tbEpoch = Number(state.settings.vote_epoch || 1);

        var tbCounts = {};
        state.votes.forEach(function (v) {
          if (Number(v.epoch || 1) === tbEpoch) {
            tbCounts[v.project_id] = (tbCounts[v.project_id] || 0) + 1;
          }
        });

        var candidates = (state.projects || [])
          .filter(function (p) {
            return p.is_active !== false && !p.is_archived && (!srcPollId || p.poll_id === srcPollId);
          })
          .sort(function (a, b) {
            return (a.sort_order || a.slot_number) - (b.sort_order || b.slot_number);
          });

        var maxTbVotes = candidates.reduce(function (m, p) {
          return Math.max(m, tbCounts[p.id] || 0);
        }, 0);
        var tiedProjs = maxTbVotes > 0
          ? candidates.filter(function (p) { return (tbCounts[p.id] || 0) === maxTbVotes; })
          : [];

        if (tiedProjs.length < 2) {
          return { ok: false, error: 'No tie for 1st place to break.' };
        }

        var baseTitle = String((srcPoll && srcPoll.title) || 'Best of the Best').trim().replace(/^Tie-Breaker\s*·\s*/i, '');
        var newTbPoll = {
          id: ctx.generateUuidLike(),
          title: String(payload.title || '').trim() || ('Tie-Breaker · ' + baseTitle),
          voting_headline: String(payload.voting_headline || '').trim() || 'Tie-Breaker Round · Choose the Winner!',
          voting_subtitle: String(payload.voting_subtitle || '').trim() || 'Finalists tied for 1st place · Cast your deciding vote',
          poll_type: (srcPoll && srcPoll.poll_type) || 'projects',
          is_archived: false,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        state.polls.push(newTbPoll);

        var maxProjId = state.projects.reduce(function (m, p) { return Math.max(m, Number(p.id) || 0); }, 0);
        tiedProjs.forEach(function (tp, idx) {
          state.projects.push({
            id: maxProjId + idx + 1,
            poll_id: newTbPoll.id,
            slot_number: idx + 1,
            sort_order: idx + 1,
            category_name: tp.category_name || '',
            project_title: tp.project_title,
            team_name: tp.team_name || '',
            is_active: true,
            is_archived: false
          });
        });

        var reqSecs = Math.round(Number(payload.timer_seconds) || 0);
        var nowTbMs = Date.now();
        if (reqSecs > 0) {
          var clampedTbSecs = Math.max(10, Math.min(86400, reqSecs));
          state.settings.voting_ends_at = new Date(nowTbMs + clampedTbSecs * 1000).toISOString();
          state.settings.voting_timer_seconds = clampedTbSecs;
        } else {
          state.settings.voting_ends_at = null;
          state.settings.voting_timer_seconds = null;
        }

        state.settings.active_poll_id = newTbPoll.id;
        state.settings.voting_headline = newTbPoll.voting_headline;
        state.settings.voting_subtitle = newTbPoll.voting_subtitle;
        state.settings.voting_open = true;
        state.settings.reveal_winner = false;
        state.settings.stage_mode = 'live_voting';
        state.settings.live_hide_results = false;
        state.settings.updated_at = new Date(nowTbMs).toISOString();

        saveDemoState(ctx, state, true);
        return {
          ok: true,
          server_now: new Date(nowTbMs).toISOString(),
          poll: clone(newTbPoll),
          tied_count: tiedProjs.length,
          settings: clone(state.settings)
        };
      }

      return { ok: false, error: 'Unsupported action in Demo mode.' };
    }
  };

  global.TepaDemoAdapter = TepaDemoAdapter;
})(window);

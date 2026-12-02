/**
 * TEPA Performance Award 2026 ("Light Up") — Unified Realtime Data Adapter
 * Supports:
 *  1) Supabase Direct + Realtime WebSockets (Production Event)
 *  2) Local Demo / Rehearsal Realtime via optional TepaDemoAdapter (tepa-demo.js)
 */
(function (global) {
  'use strict';

  var STORAGE_STATE_KEY = 'tepa_demo_state_v1';
  var DEVICE_ID_KEY = 'tepa_device_id_v1';
  var QUIZ_CACHE_KEY = 'tepa_quiz_receipt_v1';
  var VOTE_CACHE_KEY = 'tepa_vote_receipt_v1';
  var CHANNEL_NAME = 'tepa_realtime_channel_v1';
  var DEFAULT_POLL_ID = '00000000-0000-0000-0000-000000002027';

  function getConfig() {
    var cfg = global.TEPA_CONFIG || {};
    var params = new URLSearchParams(global.location ? global.location.search : '');
    var forceDemoParam = params.get('demo') === '1';
    var wpTabParam = params.get('tab') || cfg.wpAdminTab || '';
    return {
      supabaseUrl: (cfg.supabaseUrl || '').trim(),
      supabaseAnonKey: (cfg.supabaseAnonKey || '').trim(),
      forceDemo: Boolean(cfg.forceDemo) || forceDemoParam,
      isWpAdmin: cfg.isWpAdmin !== undefined ? Boolean(cfg.isWpAdmin) : true,
      requireWpAdmin: Boolean(cfg.requireWpAdmin),
      wpUserDisplay: cfg.wpUserDisplay || 'WordPress Admin',
      wpDashboardUrl: cfg.wpDashboardUrl || '',
      wpAdminTab: wpTabParam,
      wpLocale: cfg.wpLocale || '',
      defaultPin: cfg.defaultPin || '',
      assetsBase: cfg.assetsBase || '../tepa-award-theme/assets',
      homeUrl: cfg.homeUrl || '',
      quizUrl: cfg.quizUrl || 'quiz.html',
      voteUrl: cfg.voteUrl || 'vote.html',
      liveUrl: cfg.liveUrl || 'live.html',
      adminUrl: cfg.adminUrl || 'admin.html',
      emailEndpoint: (cfg.emailEndpoint || '').trim(),
      emailNonce: (cfg.emailNonce || '').trim(),
      pageAvailability: cfg.pageAvailability || null,
      pageAvailabilityEndpoint: (cfg.pageAvailabilityEndpoint || '').trim()
    };
  }

  function isSupabaseConfigured() {
    var cfg = getConfig();
    return Boolean(
      !cfg.forceDemo &&
      cfg.supabaseUrl &&
      cfg.supabaseAnonKey
    );
  }

  function isSupabaseActive() {
    return Boolean(
      isSupabaseConfigured() &&
      global.supabase &&
      typeof global.supabase.createClient === 'function'
    );
  }

  var _sbClient = null;
  var _sbChannel = null;
  var _sbLoadPromise = null;
  var _bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(CHANNEL_NAME) : null;

  function ensureSupabaseLoaded() {
    if (!isSupabaseConfigured()) return Promise.resolve(null);
    if (isSupabaseActive()) return Promise.resolve(getSupabase());
    if (_sbLoadPromise) return _sbLoadPromise;

    _sbLoadPromise = new Promise(function (resolve, reject) {
      var existing = document.querySelector('script[data-tepa-supabase-sdk]');
      if (existing) {
        existing.addEventListener('load', function () { resolve(getSupabase()); });
        existing.addEventListener('error', function () { reject(new Error('Failed to load Supabase SDK')); });
        return;
      }
      var s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.119.0/dist/umd/supabase.min.js';
      s.async = true;
      s.setAttribute('data-tepa-supabase-sdk', '1');
      s.onload = function () { resolve(getSupabase()); };
      s.onerror = function () { reject(new Error('Failed to load Supabase SDK')); };
      document.head.appendChild(s);
    });
    return _sbLoadPromise;
  }

  function getSupabase() {
    if (!isSupabaseActive()) return null;
    if (!_sbClient) {
      var cfg = getConfig();
      _sbClient = global.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
        realtime: { params: { eventsPerSecond: 10 } }
      });
    }
    return _sbClient;
  }

  function randomCode(prefix, len) {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var out = '';
    for (var i = 0; i < (len || 6); i++) {
      out += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return prefix + '-' + out;
  }

  function generateUuidLike() {
    if (global.crypto && typeof global.crypto.randomUUID === 'function') {
      return global.crypto.randomUUID();
    }
    return 'dev-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }

  function getDeviceId() {
    var id = null;
    try {
      id = global.localStorage.getItem(DEVICE_ID_KEY);
      if (!id) {
        id = generateUuidLike();
        global.localStorage.setItem(DEVICE_ID_KEY, id);
      }
    } catch (e) {
      id = generateUuidLike();
    }
    return id;
  }

  function rotateSimulatedDeviceId() {
    var fresh = generateUuidLike();
    try {
      global.localStorage.setItem(DEVICE_ID_KEY, fresh);
      global.localStorage.removeItem(QUIZ_CACHE_KEY);
      global.localStorage.removeItem(VOTE_CACHE_KEY);
    } catch (e) {}
    return fresh;
  }

  function notifyLocalAndTabs(eventType, payload) {
    if (_bc) {
      try {
        _bc.postMessage({ type: eventType, payload: payload || {}, ts: Date.now() });
      } catch (e) {}
    }
    try {
      global.dispatchEvent(new CustomEvent('tepa:realtime', { detail: { type: eventType, payload: payload || {} } }));
    } catch (e) {}
  }

  function getDemoCtx() {
    return {
      STORAGE_STATE_KEY: STORAGE_STATE_KEY,
      QUIZ_CACHE_KEY: QUIZ_CACHE_KEY,
      VOTE_CACHE_KEY: VOTE_CACHE_KEY,
      randomCode: randomCode,
      generateUuidLike: generateUuidLike,
      notifyLocalAndTabs: notifyLocalAndTabs
    };
  }

  async function broadcastSupabaseSignal(eventName) {
    notifyLocalAndTabs(eventName, { ts: Date.now() });
    var sb = getSupabase();
    if (!sb || !_sbChannel) return;
    try {
      await _sbChannel.send({
        type: 'broadcast',
        event: eventName,
        payload: { ts: Date.now() }
      });
    } catch (e) {}
  }

  // =========================================================================
  // Public API
  // =========================================================================

  var TepaStore = {
    getConfig: getConfig,
    getMode: function () {
      return isSupabaseConfigured() ? 'supabase' : 'demo';
    },
    getDeviceId: getDeviceId,
    rotateSimulatedDeviceId: rotateSimulatedDeviceId,

    getCachedQuizReceipt: function (expectedEpoch) {
      try {
        var raw = global.localStorage.getItem(QUIZ_CACHE_KEY);
        if (!raw) return null;
        var parsed = JSON.parse(raw);
        if (
          parsed &&
          parsed.device_id === getDeviceId() &&
          (!expectedEpoch || Number(parsed.epoch || 1) === Number(expectedEpoch))
        ) {
          return parsed;
        }
      } catch (e) {}
      return null;
    },

    getCachedVoteReceipt: function (expectedEpoch, expectedPollId) {
      try {
        var raw = global.localStorage.getItem(VOTE_CACHE_KEY);
        if (!raw) return null;
        var parsed = JSON.parse(raw);
        if (
          parsed &&
          parsed.device_id === getDeviceId() &&
          (!expectedEpoch || Number(parsed.epoch || 1) === Number(expectedEpoch)) &&
          (!expectedPollId || (parsed.poll_id ? parsed.poll_id === expectedPollId : expectedPollId === DEFAULT_POLL_ID))
        ) {
          return parsed;
        }
      } catch (e) {}
      return null;
    },

    getPublicQuestions: async function () {
      if (isSupabaseConfigured()) {
        var sb = await ensureSupabaseLoaded();
        var res = await sb
          .from('tepa_public_questions')
          .select('id, question_number, question_text, is_active, quiz_id, question_type, options, sort_order')
          .order('sort_order', { ascending: true })
          .order('question_number', { ascending: true });
        if (res.error) throw res.error;
        return res.data || [];
      }
      if (!global.TepaDemoAdapter) {
        throw new Error('Demo adapter not loaded.');
      }
      return global.TepaDemoAdapter.getPublicQuestions(getDemoCtx());
    },

    getDashboardState: async function () {
      if (isSupabaseConfigured()) {
        var sb = await ensureSupabaseLoaded();
        var res = await sb.rpc('get_live_dashboard_state');
        if (res.error) throw res.error;
        return res.data;
      }
      if (!global.TepaDemoAdapter) {
        throw new Error('Demo adapter not loaded.');
      }
      return global.TepaDemoAdapter.getDashboardState(getDemoCtx());
    },

    submitQuizAttempt: async function (fullName, answersMap, email, privacyConsent) {
      var deviceId = getDeviceId();
      var cleanName = String(fullName || '').trim();
      var cleanEmail = String(email || '').trim().toLowerCase();
      if (cleanName.length < 2) {
        return { ok: false, error: 'Please enter your full name.' };
      }
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (privacyConsent !== true) {
        return { ok: false, error: 'Please accept the privacy notice to continue.' };
      }

      if (isSupabaseConfigured()) {
        var sb = await ensureSupabaseLoaded();
        var res = await sb.rpc('submit_quiz_attempt', {
          p_full_name: cleanName,
          p_device_id: deviceId,
          p_answers: answersMap || {},
          p_email: cleanEmail,
          p_privacy_consent: true
        });
        if (res.error) throw res.error;
        if (res.data && res.data.ok) {
          var normalizedRes = Object.assign({ email: cleanEmail }, res.data);
          if (!normalizedRes.email && cleanEmail) {
            normalizedRes.email = cleanEmail;
          }
          try {
            global.localStorage.setItem(QUIZ_CACHE_KEY, JSON.stringify(Object.assign({ device_id: deviceId }, normalizedRes)));
          } catch (e) {}
          await broadcastSupabaseSignal('quiz_updated');
          return normalizedRes;
        }
        return res.data;
      }

      if (!global.TepaDemoAdapter) {
        return { ok: false, error: 'Demo adapter not loaded.' };
      }
      return global.TepaDemoAdapter.submitQuizAttempt(getDemoCtx(), cleanName, cleanEmail, true, deviceId, answersMap);
    },

    sendQuizCodeEmail: async function (opts) {
      opts = opts || {};
      var email = String(opts.email || '').trim().toLowerCase();
      var uniqueCode = String(opts.uniqueCode || opts.unique_code || '').trim().toUpperCase();
      var fullName = String(opts.fullName || opts.full_name || '').trim();
      var eventTitle = String(opts.eventTitle || opts.event_title || 'TEPA Performance Award 2026').trim();
      var resend = Boolean(opts.resend);

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        return { ok: false, sent: false, error: 'Invalid email address.' };
      }
      if (!/^TEPA-[A-Z0-9]{6}$/.test(uniqueCode)) {
        return { ok: false, sent: false, error: 'Invalid access code.' };
      }

      var cfg = getConfig();
      if (!cfg.emailEndpoint) {
        return {
          ok: true,
          sent: false,
          simulated: true,
          message: 'Preview mode: automatic email activates on WordPress.'
        };
      }

      try {
        var headers = { 'Content-Type': 'application/json' };
        if (cfg.emailNonce) {
          headers['X-WP-Nonce'] = cfg.emailNonce;
        }
        var resp = await global.fetch(cfg.emailEndpoint, {
          method: 'POST',
          headers: headers,
          credentials: 'same-origin',
          body: JSON.stringify({
            full_name: fullName,
            email: email,
            unique_code: uniqueCode,
            event_title: eventTitle,
            resend: resend
          })
        });
        var data = null;
        try { data = await resp.json(); } catch (e) {}
        if (!resp.ok || !data || !data.ok) {
          return {
            ok: false,
            sent: false,
            error: (data && data.error) || 'Could not send email automatically.'
          };
        }
        try {
          var rawCache = global.localStorage.getItem(QUIZ_CACHE_KEY);
          if (rawCache) {
            var parsedCache = JSON.parse(rawCache);
            if (parsedCache && parsedCache.unique_code === uniqueCode) {
              parsedCache.email = email;
              parsedCache.email_sent = true;
              global.localStorage.setItem(QUIZ_CACHE_KEY, JSON.stringify(parsedCache));
            }
          }
        } catch (e) {}
        return {
          ok: true,
          sent: true,
          already_sent: Boolean(data.already_sent)
        };
      } catch (err) {
        return {
          ok: false,
          sent: false,
          error: (err && err.message) || 'Network error while sending email.'
        };
      }
    },

    updatePageAvailability: async function (payload) {
      payload = payload || {};
      var cfg = getConfig();
      if (!cfg.pageAvailabilityEndpoint) {
        return {
          ok: true,
          simulated: true,
          pages: payload
        };
      }
      try {
        var headers = { 'Content-Type': 'application/json' };
        if (cfg.emailNonce) {
          headers['X-WP-Nonce'] = cfg.emailNonce;
        }
        var resp = await global.fetch(cfg.pageAvailabilityEndpoint, {
          method: 'POST',
          headers: headers,
          credentials: 'same-origin',
          body: JSON.stringify(payload)
        });
        var data = null;
        try { data = await resp.json(); } catch (e) {}
        if (!resp.ok || !data || !data.ok) {
          return {
            ok: false,
            error: (data && data.error) || (data && data.message) || 'Could not update page availability.'
          };
        }
        return data;
      } catch (err) {
        return {
          ok: false,
          error: (err && err.message) || 'Network error while updating page availability.'
        };
      }
    },

    submitProjectVote: async function (projectId, voterName, captchaToken) {
      var deviceId = getDeviceId();
      var pid = Number(projectId);

      if (isSupabaseConfigured()) {
        var sb = await ensureSupabaseLoaded();
        var res = await sb.rpc('submit_project_vote', {
          p_project_id: pid,
          p_device_id: deviceId,
          p_voter_name: voterName || null,
          p_captcha_token: captchaToken || null
        });
        if (res.error) throw res.error;
        if (res.data && res.data.ok) {
          try {
            global.localStorage.setItem(VOTE_CACHE_KEY, JSON.stringify(Object.assign({ device_id: deviceId }, res.data)));
          } catch (e) {}
          await broadcastSupabaseSignal('vote_updated');
        }
        return res.data;
      }

      if (!global.TepaDemoAdapter) {
        return { ok: false, error: 'Demo adapter not loaded.' };
      }
      return global.TepaDemoAdapter.submitProjectVote(getDemoCtx(), pid, voterName, deviceId);
    },

    subscribeRealtime: function (onChange) {
      if (typeof onChange !== 'function') return function () {};
      var timer = null;
      var lastFire = 0;
      var MIN_INTERVAL_MS = 240;
      function trigger() {
        if (timer) return;
        var elapsed = Date.now() - lastFire;
        var wait = elapsed >= MIN_INTERVAL_MS ? 60 : Math.max(60, MIN_INTERVAL_MS - elapsed);
        timer = setTimeout(function () {
          timer = null;
          lastFire = Date.now();
          onChange();
        }, wait);
      }

      function onBcMsg() { trigger(); }
      function onStorage(ev) {
        if (!ev || ev.key === STORAGE_STATE_KEY) trigger();
      }
      function onLocal() { trigger(); }

      if (_bc) _bc.addEventListener('message', onBcMsg);
      global.addEventListener('storage', onStorage);
      global.addEventListener('tepa:realtime', onLocal);

      if (isSupabaseConfigured()) {
        var cancelled = false;
        var sbRef = null;
        var chRef = null;
        ensureSupabaseLoaded().then(function (sb) {
          if (cancelled || !sb) return;
          sbRef = sb;
          chRef = sb
            .channel('tepa-live')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'tepa_realtime_ticks' }, trigger)
            .on('postgres_changes', { event: '*', schema: 'public', table: 'tepa_settings' }, trigger)
            .on('postgres_changes', { event: '*', schema: 'public', table: 'tepa_projects' }, trigger)
            .on('postgres_changes', { event: '*', schema: 'public', table: 'tepa_quizzes' }, trigger)
            .on('postgres_changes', { event: '*', schema: 'public', table: 'tepa_polls' }, trigger)
            .on('broadcast', { event: 'vote_updated' }, trigger)
            .on('broadcast', { event: 'quiz_updated' }, trigger)
            .on('broadcast', { event: 'stage_updated' }, trigger)
            .subscribe();
          _sbChannel = chRef;
        }).catch(function () {});

        return function () {
          cancelled = true;
          clearTimeout(timer);
          if (_bc) _bc.removeEventListener('message', onBcMsg);
          global.removeEventListener('storage', onStorage);
          global.removeEventListener('tepa:realtime', onLocal);
          if (sbRef && chRef) {
            try { sbRef.removeChannel(chRef); } catch (e) {}
          }
        };
      }

      return function () {
        clearTimeout(timer);
        if (_bc) _bc.removeEventListener('message', onBcMsg);
        global.removeEventListener('storage', onStorage);
        global.removeEventListener('tepa:realtime', onLocal);
      };
    },

    voteGuardAdmin: async function (pin, action, payload) {
      if (isSupabaseConfigured()) {
        var sb = await ensureSupabaseLoaded();
        var res = await sb.rpc('tepa_vote_guard_admin', {
          p_pin: String(pin || '').trim(),
          p_action: String(action || ''),
          p_payload: payload || {}
        });
        if (res.error) throw res.error;
        return res.data;
      }
      return { ok: false, error: 'Available only with the live database.' };
    },

    privacyAdmin: async function (pin, action, payload) {
      if (isSupabaseConfigured()) {
        var sb = await ensureSupabaseLoaded();
        var res = await sb.rpc('tepa_privacy_admin', {
          p_pin: String(pin || '').trim(),
          p_action: String(action || ''),
          p_payload: payload || {}
        });
        if (res.error) throw res.error;
        return res.data;
      }
      return { ok: false, error: 'Available only with the live database.' };
    },

    adminAction: async function (pin, action, payload) {
      payload = payload || {};

      if (isSupabaseConfigured()) {
        var sb = await ensureSupabaseLoaded();
        if (action === 'simulate_votes') {
          var simCount = Math.max(1, Math.min(30, Number(payload.count || 5)));
          var simRes = await sb.rpc('tepa_admin_action', {
            p_pin: String(pin || ''),
            p_action: 'simulate_votes',
            p_payload: { count: simCount }
          });
          if (simRes.error) throw simRes.error;
          if (simRes.data && simRes.data.ok) {
            await broadcastSupabaseSignal('vote_updated');
          }
          return simRes.data;
        }

        if (action === 'save_projects_bulk' || action === 'save_questions_bulk') {
          var bulkItems = Array.isArray(payload.items) ? payload.items : [];
          if (!bulkItems.length) return { ok: true, count: 0 };
          var bulkRes = await sb.rpc('tepa_admin_action', {
            p_pin: String(pin || ''),
            p_action: action,
            p_payload: { items: bulkItems }
          });
          if (bulkRes.error) throw bulkRes.error;
          if (bulkRes.data && bulkRes.data.ok) {
            await broadcastSupabaseSignal('stage_updated');
          }
          return bulkRes.data;
        }

        var res = await sb.rpc('tepa_admin_action', {
          p_pin: String(pin || ''),
          p_action: action,
          p_payload: payload
        });
        if (res.error) throw res.error;
        if (res.data && res.data.ok && action !== 'get_admin_data') {
          await broadcastSupabaseSignal('stage_updated');
        }
        return res.data;
      }

      if (!global.TepaDemoAdapter) {
        return { ok: false, error: 'Demo adapter not loaded.' };
      }
      return global.TepaDemoAdapter.adminAction(getDemoCtx(), action, payload);
    }
  };

  global.TepaStore = TepaStore;
})(window);

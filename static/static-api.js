/* Static API shim — makes the game work with no server (GitHub Pages).
   Loaded only in the static build, after cg.js and before the page script. */
(function () {
  'use strict';
  var D = window.CG_DATA;
  if (!D || !window.CG) return;

  window.CG_STATIC = true;

  var TZ = 'America/Denver';

  function todayKey() {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
  }

  function shift(key, days) {
    var p = key.split('-').map(Number);
    var dt = new Date(Date.UTC(p[0], p[1] - 1, p[2]));
    dt.setUTCDate(dt.getUTCDate() + days);
    return dt.toISOString().slice(0, 10);
  }

  function boardKey(date) { return 'cg.board.' + date; }

  function readBoard(date) {
    try { return JSON.parse(localStorage.getItem(boardKey(date)) || '[]'); } catch (e) { return []; }
  }

  function writeBoard(date, list) {
    try { localStorage.setItem(boardKey(date), JSON.stringify(list)); } catch (e) {}
  }

  function publicRound(date) {
    var qs = D.roundFor(date);
    return {
      date: date,
      questions: qs.map(function (q) {
        return { id: q.id, cat: q.cat, prompt: q.prompt, mult: q.mult, index: q.index };
      }),
      max: qs.reduce(function (sum, q) { return sum + 100 * q.mult; }, 0)
    };
  }

  function fail(msg) { throw new Error(msg); }

  CG.api = function (path, opts) {
    return new Promise(function (resolve) {
      // a tick of latency keeps the loading states in the UI honest
      setTimeout(function () {
        var u = new URL(path, location.origin);
        var today = todayKey();
        var date = u.searchParams.get('date') || today;
        var method = (opts && opts.method) || 'GET';
        var body = {};
        if (opts && opts.body) {
          try { body = JSON.parse(opts.body); } catch (e) { body = {}; }
        }

        if (u.pathname === '/api/meta') {
          return resolve({
            today: today,
            yesterday: shift(today, -1),
            archive: Array.from({ length: 14 }, function (_, i) { return shift(today, -i); }),
            questions: D.QUESTIONS.length
          });
        }

        if (u.pathname === '/api/round') {
          if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) fail('bad date');
          if (date > today) fail('That round is not out yet.');
          var payload = publicRound(date);
          payload.today = today;
          payload.isToday = date === today;
          payload.yesterday = shift(today, -1);
          return resolve(payload);
        }

        if (u.pathname === '/api/guess' && method === 'POST') {
          var qs = D.roundFor(String(body.date || ''));
          var q = null;
          for (var i = 0; i < qs.length; i++) { if (qs[i].id === body.id) q = qs[i]; }
          if (!q) fail('unknown question');
          var lat = Number(body.lat), lng = Number(body.lng);
          if (!isFinite(lat) || !isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) fail('bad coordinates');

          var km = D.haversineKm(lat, lng, q.lat, q.lng);
          var base = D.pointsFor(km);
          return resolve({
            id: q.id,
            km: Math.round(km * 10) / 10,
            mi: Math.round(km * 0.621371),
            base: base,
            mult: q.mult,
            points: base * q.mult,
            max: 100 * q.mult,
            tier: D.tierFor(base, km),
            answer: { place: q.place, lat: q.lat, lng: q.lng },
            story: q.story,
            src: q.src,
            srcLabel: q.srcLabel,
            guess: { lat: lat, lng: lng }
          });
        }

        if (u.pathname === '/api/leaderboard') {
          var list = readBoard(date).sort(function (a, b) { return b.score - a.score || a.ts - b.ts; });
          return resolve({ date: date, entries: list.slice(0, 50), total: list.length });
        }

        if (u.pathname === '/api/score' && method === 'POST') {
          var name = String(body.name || '').replace(/[^\w .-]/g, '').trim().slice(0, 14);
          if (!name) fail('Pick a name first.');
          var score = Math.round(Number(body.score));
          if (!isFinite(score) || score < 0 || score > 1000) fail('bad score');

          var board = readBoard(date);
          var existing = null;
          for (var j = 0; j < board.length; j++) {
            if (board[j].name.toLowerCase() === name.toLowerCase()) existing = board[j];
          }
          if (existing) { if (score > existing.score) { existing.score = score; existing.ts = Date.now(); } }
          else board.push({ name: name, score: score, ts: Date.now() });

          board.sort(function (a, b) { return b.score - a.score || a.ts - b.ts; });
          writeBoard(date, board);

          var rank = 1;
          for (var k = 0; k < board.length; k++) {
            if (board[k].name.toLowerCase() === name.toLowerCase()) { rank = k + 1; break; }
          }
          return resolve({ ok: true, rank: rank, total: board.length });
        }

        fail('Not found');
      }, 90);
    });
  };
})();

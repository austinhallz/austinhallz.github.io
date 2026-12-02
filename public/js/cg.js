/* CougarGeoSports — shared client helpers */
(function () {
  'use strict';

  const CG = {};
  const PREFIX = 'cg.';
  const DAY_PREFIX = PREFIX + 'day.';

  /* ----------------------------- storage ----------------------------- */
  CG.getDay = function (date) {
    try {
      return JSON.parse(localStorage.getItem(DAY_PREFIX + date) || 'null');
    } catch (e) {
      return null;
    }
  };

  CG.saveDay = function (date, data) {
    try {
      localStorage.setItem(DAY_PREFIX + date, JSON.stringify(data));
    } catch (e) {
      /* storage full / disabled — the game still works */
    }
    return data;
  };

  CG.blankDay = function () {
    return { answers: {}, started: Date.now(), submitted: false };
  };

  CG.allDays = function () {
    const out = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.indexOf(DAY_PREFIX) === 0) {
        const date = key.slice(DAY_PREFIX.length);
        try {
          out[date] = JSON.parse(localStorage.getItem(key));
        } catch (e) {}
      }
    }
    return out;
  };

  CG.completed = function (day) {
    return !!day && day.answers && Object.keys(day.answers).length >= 5;
  };

  CG.dayScore = function (day) {
    if (!day || !day.answers) return 0;
    return Object.keys(day.answers).reduce(
      (sum, id) => sum + (day.answers[id].points || 0),
      0
    );
  };

  CG.getName = function () {
    return localStorage.getItem(PREFIX + 'name') || '';
  };
  CG.setName = function (name) {
    localStorage.setItem(PREFIX + 'name', name);
  };

  /* ------------------------------ dates ------------------------------ */
  CG.dateToUTC = function (key) {
    const [y, m, d] = String(key).split('-').map(Number);
    return new Date(Date.UTC(y, m - 1, d));
  };

  CG.fmtDate = function (key) {
    return CG.dateToUTC(key).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'UTC'
    });
  };

  CG.fmtShort = function (key) {
    return CG.dateToUTC(key).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      timeZone: 'UTC'
    });
  };

  CG.fmtWeekday = function (key) {
    return CG.dateToUTC(key).toLocaleDateString('en-US', {
      weekday: 'short',
      timeZone: 'UTC'
    });
  };

  CG.relativeDay = function (key, today) {
    if (!today) return CG.fmtDate(key);
    if (key === today) return 'Today';
    const diff = Math.round(
      (CG.dateToUTC(today) - CG.dateToUTC(key)) / 86400000
    );
    if (diff === 1) return 'Yesterday';
    if (diff > 1 && diff < 7) return CG.fmtWeekday(key) + ', ' + CG.fmtShort(key);
    return CG.fmtShort(key);
  };

  CG.shift = function (key, days) {
    const dt = CG.dateToUTC(key);
    dt.setUTCDate(dt.getUTCDate() + days);
    return dt.toISOString().slice(0, 10);
  };

  /* ------------------------------ streak ----------------------------- */
  CG.streak = function (today) {
    const days = CG.allDays();
    const ok = (d) => CG.completed(days[d]) && !days[d].archive;
    let cursor = ok(today) ? today : CG.shift(today, -1);
    let count = 0;
    while (ok(cursor)) {
      count++;
      cursor = CG.shift(cursor, -1);
    }
    return count;
  };

  CG.longestStreak = function () {
    const days = CG.allDays();
    const keys = Object.keys(days)
      .filter((d) => CG.completed(days[d]) && !days[d].archive)
      .sort();
    let best = 0;
    let run = 0;
    let prev = null;
    keys.forEach((k) => {
      if (prev && CG.shift(prev, 1) === k) run++;
      else run = 1;
      if (run > best) best = run;
      prev = k;
    });
    return best;
  };

  /* ------------------------------- api ------------------------------- */
  CG.api = async function (path, options) {
    const res = await fetch(path, Object.assign({ headers: { 'Content-Type': 'application/json' } }, options));
    let body = null;
    try {
      body = await res.json();
    } catch (e) {
      body = null;
    }
    if (!res.ok) {
      throw new Error((body && body.error) || 'Something went wrong. Try again.');
    }
    return body;
  };

  /* ------------------------------ misc ------------------------------- */
  CG.tierClass = function (tier) {
    return 'tier-' + (tier || 'zero');
  };

  CG.emojiFor = function (tier) {
    if (tier === 'great') return '\u{1F7E9}';
    if (tier === 'good') return '\u{1F7E8}';
    if (tier === 'poor') return '\u{1F7E5}';
    return '\u2B1B';
  };

  CG.emojiForPoints = function (p100) {
    if (p100 >= 90) return '\u{1F7E9}';
    if (p100 >= 50) return '\u{1F7E8}';
    if (p100 >= 1) return '\u{1F7E5}';
    return '\u2B1B';
  };

  let toastEl = null;
  CG.toast = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(() => toastEl.classList.remove('on'), 2400);
  };

  CG.copy = async function (text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  };

  CG.markNav = function () {
    const here = location.pathname.replace(/\/$/, '') || '/';
    document.querySelectorAll('[data-nav]').forEach((el) => {
      const target = el.getAttribute('data-nav');
      if (target === here) el.classList.add('active');
    });
  };

  CG.param = function (name) {
    return new URLSearchParams(location.search).get(name);
  };

  /* ------------------------------- map ------------------------------- */
  CG.addBaseLayer = function (map) {
    const attribution =
      'Tiles &copy; <a href="https://www.esri.com/">Esri</a> &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors';
    const base = L.tileLayer(
      'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 16, maxNativeZoom: 16, attribution: attribution }
    );
    const labels = L.tileLayer(
      'https://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 16, maxNativeZoom: 16, pane: 'shadowPane', opacity: 0.9 }
    );

    let errors = 0;
    let swapped = false;
    base.on('tileerror', function () {
      errors++;
      if (!swapped && errors > 5) {
        swapped = true;
        map.removeLayer(base);
        map.removeLayer(labels);
        map.getContainer().classList.add('map-invert');
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        }).addTo(map);
      }
    });

    base.addTo(map);
    labels.addTo(map);
    return base;
  };

  CG.animateCount = function (el, to, duration) {
    const start = performance.now();
    const from = 0;
    function tick(now) {
      const t = Math.min(1, (now - start) / (duration || 900));
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(from + (to - from) * eased).toLocaleString();
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  };

  document.addEventListener('DOMContentLoaded', CG.markNav);

  window.CG = CG;
})();

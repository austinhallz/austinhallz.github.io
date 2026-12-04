'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const R = require('./data/rounds');

const PORT = Number(process.env.PORT || 3000);
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, 'public');
const SCORES_FILE = path.join(ROOT, 'data', 'scores.json');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.woff2': 'font/woff2'
};

const PAGES = {
  '/': 'index.html',
  '/play': 'play.html',
  '/results': 'results.html',
  '/stats': 'stats.html',
  '/archive': 'archive.html',
  '/how-it-works': 'how-it-works.html'
};

/* ------------------------------ storage ------------------------------ */
let scores = {};
try {
  scores = JSON.parse(fs.readFileSync(SCORES_FILE, 'utf8')) || {};
} catch (_) {
  scores = {};
}

let writeTimer = null;
function persist() {
  if (writeTimer) return;
  writeTimer = setTimeout(() => {
    writeTimer = null;
    const tmp = SCORES_FILE + '.tmp';
    try {
      fs.writeFileSync(tmp, JSON.stringify(scores));
      fs.renameSync(tmp, SCORES_FILE);
    } catch (err) {
      console.error('persist failed', err.message);
    }
  }, 200);
}

/* ------------------------------- helpers ------------------------------ */
function json(res, code, body) {
  const data = JSON.stringify(body);
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Length': Buffer.byteLength(data)
  });
  res.end(data);
}

function readBody(req, limit = 4096) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > limit) {
        reject(new Error('payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(new Error('bad json'));
      }
    });
    req.on('error', reject);
  });
}

function cleanName(name) {
  return String(name || '')
    .replace(/[^\w .-]/g, '')
    .trim()
    .slice(0, 14);
}

function sendFile(res, filePath, cache = 'public, max-age=300') {
  fs.readFile(filePath, (err, buf) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[path.extname(filePath)] || 'application/octet-stream',
      'Content-Length': buf.length,
      'Cache-Control': cache
    });
    res.end(buf);
  });
}

/* -------------------------------- routes ------------------------------ */
const server = http.createServer(async (req, res) => {
  const parsed = url.parse(req.url, true);
  const pathname = decodeURIComponent(parsed.pathname);
  const query = parsed.query || {};

  try {
    /* ---- API ---- */
    if (pathname === '/api/round') {
      let date = query.date;
      if (!R.isValidDate(date)) date = R.dateKey();
      const today = R.dateKey();
      if (date > today) return json(res, 400, { error: 'That round is not out yet.' });
      const payload = R.publicRound(date);
      return json(res, 200, {
        ...payload,
        today,
        isToday: date === today,
        yesterday: R.shiftDate(today, -1)
      });
    }

    if (pathname === '/api/guess' && req.method === 'POST') {
      const body = await readBody(req);
      const date = String(body.date || '');
      if (!R.isValidDate(date)) return json(res, 400, { error: 'bad date' });
      const qs = R.roundFor(date);
      const i = Number(body.id != null ? qs.findIndex((q) => q.id === body.id) : -1);
      const q = qs[i];
      if (!q) return json(res, 400, { error: 'unknown question' });

      const lat = Number(body.lat);
      const lng = Number(body.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) {
        return json(res, 400, { error: 'bad coordinates' });
      }

      const km = R.haversineKm(lat, lng, q.lat, q.lng);
      const base = R.pointsFor(km);
      return json(res, 200, {
        id: q.id,
        km: Math.round(km * 10) / 10,
        mi: Math.round(km * 0.621371),
        base,
        mult: q.mult,
        points: base * q.mult,
        max: 100 * q.mult,
        tier: R.tierFor(base, km),
        answer: { place: q.place, lat: q.lat, lng: q.lng },
        story: q.story,
        src: q.src,
        srcLabel: q.srcLabel,
        guess: { lat, lng }
      });
    }

    if (pathname === '/api/score' && req.method === 'POST') {
      const body = await readBody(req);
      const date = String(body.date || '');
      if (!R.isValidDate(date)) return json(res, 400, { error: 'bad date' });
      const name = cleanName(body.name);
      if (!name) return json(res, 400, { error: 'Pick a name first.' });
      const score = Math.round(Number(body.score));
      if (!Number.isFinite(score) || score < 0 || score > 1000) {
        return json(res, 400, { error: 'bad score' });
      }

      const list = (scores[date] = scores[date] || []);
      const existing = list.find((e) => e.name.toLowerCase() === name.toLowerCase());
      if (existing) {
        if (score > existing.score) {
          existing.score = score;
          existing.ts = Date.now();
        }
      } else {
        if (list.length >= 500) return json(res, 429, { error: 'Leaderboard is full today.' });
        list.push({ name, score, ts: Date.now() });
      }
      list.sort((a, b) => b.score - a.score || a.ts - b.ts);
      persist();

      const sorted = scores[date];
      const rank = sorted.findIndex((e) => e.name.toLowerCase() === name.toLowerCase()) + 1;
      return json(res, 200, { ok: true, rank, total: sorted.length });
    }

    if (pathname === '/api/leaderboard') {
      const date = R.isValidDate(query.date) ? query.date : R.dateKey();
      const list = (scores[date] || []).slice(0, 50);
      return json(res, 200, { date, entries: list, total: (scores[date] || []).length });
    }

    if (pathname === '/api/meta') {
      const today = R.dateKey();
      return json(res, 200, {
        today,
        yesterday: R.shiftDate(today, -1),
        archive: Array.from({ length: 14 }, (_, i) => R.shiftDate(today, -i)),
        questions: R.QUESTIONS.length
      });
    }

    /* ---- pages ---- */
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return json(res, 405, { error: 'method not allowed' });
    }

    if (PAGES[pathname]) {
      return sendFile(res, path.join(PUBLIC, PAGES[pathname]), 'no-cache');
    }

    // static assets
    const safe = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
    const filePath = path.join(PUBLIC, safe);
    if (!filePath.startsWith(PUBLIC)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
    return sendFile(res, filePath, 'no-cache');
  } catch (err) {
    console.error('request error', pathname, err.message);
    return json(res, 500, { error: 'server error' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`CougarGeoSports running on http://0.0.0.0:${PORT}`);
});

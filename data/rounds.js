'use strict';

const { QUESTIONS } = require('./questions');

const MULTIPLIERS = [1, 1, 2, 3, 3];
const TZ = 'America/Denver';

/* ---------- deterministic pseudo-randomness ---------- */
function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(list, rnd) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/* ---------- dates ---------- */
function dateKey(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: TZ,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(d);
}

function shiftDate(key, days) {
  const [y, m, d] = key.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  dt.setUTCDate(dt.getUTCDate() + days);
  return dt.toISOString().slice(0, 10);
}

function isValidDate(key) {
  return /^\d{4}-\d{2}-\d{2}$/.test(key || '');
}

/* ---------- the daily round ---------- */
const PATTERN = ['sports', 'sports', 'culture', 'sports', 'culture'];

function roundFor(dateStr) {
  const rnd = mulberry32(hashString('cougargeo:v1:' + dateStr));
  const pools = {
    sports: shuffle(QUESTIONS.filter((q) => q.kind === 'sports'), rnd),
    culture: shuffle(QUESTIONS.filter((q) => q.kind === 'culture'), rnd)
  };
  const used = new Set();
  const usedPlaces = new Set();
  const picked = [];

  for (const kind of PATTERN) {
    const pool = pools[kind];
    let found = null;
    for (const q of pool) {
      if (used.has(q.id)) continue;
      if (usedPlaces.has(q.place)) continue;
      found = q;
      break;
    }
    if (!found) {
      // fall back: any unused question, even a repeat place
      found = QUESTIONS.find((q) => !used.has(q.id) && !usedPlaces.has(q.place)) ||
        QUESTIONS.find((q) => !used.has(q.id));
    }
    if (found) {
      used.add(found.id);
      usedPlaces.add(found.place);
      picked.push(found);
    }
  }

  return picked.map((q, i) => ({ ...q, mult: MULTIPLIERS[i], index: i }));
}

function publicRound(dateStr) {
  const qs = roundFor(dateStr);
  return {
    date: dateStr,
    questions: qs.map((q) => ({
      id: q.id,
      cat: q.cat,
      prompt: q.prompt,
      mult: q.mult,
      index: q.index
    })),
    max: qs.reduce((sum, q) => sum + 100 * q.mult, 0)
  };
}

/* ---------- scoring ---------- */
const EARTH_KM = 6371.0088;

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (v) => (v * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_KM * Math.asin(Math.min(1, Math.sqrt(a)));
}

/** 100 points at the pin, decaying smoothly. ~50 pts at 1,000 km. */
function pointsFor(km) {
  if (!Number.isFinite(km)) return 0;
  const raw = 100 * Math.exp(-Math.pow(Math.max(0, km) / 1200, 0.9));
  return Math.max(0, Math.min(100, Math.round(raw)));
}

const PERFECT_MILES = 10;
const PERFECT_KM = PERFECT_MILES * 1.609344;

function tierFor(points100, km) {
  // the cougar is a distance award, not a points award: land within 10 miles
  if (Number.isFinite(km) && km <= PERFECT_KM) return 'perfect';
  if (points100 >= 100) return 'perfect';
  if (points100 >= 90) return 'great';
  if (points100 >= 50) return 'good';
  if (points100 >= 1) return 'poor';
  return 'zero';
}

module.exports = {
  PERFECT_MILES,
  PERFECT_KM,
  QUESTIONS,
  MULTIPLIERS,
  TZ,
  dateKey,
  shiftDate,
  isValidDate,
  roundFor,
  publicRound,
  haversineKm,
  pointsFor,
  tierFor
};

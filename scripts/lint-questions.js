#!/usr/bin/env node
'use strict';

/* Question lint: catches clues that give the answer away.
   ERROR = the answer's city appears in the clue.
   WARN  = the state/country appears (fine when it is a team or school name). */

const { QUESTIONS } = require('../data/questions');

const TEAM_EXCEPTIONS = new Set([
  'q-kansas-24',      // "Kansas" is the opponent
  'q-wisconsin-18',   // "Wisconsin" is the opponent
  'q-detmer-born',    // "Texas State" is the school
  'q-hawaii-bowl-19', // "Hawaii" is the opponent
  'q-hawaii-01',      // "Hawaii" is the opponent
  'q-nebraska-15',    // "Nebraska" is the opponent
  'q-tennessee-19',   // "Tennessee" is the opponent
  'q-arkansas-23'     // "Arkansas" is the opponent
]);

/* venue/bowl names that encode their host city */
const GIVEAWAYS = [
  ['Holiday Bowl', 'San Diego'],
  ['Las Vegas Bowl', 'Las Vegas'],
  ['Alamo Bowl', 'San Antonio'],
  ['Cotton Bowl', 'Dallas'],
  ['Cowboys Stadium', 'Arlington'],
  ['Cougar Stadium', 'Provo'],
  ['Marriott Center', 'Provo'],
  ['South Field', 'Provo'],
  ['Pitt Stadium', 'Pittsburgh'],
  ['BYU\u2013Hawaii', 'Hawaii'],
  ['BYU\u2013Idaho', 'Idaho'],
  ['Jerusalem Center', 'Jerusalem'],
  ['London Centre', 'London'],
  ['LaVell Edwards Stadium', 'Provo']
];

const has = (haystack, needle) => {
  const n = needle.trim().toLowerCase();
  if (!n) return false;
  const escaped = n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp('(^|[^a-z0-9])' + escaped + '([^a-z0-9]|$)', 'i').test(haystack);
};

let errors = 0;
let warnings = 0;

for (const q of QUESTIONS) {
  const parts = String(q.place).split(',').map((s) => s.trim());
  const city = parts[0];
  const region = parts.slice(1);

  if (has(q.prompt, city)) {
    console.log(`ERROR ${q.id}  clue names the answer city: "${city}"`);
    errors++;
  }
  for (const r of region) {
    if (has(q.prompt, r)) {
      if (TEAM_EXCEPTIONS.has(q.id)) {
        console.log(`ok    ${q.id}  "${r}" is a team/school name here`);
      } else {
        console.log(`WARN  ${q.id}  clue names the region "${r}"`);
        warnings++;
      }
    }
  }
  for (const [phrase, hint] of GIVEAWAYS) {
    if (has(q.prompt, phrase)) {
      console.log(`ERROR ${q.id}  clue contains "${phrase}" (gives away ${hint})`);
      errors++;
    }
  }
  if (!q.src || !q.src.startsWith('http')) {
    console.log(`ERROR ${q.id}  missing source URL`);
    errors++;
  }
}

console.log(`\n${QUESTIONS.length} questions · ${errors} errors · ${warnings} warnings`);
process.exit(errors ? 1 : 0);

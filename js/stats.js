/* CougarGeoSports — stats page */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);

  function emptyState() {
    $('recent').innerHTML =
      '<div class="card empty">No rounds yet. <a href="/play/">Play today\u2019s round</a> to start your record.</div>';
  }

  async function boot() {
    let today = null;
    try {
      const meta = await CG.api('/api/meta');
      today = meta.today;
    } catch (e) {
      today = new Date().toISOString().slice(0, 10);
    }
    $('header-note').textContent = today ? 'Saved on this device · ' + CG.fmtDate(today) : 'Saved on this device';

    const days = CG.allDays();
    const completedKeys = Object.keys(days)
      .filter((d) => CG.completed(days[d]))
      .sort()
      .reverse();

    $('s-streak').textContent = CG.streak(today);
    $('s-streak-sub').textContent =
      CG.longestStreak() > 0 ? 'best streak: ' + CG.longestStreak() : 'days in a row';
    $('s-played').textContent = completedKeys.length;

    const scores = completedKeys.map((d) => CG.dayScore(days[d]));
    if (scores.length) {
      const best = Math.max.apply(null, scores);
      const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
      $('s-best').textContent = best.toLocaleString();
      $('s-avg').textContent = avg.toLocaleString();
    }

    // tap quality across every answered question
    let perfect = 0, good = 0, poor = 0, miles = 0, taps = 0;
    Object.keys(days).forEach((d) => {
      const a = (days[d] && days[d].answers) || {};
      Object.keys(a).forEach((id) => {
        const ans = a[id];
        const base = typeof ans.base === 'number' ? ans.base : ans.points;
        if (base >= 90) perfect++;
        else if (base >= 50) good++;
        else poor++;
        miles += ans.mi || 0;
        taps++;
      });
    });
    $('s-perfect').textContent = perfect;
    $('s-good').textContent = good;
    $('s-poor').textContent = poor;
    if (taps) $('s-miss').textContent = Math.round(miles / taps).toLocaleString();

    // 14 day chart
    const bars = $('bars');
    bars.innerHTML = '';
    const maxScore = 1000;
    for (let i = 13; i >= 0; i--) {
      const d = CG.shift(today, -i);
      const day = days[d];
      const done = CG.completed(day);
      const score = done ? CG.dayScore(day) : 0;
      const pct = done ? Math.max(6, (score / maxScore) * 100) : 2.5;

      const tone = !done ? 'none' : score >= 900 ? 'high' : score >= 500 ? 'mid' : 'low';

      const col = document.createElement('div');
      col.className = 'bar-col';

      const val = document.createElement('div');
      val.className = 'bar-val';
      val.textContent = done ? score : '';

      const track = document.createElement('div');
      track.className = 'bar-track';
      const bar = document.createElement('div');
      bar.className = 'bar ' + tone;
      bar.style.height = pct + '%';
      bar.title = CG.fmtDate(d) + (done ? ' — ' + score + ' points' : ' — not played');
      track.appendChild(bar);

      const label = document.createElement('div');
      label.className = 'bar-label' + (d === today ? ' today' : '');
      label.textContent = CG.dateToUTC(d).getUTCDate();

      col.appendChild(val);
      col.appendChild(track);
      col.appendChild(label);
      bars.appendChild(col);
    }

    $('range-start').textContent = 'Start · ' + CG.fmtDate(CG.shift(today, -13));
    $('range-end').textContent = CG.fmtDate(today) + ' · Today';

    // recent rounds
    const recent = Object.keys(days)
      .filter((d) => Object.keys((days[d] && days[d].answers) || {}).length > 0)
      .sort()
      .reverse()
      .slice(0, 6);

    if (!recent.length) return emptyState();

    $('recent').innerHTML = recent
      .map((d) => {
        const done = CG.completed(days[d]);
        const score = CG.dayScore(days[d]);
        const n = Object.keys(days[d].answers).length;
        return (
          '<a class="archive-row" href="/results/?date=' + d + '">' +
          '<span class="day">' + CG.relativeDay(d, today) + '</span>' +
          '<span class="sub">' + (done ? '5 of 5 answered' : n + ' of 5 answered') + '</span>' +
          '<span class="right">' +
          '<span class="sc">' + score.toLocaleString() + '</span>' +
          '<span class="dim" style="font-size:12px">/ 1,000</span>' +
          '</span></a>'
        );
      })
      .join('');
  }

  document.addEventListener('DOMContentLoaded', boot);
})();

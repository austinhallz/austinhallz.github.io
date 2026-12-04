/* CougarGeoSports — archive page */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);

  async function boot() {
    let meta;
    try {
      meta = await CG.api('/api/meta');
    } catch (e) {
      $('archive').innerHTML = '<div class="card empty">Could not load the archive.</div>';
      return;
    }

    const days = CG.allDays();
    const rows = meta.archive.map((d, i) => {
      const day = days[d];
      const n = day ? Object.keys(day.answers || {}).length : 0;
      const done = CG.completed(day);
      const score = done ? CG.dayScore(day) : 0;

      const status = i === 0
        ? (done ? 'Completed' : n > 0 ? n + ' of 5 answered' : 'Out now')
        : (done ? 'Completed' : n > 0 ? n + ' of 5 answered' : 'Not played');

      const action = i === 0
        ? (done ? 'View results' : n > 0 ? 'Continue' : 'Play')
        : (done ? 'Replay' : n > 0 ? 'Continue' : 'Play');

      const href = done ? '/results/?date=' + d : '/play/?date=' + d;
      const right = done
        ? '<span class="sc">' + score.toLocaleString() + '</span><span class="dim" style="font-size:11px">/1,000</span>'
        : '';

      return (
        '<a class="archive-row" href="' + href + '">' +
        '<span class="day">' + CG.relativeDay(d, meta.today) + '</span>' +
        '<span class="sub">' + CG.fmtDate(d) + ' · ' + status + '</span>' +
        '<span class="right">' + right +
        '<span class="btn btn-sm btn-ghost">' + action + '</span>' +
        '</span></a>'
      );
    });

    $('archive').innerHTML = rows.join('');
  }

  document.addEventListener('DOMContentLoaded', boot);
})();

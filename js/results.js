/* CougarGeoSports — results page */
(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);

  let date = null;
  let today = null;
  let round = null;
  let day = null;
  let total = 0;

  function renderEmpty(message) {
    $('result-hero').innerHTML =
      '<div><span class="chip">No round yet</span>' +
      '<h2 style="font-size:44px;margin-top:16px">Nothing to show</h2>' +
      '<p class="muted" style="margin-top:12px;max-width:380px">' + message + '</p>' +
      '<div class="share-box"><a class="btn" href="/play/">Play today\u2019s round</a>' +
      '<a class="btn btn-ghost" href="/archive/">Browse the archive</a></div></div>';
  }

  function buildShare() {
    const emojis = round.questions
      .map((q) => {
        const a = day.answers[q.id];
        return a ? CG.emojiFor(a.tier) : '\u2B1C';
      })
      .join('');
    return (
      'CougarGeoSports \u00b7 ' + CG.fmtDate(date) + '\n' +
      emojis + '  ' + total.toLocaleString() + '/1,000\n' +
      'BYU geography, five clues a day\n' +
      location.origin + '/play/'
    );
  }

  async function loadLeaderboard() {
    const body = $('lb-body');
    const me = (CG.getName() || '').toLowerCase();
    try {
      const data = await CG.api('/api/leaderboard?date=' + encodeURIComponent(date));
      $('lb-count').textContent =
        data.total + (data.total === 1 ? ' player' : ' players');
      if (!data.entries.length) {
        body.innerHTML =
          '<tr><td colspan="3" class="empty">Nobody has posted a score for this round yet. Be the first.</td></tr>';
        return;
      }
      body.innerHTML = data.entries
        .map((e, i) => {
          const isMe = me && e.name.toLowerCase() === me;
          return (
            '<tr class="' + (isMe ? 'me' : '') + '">' +
            '<td class="rank">' + (i + 1) + '</td>' +
            '<td class="name">' + escapeHtml(e.name) + (isMe ? ' <span class="dim">(you)</span>' : '') + '</td>' +
            '<td class="score">' + e.score.toLocaleString() + '</td>' +
            '</tr>'
          );
        })
        .join('');
    } catch (err) {
      body.innerHTML = '<tr><td colspan="3" class="empty">Leaderboard unavailable.</td></tr>';
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }

  async function postScore() {
    const input = $('name');
    const name = (input.value || '').trim();
    if (!name) {
      CG.toast('Pick a name first.');
      input.focus();
      return;
    }
    const btn = $('post-score');
    btn.disabled = true;
    btn.textContent = 'Posting…';
    try {
      const res = await CG.api('/api/score', {
        method: 'POST',
        body: JSON.stringify({ date: date, name: name, score: total })
      });
      CG.setName(name);
      day.submitted = true;
      CG.saveDay(date, day);
      CG.toast('Posted — you\u2019re #' + res.rank + ' of ' + res.total + '.');
      btn.textContent = 'Posted';
      await loadLeaderboard();
    } catch (err) {
      btn.disabled = false;
      btn.textContent = 'Post my score';
      CG.toast(err.message || 'Could not post that score.');
    }
  }

  function showShareSheet(text) {
    const overlay = document.createElement('div');
    overlay.className = 'sheet';
    overlay.innerHTML =
      '<div class="sheet-card">' +
      '<div class="eyebrow">Your score card</div>' +
      '<p class="muted" style="font-size:13px;margin:8px 0 12px">Copy this anywhere — group chats, the timeline, your BYU friends.</p>' +
      '<textarea class="input" rows="5" readonly></textarea>' +
      '<div class="row" style="margin-top:12px">' +
      '<button class="btn btn-sm" data-copy>Copy text</button>' +
      '<button class="btn btn-sm btn-ghost" data-close>Done</button></div>' +
      '</div>';
    const ta = overlay.querySelector('textarea');
    ta.value = text;
    overlay.addEventListener('click', async function (e) {
      if (e.target === overlay || e.target.hasAttribute('data-close')) {
        overlay.remove();
        return;
      }
      if (e.target.hasAttribute('data-copy')) {
        ta.select();
        const ok = await CG.copy(text);
        CG.toast(ok ? 'Copied.' : 'Press Ctrl/\u2318 + C to copy.');
      }
    });
    document.body.appendChild(overlay);
    ta.focus();
    ta.select();
  }

  async function boot() {
    const meta = await CG.api('/api/meta');
    today = meta.today;
    const wants = CG.param('date');
    date = wants && /^\d{4}-\d{2}-\d{2}$/.test(wants) ? wants : today;

    day = CG.getDay(date);
    const answered = day ? Object.keys(day.answers).length : 0;

    if (!day || answered === 0) {
      renderEmpty('Play a round and your score card, distances and every answer will show up here.');
      document.querySelector('.section').classList.add('hidden');
      return;
    }

    round = await CG.api('/api/round?date=' + encodeURIComponent(date));
    total = CG.dayScore(day);

    $('result-chip').textContent =
      date === today ? CG.fmtDate(date) : 'Archive round \u00b7 ' + CG.fmtDate(date);
    $('max-score').textContent = '1,000';
    CG.animateCount($('final-score'), total, 1100);

    // emoji grid — a perfect tap gets the cougar mark instead of a green square
    $('grid-emoji').innerHTML = round.questions
      .map((q) => {
        const a = day.answers[q.id];
        if (!a) return '<span class="grid-mark">\u2B1C</span>';
        if (a.tier === 'perfect' || a.km <= 16.1) {
          return '<span class="grid-mark"><img src="/img/beetdigger.png" alt="perfect tap"></span>';
        }
        return '<span class="grid-mark">' + CG.emojiFor(a.tier) + '</span>';
      })
      .join('');

    // rows
    const rows = $('result-rows');
    rows.innerHTML = '';
    round.questions.forEach((q, i) => {
      const a = day.answers[q.id];
      const row = document.createElement('div');
      row.className = 'result-row' + (a && (a.tier === 'perfect' || a.km <= 16.1) ? ' tier-perfect-row' : '');
      row.innerHTML =
        '<span class="n">' + (i + 1) + '</span>' +
        '<span>' +
        '<span class="place">' + (a ? escapeHtml(a.place) : 'Not answered') + '</span><br>' +
        '<span class="dist">' + (a ? a.mi.toLocaleString() + ' miles off' : '\u2014') + '</span>' +
        '</span>' +
        '<span class="dist">' + (a && a.mult > 1 ? '\u00d7' + a.mult : '') + '</span>' +
        '<span class="pts ' + (a ? CG.tierClass(a.tier) : 'tier-zero') + '">' +
        (a ? '+' + a.points : '0') + '</span>';
      rows.appendChild(row);
    });

    if (answered < 5) {
      const note = document.createElement('div');
      note.className = 'row';
      note.style.marginTop = '4px';
      note.innerHTML =
        '<span class="dim" style="font-size:12.5px">' + answered +
        ' of 5 answered.</span>' +
        '<a class="btn btn-sm btn-ghost" href="/play/?date=' + date + '">Finish this round</a>';
      rows.appendChild(note);
    }

    // share
    $('share').addEventListener('click', async function () {
      const text = buildShare();
      const ok = await CG.copy(text);
      if (ok) {
        CG.toast('Score card copied.');
      } else {
        showShareSheet(text);
      }
    });

    if (window.CG_STATIC) {
      const sub = document.getElementById('lb-sub');
      if (sub) sub.textContent = 'No server in the static build — scores post from this browser only.';
    }

    // name prefill
    const saved = CG.getName();
    if (saved) $('name').value = saved;

    $('post-score').addEventListener('click', postScore);
    $('name').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') postScore();
    });

    loadLeaderboard();
  }

  document.addEventListener('DOMContentLoaded', boot);
})();

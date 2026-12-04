/* CougarGeoSports — play page */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);

  let date = null;
  let today = null;
  let round = null;
  let day = null;
  let idx = 0;
  let score = 0;
  let guess = null;
  let locked = false;

  let map = null;
  let pin = null;
  let answerPin = null;
  let line = null;

  const pinIcon = (cls, label) =>
    L.divIcon({
      className: '',
      html:
        '<div class="pin land ' + (cls || '') + '">' +
        (label ? '<span class="pin-label ' + (cls || '') + '">' + label + '</span>' : '') +
        '</div>',
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });

  /* --------------------------- pointer ring --------------------------- */
  function initRing() {
    const host = document.getElementById('map');
    const ring = document.createElement('div');
    ring.className = 'map-cursor';
    host.appendChild(ring);
    host.classList.add('has-ring');

    let x = 0;
    let y = 0;
    let raf = null;

    function paint() {
      raf = null;
      ring.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    }

    host.addEventListener('mousemove', function (e) {
      const b = host.getBoundingClientRect();
      x = e.clientX - b.left;
      y = e.clientY - b.top;
      if (!ring.classList.contains('on')) ring.classList.add('on');
      if (!raf) raf = requestAnimationFrame(paint);
    });

    host.addEventListener('mouseleave', function () {
      ring.classList.remove('on', 'down');
    });

    host.addEventListener('mouseenter', function () { ring.classList.add('on'); });

    host.addEventListener('mousedown', function (e) {
      if (e.button !== 0) return;
      ring.classList.add('down');
    });
    window.addEventListener('mouseup', function () { ring.classList.remove('down'); });

    // the ring is decorative; over the zoom buttons the normal pointer wins
    host.addEventListener('mousemove', function (e) {
      const overControl = e.target.closest && e.target.closest('.leaflet-control');
      ring.classList.toggle('on', !overControl);
    });
  }

  /* ------------------------------- map ------------------------------- */
  function initMap() {
    map = L.map('map', {
      zoomControl: false,
      worldCopyJump: true,
      minZoom: 1,
      maxZoom: 18,
      zoomSnap: 0.5,
      zoomDelta: 0.5,
      fadeAnimation: true
    }).setView([32, -42], 2);

    L.control.zoom({ position: 'topleft' }).addTo(map);
    CG.addBaseLayer(map);
    CG.addBorders(map);

    map.on('click', function (e) {
      if (locked) return;
      guess = e.latlng;
      if (!pin) {
        pin = L.marker(guess, { icon: pinIcon(''), draggable: true }).addTo(map);
        pin.on('dragend', function () {
          guess = pin.getLatLng();
          afterPin();
        });
      } else {
        pin.setLatLng(guess);
      }
      afterPin();
    });
  }

  function fmtCoord(latlng) {
    const ns = latlng.lat >= 0 ? 'N' : 'S';
    const ew = latlng.lng >= 0 ? 'E' : 'W';
    return (
      Math.abs(latlng.lat).toFixed(1) + '°' + ns + ', ' +
      Math.abs(latlng.lng).toFixed(1) + '°' + ew
    );
  }

  function afterPin() {
    const lock = $('lock');
    lock.disabled = false;
    lock.textContent = 'Lock in guess';
    $('undo').classList.remove('hidden');
    $('maphint').innerHTML = 'Pin at <b>' + fmtCoord(guess) + '</b> — tap again to adjust.';
  }

  /* ----------------------------- rendering ---------------------------- */
  function pad3(n) {
    return String(Math.max(0, Math.round(n))).padStart(3, '0');
  }

  function setScore(n, animate) {
    const el = $('score');
    if (!animate) {
      el.textContent = pad3(n);
      return;
    }
    const from = parseInt(el.textContent, 10) || 0;
    const start = performance.now();
    const dur = 620;
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = pad3(from + (n - from) * eased);
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function renderDots() {
    const wrap = $('qdots');
    wrap.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const d = document.createElement('i');
      if (i < idx) d.className = 'done';
      else if (i === idx) d.className = 'current';
      wrap.appendChild(d);
    }
  }

  function clearMap() {
    [pin, answerPin].forEach((m) => m && map.removeLayer(m));
    if (line) map.removeLayer(line);
    pin = answerPin = line = null;
    guess = null;
    locked = false;
  }

  function render() {
    const q = round.questions[idx];
    clearMap();
    renderDots();

    $('qnum').textContent = 'Question ' + (idx + 1) + ' of 5';
    $('qcat').textContent = q.cat;
    $('clue').textContent = q.prompt;

    const mult = $('qmult');
    if (q.mult > 1) {
      mult.textContent = '×' + q.mult + ' points';
      mult.classList.remove('hidden');
    } else {
      mult.classList.add('hidden');
    }

    $('reveal').classList.add('hidden');
    $('perfect-badge').classList.add('hidden');
    document.getElementById('map').classList.remove('locked');
    $('hint').classList.remove('hidden');
    $('lock').classList.remove('hidden');
    $('lock').disabled = true;
    $('lock').textContent = 'Pick a spot on the map';
    $('next').classList.add('hidden');
    $('undo').classList.add('hidden');
    $('maphint').innerHTML = 'Where did it happen? <b>Tap anywhere on the map.</b>';
    setScore(score, false);

    renderSoFar();
    map.flyTo([30, -40], 2, { duration: 0.8 });
  }

  /* ------------------------------ reveal ------------------------------ */
  function showReveal(res) {
    const q = round.questions[idx];

    answerPin = L.marker([res.answer.lat, res.answer.lng], {
      icon: pinIcon('answer', res.answer.place),
      interactive: false
    }).addTo(map);

    line = L.layerGroup([
      L.polyline(
        [[res.guess.lat, res.guess.lng], [res.answer.lat, res.answer.lng]],
        { color: '#63abff', weight: 9, opacity: 0.14 }
      ),
      L.polyline(
        [[res.guess.lat, res.guess.lng], [res.answer.lat, res.answer.lng]],
        { color: '#8cc4ff', weight: 2.5, opacity: 0.95, dashArray: '7 7' }
      )
    ]).addTo(map);

    const bounds = L.latLngBounds([
      [res.guess.lat, res.guess.lng],
      [res.answer.lat, res.answer.lng]
    ]);
    map.fitBounds(bounds, {
      paddingTopLeft: [46, 46],
      paddingBottomRight: [46, 110],
      maxZoom: 5,
      animate: true,
      duration: 1
    });

    document.getElementById('map').classList.add('locked');
    $('reveal-place').textContent = res.answer.place;
    const isPerfect = res.tier === 'perfect' || res.base >= 99;
    $('perfect-badge').classList.toggle('hidden', !isPerfect);
    if (isPerfect) {
      $('perfect-badge').innerHTML =
        '<img src="/img/beetdigger.svg" alt=""> Perfect \u2014 ' +
        (res.mi <= 1 ? 'right on the pin' : res.mi + ' miles off');
    }
    $('reveal-dist').textContent = res.mi.toLocaleString() + ' mi';
    $('reveal-points').textContent = res.points.toLocaleString();
    $('reveal-points').className = 'v ' + CG.tierClass(res.tier);
    $('reveal-max').textContent = res.max.toLocaleString();
    $('reveal-story').textContent = res.story;
    $('reveal-src').innerHTML =
      'Source: <a href="' + res.src + '" target="_blank" rel="noopener">' +
      res.srcLabel + '</a>';

    const reveal = $('reveal');
    reveal.classList.remove('hidden');
    reveal.classList.remove('reveal-auto');
    void reveal.offsetWidth;
    reveal.classList.add('reveal-auto');

    if (res.km > 250 && pin) pin.setIcon(pinIcon('guess', 'Your guess'));
    $('hint').classList.add('hidden');
    $('lock').classList.add('hidden');
    $('undo').classList.add('hidden');
    $('maphint').innerHTML =
      '<b>' + res.mi.toLocaleString() + ' miles</b> off &middot; ' +
      res.points + ' of ' + res.max + ' points' +
      (isPerfect || res.base < 90
        ? ''
        : ' &middot; <span class="cougar-hint">' +
          (res.base === 98 ? 'one pixel' : 'a little') +
          ' shy of the cougar</span>');

    const next = $('next');
    next.classList.remove('hidden');
    next.textContent = idx === 4 ? 'See your results' : 'Next question';

    // mark dot as done
    pointerDone();

    setScore(score, true);
    if (window.innerWidth < 1000) {
      reveal.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    void q;
  }

  function renderSoFar() {
    const box = $('so-far');
    if (!box) return;
    const items = [];
    for (let i = 0; i < idx; i++) {
      const a = day.answers[round.questions[i].id];
      if (!a) continue;
      items.push(
        '<span>' + CG.emojiFor(a.tier) + ' <b>' + a.place.replace(/,.*$/, '') +
        '</b> +' + a.points + '</span>'
      );
    }
    box.innerHTML = items.length ? '<div class="so-far-label">Round so far</div>' + items.join('') : '';
    box.classList.toggle('hidden', items.length === 0);
  }

  function pointerDone() {
    const dotsArr = $('qdots').children;
    if (dotsArr[idx]) dotsArr[idx].className = 'done';
  }

  /* ------------------------------ actions ----------------------------- */
  async function lockIn() {
    if (!guess || locked || !round) return;
    const q = round.questions[idx];
    const btn = $('lock');
    btn.disabled = true;
    btn.textContent = 'Checking…';

    try {
      const res = await CG.api('/api/guess', {
        method: 'POST',
        body: JSON.stringify({ date: date, id: q.id, lat: guess.lat, lng: guess.lng })
      });
      locked = true;

      day.answers[q.id] = {
        id: q.id,
        place: res.answer.place,
        lat: res.answer.lat,
        lng: res.answer.lng,
        guessLat: res.guess.lat,
        guessLng: res.guess.lng,
        mi: res.mi,
        km: res.km,
        base: res.base,
        mult: res.mult,
        points: res.points,
        max: res.max,
        tier: res.tier,
        story: res.story,
        ts: Date.now()
      };
      day.updated = Date.now();
      CG.saveDay(date, day);

      score += res.points;
      showReveal(res);
    } catch (err) {
      btn.disabled = false;
      btn.textContent = 'Lock in guess';
      CG.toast(err.message || 'Could not lock that in.');
    }
  }

  function nextQuestion() {
    if (idx >= 4) {
      day.submitted = true;
      CG.saveDay(date, day);
      location.href = '/results?date=' + encodeURIComponent(date);
      return;
    }
    idx++;
    render();
  }

  function clearPin() {
    if (locked) return;
    if (pin) map.removeLayer(pin);
    pin = null;
    guess = null;
    $('lock').disabled = true;
    $('lock').textContent = 'Pick a spot on the map';
    $('undo').classList.add('hidden');
    $('maphint').innerHTML = 'Where did it happen? <b>Tap anywhere on the map.</b>';
  }

  /* ------------------------------- boot ------------------------------- */
  async function boot() {
    initMap();
    initRing();

    const wantsDate = CG.param('date');
    const meta = await CG.api('/api/meta');
    today = meta.today;
    date = wantsDate && /^\d{4}-\d{2}-\d{2}$/.test(wantsDate) ? wantsDate : today;

    try {
      round = await CG.api('/api/round?date=' + encodeURIComponent(date));
    } catch (err) {
      document.querySelector('.clue-text').textContent =
        'That round is not available yet. Head back and play today\u2019s.';
      return;
    }

    $('round-label').textContent =
      date === today ? CG.fmtDate(date) : 'Archive · ' + CG.fmtShort(date);

    day = CG.getDay(date);
    if (!day) day = CG.blankDay();
    if (date !== today) day.archive = true;
    score = CG.dayScore(day);

    let start = 0;
    while (start < 5 && day.answers[round.questions[start].id]) start++;
    if (start >= 5) {
      location.replace('/results?date=' + encodeURIComponent(date));
      return;
    }
    idx = start;

    render();
    setScore(score, false);

    $('lock').addEventListener('click', lockIn);
    $('next').addEventListener('click', nextQuestion);
    $('undo').addEventListener('click', clearPin);

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      if (!$('next').classList.contains('hidden')) nextQuestion();
      else if (!locked && guess) lockIn();
    });
  }

  document.addEventListener('DOMContentLoaded', boot);
})();

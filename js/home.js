/* CougarGeoSports — home page */
(function () {
  'use strict';

  const chip = document.getElementById('today-chip');
  const panelDate = document.getElementById('panel-date');
  const panelClue = document.getElementById('panel-clue');
  const cta = document.getElementById('hero-cta');
  const navPlay = document.getElementById('nav-play');
  const streakVal = document.getElementById('streak-val');
  const dots = document.getElementById('hero-dots');
  const deckCount = document.getElementById('deck-count');

  let map = null;

  function initMap() {
    map = L.map('hero-map', {
      zoomControl: false,
      scrollWheelZoom: false,
      doubleClickZoom: false,
      dragging: true,
      worldCopyJump: true,
      attributionControl: true
    }).setView([34, -52], 2);

    CG.addBaseLayer(map);
    CG.addBorders(map);

    const icon = L.divIcon({
      className: '',
      html: '<div class="pin land"><span class="pin-label">Provo, Utah</span></div>',
      iconSize: [22, 22],
      iconAnchor: [11, 11]
    });

    L.marker([40.2338, -111.6585], { icon: icon, interactive: false }).addTo(map);

    setTimeout(() => map.invalidateSize(), 60);
    setTimeout(() => map.flyTo([38, -80], 2.6, { duration: 2.2 }), 500);
  }

  async function boot() {
    try {
      const [meta, round] = await Promise.all([CG.api('/api/meta'), CG.api('/api/round')]);
      const today = meta.today;
      const day = CG.getDay(today);
      const answered = day ? Object.keys(day.answers).length : 0;
      const done = CG.completed(day);

      chip.textContent = CG.fmtDate(today);
      panelDate.textContent = CG.fmtDate(today).toUpperCase();
      if (round.questions[0]) panelClue.textContent = round.questions[0].prompt;

      streakVal.textContent = CG.streak(today);

      dots.innerHTML = '';
      for (let i = 0; i < 5; i++) {
        const d = document.createElement('i');
        if (i < answered) d.className = 'on';
        dots.appendChild(d);
      }

      if (done) {
        cta.textContent = 'See today\u2019s results';
        cta.href = '/results/';
        navPlay.textContent = 'Results';
        navPlay.href = '/results/';
      } else if (answered > 0) {
        cta.textContent = 'Continue \u2014 question ' + (answered + 1) + ' of 5';
        navPlay.textContent = 'Continue';
      }

      if (meta.questions) {
        deckCount.textContent =
          meta.questions + ' verified questions and counting \u2014 every reveal links to its source.';
      }
    } catch (err) {
      chip.textContent = 'Round unavailable';
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMap();
    boot();
  });
})();

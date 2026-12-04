/* CougarGeoSports — scoring explainer page */
(function () {
  'use strict';

  // Must match data/rounds.js
  function pointsForMiles(mi) {
    const km = mi * 1.609344;
    return Math.max(0, Math.min(100, Math.round(100 * Math.exp(-Math.pow(km / 1200, 0.9)))));
  }

  function buildTable() {
    const rows = [0, 25, 50, 100, 250, 500, 1000, 2000, 3000, 5000];
    const body = document.getElementById('score-table');
    body.innerHTML = rows
      .map(function (mi) {
        const pts = pointsForMiles(mi);
        const verdict =
          pts >= 90 ? 'Bullseye' :
          pts >= 70 ? 'Same metro' :
          pts >= 50 ? 'Right region' :
          pts >= 20 ? 'Wrong state' :
          pts >= 1 ? 'Wrong country' : 'Different hemisphere';
        return (
          '<tr><td>' + (mi === 0 ? 'On the pin' : mi.toLocaleString() + ' mi') + '</td>' +
          '<td><strong>' + pts + '</strong></td>' +
          '<td class="muted">' + verdict + '</td></tr>'
        );
      })
      .join('');
  }

  function buildCurve() {
    const svg = document.getElementById('curve');
    const W = 620, H = 230;
    const padL = 38, padR = 12, padT = 12, padB = 30;
    const maxMi = 5000;

    const x = (mi) => padL + (mi / maxMi) * (W - padL - padR);
    const y = (pts) => padT + (1 - pts / 100) * (H - padT - padB);

    let path = '';
    for (let mi = 0; mi <= maxMi; mi += 20) {
      const px = x(mi).toFixed(1);
      const py = y(pointsForMiles(mi)).toFixed(1);
      path += (mi === 0 ? 'M' : 'L') + px + ' ' + py + ' ';
    }

    const gridLines = [0, 25, 50, 75, 100]
      .map(function (v) {
        return (
          '<line x1="' + padL + '" x2="' + (W - padR) + '" y1="' + y(v) + '" y2="' + y(v) +
          '" stroke="rgba(120,170,255,0.14)" stroke-width="1"/>' +
          '<text x="' + (padL - 8) + '" y="' + (y(v) + 4) +
          '" fill="#63798f" font-size="10" text-anchor="end" font-family="Inter,sans-serif">' + v + '</text>'
        );
      })
      .join('');

    const ticks = [0, 1000, 2000, 3000, 4000, 5000]
      .map(function (mi) {
        return (
          '<text x="' + x(mi) + '" y="' + (H - 8) +
          '" fill="#63798f" font-size="10" text-anchor="middle" font-family="Inter,sans-serif">' +
          (mi === 0 ? '0' : mi / 1000 + 'k') + '</text>'
        );
      })
      .join('');

    svg.innerHTML =
      '<defs><linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#2e7dff" stop-opacity="0.35"/>' +
      '<stop offset="100%" stop-color="#2e7dff" stop-opacity="0"/>' +
      '</linearGradient></defs>' +
      gridLines +
      '<path d="' + path + ' L ' + x(maxMi) + ' ' + y(0) + ' L ' + x(0) + ' ' + y(0) + ' Z" fill="url(#fill)"/>' +
      '<path d="' + path + '" fill="none" stroke="#63abff" stroke-width="2.5" stroke-linecap="round"/>' +
      ticks +
      '<text x="' + (padL + 6) + '" y="' + (y(100) + 18) +
      '" fill="#8ba1bd" font-size="10" font-family="Inter,sans-serif">100 pts</text>' +
      '';
  }

  document.addEventListener('DOMContentLoaded', function () {
    buildTable();
    buildCurve();
  });
})();

/* Daylight: the page and its sculpture are lit by the sun's real position over Hong Kong. */
(() => {
  'use strict';
  const LAT = 22.304 * Math.PI / 180, LON = 114.18, rad = Math.PI / 180;
  // Low-precision solar position (about a degree), plenty for a lamp.
  function sun(date) {
    const d = date / 86400000 - 10957.5, g = (357.529 + .98560028 * d) * rad;
    const l = (280.459 + .98564736 * d + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * rad, tilt = 23.439 * rad;
    const dec = Math.asin(Math.sin(tilt) * Math.sin(l)), ra = Math.atan2(Math.cos(tilt) * Math.sin(l), Math.cos(l));
    const hour = ((18.697374558 + 24.06570982441908 * d) * 15 + LON) * rad - ra;
    const up = Math.asin(Math.sin(LAT) * Math.sin(dec) + Math.cos(LAT) * Math.cos(dec) * Math.cos(hour));
    return { altitude: up / rad, east: -Math.cos(dec) * Math.sin(hour) };
  }
  // Altitude in degrees, then the light it gives: colour, strength, and a multiplier for the gold.
  const LIGHT = [
    [-18, [92, 112, 168], .30, [.92, .95, 1.04]], [-6, [124, 104, 160], .34, [.98, .9, 1]], [0, [226, 112, 66], .46, [1.12, .84, .68]],
    [10, [240, 162, 88], .42, [1.1, .94, .78]], [30, [238, 200, 146], .34, [1.03, 1, .94]], [70, [255, 236, 206], .34, [1.02, 1.03, 1.02]]
  ];
  function lightAt(alt) {
    const i = LIGHT.findIndex(k => k[0] > alt);
    if (i === 0) return LIGHT[0]; if (i < 0) return LIGHT[LIGHT.length - 1];
    const a = LIGHT[i - 1], b = LIGHT[i], t = (alt - a[0]) / (b[0] - a[0]), m = (x, y) => x + (y - x) * t;
    return [alt, a[1].map((v, j) => m(v, b[1][j])), m(a[2], b[2]), a[3].map((v, j) => m(v, b[3][j]))];
  }
  const phase = (alt, east) => alt > 35 && Math.abs(east) < .4 ? 'midday' : alt > 10 ? (east > 0 ? 'morning light' : 'afternoon light') : alt > -1 ? (east > 0 ? 'sunrise' : 'sunset') : alt > -12 ? (east > 0 ? 'first light' : 'dusk') : 'night';
  globalThis.Daylight = { sun, lightAt, phase };
  if (typeof document === 'undefined') return;

  const clock = document.querySelector('.rail time'), rail = clock?.closest('.label');
  if (!rail) return;
  const sky = document.createElement('div');
  sky.className = 'skylight'; sky.setAttribute('aria-hidden', 'true'); document.body.prepend(sky);
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'label daylight-open'; button.setAttribute('aria-expanded', 'false'); button.setAttribute('aria-controls', 'daylight');
  button.innerHTML = '<svg width="34" height="20" viewBox="0 0 34 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="M2 15a15 13 0 0 1 30 0" stroke-opacity=".55"/><path d="M0 15h34" stroke-opacity=".35"/><circle r="3.2" fill="currentColor" stroke="none"/></svg><span>Hong Kong <time></time>, <span class="daylight-name"></span></span>';
  rail.replaceWith(button);
  const panel = document.createElement('div');
  panel.id = 'daylight'; panel.className = 'daylight'; panel.hidden = true;
  panel.innerHTML = '<label for="daylight-hour">This page is lit by the sun over Hong Kong. Turn the day.</label><input id="daylight-hour" type="range" min="0" max="1439" step="1"><button type="button">Back to now</button>';
  button.after(panel);
  const range = panel.querySelector('input'), disc = button.querySelector('circle'), time = button.querySelector('time'), name = button.querySelector('.daylight-name');
  const OFFSET = 8 * 3600000, DAY = 86400000;
  let chosen = null;
  const pad = n => String(n).padStart(2, '0');
  function light() {
    const now = Date.now(), minutes = Math.floor((now + OFFSET) % DAY / 60000), shown = chosen ?? minutes;
    const at = now + (shown - minutes) * 60000, { altitude, east } = sun(at), [, colour, strength, metal] = lightAt(altitude);
    const text = pad(Math.floor(shown / 60)) + ':' + pad(shown % 60), root = document.documentElement.style;
    time.textContent = text; name.textContent = phase(altitude, east);
    if (chosen === null) range.value = minutes;
    range.setAttribute('aria-valuetext', text + ', ' + phase(altitude, east));
    range.style.setProperty('--at', shown / 1439 * 100 + '%');
    const x = Math.max(-1, Math.min(1, altitude > -6 ? -east : .55));
    root.setProperty('--sun', colour.map(Math.round).join(' ')); root.setProperty('--sun-strength', strength.toFixed(3));
    root.setProperty('--sun-x', 50 - x * -42 + '%'); root.setProperty('--sun-y', Math.max(-4, 62 - Math.max(-10, altitude) * .9) + '%');
    const a = Math.PI * (1 - (x + 1) / 2);
    disc.setAttribute('cx', 17 + Math.cos(a) * 15); disc.setAttribute('cy', altitude > -1 ? 15 - Math.sin(a) * 13 : 17.5); disc.setAttribute('opacity', altitude > -1 ? 1 : .45);
    globalThis.hkLight = { metal, side: x, altitude };
    dispatchEvent(new Event('hk-light'));
  }
  button.onclick = () => { panel.hidden = !panel.hidden; button.setAttribute('aria-expanded', String(!panel.hidden)); if (!panel.hidden) range.focus(); };
  range.oninput = () => { chosen = Number(range.value); light(); };
  panel.querySelector('button').onclick = () => { chosen = null; light(); };
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { panel.hidden = true; button.setAttribute('aria-expanded', 'false'); button.focus(); } });
  light(); setInterval(light, 10000);
})();

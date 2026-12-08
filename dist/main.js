const clock = document.querySelector('#clock');
const formatter = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Hong_Kong', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
function tick() {
  const now = new Date();
  clock.textContent = formatter.format(now) + ' HKT';
  clock.dateTime = now.toISOString();
}
tick();
setInterval(tick, 15000);
const stops = [...document.querySelectorAll('[data-stop]')];
function syncRoute() {
  for (const stop of stops) {
    if (location.hash === stop.hash) stop.setAttribute('aria-current', 'location');
    else stop.removeAttribute('aria-current');
  }
}
addEventListener('hashchange', syncRoute);
syncRoute();

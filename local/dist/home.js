const clock = document.querySelector('time');
const format = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Hong_Kong', hour:'2-digit', minute:'2-digit'});
function tick() { clock.textContent = format.format(new Date()); }
tick();
setInterval(tick, 10000);

const tabs = document.querySelector('.tabs');
const choices = [...tabs.querySelectorAll('button')];
const panels = choices.map(button => document.getElementById(button.getAttribute('aria-controls')));
function showProject(index) {
  panels.forEach((panel, i) => {
    choices[i].setAttribute('aria-pressed', String(i === index));
    panel.hidden = i !== index;
    if (panel.hidden) panel.querySelector('video')?.pause();
  });
}
function syncProject() {
  const index = panels.findIndex(panel => '#' + panel.id === location.hash);
  if(location.hash==='#work' || !location.hash) showProject(0);
  if (index >= 0) {
    showProject(index);
    document.querySelector('#work').scrollIntoView();
  }
}
choices.forEach((choice,i) => choice.addEventListener('click', () => {
  showProject(i);
  const hash='#'+panels[i].id;
  if(location.hash!==hash) history.pushState(null,'',hash);
}));
tabs.hidden = false;
showProject(0);
syncProject();
window.addEventListener('hashchange', syncProject);

const copy = document.querySelector('#copy');
if (navigator.clipboard) {
  copy.hidden = false;
  let reset;
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(copy.previousElementSibling.textContent);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Select the address to copy';
    }
    clearTimeout(reset);
    reset = setTimeout(() => copy.textContent = 'Copy email', 2500);
  };
}

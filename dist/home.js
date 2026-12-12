const clock = document.querySelector('.rail time');
const format = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Hong_Kong', hour:'2-digit', minute:'2-digit'});
function tick() { clock.textContent = format.format(new Date()); }
tick();
setInterval(tick, 10000);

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

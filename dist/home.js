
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

// A link to a closed drawer opens it.
function openDrawer(hash) {
  const drawer = hash.length > 1 && document.getElementById(hash.slice(1));
  if (drawer && drawer.tagName === 'DETAILS') drawer.open = true;
}
document.addEventListener('click', event => {
  const link = event.target.closest('a[href*="#"]');
  if (link) openDrawer(link.hash);
}, true);
addEventListener('hashchange', () => openDrawer(location.hash));
openDrawer(location.hash);

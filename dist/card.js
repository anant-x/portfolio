/* A calling card engraved for whoever is visiting. Drawn in the browser; the name never leaves it. */
(() => {
  'use strict';
  const root = document.querySelector('[data-card]');
  if (!root || !globalThis.Seal) return;
  root.innerHTML = `<div class="card-stage"><canvas width="1260" height="720" role="img"></canvas></div>
   <form class="card-form"><h3>Take my card</h3><p>Type your name and the seal is cut from its letters.</p>
   <label for="card-name">Engraved for</label><div><input id="card-name" maxlength="28" autocomplete="off" placeholder="Your name"><button type="submit">Save the card</button></div><small>It’s drawn on your device. Your name isn’t sent or stored.</small></form>`;
  const canvas = root.querySelector('canvas'), c = canvas.getContext('2d'), input = root.querySelector('input'), stage = root.querySelector('.card-stage');
  const face = document.createElement('canvas'); face.width = face.height = 560;
  const seal = new Seal.Engraving(face); seal.mask.width = seal.mask.height = 560;
  let frame = 0;
  function gold() {
    const g = c.createLinearGradient(0, 0, 1260, 720);
    [['0', '#f6dcae'], ['.4', '#cf9f60'], ['.56', '#fbe7c2'], ['1', '#b98a4f']].forEach(([a, b]) => g.addColorStop(Number(a), b)); return g;
  }
  function draw() {
    frame = 0;
    const name = input.value.trim();
    seal.set(Seal.sha256('card:' + (name.toLowerCase() || 'anant arora')), { animate: false });
    seal.text = false; seal.stroke(); seal.paint();
    const back = c.createLinearGradient(0, 0, 1260, 720); back.addColorStop(0, '#1d1914'); back.addColorStop(.55, '#100e0c'); back.addColorStop(1, '#17130e');
    c.fillStyle = back; c.fillRect(0, 0, 1260, 720);
    c.save(); c.globalAlpha = .1; c.drawImage(seal.mask, 500, -240, 1200, 1200); c.restore();
    c.strokeStyle = '#e7c39266'; c.lineWidth = 1.5; c.strokeRect(34, 34, 1192, 652); c.strokeStyle = '#e7c39226'; c.strokeRect(44, 44, 1172, 632);
    c.drawImage(face, 800, 180, 360, 360);
    c.textBaseline = 'alphabetic'; c.fillStyle = '#f5efe3'; c.font = '400 118px "Bodoni Moda", Georgia, serif'; c.fillText('Anant', 92, 210);
    c.fillStyle = gold(); c.font = 'italic 400 118px "Bodoni Moda", Georgia, serif'; c.fillText('Arora.', 92, 318);
    c.fillStyle = '#cfc8bc'; c.font = '400 27px "Hanken Grotesk", sans-serif';
    c.fillText('Computing, The Hong Kong Polytechnic University', 96, 388);
    c.fillText('anantarorax@gmail.com', 96, 446); c.fillText('github.com/anant-x', 96, 486);
    c.fillStyle = '#e7c392'; let size = 40; const line = name ? 'Engraved for ' + name : 'Engraved for you';
    do { c.font = 'italic 400 ' + size + 'px "Bodoni Moda", Georgia, serif'; } while (c.measureText(line).width > 660 && --size > 20);
    c.fillText(line, 96, 622);
    canvas.setAttribute('aria-label', 'Calling card for Anant Arora, ' + line.toLowerCase());
  }
  const ask = () => { frame ||= requestAnimationFrame(draw); };
  input.addEventListener('input', ask);
  root.querySelector('form').addEventListener('submit', e => {
    e.preventDefault(); draw();
    canvas.toBlob(blob => {
      const a = document.createElement('a'), url = URL.createObjectURL(blob);
      a.href = url; a.download = 'anant-arora-card.png'; a.click(); setTimeout(() => URL.revokeObjectURL(url), 4000);
    }, 'image/png');
  });
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  stage.addEventListener('pointermove', e => {
    if (still.matches || e.pointerType !== 'mouse') return;
    const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    canvas.style.setProperty('--ry', (x - .5) * 16 + 'deg'); canvas.style.setProperty('--rx', (.5 - y) * 12 + 'deg');
    stage.style.setProperty('--gx', x * 100 + '%'); stage.style.setProperty('--gy', y * 100 + '%');
  });
  stage.addEventListener('pointerleave', () => { canvas.style.removeProperty('--ry'); canvas.style.removeProperty('--rx'); });
  const fonts = ['118px "Bodoni Moda"', 'italic 118px "Bodoni Moda"', '27px "Hanken Grotesk"'].map(f => document.fonts?.load(f));
  draw(); Promise.all(fonts).then(draw, () => {});
})();

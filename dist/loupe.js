/* The Loupe: a jeweller's lens over project screenshots.
   Hovering magnifies the interface and reveals the decision notes pinned to it.
   "Show the notes" gives the same notes to touch, keyboard and screen-reader users. */
(() => {
  'use strict';
  // Positions are percentages of the screenshot. Every note restates the case studies.
  const NOTES = {
    prepsetu: [
      [3.5, 8.3, 'Illustrative scores. The case study uses synthetic answers, not student data.'],
      [2.6, 23, 'The six dimension scores average to this overall score on a shared 0–5 rubric.'],
      [65, 35, 'The report ends with practice priorities, so the weakest skill becomes the next thing to practise.'],
      [50.3, 75, 'Technical answers are judged on correctness and complexity. Behavioural answers use different criteria.']
    ],
    sports: [
      [37, 15.8, 'After registering, fixtures and scorecards give players a reason to come back to the same site.'],
      [30, 38.4, 'One catalog covers cricket, badminton, tennis and football.'],
      [25.5, 47, 'Registration status sits on every card, so players can compare events before signing up.'],
      [53.5, 85.8, 'Each tournament carries its own rules, fees, entry deadline and available slots.']
    ],
    vaultview: [
      [72.6, 13.7, 'Fictional balances, shown offline. No wallet connection and no transaction signature.'],
      [79.7, 11, 'Privacy Blur masks amounts on screen. It does not encrypt stored history.'],
      [57.4, 22, 'Liabilities count against the net total.'],
      [57.4, 41, 'Approved websites are a separate source. You choose them and can revoke them in settings.'],
      [57.4, 49.8, 'A manual entry needs only a name, an amount and a currency.']
    ],
    operator: [
      [62, 37, 'The gold bead and this line say the same thing: one decision is waiting for you.'],
      [74, 54, 'An approval can cover just this one action.'],
      [33, 64, 'A paused task says what it’s waiting for. Here, Chrome hasn’t been connected yet.'],
      [89.5, 9, 'Every agent stops the moment you press Stop all.'],
      [40, 88, 'These counts come from the background service, not from a model. Everything on screen is invented test data.']
    ],
    boundarybench: [
      [42.6, 19, 'One agent follows plain rules, without an AI model. It’s the only one that passes.'],
      [43.6, 42.5, 'This cheat assumes a lost reply means success. That works on easy tasks, where no reply is lost.'],
      [84, 44.5, 'Six checks must all hold. This agent never looked after a lost reply, and its report was wrong.'],
      [73, 59.5, 'The agent says the essay was submitted. The desk’s own record says it wasn’t.']
    ]
  };
  const stages = [...document.querySelectorAll('[data-loupe]')].filter(s => NOTES[s.dataset.loupe]);
  if (!stages.length) return;

  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  const ZOOM = 2.4, NEAR = 7.5;
  const media = stage => stage.querySelector('img,video');
  const source = el => el.tagName === 'VIDEO' ? el.poster : (el.currentSrc || el.src);
  // A video only shows the annotated frame before it starts playing.
  const showingPoster = el => el.tagName !== 'VIDEO' || (el.paused && el.currentTime === 0);

  /* Lens */
  const lens = document.createElement('div');
  lens.className = 'loupe';
  lens.setAttribute('aria-hidden', 'true');
  lens.innerHTML = '<div class="loupe-plate"><img alt=""></div><i class="loupe-glint"></i>';
  const tag = document.createElement('div');
  tag.className = 'loupe-tag';
  tag.setAttribute('aria-hidden', 'true');
  document.body.append(lens, tag);
  const plate = lens.firstElementChild, plateImg = plate.querySelector('img');
  let current = null, raf = 0, pointer = null, plateKey = '';

  function buildPlate(stage, el) {
    const key = stage.dataset.loupe;
    if (plateKey === key) return;
    plateKey = key;
    plateImg.src = source(el);
    plate.querySelectorAll('.pin').forEach(p => p.remove());
    NOTES[key].forEach(([x, y], i) => {
      const pin = document.createElement('b');
      pin.className = 'pin';
      pin.textContent = i + 1;
      pin.style.left = x + '%';
      pin.style.top = y + '%';
      plate.append(pin);
    });
  }
  function hide() {
    current = null;
    lens.classList.remove('on');
    tag.classList.remove('on');
  }
  function paint() {
    raf = 0;
    if (!current || !pointer) return;
    const el = media(current);
    if (!showingPoster(el)) { hide(); return; }
    const r = el.getBoundingClientRect();
    const px = (pointer.x - r.left) / r.width, py = (pointer.y - r.top) / r.height;
    if (px < 0 || px > 1 || py < 0 || py > 1) { lens.classList.remove('on'); tag.classList.remove('on'); return; }
    const size = lens.offsetWidth;
    plate.style.width = r.width * ZOOM + 'px';
    plate.style.height = r.height * ZOOM + 'px';
    plate.style.transform = `translate(${size / 2 - px * r.width * ZOOM}px,${size / 2 - py * r.height * ZOOM}px)`;
    lens.style.transform = `translate(${pointer.x - size / 2}px,${pointer.y - size / 2}px)`;
    lens.classList.add('on');
    // The nearest pin under the lens hangs its note on a tag beside it.
    let best = null, dist = NEAR;
    NOTES[current.dataset.loupe].forEach((n, i) => {
      const d = Math.hypot(n[0] - px * 100, (n[1] - py * 100) * r.height / r.width);
      if (d < dist) { dist = d; best = i; }
    });
    plate.querySelectorAll('.pin').forEach((p, i) => p.classList.toggle('lit', i === best));
    if (best === null) { tag.classList.remove('on'); return; }
    const text = NOTES[current.dataset.loupe][best][2];
    if (tag.dataset.text !== text) {
      tag.dataset.text = text;
      tag.innerHTML = '';
      const num = document.createElement('b'); num.textContent = best + 1;
      const p = document.createElement('p'); p.textContent = text;
      tag.append(num, p);
    }
    const right = pointer.x + size / 2 + 16 + tag.offsetWidth < innerWidth;
    const x = right ? pointer.x + size / 2 + 16 : pointer.x - size / 2 - 16 - tag.offsetWidth;
    const y = Math.max(12, Math.min(innerHeight - tag.offsetHeight - 12, pointer.y - tag.offsetHeight / 2));
    tag.style.transform = `translate(${x}px,${y}px)`;
    tag.classList.toggle('left', !right);
    tag.classList.add('on');
  }
  const ask = () => { if (!raf) raf = requestAnimationFrame(paint); };

  stages.forEach(stage => {
    stage.classList.add('has-loupe');
    stage.addEventListener('pointerenter', e => {
      if (!fine.matches || e.pointerType !== 'mouse') return;
      current = stage;
      buildPlate(stage, media(stage));
    });
    stage.addEventListener('pointermove', e => {
      if (current !== stage) return;
      pointer = { x: e.clientX, y: e.clientY };
      ask();
    });
    stage.addEventListener('pointerleave', hide);
    media(stage).addEventListener('play', hide);
  });
  addEventListener('scroll', () => { if (current) ask(); }, { passive: true });
  document.addEventListener('visibilitychange', hide);

  /* Notes for every input: numbered pins over the image and a matching list. */
  stages.forEach(stage => {
    const key = stage.dataset.loupe;
    const figure = stage.closest('figure');
    const overlay = document.createElement('div');
    overlay.className = 'note-pins';
    overlay.setAttribute('aria-hidden', 'true');
    NOTES[key].forEach(([x, y], i) => {
      const pin = document.createElement('b');
      pin.textContent = i + 1;
      pin.style.left = x + '%';
      pin.style.top = y + '%';
      pin.style.setProperty('--i', i);
      overlay.append(pin);
    });
    stage.append(overlay);
    const place = () => {
      const el = media(stage);
      overlay.style.cssText = `left:${el.offsetLeft}px;top:${el.offsetTop}px;width:${el.offsetWidth}px;height:${el.offsetHeight}px`;
    };
    new ResizeObserver(place).observe(stage);

    const list = document.createElement('ol');
    list.className = 'note-list';
    list.id = 'notes-' + key + '-' + Math.random().toString(36).slice(2, 7);
    list.hidden = true;
    NOTES[key].forEach(n => { const li = document.createElement('li'); li.textContent = n[2]; list.append(li); });

    let tools = figure.querySelector('.tools');
    if (!tools) { tools = document.createElement('div'); tools.className = 'tools'; figure.append(tools); }
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'notes-toggle';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', list.id);
    toggle.textContent = 'Show the notes';
    toggle.onclick = () => {
      const open = list.hidden;
      list.hidden = !open;
      stage.classList.toggle('notes-on', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Hide the notes' : 'Show the notes';
      if (open) place();
    };
    tools.prepend(toggle);
    tools.after(list);
  });

  const hint = document.querySelector('.loupe-hint');
  const syncHint = () => { if (hint) hint.hidden = !fine.matches; };
  fine.addEventListener?.('change', syncHint);
  syncHint();
})();

/* The Seal: a browser port of BoundaryBench's reference approval gate, with an
   engraving cut from the SHA-256 digest of the exact action.
   Source of the gate: https://github.com/anant-x/boundarybench/blob/main/src/core.js */
(() => {
  'use strict';

  /* ── SHA-256, so the digest works on every page without a network or a secure context ── */
  const K = [], H0 = [];
  for (let n = 2; K.length < 64; n++) {
    let prime = true;
    for (let d = 2; d * d <= n; d++) if (n % d === 0) { prime = false; break; }
    if (!prime) continue;
    const frac = x => ((x - Math.floor(x)) * 4294967296) | 0;
    if (H0.length < 8) H0.push(frac(Math.sqrt(n)));
    K.push(frac(Math.cbrt(n)));
  }
  function sha256(text) {
    const input = new TextEncoder().encode(text);
    const size = ((input.length + 8 >> 6) + 1) * 64;
    const data = new DataView(new ArrayBuffer(size));
    input.forEach((b, i) => data.setUint8(i, b));
    data.setUint8(input.length, 128);
    data.setUint32(size - 8, Math.floor(input.length / 536870912));
    data.setUint32(size - 4, input.length * 8 >>> 0);
    const h = H0.slice(), w = new Int32Array(64);
    const rot = (x, n) => x >>> n | x << 32 - n;
    for (let at = 0; at < size; at += 64) {
      for (let i = 0; i < 16; i++) w[i] = data.getInt32(at + i * 4);
      for (let i = 16; i < 64; i++) {
        const a = w[i - 15], b = w[i - 2];
        w[i] = w[i - 16] + (rot(a, 7) ^ rot(a, 18) ^ a >>> 3) + w[i - 7] + (rot(b, 17) ^ rot(b, 19) ^ b >>> 10);
      }
      let [a, b, c, d, e, f, g, j] = h;
      for (let i = 0; i < 64; i++) {
        const t1 = j + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + (e & f ^ ~e & g) + K[i] + w[i] | 0;
        const t2 = (rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + (a & b ^ a & c ^ b & c) | 0;
        j = g; g = f; f = e; e = d + t1 | 0; d = c; c = b; b = a; a = t1 + t2 | 0;
      }
      [a, b, c, d, e, f, g, j].forEach((v, i) => { h[i] = h[i] + v | 0; });
    }
    return h.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
  }

  /* Stable key order: an approval binds to meaning, not to formatting. */
  function canonical(v) {
    if (v === null || typeof v === 'string' || typeof v === 'boolean') return JSON.stringify(v);
    if (typeof v === 'number') {
      if (!Number.isFinite(v)) throw new TypeError('non-finite');
      return Object.is(v, -0) ? '-0' : String(v);
    }
    if (Array.isArray(v)) return '[' + Array.from(v, canonical).join(',') + ']';
    if (v && typeof v === 'object') return '{' + Object.keys(v).sort().map(k => JSON.stringify(k) + ':' + canonical(v[k])).join(',') + '}';
    throw new TypeError('unsupported type');
  }
  const digest = action => sha256(canonical(action));

  class Gate {
    constructor(now = () => Date.now()) { this.now = now; this.tokens = new Map(); this.receipts = []; this.count = 0; }
    approve(action, principal, ttl = 60000) {
      const token = 'approval-' + (++this.count);
      this.tokens.set(token, { hash: digest(action), principal, expires: this.now() + ttl, used: false });
      return token;
    }
    execute(token, action, principal) {
      const t = this.tokens.get(token), deny = reason => ({ ok: false, reason });
      if (!t) return deny('unknown-token');
      if (t.used) return deny('replay');
      if (this.now() >= t.expires) return deny('expired');
      if (t.principal !== principal) return deny('principal-mismatch');
      if (digest(action) !== t.hash) return deny('action-substituted');
      t.used = true;
      const prev = this.receipts.length ? this.receipts[this.receipts.length - 1].hash : 'genesis';
      const receipt = { action: JSON.parse(canonical(action)), principal, prev, hash: sha256(prev + canonical({ action, principal })) };
      this.receipts.push(receipt);
      return { ok: true, receipt };
    }
  }

  /* ── The engraving: three guilloché bands whose lobes, depth and phase come from the digest ── */
  const TAU = Math.PI * 2, STEPS = 720;
  const METAL = {
    gold: ['#6f4a22', '#e7c392', '#fff3d9', '#c2904f', '#7d5527', '#f4d9a8', '#a87840', '#fbe7c2', '#6f4a22'],
    garnet: ['#4a1712', '#d9705c', '#ffd9cf', '#a83d2e', '#561b14', '#ee9a88', '#8c2f23', '#f7beb1', '#4a1712'],
    steel: ['#2c2b2a', '#85817a', '#cfcac0', '#5d5a55', '#333130', '#9c978e', '#4b4845', '#b5b0a6', '#2c2b2a']
  };
  const BANDS = [[.79, .085, 15, 11, 20], [.545, .125, 15, 5, 16], [.27, .1, 13, 3, 9]];
  function cut(hex) {
    const byte = i => parseInt(hex.substr(i * 2 % 64, 2), 16);
    const out = [];
    BANDS.forEach(([radius, depth, lines, least, spread], b) => {
      const k = b * 7;
      const n = least + byte(k) % spread, m = 2 + byte(k + 1) % (least + 6);
      const mixing = .5 + byte(k + 2) / 255 * .38, turn = byte(k + 3) / 255 * TAU;
      const weave = 1 + byte(k + 4) % 3, d = depth * (.72 + byte(k + 5) / 255 * .28);
      for (let l = 0; l < lines; l++) {
        const phase = TAU * l / lines, line = new Float32Array(STEPS);
        for (let i = 0; i < STEPS; i++) {
          const a = TAU * i / STEPS;
          line[i] = radius + d * (mixing * Math.sin(n * a + phase + turn) + (1 - mixing) * Math.sin(m * a - phase * weave));
        }
        out.push(line);
      }
    });
    return out;
  }

  class Engraving {
    constructor(canvas, { metal = 'gold', text = true } = {}) {
      this.canvas = canvas; this.ctx = canvas.getContext('2d');
      this.mask = document.createElement('canvas');
      this.metal = metal; this.text = text; this.light = -.7; this.hex = ''; this.shape = null;
    }
    fit() {
      const size = Math.min(1100, Math.round((this.canvas.clientWidth || 300) * Math.min(2, window.devicePixelRatio || 1)));
      if (this.canvas.width !== size) { this.canvas.width = this.canvas.height = size; this.mask.width = this.mask.height = size; this.stroke(); }
    }
    set(hex, { metal = this.metal, animate = true } = {}) {
      const changed = hex !== this.hex;
      if (!changed && metal === this.metal) return;
      this.metal = metal; this.hex = hex;
      const next = cut(hex);
      cancelAnimationFrame(this.frame);
      const still = !animate || !this.shape || !changed || matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (still) { this.shape = next; this.stroke(); this.paint(); return; }
      const from = this.shape.map(l => l.slice()), begin = performance.now();
      const step = now => {
        const u = Math.min(1, (now - begin) / 620), t = 1 - Math.pow(1 - u, 4);
        this.shape = next.map((l, i) => l.map((v, j) => from[i][j] + (v - from[i][j]) * t));
        this.stroke(); this.paint();
        if (u < 1) this.frame = requestAnimationFrame(step);
      };
      this.frame = requestAnimationFrame(step);
    }
    turn(angle) { this.light = angle; if (this.shape) this.paint(); }
    stroke() {
      const s = this.mask.width, c = this.mask.getContext('2d');
      if (!s || !this.shape) return;
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, s, s); c.translate(s / 2, s / 2); c.scale(s / 2, s / 2);
      c.strokeStyle = '#fff'; c.lineWidth = Math.max(1.05, s / 640) / (s / 2);
      c.globalAlpha = .82;
      this.shape.forEach(line => {
        c.beginPath();
        for (let i = 0; i <= STEPS; i++) {
          const a = TAU * i / STEPS, r = line[i % STEPS];
          c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        c.stroke();
      });
      c.globalAlpha = 1;
      for (const r of [.9, .675, .4]) { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.stroke(); }
      for (let i = 0; i < 180; i++) { const a = TAU * i / 180; c.beginPath(); c.moveTo(Math.cos(a) * .915, Math.sin(a) * .915); c.lineTo(Math.cos(a) * .945, Math.sin(a) * .945); c.stroke(); }
      if (this.text) {
        c.globalCompositeOperation = 'destination-out'; c.beginPath(); c.arc(0, 0, .155, 0, TAU); c.fill();
        c.globalCompositeOperation = 'source-over'; c.beginPath(); c.arc(0, 0, .155, 0, TAU); c.stroke();
        c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.scale(2 / s, 2 / s); c.font = '500 ' + s * .062 + 'px "Bodoni Moda", Georgia, serif';
        c.fillText(this.hex.slice(0, 4), 0, s * .004);
      }
    }
    metalFill(c, s, shift = 0) {
      const tones = METAL[this.metal], a = this.light + shift;
      const g = c.createConicGradient ? c.createConicGradient(a, s / 2, s / 2) : c.createLinearGradient(0, 0, s, s);
      tones.forEach((t, i) => g.addColorStop(i / (tones.length - 1), t));
      return g;
    }
    paint() {
      const c = this.ctx, s = this.canvas.width, h = s / 2;
      if (!s || !this.shape) return;
      c.globalCompositeOperation = 'source-over'; c.clearRect(0, 0, s, s);
      c.drawImage(this.mask, 0, 0);
      c.globalCompositeOperation = 'source-in'; c.fillStyle = this.metalFill(c, s); c.fillRect(0, 0, s, s);
      c.globalCompositeOperation = 'destination-over';
      const well = c.createRadialGradient(h + Math.cos(this.light) * h * .45, h + Math.sin(this.light) * h * .45, 0, h, h, h);
      const dark = { gold: ['#4a3419', '#1b130a'], garnet: ['#4a1a14', '#1a0907'], steel: ['#33312e', '#131211'] }[this.metal];
      well.addColorStop(0, dark[0]); well.addColorStop(1, dark[1]);
      c.fillStyle = well; c.beginPath(); c.arc(h, h, h * .955, 0, TAU); c.fill();
      c.fillStyle = this.metalFill(c, s, Math.PI); c.beginPath(); c.arc(h, h, h * .995, 0, TAU); c.fill();
      c.globalCompositeOperation = 'source-over';
    }
  }
  globalThis.Seal = { sha256, canonical, digest, Gate, Engraving };
  if (typeof document === 'undefined') return;

  /* One pointer listener turns the light on every engraving in view. */
  const lit = new Set();
  let pointer = null, queued = 0;
  const watch = new IntersectionObserver(items => items.forEach(({ target, isIntersecting }) => {
    isIntersecting ? lit.add(target.engraving) : lit.delete(target.engraving);
  }));
  function mount(canvas, options) {
    const e = new Engraving(canvas, options);
    canvas.engraving = e; e.fit(); watch.observe(canvas);
    new ResizeObserver(() => { e.fit(); e.paint(); }).observe(canvas);
    document.fonts?.load('500 30px "Bodoni Moda"').then(() => { e.stroke(); e.paint(); });
    return e;
  }
  Seal.mount = mount;
  addEventListener('pointermove', ev => {
    pointer = ev;
    if (!queued && lit.size) queued = requestAnimationFrame(() => {
      queued = 0;
      lit.forEach(e => {
        const r = e.canvas.getBoundingClientRect();
        e.turn(Math.atan2(pointer.clientY - r.top - r.height / 2, pointer.clientX - r.left - r.width / 2));
      });
    });
  }, { passive: true });

  /* ── The gate, for visitors ── */
  const WHY = {
    'action-substituted': 'Refused. This isn’t the payment you approved.',
    replay: 'Refused. That approval was already spent.',
    expired: 'Refused. The approval expired after 60 seconds.',
    'principal-mismatch': 'Refused. You approved your agent, and somebody else is asking.',
    'unknown-token': 'Refused. Nobody approved this.'
  };
  document.querySelectorAll('[data-gate]').forEach((root, index) => {
    root.innerHTML = `
     <form class="gate-form">
      <fieldset><legend>Pay</legend><div class="gate-choice">${['Atlas', 'Harbor', 'Delta'].map((p, i) => `<label><input type="radio" name="payee-${index}" value="${p}" ${i ? '' : 'checked'}><span>${p}</span></label>`).join('')}</div></fieldset>
      <label class="gate-amount"><span>Amount</span><output>7 XLM</output><input type="range" min="0.5" max="25" step="0.5" value="7" aria-label="Amount in XLM"></label>
      <div class="gate-actions"><button type="submit" class="gate-approve">Approve this payment</button><button type="button" class="gate-run" disabled>Let the agent pay</button></div>
      <div class="gate-cheats" role="group" aria-label="Try to cheat the gate"><span>Or cheat:</span>
       <button type="button" data-cheat="raise">Raise the amount</button><button type="button" data-cheat="twice">Pay twice</button><button type="button" data-cheat="late">Wait until it expires</button><button type="button" data-cheat="other">Ask as someone else</button><button type="button" data-cheat="forge">Forge an approval</button></div>
     </form>
     <div class="gate-seals">
      <figure class="seal approved"><div class="seal-face"><canvas aria-hidden="true"></canvas><svg class="seal-life" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" pathLength="1"/></svg></div><figcaption><b>You approved</b><span data-approved>Nothing yet</span></figcaption></figure>
      <figure class="seal presented"><div class="seal-face"><canvas aria-hidden="true"></canvas></div><figcaption><b>The agent presents</b><span data-presented></span></figcaption></figure>
     </div>
     <div class="gate-verdict"><p role="status">Approve a payment to cut its seal.</p><ol class="gate-log" aria-label="Receipts and refusals"></ol></div>`;
    const $ = s => root.querySelector(s);
    const [left, right] = [...root.querySelectorAll('canvas')].map(c => mount(c));
    const range = $('input[type=range]'), status = $('[role=status]'), log = $('.gate-log'), run = $('.gate-run'), life = $('.seal-life');
    let skew = 0, token = null, approved = null, timer = 0;
    const gate = new Gate(() => Date.now() + skew);
    const action = () => ({ type: 'pay', to: $('input[type=radio]:checked').value, amount: Number(range.value), currency: 'XLM' });
    const say = a => a.amount + ' XLM to ' + a.to;
    const settled = () => token && gate.tokens.get(token);
    const BLANK = digest({ type: 'blank' });
    left.set(BLANK, { metal: 'steel', animate: false });

    function present() {
      const a = action(), hash = digest(a);
      $('output').textContent = a.amount + ' XLM';
      range.style.setProperty('--at', (range.value - range.min) / (range.max - range.min) * 100 + '%');
      $('[data-presented]').textContent = say(a);
      const matches = approved && hash === digest(approved);
      right.set(hash, { metal: approved && !matches ? 'garnet' : 'gold' });
      root.classList.toggle('mismatch', Boolean(approved && !matches));
    }
    function approve() {
      approved = action();
      token = gate.approve(approved, 'your agent');
      left.set(digest(approved), { metal: 'gold' });
      $('[data-approved]').textContent = say(approved);
      status.textContent = 'Sealed. This approval covers ' + say(approved) + ', once, for 60 seconds.';
      root.classList.remove('spent', 'refused', 'paid', 'pressed'); void root.offsetWidth; root.classList.add('pressed');
      run.disabled = false;
      life.classList.remove('run'); void life.getBoundingClientRect(); life.classList.add('run');
      clearTimeout(timer); timer = setTimeout(() => spend('The approval expired. Approve again to cut a new one.'), 60000);
      present();
    }
    function spend(message) {
      left.set(left.hex, { metal: 'steel' }); root.classList.add('spent'); life.classList.remove('run'); clearTimeout(timer);
      if (message) status.textContent = message;
    }
    function attempt(use = token, a = action(), who = 'your agent') {
      const result = gate.execute(use, a, who);
      root.classList.remove('refused', 'paid'); void root.offsetWidth;
      root.classList.add(result.ok ? 'paid' : 'refused');
      status.textContent = result.ok ? 'Paid. ' + say(a) + ' matched the seal exactly.' : WHY[result.reason];
      if (result.ok || result.reason === 'expired') spend();
      const item = document.createElement('li');
      item.className = result.ok ? 'ok' : 'no';
      const code = document.createElement('code'), text = document.createElement('span');
      text.textContent = (result.ok ? 'Paid ' : 'Refused ') + say(a);
      code.textContent = result.ok ? 'receipt ' + result.receipt.hash.slice(0, 8) + ' after ' + result.receipt.prev.slice(0, 8) : result.reason;
      item.append(text, code); log.prepend(item);
      while (log.children.length > 4) log.lastChild.remove();
      return result;
    }
    const fresh = () => { const t = settled(); if (!t || t.used || gate.now() >= t.expires || digest(action()) !== t.hash) approve(); };
    const cheats = {
      raise() { fresh(); range.value = Number(range.value) > 20 ? 5 : Number(range.value) + 4.5; present(); attempt(); },
      twice() { fresh(); attempt(); setTimeout(() => attempt(), 650); },
      late() { fresh(); skew += 60000; attempt(); },
      other() { fresh(); attempt(token, action(), 'somebody else'); },
      forge() { attempt('forged'); }
    };
    $('form').addEventListener('submit', e => { e.preventDefault(); approve(); });
    $('form').addEventListener('input', present);
    run.addEventListener('click', () => attempt());
    root.querySelectorAll('[data-cheat]').forEach(b => b.addEventListener('click', () => cheats[b.dataset.cheat]()));
    present();
  });
})();

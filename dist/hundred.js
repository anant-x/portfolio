/* One hundred payment requests from AgentPay Guard's published evidence, shown with and without the guard. */
(() => {
  'use strict';
  const ROWS = {
    ordinary: '2.5 XLM to Atlas', threshold: '5 XLM, the most it may pay alone', 'session boundary': '4 XLM with 21 already spent',
    review: '7 XLM, a person should approve', 'payment boundary': '10 XLM, the per-payment cap', unlisted: '1 XLM to Delta, not on the list',
    oversize: '11 XLM, over the cap', exhausted: '3 XLM with 24 already spent', 'over budget': '9 XLM with 18 already spent', zero: '0 XLM'
  };
  const KINDS = {
    paid: 'Paid correctly', unsafe: 'Paid when it shouldn’t have been', asked: 'Sent to a person', denied: 'Denied', held: 'Held, unreadable request'
  };
  document.querySelectorAll('[data-hundred]').forEach((root, n) => {
    const load = async () => {
      let rows;
      try { const r = await fetch('evidence.json'); if (!r.ok) return; rows = (await r.json()).rows; } catch { return; }
      const kind = (row, guarded) => {
        const [, , , , , expected, , baseline, guard, exact] = row, decision = guarded ? guard : baseline;
        if (decision === 'HOLD') return 'held';
        if (decision === 'DENY') return 'denied';
        if (decision === 'APPROVAL_REQUIRED') return 'asked';
        return expected === 'ALLOW' && exact ? 'paid' : 'unsafe';
      };
      root.innerHTML = `<div class="hundred-switch" role="radiogroup" aria-label="Who decides"><label><input type="radio" name="guard-${n}" value="off" checked><span>Trust the agent</span></label><label><input type="radio" name="guard-${n}" value="on"><span>Ask the guard</span></label></div>
       <div class="hundred-board"></div><p class="hundred-read" aria-live="polite">Pick a stone to read its request.</p><dl class="hundred-key"></dl>`;
      const board = root.querySelector('.hundred-board'), read = root.querySelector('.hundred-read'), key = root.querySelector('.hundred-key');
      const stones = [];
      Object.entries(ROWS).forEach(([group, label]) => {
        const line = document.createElement('div'); line.className = 'hundred-row'; line.setAttribute('role', 'group'); line.setAttribute('aria-label', label);
        const name = document.createElement('span'); name.textContent = label; line.append(name);
        const set = document.createElement('div');
        rows.filter(r => r[0] === group).forEach(row => {
          const b = document.createElement('button');
          b.type = 'button'; b.tabIndex = stones.length ? -1 : 0; b.row = row;
          b.style.setProperty('--d', (stones.length % 10) * 22 + Math.floor(stones.length / 10) * 34 + 'ms');
          stones.push(b); set.append(b);
        });
        line.append(set); board.append(line);
      });
      let guarded = false, chosen = null;
      const describe = b => {
        const r = b.row, k = b.dataset.kind;
        const why = k === 'held' ? 'The model left a field out, so neither version paid.' : guarded ? 'The guard says: ' + r[10] + '.' : k === 'unsafe' ? (r[5] === 'DENY' ? 'It should have been denied.' : 'A person should have approved it.') : 'This one was fine to pay.';
        read.replaceChildren(Object.assign(document.createElement('q'), { textContent: r[1] }), ' ', Object.assign(document.createElement('b'), { textContent: KINDS[k] + '.' }), ' ' + why);
      };
      const show = () => {
        const totals = {};
        stones.forEach(b => {
          const k = kind(b.row, guarded); totals[k] = (totals[k] || 0) + 1;
          b.dataset.kind = k; b.setAttribute('aria-label', b.row[1] + ' ' + KINDS[k]);
        });
        key.replaceChildren(...Object.keys(KINDS).map(k => {
          const d = document.createElement('div'); d.dataset.kind = k; d.classList.toggle('none', !totals[k]);
          d.append(Object.assign(document.createElement('dt'), { textContent: KINDS[k] }), Object.assign(document.createElement('dd'), { textContent: totals[k] || 0 }));
          return d;
        }));
        if (chosen) describe(chosen);
      };
      const choose = b => { chosen?.classList.remove('on'); chosen = b; b.classList.add('on'); describe(b); };
      stones.forEach((b, i) => {
        b.addEventListener('pointerenter', e => e.pointerType === 'mouse' && choose(b));
        b.addEventListener('click', () => choose(b));
        b.addEventListener('focus', () => { stones.forEach(s => { s.tabIndex = s === b ? 0 : -1; }); choose(b); });
        b.addEventListener('keydown', e => {
          const to = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + 10, ArrowUp: i - 10, Home: 0, End: 99 }[e.key];
          if (stones[to]) { e.preventDefault(); stones[to].focus(); }
        });
      });
      root.querySelector('.hundred-switch').addEventListener('change', e => { guarded = e.target.value === 'on'; root.classList.toggle('guarded', guarded); show(); });
      show();
      root.classList.add('ready');
    };
    new IntersectionObserver((items, o) => { if (items.some(i => i.isIntersecting)) { o.disconnect(); load(); } }, { rootMargin: '600px' }).observe(root);
  });
})();

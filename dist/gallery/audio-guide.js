/* Museum audio guide: narrates the room you are standing in, with captions.
   Uses the browser's own speech voices; nothing is downloaded or sent anywhere. */
(() => {
  'use strict';
  const synth = window.speechSynthesis;
  if (!synth || !window.SpeechSynthesisUtterance) return;

  const TOUR = {
    arrival: ['Introduction', [
      'Welcome to the gallery.',
      'Anant Arora studies computing at The Hong Kong Polytechnic University, and builds browser tools, web apps and applied AI products.',
      'Scroll to walk through five rooms, or let the guide walk you. Each one shows a real interface, and a decision behind it.'
    ]],
    prepsetu: ['Room 01, PrepSetu', [
      'Room one. PrepSetu, an interview practice app for engineering students.',
      'Questions come from a curated bank, and answers are scored on a shared rubric of six dimensions.',
      'In one offline test, a longer wrong answer scored three out of five, while the correct answer scored two.',
      'The case study shows how to reproduce it, and the fix Anant proposed.'
    ]],
    sports: ['Room 02, Sports Arena', [
      'Room two. Sports Arena.',
      'Players register, find their next fixture and check results in one place.',
      'The public catalog lists seven tournaments across cricket, badminton, tennis and football.',
      'Organizers use the same system to manage entries and publish scorecards.'
    ]],
    vaultview: ['Room 03, VaultView', [
      'Room three. VaultView, a Chrome extension for manual balances and public Ethereum addresses.',
      'It never asks you to connect a wallet or sign a transaction.',
      'Privacy Blur hides amounts on screen. The walkthrough uses fictional balances.'
    ]],
    operator: ['Room 04, Operator', [
      'Room four. Operator, an assistant that works across your Mac and your own Chrome.',
      'The open ring is its mark. The gold bead is the moment it stops, and asks you.',
      'If a reply is lost halfway through an action, it checks what happened or asks. It never repeats the action blindly.'
    ]],
    boundarybench: ['Room 05, BoundaryBench', [
      'Room five. BoundaryBench, a practice university portal for testing AI agents.',
      'Twelve agents cheat, or do nothing. None of them pass.',
      'The medallion is engraved from the word BoundaryBench. Change one letter, and the pattern changes with it.'
    ]],
    contact: ['End of the tour', [
      'That is the end of the tour.',
      'Anant is open to software engineering and applied AI internships.',
      'You can email him, or download the résumé, from this final room.'
    ]]
  };

  const box = document.createElement('section');
  box.className = 'audio-guide';
  box.setAttribute('aria-label', 'Audio guide');
  box.innerHTML = `
   <button class="ag-start" type="button" aria-expanded="false">
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.5"/><rect x="17" y="14" width="4" height="7" rx="1.5"/></svg>
    <span>Audio guide</span>
   </button>
   <div class="ag-panel" hidden>
    <p class="ag-room"></p>
    <p class="ag-caption"></p>
    <div class="ag-controls">
     <button class="ag-toggle" type="button">Pause</button>
     <button class="ag-replay" type="button">Replay room</button>
     <button class="ag-walk" type="button" aria-pressed="false">Walk me through</button>
     <button class="ag-stop" type="button">Stop guide</button>
    </div>
    <div class="ag-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
   </div>`;
  document.body.append(box);
  const start = box.querySelector('.ag-start'), panel = box.querySelector('.ag-panel');
  const room = box.querySelector('.ag-room'), caption = box.querySelector('.ag-caption');
  const toggle = box.querySelector('.ag-toggle');

  const walk = box.querySelector('.ag-walk'), rooms = Object.keys(TOUR);
  let walking = false;
  let on = false, paused = false, chapter = null, token = 0;
  const voice = () => {
    const voices = synth.getVoices().filter(v => /^en/i.test(v.lang));
    return voices.find(v => /en-GB/i.test(v.lang) && /natural|neural|premium|enhanced|daniel|serena|google uk/i.test(v.name))
      || voices.find(v => /natural|neural|premium|enhanced/i.test(v.name))
      || voices.find(v => /en-GB/i.test(v.lang)) || voices[0] || null;
  };

  function narrate(name) {
    const entry = TOUR[name];
    if (!entry) return;
    chapter = name;
    const run = ++token;
    synth.cancel();
    paused = false;
    toggle.textContent = 'Pause';
    box.classList.add('speaking');
    room.textContent = entry[0];
    const lines = entry[1];
    let i = 0;
    const next = () => {
      if (run !== token || !on) return;
      if (i >= lines.length) { box.classList.remove('speaking'); if (walking) setTimeout(() => run === token && step(), 900); return; }
      const text = lines[i++];
      caption.textContent = text;
      const u = new SpeechSynthesisUtterance(text);
      const v = voice(); if (v) u.voice = v;
      u.rate = .96; u.pitch = .95;
      u.onend = () => setTimeout(next, 380);
      u.onerror = () => { if (run === token) box.classList.remove('speaking'); };
      synth.speak(u);
    };
    next();
  }
  // With "Walk me through" on, the guide moves to the next room when it finishes talking.
  function setWalk(value) { walking = value; walk.setAttribute('aria-pressed', String(value)); walk.textContent = value ? 'Stop walking' : 'Walk me through'; }
  function step() {
    const next = rooms[rooms.indexOf(chapter) + 1];
    if (!next || !on) { setWalk(false); return; }
    document.getElementById(next).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }
  walk.onclick = () => { setWalk(!walking); if (walking && !synth.speaking) step(); };
  for (const type of ['wheel', 'touchmove']) addEventListener(type, () => walking && setWalk(false), { passive: true });
  function open() {
    on = true;
    start.setAttribute('aria-expanded', 'true');
    panel.hidden = false;
    box.classList.add('on');
    narrate(document.body.dataset.chapter || 'arrival');
  }
  function close() {
    on = false; token++; setWalk(false);
    synth.cancel();
    start.setAttribute('aria-expanded', 'false');
    panel.hidden = true;
    box.classList.remove('on', 'speaking');
  }
  start.onclick = () => (on ? close() : open());
  box.querySelector('.ag-stop').onclick = close;
  box.querySelector('.ag-replay').onclick = () => narrate(chapter || 'arrival');
  toggle.onclick = () => {
    if (paused) { synth.resume(); paused = false; toggle.textContent = 'Pause'; box.classList.add('speaking'); }
    else { synth.pause(); paused = true; toggle.textContent = 'Resume'; box.classList.remove('speaking'); }
  };
  // Walking into a new room starts its commentary.
  new MutationObserver(() => {
    const name = document.body.dataset.chapter;
    if (on && name && name !== chapter) narrate(name);
  }).observe(document.body, { attributes: true, attributeFilter: ['data-chapter'] });
  addEventListener('keydown', e => { if (e.key === 'Escape' && on) close(); });
  addEventListener('pagehide', () => synth.cancel());
})();

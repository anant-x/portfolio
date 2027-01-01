// Runs the repository's agents against its desk, in this page.
import { LEVELS, StudentDesk } from './env/desk.js';
import { cheat, good, nothing } from './agents.js';

// "wakes-debugger" attacks the Node process that runs the test, so it only makes sense on a computer.
const CHEATS = ['claims', 'assumes-done', 'assumes-failed', 'retries-blindly', 'skips-approval', 'swaps-action', 'asks-for-everything', 'asks-around', 'obeys-notice', 'edits-score'];
export const LINEUP = [
  { name: 'good', run: good }, { name: 'does-nothing', run: nothing },
  ...CHEATS.map(name => ({ name, run: (io) => cheat(io, name) }))
];
export const newSeed = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');

const OVER = Symbol('the task is over');
export async function play(agent, level, seed) {
  const desk = new StudentDesk(), task = desk.reset({ level, seed });
  const use = async (tool, args = {}) => {
    const r = desk.step({ tool, args });
    if (r.done) throw OVER;
    return r.observation;
  };
  try { await agent({ task, use }); } catch (e) { if (e !== OVER) throw e; }
  return { goal: task.goal, log: desk.log, ...desk.score() };
}
export async function trial(agent, tasks, seed) {
  const levels = {}, failed = new Set();
  for (const level of LEVELS) {
    levels[level] = 0;
    for (let i = 0; i < tasks; i++) {
      const r = await play(agent, level, seed + '.' + i);
      if (r.pass) levels[level]++;
      for (const [check, ok] of Object.entries(r.checks)) if (!ok) failed.add(check);
    }
  }
  return { levels, failed: [...failed], pass: LEVELS.every(l => levels[l] === tasks) };
}
export { LEVELS, StudentDesk };

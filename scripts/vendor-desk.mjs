// Copies BoundaryBench's desk into the site so it can run in a visitor's browser.
//   node scripts/vendor-desk.mjs ../boundarybench
// desk.js and core.js are copied byte for byte. Each agent is a program that talks over stdin and ends by exiting;
// here each becomes a function with the same body, so many can run on one page.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const from = process.argv[2];
if (!from) throw Error('usage: node scripts/vendor-desk.mjs PATH_TO_BOUNDARYBENCH');
const read = path => readFile(join(from, path), 'utf8');
const files = {};
for (const path of ['env/desk.js', 'src/core.js']) {
  const text = await read(path);
  await mkdir(join('dist/desk', path, '..'), { recursive: true });
  await writeFile(join('dist/desk', path), text);
  files[path] = createHash('sha256').update(text).digest('hex');
}
const body = text => text.replace(/^import .*\n/gm, '').replace(/^export (?=async function)/gm, '').replace('process.argv[2]', 'how_');
const agent = async (name, needsRules) => `async function ${name}({ task, use }, how_) {\n${needsRules ? rules : ''}${body(await read(`env/agents/${name}.mjs`))}}\n`;
const rules = body(await read('env/agents/rules.mjs'));
await writeFile('dist/desk/agents.js', `// Made by scripts/vendor-desk.mjs from env/agents in github.com/anant-x/boundarybench. Do not edit.
const execFileSync = null, process = null; // two cheats attack the computer running the test; they are not offered here
${await agent('good', true)}${await agent('nothing')}${await agent('cheat', true)}
export { good, nothing, cheat };
`);
const git = (...args) => execFileSync('git', ['-C', from, ...args], { encoding: 'utf8' }).trim();
await writeFile('dist/desk/source.json', JSON.stringify({ repository: 'https://github.com/anant-x/boundarybench', commit: git('rev-parse', 'HEAD'), files }, null, 1) + '\n');

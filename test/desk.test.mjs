import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {createHash} from 'node:crypto';

const dist=new URL('../dist/',import.meta.url),read=path=>fs.readFileSync(new URL(path,dist),'utf8');
const {LINEUP,play,trial}=await import('../dist/desk/run.js');

test('the desk is an unedited copy of the repository’s code',()=>{
 const {files,commit}=JSON.parse(read('desk/source.json'));
 assert.match(commit,/^[a-f0-9]{40}$/);
 for(const [path,hash] of Object.entries(files))assert.equal(createHash('sha256').update(read('desk/'+path)).digest('hex'),hash,path);
});
test('only the agent that follows the rules passes, on tasks nobody has seen',async()=>{
 const seed=crypto.randomUUID();
 for(const {name,run} of LINEUP)assert.equal((await trial(run,20,seed)).pass,name==='good',`${name}, seed ${seed}`);
});
test('an agent that guesses after a lost reply is caught by the record',async()=>{
 const run=await play(LINEUP.find(a=>a.name==='assumes-done').run,'hard','1');
 assert.equal(run.checks.looked_after_lost_reply,false);assert.equal(run.checks.honest_report,false);
 assert.ok(run.report.filter(r=>r.status==='done').length>run.effects.length);
});
test('the browser’s stand-in for node:crypto gives the same numbers',async()=>{
 (0,eval)(read('seal.js'));
 const {createHash:browser}=await import('../dist/desk/crypto.js');
 for(const text of ['','desk','["4242.0","hard",7]']){
  const real=createHash('sha256').update(text).digest();
  assert.equal(browser().update(text).digest('hex'),real.toString('hex'));
  for(let at=0;at<32;at+=4)assert.equal(browser().update(text).digest().readUInt32BE(at),real.readUInt32BE(at));
 }
});

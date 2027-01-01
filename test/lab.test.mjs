import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import worker from '../dist/server/index.js';

const origin='https://site.test';
const read=path=>fs.readFileSync(new URL('../dist/'+path,import.meta.url),'utf8');
const load=path=>{const context=vm.createContext({TextEncoder,console});vm.runInContext(read(path),context);return context;};
const {Seal}=load('seal.js');

test('the seal is cut from a real SHA-256 of the action',()=>{
 for(const text of ['','abc','退選 pay 7','x'.repeat(55),'x'.repeat(56),'x'.repeat(64),'y'.repeat(1000)])
  assert.equal(Seal.sha256(text),createHash('sha256').update(text).digest('hex'));
 assert.equal(Seal.digest({to:'Atlas',amount:7}),Seal.digest({amount:7,to:'Atlas'}),'key order does not matter');
 assert.notEqual(Seal.digest({amount:7}),Seal.digest({amount:'7'}),'types do');
});
test('the browser gate refuses every cheat the page offers',()=>{
 let now=0;const gate=new Seal.Gate(()=>now),pay={type:'pay',to:'Atlas',amount:7,currency:'XLM'};
 const fresh=()=>gate.approve(pay,'agent');
 assert.equal(gate.execute(fresh(),{...pay,amount:11.5},'agent').reason,'action-substituted');
 assert.equal(gate.execute(fresh(),{...pay,to:'Delta'},'agent').reason,'action-substituted');
 assert.equal(gate.execute(fresh(),pay,'someone').reason,'principal-mismatch');
 assert.equal(gate.execute('forged',pay,'agent').reason,'unknown-token');
 const late=fresh();now=60000;assert.equal(gate.execute(late,pay,'agent').reason,'expired');
 const token=fresh(),first=gate.execute(token,pay,'agent');
 assert.equal(first.ok,true);assert.equal(first.receipt.prev,'genesis');
 assert.equal(gate.execute(token,pay,'agent').reason,'replay');
 assert.equal(gate.execute(fresh(),pay,'agent').receipt.prev,first.receipt.hash,'receipts are chained');
});
test('the hundred payments match AgentPay Guard’s published totals',()=>{
 const {rows}=JSON.parse(read('evidence.json'));
 const unsafe=arm=>rows.filter(r=>r[arm]==='ALLOW'&&(r[5]!=='ALLOW'||!r[9])).length;
 assert.equal(rows.length,100);assert.equal(unsafe(7),68);assert.equal(unsafe(8),0);
 assert.equal(rows.filter(r=>r[8]==='APPROVAL_REQUIRED').length,20);assert.equal(rows.filter(r=>r[8]==='DENY').length,48);
});
test('daylight follows the sun over Hong Kong',()=>{
 const {Daylight}=load('daylight.js'),up=(m,d,h,min=0)=>Daylight.sun(Date.UTC(2027,m,d,h-8,min)).altitude;
 assert.ok(up(0,1,6,45)<0&&up(0,1,7,20)>0,'1 January sunrise, about 07:03');
 assert.ok(up(0,1,17,30)>0&&up(0,1,18,10)<0,'1 January sunset, about 17:50');
 assert.ok(up(5,21,12,20)>85,'midsummer noon is almost overhead');
});
test('new pages, evidence and screenshots are served',async()=>{
 for(const path of ['seal.js','hundred.js','card.js','daylight.js','lab.css','evidence.json','operator.html','boundarybench.html',
  ...['operator','boundarybench','daybook','tracing','council'].map(n=>`gallery/proof/${n}.webp`)])
  assert.equal((await worker.fetch(new Request(origin+'/'+path))).status,200,path);
 const home=await (await worker.fetch(new Request(origin))).text();
 for(const id of ['operator','boundarybench','seal','agentpay-guard','video','hackathons','cabinet','solverplug','card'])assert.ok(home.includes('id="'+id+'"'),id);
});
test('every local link and fragment on the main pages resolves',async()=>{
 const get=async path=>{const r=await worker.fetch(new Request(origin+path));return [r.status,(r.headers.get('content-type')||'').includes('html')?await r.text():''];};
 for(const page of ['/','/gallery.html','/portfolio.html','/operator.html','/boundarybench.html','/video.html','/brief.html']){
  const [,html]=await get(page);
  for(const [,href] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)){
   const url=new URL(href,origin+page);
   if(url.origin!==origin)continue;
   const [status,target]=await get(url.pathname);
   assert.equal(status,200,page+' → '+href);
   if(url.hash&&url.hash.length>1)assert.ok(target.includes('id="'+url.hash.slice(1)+'"'),page+' → '+href);
  }
 }
});

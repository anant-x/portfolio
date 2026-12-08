import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import worker from '../dist/server/index.js';
const url='https://portfolio.test';
const start=()=>{const db=new DatabaseSync(':memory:');db.exec(readFileSync('drizzle/0000_portfolio_ai_quota.sql','utf8'));
 const PORTFOLIO_AI_DB={prepare:sql=>({bind:(...args)=>({first:async()=>db.prepare(sql).get(...args),run:async()=>db.prepare(sql).run(...args)})})};
 return { db,env:{PORTFOLIO_AI_DB,GEMINI_MODEL:'gemini-3.5-flash-lite',GEMINI_API_KEY:'test-only-key',GEMINI_DAILY_LIMIT:'2'} };
};
const post=(user='owner',body={question:'How does PrepSetu score?'},origin=url)=>new Request(url+'/api/portfolio-ai',{method:'POST',headers:{origin,'content-type':'application/json',...(user?{'oai-authenticated-user-id':user}:{})},body:JSON.stringify(body)});
test('site stays available without a key; endpoint is disabled',async()=>{
 const site=await worker.fetch(new Request(url));
 assert.match(await site.text(),/Anant Arora/);
 const status=await worker.fetch(new Request(url+'/api/portfolio-ai'));
 assert.deepEqual(await status.json(),{enabled:false,signedIn:false});
 assert.equal((await worker.fetch(post())).status,503);
});
test('signed-in same-origin request required, and payload is bounded',async()=>{
 const {db,env}=start();
 assert.equal((await worker.fetch(post(null),env)).status,401);
 assert.equal((await worker.fetch(post('owner',undefined,'https://other.test'),env)).status,403);
 assert.equal((await worker.fetch(post('owner',{question:'x'.repeat(501)}),env)).status,400);
 assert.equal((await worker.fetch(post('owner',{question:'ok',extra:'x'.repeat(4196)}),env)).status,400);
 db.close();
});
test('reaches Gemini with a server-only key and known sources, enforces durable site cap',async t=>{
 const {db,env}=start();let upstream=0;
 t.mock.method(globalThis,'fetch',async(h,opts)=>{
  upstream++;
  assert.match(h,/^https:\/\/generativelanguage.googleapis.com\/v1beta\/models\/gemini-3\.5-flash-lite:generateContent$/);
  assert.equal(opts.headers['x-goog-api-key'],'test-only-key');
  const body=JSON.parse(opts.body);
  assert.match(body.systemInstruction.parts[0].text,/curated interview-question bank/);
  assert.equal(body.contents[0].parts[0].text,'How does PrepSetu score?');
  return Response.json({candidates:[{content:{parts:[{text:'{"answer":"It uses one shared rubric.","sources":["prepsetu","invalid"]}'}]}}]});
 });
 const a=await worker.fetch(post(),env);
 assert.equal(a.status,200);assert.deepEqual(await a.json(),{answer:'It uses one shared rubric.',sources:['prepsetu']});
 assert.equal((await worker.fetch(post('other-owner'),env)).status,200);
 assert.equal((await worker.fetch(post('another'),env)).status,429);
 assert.equal(upstream,2);
 db.close();
});
test('provider details are not exposed on unavailable model',async t=>{
 const {db,env}=start();
 t.mock.method(globalThis,'fetch',async()=>new Response('sensitive provider diagnostics',{status:404}));
 const a=await worker.fetch(post(),env);
 assert.equal(a.status,502);assert.deepEqual(await a.json(),{error:'model_not_available'});
 db.close();
});

test('gallery art is served as original WebP bytes and the project-index logo goes home',async()=>{
 const a=await worker.fetch(new Request(url+'/gallery/studio.webp'));
 assert.equal(a.status,200);
 assert.equal(a.headers.get('content-type'),'image/webp');
 assert.deepEqual(Buffer.from(await a.arrayBuffer()),readFileSync('dist/gallery/studio.webp'));
 const head=await worker.fetch(new Request(url+'/gallery/studio.webp',{method:'HEAD'}));
 assert.equal(head.status,200);assert.equal(await head.text(),'');
 const p=await worker.fetch(new Request(url+'/portfolio.html'));
 assert.match(await p.text(),/class="brand" href="\.\/" aria-label="Anant Arora, gallery front page"/);
});

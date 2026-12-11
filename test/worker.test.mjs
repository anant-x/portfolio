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
 assert.deepEqual(await status.json(),{enabled:false,publicAccess:true});
 assert.equal((await worker.fetch(post())).status,503);
});
test('public requests require same origin, and payload is bounded',async()=>{
 const {db,env}=start();
 assert.deepEqual(await (await worker.fetch(new Request(url+'/api/portfolio-ai'),env)).json(),{enabled:true,publicAccess:true});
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
 const a=await worker.fetch(post(null),env);
 assert.equal(a.status,200);assert.deepEqual(await a.json(),{answer:'It uses one shared rubric.',sources:['prepsetu']});
 assert.equal((await worker.fetch(post('other-owner'),env)).status,200);
 assert.equal((await worker.fetch(post('another'),env)).status,429);
 assert.equal(upstream,2);
 db.close();
});
test('provider details are not exposed on unavailable model',async t=>{
 const {db,env}=start();
 t.mock.method(globalThis,'fetch',async()=>new Response('sensitive provider diagnostics',{status:404}));
 const a=await worker.fetch(post(null),env);
 assert.equal(a.status,502);assert.deepEqual(await a.json(),{error:'model_not_available'});
 db.close();
});
test('résumé PDF and case study resolve without JS',async()=>{
 const pdf=await worker.fetch(new Request(url+'/resume.pdf'));
 assert.equal(pdf.status,200);
 assert.equal(pdf.headers.get('content-type'),'application/pdf');
 assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0,5).toString(),'%PDF-');
 const caseStudy=await worker.fetch(new Request(url+'/prepsetu.html'));
 assert.equal(caseStudy.status,200);
 assert.match(await caseStudy.text(),/id="prepsetu-evaluation"/);
});
test('anonymous traffic shares a hard cap and unsupported details return no invented evidence',async t=>{
 const {db,env}=start();t.after(()=>db.close());
 env.GEMINI_DAILY_LIMIT='30';
 let calls=0;
 t.mock.method(globalThis,'fetch',async()=>{
  calls++;
  return Response.json({candidates:[{content:{parts:[{text:JSON.stringify({answer:'Unverified employer',sources:['unknown']})}]}}]});
 });
 const ask=id=>{
  const request=post(null,{question:'Who is his employer?'});
  request.headers.set('x-portfolio-visitor',id);
  return worker.fetch(request,env);
 };
 const id=crypto.randomUUID();
 const response=await ask(id);
 assert.deepEqual(await response.json(),{answer:'Not documented in this portfolio.',sources:[]});
 for(let i=1;i<12;i++) assert.equal((await ask(id)).status,200);
 assert.equal((await ask(id)).status,429);
 assert.equal((await ask(crypto.randomUUID())).status,200);
 assert.equal(calls,13);
 assert.ok(db.prepare('SELECT quota_key FROM portfolio_ai_quota').all().every(r=>!r.quota_key.includes(id)));
});

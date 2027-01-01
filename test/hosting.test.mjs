import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const dist=new URL('../dist/',import.meta.url),site='https://anantarora.vercel.app/';

test('share and canonical addresses point at files on the live site',()=>{
 for(const page of fs.readdirSync(dist).filter(name=>name.endsWith('.html'))){
  const html=fs.readFileSync(new URL(page,dist),'utf8');
  assert.ok(!html.includes('chatgpt.site'),page+' still uses the old address');
  for(const [url] of html.matchAll(/https:\/\/anantarora\.vercel\.app\/[^"]*/g))
   assert.ok(fs.existsSync(new URL(url.slice(site.length)||'index.html',dist)),page+' → '+url);
 }
});
test('Vercel serves dist, and the guide falls back to search there',()=>{
 const config=JSON.parse(fs.readFileSync(new URL('../vercel.json',import.meta.url),'utf8'));
 assert.equal(config.outputDirectory,'dist');
 const {destination}=config.rewrites.find(rule=>rule.source==='/api/portfolio-ai');
 assert.equal(JSON.parse(fs.readFileSync(new URL('.'+destination,dist),'utf8')).enabled,false);
});

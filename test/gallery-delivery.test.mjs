import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../dist/server/index.js';
const url='https://site.test';
test('gallery serves the project scenes, OG metadata, and media locally',async()=>{
 const home=await worker.fetch(new Request(url));
 const html=await home.text();
 for(const key of ['id="prepsetu"','id="sports"','id="vaultview"','og:image','Download résumé','gallery.html','gallery/knot.webp','home.css','home.js','motion.css','motion.js','sculpture.js','gallery/vendor/three.min.js','gallery/vendor/lenis.min.js'])assert.ok(html.includes(key),key);
 for(const asset of ['gallery/proof/prepsetu.webp','gallery/proof/sports.webp','gallery/proof/vaultview.webp','portfolio-preview.png','gallery.html','gallery/knot.webp','home.css','home.js','motion.css','motion.js','sculpture.js','gallery/vendor/three.min.js','gallery/vendor/lenis.min.js']){
  assert.equal((await worker.fetch(new Request(url+'/'+asset))).status,200,asset);
 }
});
test('404 keeps the real HTTP status and offers recovering links',async()=>{
 const response=await worker.fetch(new Request(url+'/missing-page'));
 assert.equal(response.status,404);
 assert.match(response.headers.get('content-type'),/^text\/html/);
 assert.match(await response.text(),/portfolio\.html/);
});
test('video supports browser range requests and HEAD',async()=>{
 const media=url+'/gallery/proof/vaultview.mp4';
 const head=await worker.fetch(new Request(media,{method:'HEAD'}));
 assert.equal(head.status,200);
 assert.equal(head.headers.get('accept-ranges'),'bytes');
 assert.equal((await head.arrayBuffer()).byteLength,0);
 const request=new Request(media,{headers:{Range:'bytes=0-99'}});
 const res=await worker.fetch(request);
 assert.equal(res.status,206);
 assert.match(res.headers.get('content-range'),/^bytes 0-99\//);
 assert.equal((await res.arrayBuffer()).byteLength,100);
 assert.equal((await worker.fetch(new Request(media,{headers:{Range:'bytes=10000000-'}}))).status,416);
});

test('home includes the 3D journey, accessible guide and preview controls',async()=>{
 const html=await (await worker.fetch(new Request(url))).text();
 assert.equal((html.match(/class="shape-stop"/g)||[]).length,3);
 for(const id of ['guide','viewer','ai-question','ai-transcript','ai-form']){
  assert.equal(html.split('id="'+id+'"').length,2,id);
 }
 for(const match of html.matchAll(/(?:src|href)="([^"]+\.(?:css|js)(?:\?[^"]*)?)"/g)){
  const resource=await worker.fetch(new Request(new URL(match[1],url)));
  assert.equal(resource.status,200,match[1]);
 }
});

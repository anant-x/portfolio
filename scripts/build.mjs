import { readdir, readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { join, extname } from 'node:path';
const types = { '.vtt':'text/vtt; charset=utf-8', '.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.txt':'text/plain; charset=utf-8','.webp':'image/webp','.pdf':'application/pdf','.png':'image/png','.webm':'video/webm','.mp4':'video/mp4','.woff2':'font/woff2','.json':'application/json; charset=utf-8' };
const assets={};
async function scan(dir,root) {
  for(const item of await readdir(dir,{withFileTypes:true})){
    const path=join(dir,item.name);
    if(item.isDirectory()){if(!item.name.startsWith('.')&&item.name!=='server'&&item.name!=='drizzle')await scan(path,root);continue;}
    if(!types[extname(path)])continue;
    const binary=['.webp','.pdf','.png','.webm','.mp4','.woff2'].includes(extname(path));
    assets['/'+path.slice(root.length+1)]=[types[extname(path)],await readFile(path,binary?'base64':'utf-8'),binary];
  }
}
await scan('dist','dist');
const guide=assets['/portfolio-assistant.js'][1];
const runtime=await readFile('worker/index.mjs','utf-8');
const match=guide.match(/const source = (\{[\s\S]*?\n  \});/);
if(!match)throw Error('Portfolio guide fact list is missing');
await mkdir('dist/server',{recursive:true});
await mkdir('dist/.openai',{recursive:true});
try { await cp('.openai/hosting.json','dist/.openai/hosting.json'); }
catch(e) {
  if(e.code!=='ENOENT')throw e;
  await cp('worker/hosting.template.json','dist/.openai/hosting.json');
}
await cp('drizzle','dist/drizzle',{recursive:true});
await writeFile('dist/server/index.js',`const assets = ${JSON.stringify(assets)};\nconst knowledge = ${match[1]};\n${runtime}`);

const Z=[
{id:'prepsetu',n:'PrepSetu Academy',x:-50,z:-38,c:'#f6a065',t:'Interview practice for engineering students. A curated bank picks the questions and one rubric scores the answers.',l:[['Read the case study','portfolio.html#prepsetu'],['Sample report','https://placement-prep-ai-one.vercel.app/sample-report']]},
{id:'sports',n:'Sports Arena',x:52,z:-38,c:'#7fca95',t:'Tournament registration, fixtures and results. In the district’s cricket challenge, knock balls past the boundary to score.',l:[['Read the case study','portfolio.html#sports'],['View tournaments','https://cricket-tournament-snowy.vercel.app/tournaments/']]},
{id:'video',n:'VideoBlitz Studio',x:-50,z:40,c:'#a8a4fe',t:'A prototype for turning a product webpage into a short promo video.',l:[['Source code','https://github.com/anant-x/URL-to-Video-Generator']]},
{id:'vaultview',n:'VaultView Lab',x:52,z:42,c:'#64c5dd',t:'A read-only Chrome dashboard for manual balances, approved sites and public Ethereum addresses.',l:[['Read the case study','portfolio.html#vaultview'],['Install instructions','https://github.com/anant-x/vaultview#install-from-github']]},
{id:'operator',n:'Operator Workshop',x:0,z:-62,c:'#ffb665',t:'A browser-task extension in development. The focus is keeping concurrent jobs separate and recovering when one pauses.',l:[['Read about the prototype','portfolio.html#operator']]},
{id:'hk',n:'Hong Kong Terminal',x:0,z:76,c:'#f37f99',t:'From Delhi to Hong Kong. Anant studies computing at PolyU.',l:[['About Anant','portfolio.html#about']]},
{id:'contact',n:'Contact Kiosk',x:-24,z:8,c:'#edd58c',t:'Reach Anant about his work or an interesting project.',l:[['Contact','portfolio.html#contact'],['GitHub','https://github.com/anant-x']]}];
const originalAnchors=new Set(['#top','#main','#work','#prepsetu','#sports','#vaultview','#operator','#about','#contact','#ask-anant']);
if(originalAnchors.has(location.hash)) location.replace('portfolio.html'+location.hash);
const keyPrefix='field-notes-district.';
const projectStamps=Z.slice(0,4).map(z=>z.id);
const roads=[['x',-38,-61,58],['x',40,-59,59],['z',-28,-38,41],['z',24,-38,40],['x',0,-94,94],['z',0,-94,92]];
function isRoad(x,z,extra=0){return roads.some(([a,k,lo,hi])=>Math.abs((a==='x'?z:x)-k)<3.4+extra&&(a==='x'?x:z)>lo&&(a==='x'?x:z)<hi)}
function addStreetDetails(){
 const dash=new THREE.MeshBasicMaterial({color:0xe4b267});
 const top=new THREE.MeshBasicMaterial({color:0xffc888});
 for(const [axis,k,lo,hi] of roads){for(let p=lo+3;p<hi-2;p+=5.7){
  const x=axis==='x'?p:k,z=axis==='x'?k:p;
  if(Math.min(Math.abs(x),Math.abs(z))<4&&Math.max(Math.abs(x),Math.abs(z))<8)continue;
  const stripe=bx(axis==='x'?1.9:.13,.04,axis==='x'?.13:1.9,x,H(x,z)+.065,z,dash);stripe.castShadow=false;
 }}
 for(const [x,z] of [[-6,15],[6,-17],[-28,-30],[24,-28],[-28,33],[24,33],[-41,-34],[48,-42],[-44,44],[46,36],[-5,59],[-5,-50]]){
  const h=H(x,z);bx(.16,4,.16,x,h+2,z,0x262735);
  bx(1,.2,.5,x+.37,h+4,z,top);
  const glow=new THREE.Mesh(new THREE.CircleGeometry(1.75,15),new THREE.MeshBasicMaterial({color:0xffaf5b,transparent:true,opacity:.17,depthWrite:false}));
  glow.rotation.x=-Math.PI/2;glow.position.set(x+.45,h+.09,z);S.add(glow)
 }
 // A low-poly harbor skyline, deliberately fictional rather than a real city model.
 const glass=M(0x354263,{emissive:0x192b58,emissiveIntensity:.7});
 const neon=[new THREE.MeshBasicMaterial({color:0xff8b63}),new THREE.MeshBasicMaterial({color:0x64c7d8}),new THREE.MeshBasicMaterial({color:0xd397e9})];
 for(let i=0;i<21;i++){
  const x=-59+i*6.05,z=-98-(i%4)*3.2,h=8+((i*13)%25);
  const body=bx(3.45,h,3,x,h*.5-1,z,glass);body.castShadow=false;
  const roof=bx(2.9,.21,2.35,x,h-.88,z,neon[i%3]);roof.castShadow=false;
  for(let y=3;y<h-1;y+=2.6){const win=bx(1.75,.10,.08,x,y,z+1.52,neon[(i+Math.round(y))%3]);win.castShadow=false;}
 }
 for(const [x,z] of [[-8,-37],[8,-37],[-28,-3],[24,-3],[-5,41]]){
  for(let i=-3;i<=3;i++){const p=x+i*.68;const plate=bx(.31,.025,1.05,p,H(p,z)+.088,z,dash);plate.castShadow=false;}
 }
 const globe=new THREE.Mesh(new THREE.SphereGeometry(3,18,12),new THREE.MeshBasicMaterial({color:0xffd294}));globe.position.set(-23,6,-142);S.add(globe);
}
const $=i=>document.getElementById(i),K={},V=Math.sqrt;
let R,S,C,car,bd,sun,spot,wl=[],W=[],PU=[],started=0,P=.475,au,eng,lt=0,spd=0,yaw=0,cur=null,six=0,tj={x:0,y:0},tb=0,vis=[],dr=0,sound=false,dxFrame=0;
try{vis=JSON.parse(localStorage.getItem(keyPrefix+'visits')||'[]')}catch(e){}
vis=Array.isArray(vis)?vis.filter(v=>Z.some(q=>q.id===v)):[];
const hills=[[70,25,4,200],[-70,-25,4,200],[25,-30,3,150],[-28,32,3,150]];
function H(x,z){let h=0;for(const[a,b,c,d]of hills)h+=c*Math.exp(-((x-a)**2+(z-b)**2)/d);const r=Math.hypot(x,z);return h-(Math.max(0,r-100)/6)**2}
function snd(){if(!sound||au)return;try{au=new(window.AudioContext||window.webkitAudioContext)();eng=au.createOscillator();eng.type='sawtooth';const f=au.createBiquadFilter();f.frequency.value=420;eng.g=au.createGain();eng.g.gain.value=.03;eng.connect(f);f.connect(eng.g);eng.g.connect(au.destination);eng.start()}catch(e){au=0}}
function tone(a,b,d,ty,v){if(!au||!sound)return;const o=au.createOscillator(),g=au.createGain();o.type=ty;o.frequency.value=a;g.gain.value=v;g.gain.exponentialRampToValueAtTime(.001,au.currentTime+d);o.connect(g);g.connect(au.destination);o.start();o.stop(au.currentTime+d);if(b){const o2=au.createOscillator();o2.type=ty;o2.frequency.value=b;o2.connect(g);o2.start();o2.stop(au.currentTime+d)}}
const honk=()=>tone(300,380,.35,'square',.08),bump=v=>tone(70+Math.random()*30,0,.15,'triangle',Math.min(.2,v));
function lab(t,w,h,bg,fg,fs){const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.strokeStyle='#1e1c18';x.lineWidth=12;x.strokeRect(6,6,c.width-12,c.height-12);x.fillStyle=fg;x.font='700 '+(fs||64)+'px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(t,c.width/2,c.height/2);const tx=new THREE.CanvasTexture(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx}));m.u=x;m.t=tx;m.c=c;return m}
const M=(c,o)=>new THREE.MeshLambertMaterial(Object.assign({color:c},o||{}));
function bx(w,h,d,x,y,z,c,p){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),c.isMaterial?c:M(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(p||S).add(m);return m}
function B(x,z,w,d,h,c,y){const m=bx(w,h,d,x,h/2+(y||0),z,c);W.push([x-w/2,z-d/2,x+w/2,z+d/2]);return m}
function init(){
const cv=$('c');try{if(!window.THREE)throw Error('Renderer not loaded');R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){$('intro').innerHTML='<div class="intro-card"><p class="overline">FIELD DISTRICT</p><h1>WebGL unavailable.</h1><p>The driving world needs WebGL. The portfolio still works without it.</p><a class="chip" href="portfolio.html">Read the portfolio</a></div>';return false}
R.setPixelRatio(Math.min(matchMedia('(pointer:coarse)').matches?1.1:1.45,devicePixelRatio));R.setSize(innerWidth,innerHeight);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.21;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.outputEncoding=THREE.sRGBEncoding;
ca=new THREE.Color();cb2=new THREE.Color();
const vec=(...p)=>new THREE.Vector3(...p);tourCam=new THREE.CatmullRomCurve3([vec(18,16,44),vec(-30,15,-12),vec(23,20,-19),vec(17,15,55)]);tourLook=new THREE.CatmullRomCurve3([vec(-3,4,-8),vec(-50,5,-38),vec(52,4,-38),vec(0,9,91)]);
S=new THREE.Scene();S.fog=new THREE.Fog(0x998da1,109,310);C=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.3,700);
const sk=new THREE.Mesh(new THREE.SphereGeometry(400,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{t:{value:new THREE.Color()},b:{value:new THREE.Color()}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 t,b;varying float h;void main(){gl_FragColor=vec4(mix(b,t,clamp(h*1.8,0.,1.)),1.);}'}));S.add(sk);S.sky=sk;
const sg=new THREE.BufferGeometry(),sp=[];for(let i=0;i<500;i++){const a=Math.random()*6.28,e=Math.random()*1.4+.05;sp.push(Math.cos(a)*Math.cos(e)*380,Math.sin(e)*380,Math.sin(a)*Math.cos(e)*380)}
sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));S.st=new THREE.Points(sg,new THREE.PointsMaterial({size:2,fog:false,transparent:true,color:0xffffff}));S.add(S.st);
S.hm=new THREE.HemisphereLight(0xffffff,0x6b5a40,.8);S.add(S.hm);sun=new THREE.DirectionalLight(0xfff0d0,1);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);const sc=sun.shadow.camera;sc.left=sc.bottom=-45;sc.right=sc.top=45;sc.far=200;S.add(sun,sun.target);const fill=new THREE.DirectionalLight(0x9daeff,.65);fill.position.set(-24,19,31);S.add(fill);
S.wt=new THREE.Mesh(new THREE.PlaneGeometry(900,900),M(0x315671));S.wt.rotation.x=-1.5708;S.wt.position.y=-1.3;S.add(S.wt);
const g=new THREE.PlaneGeometry(260,260,110,110);g.rotateX(-1.5708);const p=g.attributes.position,cl=[],c1=new THREE.Color();
for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),h=H(x,z);p.setY(i,h);const r=Math.hypot(x,z),road=isRoad(x,z)&&r<98;c1.set(road?0x525665:r>94?0xbd9d77:0x52745b).offsetHSL(0,0,(Math.random()-.5)*.04+(road?0:h*.01));cl.push(c1.r,c1.g,c1.b)}
g.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));g.computeVertexNormals();const gm=new THREE.Mesh(g,M(0xffffff,{vertexColors:true}));gm.receiveShadow=true;S.add(gm);addStreetDetails();
for(let i=0;i<70;i++){const a=Math.random()*6.28,r=18+Math.random()*78,x=Math.cos(a)*r,z=Math.sin(a)*r;if(isRoad(x,z,3)||Z.some(q=>Math.hypot(q.x-x,q.z-z)<22))continue;const h=H(x,z),s=.8+Math.random()*.9;bx(.5*s,2*s,.5*s,x,h+s,z,0x6e4e37);const cn=new THREE.Mesh(new THREE.ConeGeometry(1.6*s,3.8*s,7),M(0x4f7a44));cn.position.set(x,h+3.4*s,z);cn.castShadow=true;S.add(cn);W.push([x-.5,z-.5,x+.5,z+.5])}
const wt=document.createElement('canvas');wt.width=64;wt.height=128;const wx=wt.getContext('2d');wx.fillStyle='#111';wx.fillRect(0,0,64,128);for(let y=4;y<124;y+=8)for(let x=4;x<60;x+=8){wx.fillStyle=Math.random()<.55?(Math.random()<.5?'#ffd98a':'#9fe3ff'):'#222';wx.fillRect(x,y,4,5)}
const wtx=new THREE.CanvasTexture(wt);const wm=[];const win=()=>{const m=M(0x778899,{emissive:0xffffff,emissiveMap:wtx,emissiveIntensity:0});wm.push(m);return m};S.wm=wm;
// PrepSetu
let z=Z[0];B(z.x,z.z,16,10,8,0xf2ece0);const rf=new THREE.Mesh(new THREE.ConeGeometry(11,4,4),M(0xb5482d));rf.position.set(z.x,10,z.z);rf.rotation.y=.785;rf.castShadow=true;S.add(rf);bx(14,2.5,.3,z.x,5.5,z.z+5.1,win());let s=lab('PrepSetu Academy',9,2.4,'#f7f1e3','#b5482d');s.position.set(z.x,3.2,z.z+5.2);S.add(s);
S.stu=[0,1,2,3].map(i=>{const m=bx(.5,1.2,.5,z.x-6+i*1.5,.6,z.z+14,i%2?0x3b5978:0xd9822b);m.o=i;return m});
// Cricket
z=Z[1];bx(4,.06,22,z.x,.05,z.z,0xd8cbb2);const rp=new THREE.Mesh(new THREE.TorusGeometry(24,.2,6,64),M(0xffffff));rp.rotation.x=1.5708;rp.position.set(z.x,.25,z.z);S.add(rp);
[[-20,-20],[20,-20],[20,20],[-20,20]].forEach(q=>{bx(.5,12,.5,z.x+q[0],6,z.z+q[1],0x555555);const l=bx(2.4,1,.6,z.x+q[0],12.4,z.z+q[1],M(0xffffee,{emissive:0xffffee,emissiveIntensity:0}));wl.push(l.material)});
for(let i=-1;i<2;i++)bx(.15,1.1,.15,z.x+i*.25,.55,z.z-11,0xd9822b);
B(z.x,z.z-30,16,5,6,0x2d6a4f);S.sb=lab('CRICKET 0',9,2.6,'#1e1c18','#ffd98a',70);S.sb.position.set(z.x,3.5,z.z-27.4);S.add(S.sb);
for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.4,12,10),M(0xb5482d));m.castShadow=true;S.add(m);PU.push({m,x:z.x-4+i*2,z:z.z-6+(i%2)*3,vx:0,vz:0,r:.5,k:'b',hx:z.x-4+i*2,hz:z.z-6+(i%2)*3})}
// Blitz
z=Z[2];B(z.x,z.z,14,9,7,0x3b5978);const cb=bx(5,2.4,.3,z.x,9,z.z,0x1e1c18);cb.rotation.z=.08;S.cap=bx(5,.7,.3,z.x,10.7,z.z,0xf7f1e3);S.cap.geometry.translate(-2.5,0,0);S.cap.position.x=z.x+2.5;s=lab('VideoBlitz Studio',8,2.2,'#f7f1e3','#3b5978');s.position.set(z.x,3,z.z+4.6);S.add(s);
// Pipelines
z=Z[3];S.led=[];for(let i=-1;i<2;i++){B(z.x+i*4,z.z,2.6,2.4,6,0x2b3340);for(let k=0;k<5;k++){const l=bx(1.6,.2,.1,z.x+i*4,1.2+k,z.z+1.25,M(0x222222,{emissive:0x33ff99,emissiveIntensity:1}));l.k=k+i;S.led.push(l)}}
bx(16,.4,2,z.x,.4,z.z-6,0x1e1c18);S.pk=[0,1,2,3,4].map(i=>bx(.8,.8,.8,z.x-7+i*3,1,z.z-6,i%2?0xd9822b:0x2d6a4f));
// Skills
z=Z[4];['TS','Python','Next.js','Agent','Queue','Policy','SQL','AI'].forEach((t,i)=>{const x=z.x-9+(i%4)*6,zz=z.z-4-Math.floor(i/4)*6;const m=bx(1.8,1.8,1.8,x,.9,zz,i%2?0xd9822b:0x8c6747);const l=lab(t,1.6,1,'#f7f1e3','#1e1c18',90);l.position.set(0,0,.91);m.add(l);PU.push({m,x,z:zz,vx:0,vz:0,r:1.2,k:'c',hx:x,hz:zz})});
bx(18,.4,5,z.x,.2,z.z+8,0x8c6747);
// HK + Delhi gate
z=Z[5];for(let i=0;i<14;i++){const h=10+Math.random()*30,x=-22+i*3.4;B(x,90+(i%3)*3,3,3,h,win())}
s=lab('PolyU · Hong Kong',12,2.4,'#111','#ff7ab6',58);s.position.set(0,6,z.z+16);s.rotation.y=Math.PI;S.add(s);
bx(1.5,7,1.5,-4,3.5,48,0xc46b4b);bx(1.5,7,1.5,4,3.5,48,0xc46b4b);bx(10,1.8,1.6,0,7.4,48,0xc46b4b);W.push([-4.8,47,-3.2,49],[3.2,47,4.8,49]);s=lab('Delhi → Hong Kong',9,2,'#f7f1e3','#c46b4b');s.position.set(0,7.4,47.1);s.rotation.y=Math.PI;S.add(s);
// Contact
z=Z[6];B(z.x,z.z,7,5,4,0xe8dfd0);bx(1,1.6,1,z.x+5,.8,z.z+3,0xb5482d);s=lab('Contact',4.4,1.4,'#f7f1e3','#1e1c18');s.position.set(z.x,3,z.z+2.55);S.add(s);
Z.forEach(q=>{const r=new THREE.Mesh(new THREE.RingGeometry(11,12,40),new THREE.MeshBasicMaterial({color:q.c,side:2,transparent:true,opacity:.8,fog:false}));r.rotation.x=-1.5708;r.position.set(q.x,H(q.x,q.z)+.15,q.z);S.add(r)});
[[10,14],[-10,18],[14,-10],[-14,-14]].forEach(q=>{const m=new THREE.Mesh(new THREE.ConeGeometry(.4,1,8),M(0xff6a2a));m.position.y=.5;m.castShadow=true;S.add(m);PU.push({m,x:q[0],z:q[1],vx:0,vz:0,r:.5,k:'c',hx:q[0],hz:q[1]})});
// Tuk-tuk
car={x:0,z:14,a:0,vx:0,vz:0,y:0,vy:0,air:0};car.g=new THREE.Group();bd=new THREE.Group();bd.rotation.order='YXZ';car.g.add(bd);
const ye=M(0xf2c230),gr=M(0x2d6a4f);bx(1.5,.7,2.4,0,.85,.1,ye,bd);bx(1.5,1,1.8,0,1.6,.4,gr,bd);bx(1.6,.15,2.1,0,2.18,.4,gr,bd);bx(1.2,.6,.08,0,1.65,-.55,M(0xbae6fd,{transparent:true,opacity:.7}),bd).rotation.x=.25;
const fw=new THREE.CylinderGeometry(.35,.35,.25,14);fw.rotateZ(1.5708);car.w=[[0,.35,-1.1],[-.8,.35,.9],[.8,.35,.9]].map(q=>{const m=new THREE.Mesh(fw,M(0x161616));m.position.set(...q);m.castShadow=true;car.g.add(m);return m});
const hl=bx(.4,.3,.15,0,.9,-1.12,M(0xfff3b0,{emissive:0xfff3b0,emissiveIntensity:1}),bd);bx(.1,.9,.1,.6,2.5,1,0xd9822b,bd);
spot=new THREE.SpotLight(0xfff0c0,0,45,.55,.5);spot.position.set(0,1,-1);spot.target.position.set(0,0,-14);car.g.add(spot,spot.target);S.add(car.g);
const dg=new THREE.BufferGeometry();S.dp=new Float32Array(240);S.dv=new Float32Array(240);S.dl=new Float32Array(80);S.dp.fill(-99);dg.setAttribute('position',new THREE.BufferAttribute(S.dp,3));S.dm=new THREE.Points(dg,new THREE.PointsMaterial({size:1.8,color:0xe3d3b0,transparent:true,opacity:.55,depthWrite:false}));S.dm.frustumCulled=false;S.add(S.dm);S.di=0;
S.sk=[];for(let i=0;i<70;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.3,.9),new THREE.MeshBasicMaterial({color:0x222222,transparent:true,opacity:.4}));m.rotation.x=-1.5708;m.position.y=-9;S.add(m);S.sk.push(m)}S.si=0;
$('menu').innerHTML='<h2>District map</h2><br>'+Z.map(q=>'<button data-i="'+q.id+'">'+q.n+'</button>').join('');
$('menu').onclick=e=>{const q=Z.find(a=>a.id==e.target.dataset.i);if(q){go();tp(q);$('menu').style.display='none';visit(q);openZ()}};
addEventListener('resize',()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()});
let lx=0;cv.addEventListener('pointerdown',e=>{if(e.pointerType=='mouse'){dr=1;lx=e.clientX}else{tj.sx=e.clientX;tj.sy=e.clientY;tj.on=1}});
addEventListener('pointermove',e=>{if(dr){yaw+=(lx-e.clientX)*.006;lx=e.clientX}if(tj.on){tj.x=Math.max(-1,Math.min(1,(e.clientX-tj.sx)/60));tj.y=Math.max(-1,Math.min(1,(tj.sy-e.clientY)/60))}});
const release=()=>{dr=0;tj.on=0;tj.x=tj.y=0;tb=0};addEventListener('pointerup',release);addEventListener('pointercancel',release);addEventListener('blur',()=>{for(const k of Object.keys(K))K[k]=0;release()});
addEventListener('keydown',e=>{if(!started)return;if(e.target.closest('input,textarea,select,a')||(e.target.closest('button')&&['Space','Enter'].includes(e.code)))return;if(e.repeat&&['KeyE','KeyM','KeyT','KeyH'].includes(e.code))return;K[e.code]=1;go();if(e.code=='KeyH')honk();if(e.code=='KeyE'||e.code=='Enter')openZ();if(e.code=='KeyM')mn();if(e.code=='KeyT')P=(Math.floor(P*4)+1)/4%1;if(e.code=='Escape'){$('info').style.display='none';$('menu').style.display='none'}if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault()});
addEventListener('keyup',e=>K[e.code]=0);$('bb').onpointerdown=()=>tb=1;$('bb').onpointerup=()=>tb=0;$('be').onclick=openZ;$('bm').onclick=mn;$('act').onclick=openZ;
const h=location.hash.slice(1),q=Z.find(a=>a.id==h);if(q){tp(q);visit(q)}C.position.set(0,8,26);
setInterval(()=>{const f=t=>new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit',timeZone:t});$('clk').innerHTML='Delhi '+f('Asia/Kolkata')+'<br>Hong Kong '+f('Asia/Hong_Kong')},1000);
requestAnimationFrame(loop)}
function go(){if(started)return;started=1;snd();document.body.classList.add('in-drive');$('intro').style.display='none';$('district').focus()}
function mn(){const m=$('menu');m.style.display=m.style.display=='block'?'none':'block';if(m.style.display==='block')m.querySelector('button')?.focus()}
function tp(q){car.x=q.x;car.z=q.z+10;car.a=0;car.vx=car.vz=0;car.y=H(car.x,car.z);history.replaceState(null,'','#'+q.id)}
function visit(q){
  cur=q;
  if(!vis.includes(q.id)){vis.push(q.id);try{localStorage.setItem(keyPrefix+'visits',JSON.stringify(vis))}catch{};tone(660,990,.25,'sine',.08);
  if(projectStamps.includes(q.id))toast('Project stamp: '+q.n);}
  $('vz').textContent=vis.filter(id=>projectStamps.includes(id)).length+'/4 project stamps';
}
function openZ(){
 if(!cur)return;
 const pane=$('info'), title=document.createElement('h2'), desc=document.createElement('p'), actions=document.createElement('div');
 title.textContent=cur.n;desc.textContent=cur.t; actions.className='l';
 for(const [label,href] of cur.l){const a=document.createElement('a');a.className='chip';a.textContent=label;a.href=href;actions.append(a)}
 const close=document.createElement('button');close.type='button';close.textContent='Close';close.onclick=()=>{pane.style.display='none';$('district').focus()};actions.append(close);
 pane.replaceChildren(title,desc,actions);pane.style.display='block';close.focus()
}
const KY=[[0x4a5f8f,0xf2a65a],[0x4fa3e0,0xcfe8f5],[0x324068,0xc16d65],[0x0a152d,0x343852]];let ca,cb2,tourCam,tourLook,tourTrail=0;
function tick(dt){
if(started)P=(P+dt/310)%1;const k=Math.floor(P*4),f=P*4-k,k2=(k+1)%4;
S.sky.material.uniforms.t.value.set(KY[k][0]).lerp(ca.set(KY[k2][0]),f);S.sky.material.uniforms.b.value.set(KY[k][1]).lerp(cb2.set(KY[k2][1]),f);S.fog.color.copy(S.sky.material.uniforms.b.value);S.wt.material.color.setHex(0x315671).multiplyScalar(.35+.65*Math.max(0,Math.sin(P*6.283)));
const d=Math.max(0,Math.sin(P*6.283)),n=1-Math.min(1,d*3);S.hm.intensity=.6+.5*d;sun.intensity=.24+.95*d;sun.color.setHex(d<.3?0xffb070:0xfff0d0);sun.position.set(car.x+Math.cos(P*6.283)*55,Math.max(8,Math.sin(P*6.283)*60+8),car.z+25);sun.target.position.set(car.x,0,car.z);S.st.material.opacity=n;spot.intensity=n*3.6;S.wm.forEach(m=>m.emissiveIntensity=n*1.3);wl.forEach(m=>m.emissiveIntensity=n*1.5);
const c=car,mx=started?1:0,thr=((K.KeyW||K.ArrowUp?1:0)-(K.KeyS||K.ArrowDown?1:0)+tj.y)*mx,st=((K.KeyA||K.ArrowLeft?1:0)-(K.KeyD||K.ArrowRight?1:0)-tj.x)*mx,bo=(K.ShiftLeft||K.ShiftRight||tb)&&started,br=K.KeyB||K.ControlLeft;
const fx=-Math.sin(c.a),fz=-Math.cos(c.a),rx=Math.cos(c.a),rz=-Math.sin(c.a);let vf=c.vx*fx+c.vz*fz,vr=c.vx*rx+c.vz*rz;
vf+=thr*(bo?46:26)*dt;vf*=Math.exp(-(br?4:.35)*dt);vr*=Math.exp(-(br?1.2:6)*dt);
c.a+=st*2.3*Math.min(1,Math.abs(vf)/6)*Math.sign(vf||1)/(1+Math.abs(vf)/45)*dt*(br?1.5:1);
if(K.Space&&!c.air&&started){c.air=1;c.vy=9}
c.vx=fx*vf+rx*vr;c.vz=fz*vf+rz*vr;c.x+=c.vx*dt;c.z+=c.vz*dt;
const r=Math.hypot(c.x,c.z);if(r>102){c.x*=102/r;c.z*=102/r;c.vx*=-.3;c.vz*=-.3}
const gy=H(c.x,c.z);if(c.air){c.vy-=28*dt;c.y+=c.vy*dt;if(c.y<=gy){c.y=gy;if(c.vy<-6)bump(.15);c.vy=0;c.air=0;for(let i=0;i<8;i++)dust(c.x,c.y,c.z)}}else{const dd=gy-c.y;if(dd<-.12&&Math.hypot(c.vx,c.vz)>7){c.air=1;c.vy=dd/dt*.5}else c.y+=dd*Math.min(1,20*dt)}
W.forEach(b=>{const px=Math.max(b[0],Math.min(b[2],c.x)),pz=Math.max(b[1],Math.min(b[3],c.z)),dx=c.x-px,dz=c.z-pz,dd=Math.hypot(dx,dz);if(dd<1.2&&c.y<6){let nx=dx,nz=dz;if(dd<.01){nx=c.x-(b[0]+b[2])/2;nz=c.z-(b[1]+b[3])/2;const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l}else{nx/=dd;nz/=dd}c.x=px+nx*1.2;c.z=pz+nz*1.2;const vn=c.vx*nx+c.vz*nz;if(vn<0){c.vx-=1.4*vn*nx;c.vz-=1.4*vn*nz;if(vn<-4)bump(-vn/30)}}});
spd=Math.hypot(c.vx,c.vz);
PU.forEach(p=>{const dx=p.x-c.x,dz=p.z-c.z,dd=Math.hypot(dx,dz);if(dd<p.r+1.1&&dd>.01&&c.y<p.r+1){const nx=dx/dd,nz=dz/dd,s=Math.max(5,spd*1.25);p.vx=nx*s;p.vz=nz*s;p.t=spd;bump(spd/25)}
p.x+=p.vx*dt;p.z+=p.vz*dt;p.vx*=Math.exp(-(p.k=='b'?.9:2.4)*dt);p.vz*=Math.exp(-(p.k=='b'?.9:2.4)*dt);p.m.position.set(p.x,H(p.x,p.z)+(p.k=='b'?.4:p.m.geometry.parameters.height/2),p.z);if(p.k=='b'){p.m.rotation.x+=p.vz*dt;p.m.rotation.z-=p.vx*dt;const q=Z[1];if(Math.hypot(p.x-q.x,p.z-q.z)>24.5){const s6=(p.t||0)>11;six+=s6?6:4;$('sc').textContent='Cricket '+six;const cx=S.sb.u,cc=S.sb.c;cx.fillStyle='#1e1c18';cx.fillRect(0,0,cc.width,cc.height);cx.fillStyle='#ffd98a';cx.font='700 70px system-ui';cx.textAlign='center';cx.textBaseline='middle';cx.fillText('SCORE '+six,cc.width/2,cc.height/2);S.sb.t.needsUpdate=true;tone(520,780,.5,'sine',.1);p.x=p.hx;p.z=p.hz;p.vx=p.vz=0;p.t=0}}})
let zc=null;Z.forEach(q=>{if(Math.hypot(c.x-q.x,c.z-q.z)<13)zc=q});if(zc!=cur){cur=zc;$('zn').textContent=cur?cur.n:'Driving the district';$('act').style.display=cur?'block':'none';if(cur){$('act').textContent='Open '+cur.n+' · E';visit(cur)}else $('info').style.display='none'}
const sl=Math.abs(vr);if(!c.air&&(sl>3.5||(bo&&spd>8))){for(const s of[-.8,.8]){const wx=c.x+rx*s-fx*.9,wz=c.z+rz*s-fz*.9;dust(wx,c.y,wz);const m=S.sk[S.si++%70];m.position.set(wx,c.y+.06,wz);m.rotation.z=c.a}}
const dp=S.dp,dv=S.dv;for(let i=0;i<80;i++){if(S.dl[i]>0){S.dl[i]-=dt;dp[i*3]+=dv[i*3]*dt;dp[i*3+1]+=dt*1.2;dp[i*3+2]+=dv[i*3+2]*dt;if(S.dl[i]<=0)dp[i*3+1]=-99}}S.dm.geometry.attributes.position.needsUpdate=true;
car.g.position.set(c.x,c.y,c.z);car.g.rotation.y=c.a;const sa=Math.sin(c.a),ca2=Math.cos(c.a);const pit=Math.atan2(H(c.x-fx,c.z-fz)-H(c.x+fx,c.z+fz),2);bd.rotation.x+=((c.air?c.vy*.02:-pit)-bd.rotation.x)*Math.min(1,8*dt);bd.rotation.z+=((-st*Math.min(1,spd/12)*.12+vr*.015)-bd.rotation.z)*Math.min(1,8*dt);
car.w.forEach(w=>w.rotation.x-=vf*dt*2.8);car.w[0].rotation.y=st*.5;
if(eng){eng.frequency.value=48+spd*7;eng.g.gain.value=started&&sound?.025+Math.min(.04,spd*.002):0}
S.stu.forEach(m=>{m.position.z=Z[0].z+7+Math.sin(performance.now()/1500+m.o*1.7)*6});S.cap.rotation.z=Math.max(0,Math.sin(performance.now()/700))*-.5;
S.led.forEach(l=>l.material.emissiveIntensity=Math.sin(performance.now()/200+l.k*2)>0?1:.1);S.pk.forEach((p,i)=>{p.position.x=Z[3].x-8+((performance.now()/1000*2+i*3)%16)});
const dist=(bo?13.5:11)+spd*.04;if(!started){const i=$('intro'),raw=i.scrollTop/Math.max(1,i.scrollHeight-i.clientHeight);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)tourTrail=raw;
 else tourTrail+=(raw-tourTrail)*Math.min(1,7*dt);
 C.position.copy(tourCam.getPoint(Math.min(1,Math.max(0,tourTrail))));
 C.lookAt(tourLook.getPoint(Math.min(1,Math.max(0,tourTrail))));
 }else{const ay=c.a+yaw,tx=c.x+Math.sin(ay)*dist+c.vx*.12,tz=c.z+Math.cos(ay)*dist+c.vz*.12,ty=Math.max(H(tx,tz)+2.5,c.y+4.8);C.position.x+=(tx-C.position.x)*Math.min(1,5*dt);C.position.z+=(tz-C.position.z)*Math.min(1,5*dt);C.position.y+=(ty-C.position.y)*Math.min(1,4*dt);if(!dr)yaw*=Math.exp(-1.2*dt);C.lookAt(c.x-fx*3,c.y+1.2,c.z-fz*3)}
C.fov+=((55+Math.min(18,spd*.5)+(bo?6:0))-C.fov)*Math.min(1,4*dt);C.updateProjectionMatrix();S.sky.position.copy(C.position);S.st.position.copy(C.position);
gameTick(dt,c);$('spd').textContent=Math.round(spd*3.6)+' km/h'}
function dust(x,y,z){const i=S.di++%80;S.dp[i*3]=x+Math.random()-.5;S.dp[i*3+1]=y+.2;S.dp[i*3+2]=z+Math.random()-.5;S.dv[i*3]=Math.random()-.5;S.dv[i*3+2]=Math.random()-.5;S.dl[i]=.7}
const mc=$('mm').getContext('2d');let mf=0;
function mmap(){const x=mc,s=1.25;x.clearRect(0,0,260,260);x.fillStyle='#222424';x.fillRect(0,0,260,260);x.fillStyle='#394a42';x.beginPath();x.arc(130,130,102*s,0,7);x.fill();x.fillStyle='#768180';x.fillRect(126,28,8,204);x.fillRect(28,126,204,8);Z.forEach(q=>{x.fillStyle=vis.includes(q.id)?q.c:'#fff';x.strokeStyle='#1e1c18';x.lineWidth=2;x.beginPath();x.arc(130+q.x*s,130+q.z*s,7,0,7);x.fill();x.stroke()});x.save();x.translate(130+car.x*s,130+car.z*s);x.rotate(-car.a);x.fillStyle='#f2c230';x.strokeStyle='#1e1c18';x.beginPath();x.moveTo(0,-10);x.lineTo(7,8);x.lineTo(-7,8);x.closePath();x.fill();x.stroke();x.restore()}
function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-lt)/1000||.016);lt=t;if(document.hidden)return;tick(dt);if(mf++%3==0)mmap();R.render(S,C)}

let G=null;const ls=(k,v)=>{try{if(v!=null)localStorage.setItem(keyPrefix+k,v);return+localStorage.getItem(keyPrefix+k)||0}catch(e){return 0}};
function toast(m){const t=$('tt');t.textContent=m;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',3000)}
function stopGame(){if(G)G.o.forEach(m=>{S.remove(m);m.geometry.dispose();m.material.dispose()});G=null;$('gm').style.display='none'}
function startGame(t){
if(!R)return;go();
if(t=='cricket'){stopGame();tp(Z[1]);visit(Z[1]);toast('Hit the balls past the rope: 4, or 6 if you’re fast');return}
stopGame();car.x=0;car.z=14;car.a=0;car.vx=car.vz=0;car.y=H(0,14);
const o=[],mk=c=>{const m=new THREE.Mesh(t=='race'?new THREE.TorusGeometry(4,.4,8,24):new THREE.OctahedronGeometry(.9),new THREE.MeshBasicMaterial({color:c,fog:false}));S.add(m);o.push(m);return m};
G={t,o,time:0,n:0};
if(t=='race'){G.cp=[[0,-30],[38,-10],[35,30],[0,60],[-35,30],[-38,-10]];G.m=mk(0xffc233);G.m.position.set(0,H(0,-30)+3,-30);toast('Time trial: drive through all 6 rings')}
else{for(let i=0;i<12;i++){let x,z;do{const a=Math.random()*6.28,r=15+Math.random()*65;x=Math.cos(a)*r;z=Math.sin(a)*r}while(Z.some(q=>Math.hypot(q.x-x,q.z-z)<16));mk(0x33ff99).position.set(x,H(x,z)+1.3,z)}toast('Packet rush: grab 12 packets in 45s')}
$('gm').style.display='block'}
function gameTick(dt,c){if(!G)return;G.time+=dt;G.o.forEach(m=>m.rotation.y+=dt*2);
if(G.t=='race'){const q=G.cp[G.n];if(Math.hypot(c.x-q[0],c.z-q[1])<5){G.n++;tone(660,990,.2,'sine',.08);if(G.n>=6){const b=ls('br');if(!b||G.time<b)ls('br',G.time);toast('Finished in '+G.time.toFixed(1)+'s'+(!b||G.time<b?' — new best!':' (best '+b.toFixed(1)+'s)'));stopGame();return}const n=G.cp[G.n];G.m.position.set(n[0],H(n[0],n[1])+3,n[1])}$('gm').textContent='Ring '+(G.n+1)+'/6 · '+G.time.toFixed(1)+'s'}
else{G.o.forEach(m=>{if(m.visible&&Math.hypot(c.x-m.position.x,c.z-m.position.z)<2.8){m.visible=false;G.n++;tone(880,0,.12,'sine',.08)}});const l=45-G.time;$('gm').textContent='Packets '+G.n+'/12 · '+Math.max(0,l).toFixed(0)+'s';if(G.n>=12||l<=0){const b=ls('bp');if(G.n>b)ls('bp',G.n);toast('Collected '+G.n+'/12'+(G.n>b?' — new best!':' (best '+b+')'));stopGame()}}}
$('bg').onclick=()=>{const m=$('gmenu');m.style.display=m.style.display=='block'?'none':'block'};
$('gmenu').onclick=e=>{if(e.target.dataset.g){startGame(e.target.dataset.g);$('gmenu').style.display='none'}};
$('audio').onclick=()=>{sound=!sound;$('audio').setAttribute('aria-pressed',String(sound));$('audio').textContent=sound?'Sound on':'Sound off';if(sound){snd();au?.resume()}};
$('drive-start').onclick=go;$('take-wheel').onclick=go;
$('district-map').onclick=()=>{go();mn()};
$('vz').textContent=vis.filter(id=>projectStamps.includes(id)).length+'/4 project stamps';
if(init()===false){for(const id of ['district-map','bg','audio','drive-start'])$(id).disabled=true;}

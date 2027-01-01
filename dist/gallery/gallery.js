(() => {
  'use strict';
  const names=['arrival','prepsetu','sports','vaultview','operator','boundarybench','contact'];
  const LAST=names.length-1;
  const chapters=names.map(n=>document.getElementById(n));
  const chapterLinks=[...document.querySelectorAll('.chapter-index a')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const narrow=matchMedia('(max-width: 720px)');
  const canvas=document.querySelector('#gallery-canvas');
  const viewControls=document.querySelector('.gallery-view-controls');
  const vendorUrl=new URL('vendor/three.min.js',document.currentScript?.src||new URL('gallery/gallery.js',document.baseURI)).href;
  let scrollGoal=0,chapterOffsets=[],active=-1;
  function updateProgress(){
    const y=scrollY;
    let next=chapterOffsets.findIndex(v=>v>y);
    if(next<0)next=chapters.length-1;
    next=Math.max(1,next);
    const length=chapterOffsets[next]-chapterOffsets[next-1]||1;
    scrollGoal=Math.max(0,Math.min(LAST,next-1+(y-chapterOffsets[next-1])/length));
    const focus=Math.round(scrollGoal);
    if(focus!==active){
      chapterLinks.forEach((link,i)=>i===focus?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
      document.body.dataset.chapter=names[focus];
      active=focus;
    }
  }
  function readLayout(){
    chapterOffsets=chapters.map(n=>n.getBoundingClientRect().top+scrollY);
    updateProgress();
  }
  let progressFrame=0;
  function onScroll(){
    if(!progressFrame)progressFrame=requestAnimationFrame(()=>{
      progressFrame=0;updateProgress();
    });
  }
  readLayout();
  addEventListener('scroll',onScroll,{passive:true});
  addEventListener('resize',readLayout,{passive:true});
  document.fonts?.ready.then(readLayout);
  if(location.hash==='#work')location.replace('#prepsetu');
  if(location.hash==='#about'||location.hash==='#ask-anant') {
    location.replace('portfolio.html'+location.hash);return;
  }
  if(!canvas)return;

  const connection=navigator.connection;
  const requested=new URLSearchParams(location.search).get('view')==='3d';
  const canAnimate=()=>requested || (!reduced.matches && !connection?.saveData);
  const enable=document.querySelector('[data-enable-scene]');
  const constrained=()=>narrow.matches||navigator.hardwareConcurrency<=4||navigator.deviceMemory<=4;
  let bootScheduled=false,booting=false,sceneControls=null,failed=false;
  function fallback(){
    document.documentElement.classList.remove('gallery-ready');
    if(viewControls)viewControls.hidden=true;
  }

  function start(T){
    const light=constrained();
    const renderer=new T.WebGLRenderer({
      canvas,antialias:!light,alpha:false,powerPreference:light?'low-power':'default'
    });
    renderer.outputEncoding=T.sRGBEncoding;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.2;
    renderer.shadowMap.enabled=!light;
    renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate=false;
    renderer.shadowMap.needsUpdate=true;

    const scene=new T.Scene();
    scene.background=new T.Color(0x19150f);
    scene.fog=new T.FogExp2(0x2b241a,.024);
    const camera=new T.PerspectiveCamera(47,1,.07,150);
    const v=(...n)=>new T.Vector3(...n);
    let seed=19;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);

    function surface(strength,repeat){
      const size=light?128:256;
      const image=document.createElement('canvas');image.width=image.height=size;
      const paint=image.getContext('2d');
      const data=paint.createImageData(size,size);
      for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const grain=(random()-.5)*strength;
        const wave=Math.sin(x*.086+y*.15+Math.sin(x*.044)*3.7);
        const vein=Math.pow(Math.max(0,wave),9)*15;
        const mix=218+grain-vein+5*Math.cos(y*.072);
        const i=(y*size+x)*4;
        data.data[i]=mix;data.data[i+1]=mix-3;data.data[i+2]=mix-6;data.data[i+3]=255;
      }
      paint.putImageData(data,0,0);
      const tex=new T.CanvasTexture(image);tex.encoding=T.sRGBEncoding;
      tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(repeat,repeat);
      tex.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),light?2:4);
      return tex;
    }
    const stone=surface(23,2),floor=surface(15,5),fine=surface(31,1);
    const mat=(color,extra={})=>new T.MeshStandardMaterial({color,roughness:.67,...extra});
    const limestone=mat(0x585247,{map:stone,roughness:.87});
    const plaster=mat(0x827160,{map:fine,roughness:.91});
    const dark=mat(0x39332b,{map:stone,roughness:.9});
    const pavement=mat(0x504b43,{map:floor,roughness:.49,metalness:.18});
    const bronze=mat(0x9e794d,{roughness:.28,metalness:.74,emissive:0x30200c,emissiveIntensity:.19});
    const brassLight=new T.MeshBasicMaterial({color:0xf3bd6e});
    const frame=mat(0x3d3328,{metalness:.48,roughness:.35});
    const artStone=mat(0xc5b7a0,{map:fine,roughness:.77});
    const midnight=mat(0x1e2829,{roughness:.42,metalness:.42});
    const glass=mat(0x566767,{transparent:true,opacity:.78,metalness:.31,roughness:.18});
    const unit=new T.BoxGeometry(1,1,1);
    function box(w,h,d,x,y,z,material,cast=false){
      const item=new T.Mesh(unit,material);item.scale.set(w,h,d);item.position.set(x,y,z);
      item.castShadow=cast;item.receiveShadow=true;scene.add(item);return item;
    }
    function cylinder(radius,height,x,y,z,material,cast=false){
      const mesh=new T.Mesh(new T.CylinderGeometry(radius,radius,height,light?32:64),material);
      mesh.position.set(x,y,z);mesh.castShadow=cast;mesh.receiveShadow=true;scene.add(mesh);return mesh;
    }
    const ambient=new T.HemisphereLight(0xf5dfc0,0x3d382f,.65);scene.add(ambient);
    const directional=new T.DirectionalLight(0xffe2ae,2.25);
    directional.position.set(4.3,8.7,9);
    directional.target.position.set(1.1,1.6,-3.4);
    directional.castShadow=!light;
    directional.shadow.mapSize.set(1024,1024);
    const shadow=directional.shadow.camera;
    shadow.left=-8;shadow.right=8;shadow.top=8;shadow.bottom=-8;shadow.far=28;
    directional.shadow.bias=-.0005;directional.shadow.normalBias=.035;
    scene.add(directional,directional.target);
    const lamps=[];
    function spotlight(x,y,z,tx,ty,tz,strength,color){
      const l=new T.SpotLight(color,strength,21,.5,.55,1);
      l.position.set(x,y,z);l.target.position.set(tx,ty,tz);scene.add(l,l.target);l.userData.full=strength;lamps.push(l);return l;
    }

    // Broad highlights give the metal and glass a studio-lit, rather than neon, finish.
    const studio=document.createElement('canvas');studio.width=256;studio.height=128;
    const sky=studio.getContext('2d');const grad=sky.createLinearGradient(0,0,0,128);
    grad.addColorStop(0,'#b6a28b');grad.addColorStop(.58,'#5b4a3b');grad.addColorStop(1,'#25221d');
    sky.fillStyle=grad;sky.fillRect(0,0,256,128);
    sky.fillStyle='#ffe6bd';sky.fillRect(124,26,63,25);sky.fillStyle='#a4bcc4';sky.fillRect(28,41,23,9);
    const equirect=new T.CanvasTexture(studio);equirect.mapping=T.EquirectangularReflectionMapping;equirect.encoding=T.sRGBEncoding;
    const pmrem=new T.PMREMGenerator(renderer);const studioTarget=pmrem.fromEquirectangular(equirect);
    scene.environment=studioTarget.texture;equirect.dispose();pmrem.dispose();

    function wallLights(z){
      box(.045,.065,13,7.14,.29,z,brassLight);
      box(.045,.065,13,-7.25,.29,z,brassLight);
      box(.13,.055,12,6.35,6.06,z,brassLight);
      if(!light){
        spotlight(5.1,5.82,z+1,2.15,.2,z-1,2.7,0xffd6a4);
        const side=new T.PointLight(0xd3baa0,.56,10,2);side.position.set(-4.5,2.1,z);scene.add(side);
      }
    }

    // One continuous sequence of doors and exhibit bays.
    const hallCenters=[1,-21,-44,-67,-90,-113,-136];
    hallCenters.forEach((z,i)=>{
      box(15.2,.22,22.7,0,-.12,z,pavement);
      box(15.4,.26,22.7,0,6.32,z,dark);
      box(.35,6.4,21.8,-7.46,3.08,z,limestone);
      box(.42,6.4,21.8,7.62,3.08,z,plaster);
      box(4.6,.055,21.4,4.22,.025,z,i%2?plaster:dark);
      box(.025,.035,21.4,1.9,.052,z,bronze);
      for(let step=-8;step<=9;step+=2.4)box(14.75,.008,.014,0,.008,z+step,frame);
      for(const q of [-8.3,8.35]){
        box(.92,6.07,1.23,6.6,3.035,z+q,limestone,true);
        box(.31,4.8,.72,5.99,2.4,z+q-.12,bronze);
      }
      wallLights(z);
      if(i>0){
        box(3.8,6.1,.69,5.67,2.98,z+10.8,limestone,true);
        box(3.8,6.1,.69,-5.67,2.98,z+10.8,limestone,true);
        box(14.8,.93,.75,0,5.62,z+10.8,limestone,true);
      }
    });
    box(15.5,6.4,.3,0,3,-148,limestone);

    function torus(radius,tube,x,y,z,material,{flat=false,yaw=0,stretch=1}={}){
      const item=new T.Mesh(new T.TorusGeometry(radius,tube,light?10:18,light?40:80),material);
      item.position.set(x,y,z);item.rotation.x=flat?Math.PI/2:0;item.rotation.y=yaw;
      item.scale.z=stretch;item.castShadow=true;item.receiveShadow=true;scene.add(item);return item;
    }
    // Entry sculpture: smoked stone inside a brushed bronze portal.
    box(6.34,.33,3.58,3,.16,-3.7,limestone,true);
    box(5.72,.16,2.74,3,.41,-3.65,dark,true);
    torus(2.02,.16,3,2.72,-3.78,bronze,{yaw:-.15,stretch:1.3});
    torus(2.02,.029,3,2.72,-3.57,brassLight,{yaw:-.15});
    const spire=new T.Mesh(new T.IcosahedronGeometry(1,light?1:2),artStone);
    spire.position.set(3,2.15,-3.86);spire.scale.set(.83,1.61,.52);spire.rotation.set(.05,.45,-.13);spire.castShadow=true;spire.receiveShadow=true;scene.add(spire);
    spotlight(1.5,5.8,.25,3,1.25,-4,2.8,0xffc98c);
    box(5.5,.027,.045,3,.499,-2.39,brassLight);

    function label(room,heading,caption,x,y,z,degree){
      const image=document.createElement('canvas');image.width=light?512:1024;image.height=light?315:630;
      const ctx=image.getContext('2d');
      if(light)ctx.scale(.5,.5);
      const shade=ctx.createLinearGradient(0,0,1024,630);shade.addColorStop(0,'#1d1812');shade.addColorStop(1,'#110f0c');
      ctx.fillStyle=shade;ctx.fillRect(0,0,1024,630);
      const rim=ctx.createLinearGradient(0,0,1024,0);rim.addColorStop(0,'#8a6236');rim.addColorStop(.5,'#f2d6a8');rim.addColorStop(1,'#8a6236');
      ctx.lineWidth=3;ctx.strokeStyle=rim;ctx.strokeRect(22,22,980,586);
      ctx.lineWidth=1;ctx.strokeStyle='#e7c39255';ctx.strokeRect(36,36,952,558);
      ctx.fillStyle='#d9b783';ctx.font='italic 34px "Bodoni Moda", Georgia, serif';ctx.fillText('Room '+room,74,118);
      ctx.fillStyle='#f5efe3';ctx.font='400 104px "Bodoni Moda", Georgia, serif';ctx.fillText(heading,68,262);
      ctx.fillStyle='#d5c8b2';ctx.font='400 30px "Hanken Grotesk", sans-serif';ctx.fillText(caption,74,346);
      ctx.strokeStyle=rim;ctx.beginPath();ctx.moveTo(74,430);ctx.lineTo(320,430);ctx.stroke();
      ctx.fillStyle='#b9a585';ctx.font='italic 28px "Bodoni Moda", Georgia, serif';ctx.fillText('Anant Arora, Hong Kong, 2026',74,506);
      const tx=new T.CanvasTexture(image);tx.encoding=T.sRGBEncoding;tx.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),light?2:4);
      const mesh=new T.Mesh(new T.PlaneGeometry(4.75,2.92),new T.MeshBasicMaterial({map:tx}));
      mesh.position.set(x,y,z);mesh.rotation.y=degree;scene.add(mesh);
      const backing=box(4.83,3.01,.11,x,y,z-.075,bronze,true);backing.rotation.y=degree;
    }
    // Three commissioned-looking sculptures explain actual product decisions.
    box(5.48,.3,2.93,3.02,.15,-24.95,limestone,true);
    const panelAngle=-.18;
    label('01','PrepSetu','Question bank, shared scoring rubric',3.4,2.83,-25.1,panelAngle);
    for(let i=0;i<4;i++){
      const panel=box(3.8-i*.35,.055,1.65,2.9+i*.11,.38+i*.1,-23.8-i*.29,i%2?bronze:artStone,true);panel.rotation.y=.22+i*.04;
    }
    spotlight(4,5.7,-20,3.3,1,-25,2.8,0xffe5b9);
    cylinder(3.16,.29,3,.15,-48.1,limestone,true);
    cylinder(2.66,.1,3,.34,-48.1,midnight,true);
    torus(2.35,.083,3,.52,-48.1,bronze,{flat:true});
    torus(1.77,.025,3,.45,-48.1,brassLight,{flat:true});
    box(.78,.027,3.18,3,.398,-48.1,artStone);
    for(let i=0;i<12;i++){const a=i*Math.PI/6,c=i%3===0?artStone:frame;
      box(.14,.24,.16,3+Math.sin(a)*2.25,.48,-48.1+Math.cos(a)*2.25,c,true);
    }
    label('02','Sports Arena','Registrations, fixtures and results',3.2,3.48,-50.07,-.12);
    spotlight(4.7,5.9,-44,3,.65,-48,2.75,0xffd3a1);
    box(6.05,.34,2.85,3,.17,-71.4,limestone,true);
    // A vault door with its wheel. VaultView only ever looks inside, so it stays shut.
    const moving=[];
    const vault=new T.Group();vault.position.set(2.7,2.18,-71);vault.rotation.y=-.2;scene.add(vault);
    const part=(geometry,material,x=0,y=0,z=0,to=vault)=>{const m=new T.Mesh(geometry,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;to.add(m);return m;};
    const steel=mat(0x6d6780,{roughness:.3,metalness:.78}),round=light?48:96;
    part(new T.CylinderGeometry(1.78,1.78,.34,round),midnight).rotation.x=Math.PI/2;
    part(new T.CylinderGeometry(1.5,1.56,.2,round),steel,0,0,.25).rotation.x=Math.PI/2;
    part(new T.TorusGeometry(1.72,.1,light?10:18,round),bronze,0,0,.18);part(new T.TorusGeometry(1.16,.035,10,round),bronze,0,0,.36);
    for(let i=0;i<16;i++){const q=i*Math.PI/8;part(new T.CylinderGeometry(.07,.07,.1,16),bronze,Math.cos(q)*1.34,Math.sin(q)*1.34,.37).rotation.x=Math.PI/2;}
    const wheel=new T.Group();wheel.position.z=.6;vault.add(wheel);
    part(new T.TorusGeometry(.66,.055,light?10:16,round),bronze,0,0,0,wheel);part(new T.SphereGeometry(.17,24,16),bronze,0,0,0,wheel);
    for(let i=0;i<5;i++){const q=i*Math.PI*.4,rod=part(new T.CylinderGeometry(.038,.038,.9,12),bronze,Math.cos(q)*.45,Math.sin(q)*.45,0,wheel);rod.rotation.z=q-Math.PI/2;part(new T.SphereGeometry(.085,16,12),bronze,Math.cos(q)*.92,Math.sin(q)*.92,0,wheel);}
    part(new T.CylinderGeometry(.09,.12,.4,20),bronze,0,0,.4).rotation.x=Math.PI/2;
    moving.push(t=>{wheel.rotation.z=Math.sin(t*.3)*.5;});
    label('03','VaultView','Read-only balances, public addresses',4.3,3.43,-74.1,-.13);
    spotlight(5.3,5.7,-68,3.7,1.4,-72,2.9,0xe0e3cb);

    // Room 04: Operator's own mark, an open ring and the gold bead that stops at each decision.
    cylinder(2.7,.3,2.9,.15,-94.6,limestone,true);cylinder(2.3,.09,2.9,.34,-94.6,midnight,true);
    const operatorRing=new T.Group();operatorRing.position.set(2.6,2.75,-94.6);operatorRing.rotation.y=-.2;scene.add(operatorRing);
    const silver=mat(0xb9c4e0,{roughness:.24,metalness:.72,emissive:0x1b2440,emissiveIntensity:.5});
    const arc=new T.Mesh(new T.TorusGeometry(1.75,.17,light?12:22,light?60:120,Math.PI*1.72),silver);
    arc.rotation.z=Math.PI*.36;arc.castShadow=true;operatorRing.add(arc);
    for(const end of [0,Math.PI*1.72]){
      const cap=new T.Mesh(new T.SphereGeometry(.17,20,14),silver);cap.position.set(Math.cos(end+Math.PI*.36)*1.75,Math.sin(end+Math.PI*.36)*1.75,0);operatorRing.add(cap);
    }
    const bead=new T.Mesh(new T.SphereGeometry(.3,light?20:40,light?14:28),mat(0xf0c06a,{roughness:.16,metalness:.85,emissive:0x7a4d12,emissiveIntensity:.75}));
    bead.position.set(Math.cos(.72)*1.75,Math.sin(.72)*1.75,.12);operatorRing.add(bead);
    moving.push(t=>{const a=.72+Math.sin(t*.35)*.38;bead.position.set(Math.cos(a)*1.75,Math.sin(a)*1.75,.12);});
    label('04','Operator','Runs the task, stops for the decision',4.15,3.35,-97.6,-.12);
    spotlight(4.6,5.8,-90.6,2.7,2.2,-94.7,2.9,0xd9e2ff);

    // Room 05: the seal from the homepage, cut from the word BoundaryBench and struck in gold.
    box(4.9,.34,2.5,2.9,.17,-117.6,limestone,true);box(1.5,.5,.85,2.6,.58,-117.6,dark,true);
    const medal=new T.Group();medal.position.set(2.6,2.72,-117.6);medal.rotation.y=-.22;scene.add(medal);
    const rim=new T.Mesh(new T.TorusGeometry(1.88,.1,light?12:20,light?64:128),bronze);rim.castShadow=true;medal.add(rim);
    const disc=new T.Mesh(new T.CylinderGeometry(1.86,1.86,.14,light?48:96),bronze);disc.rotation.x=Math.PI/2;disc.castShadow=true;medal.add(disc);
    if(window.Seal){
      const plate=document.createElement('canvas');plate.width=plate.height=light?512:1024;
      const cutting=new Seal.Engraving(plate,{text:false});cutting.mask.width=cutting.mask.height=plate.width;
      cutting.set(Seal.sha256('BoundaryBench'),{animate:false});
      const engraved=new T.CanvasTexture(plate);engraved.encoding=T.sRGBEncoding;engraved.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),light?2:8);
      const metal=new T.MeshStandardMaterial({map:engraved,roughness:.3,metalness:.55,emissive:0xffffff,emissiveMap:engraved,emissiveIntensity:.34});
      for(const side of [0,Math.PI]){
        const sheet=new T.Mesh(new T.CircleGeometry(1.84,light?48:96),metal);sheet.rotation.y=side;sheet.position.z=side?-.075:.075;medal.add(sheet);
      }
    }
    moving.push(t=>{medal.rotation.y=-.22+Math.sin(t*.28)*.34;});
    label('05','Boundary','Scored on what it did, not what it said',4.2,3.35,-120.7,-.12);
    spotlight(4.4,5.8,-113.4,2.6,2,-117.6,3.1,0xffd0a8);

    box(5.44,.31,2.25,3.75,.155,-140.6,limestone,true);
    torus(1.22,.067,3.55,2.25,-140.7,bronze,{yaw:.17});torus(1.66,.075,3.55,2.25,-140.74,bronze,{yaw:.17});
    spotlight(2.2,5.8,-136.5,3.55,1.6,-140.7,2.75,0xffdbad);


    // Gallery atmosphere: visible beams under each exhibit light, and gold dust drifting through them.
    const atmosphere=!light&&!narrow.matches&&!reduced.matches;
    const dust={material:null};
    if(atmosphere){
      const beamMaterial=new T.ShaderMaterial({
        transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
        uniforms:{tint:{value:new T.Color(0xffd9a3)}},
        vertexShader:'varying float vY;varying vec3 vN;varying vec3 vV;void main(){vY=uv.y;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
        fragmentShader:'uniform vec3 tint;varying float vY;varying vec3 vN;varying vec3 vV;void main(){float edge=pow(abs(dot(vN,vV)),1.6);float fall=smoothstep(0.,.85,vY)*(1.-smoothstep(.92,1.,vY));gl_FragColor=vec4(tint,edge*fall*.16);}'
      });
      const beams=[[3,1.2,-3.8],[3.3,1,-25],[3,.6,-48],[3.7,1.4,-72],[2.7,1.2,-94.6],[2.6,1.2,-117.6],[3.55,1.6,-140.7]];
      for(const [x,y,z] of beams){
        const height=6.15-y+.6,cone=new T.Mesh(new T.CylinderGeometry(.18,1.75,height,40,1,true),beamMaterial);
        cone.position.set(x,y+height/2-.3,z);scene.add(cone);
      }
      const count=1260,pos=new Float32Array(count*3),seed=new Float32Array(count);
      for(let i=0;i<count;i++){
        const [x,y,z]=beams[i%beams.length];
        const r=Math.sqrt(random())*1.6,a=random()*Math.PI*2;
        pos[i*3]=x+Math.cos(a)*r;pos[i*3+1]=.3+random()*5.4;pos[i*3+2]=z+Math.sin(a)*r;seed[i]=random();
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('seed',new T.BufferAttribute(seed,1));
      dust.material=new T.ShaderMaterial({
        transparent:true,depthWrite:false,blending:T.AdditiveBlending,
        uniforms:{time:{value:0},scale:{value:1}},
        vertexShader:'uniform float time;uniform float scale;attribute float seed;varying float vA;void main(){vec3 p=position;p.x+=sin(time*.21+seed*40.)*.22;p.z+=cos(time*.17+seed*31.)*.22;p.y+=sin(time*.13+seed*17.)*.35;vec4 mv=modelViewMatrix*vec4(p,1.);vA=.35+.65*(.5+.5*sin(time*(.6+seed)+seed*90.));gl_PointSize=scale*(1.2+seed*2.4)*(9./-mv.z);gl_Position=projectionMatrix*mv;}',
        fragmentShader:'varying float vA;void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,d);gl_FragColor=vec4(1.,.86,.6,a*a*vA*.8);}'
      });
      scene.add(new T.Points(g,dust.material));
    }
    const p=[v(-4.1,2.78,8.3),v(-3.55,2.58,-16),v(-3.5,3.7,-39.2),v(-3.4,2.72,-62.5),v(-3.6,2.75,-85.6),v(-3.5,2.9,-108.6),v(-3.6,2.7,-131.3)];
    const look=[v(-.6,2.22,-4),v(-.45,2.3,-25.1),v(-.25,1.79,-49),v(-.2,2.1,-73),v(-.9,2.2,-95.6),v(-.9,2.2,-118.6),v(-.5,2.2,-141)];
    const path=new T.CatmullRomCurve3(p);
    const gaze=new T.CatmullRomCurve3(look);
    const currentPos=new T.Vector3(),targetPos=new T.Vector3(),up=new T.Vector3(0,1,0);
    let yaw=0,yawGoal=0;
    if(viewControls){
      const buttons=[...viewControls.querySelectorAll('button[data-view-angle]')];
      const angles={left:Math.PI/8,center:0,right:-Math.PI/8};
      for(const button of buttons)button.addEventListener('click',()=>{
        yawGoal=angles[button.dataset.viewAngle];
        for(const item of buttons)item.setAttribute('aria-pressed',String(item===button));
        askFrame();
      });
    }
    // Exhibit view: clear the text, walk up to the sculpture and turn around it. Scrolling still changes rooms.
    const pieces=[v(3,2.5,-3.8),v(3.1,2.15,-24.7),v(3.05,1.9,-48.1),v(2.9,2.3,-71),v(2.9,2.55,-94.9),v(2.8,2.55,-117.9),v(3.55,2.2,-140.7)];
    const reach=[6.4,6.6,7.9,6.9,6.4,6.2,5.8];
    const piece=new T.Vector3(),stand=new T.Vector3();
    const orbit={turn:-.34,tilt:.1,turnGoal:-.34,tiltGoal:.1};
    let near=0,nearGoal=0,grab=null;
    const exhibitButton=viewControls?.querySelector('[data-exhibit]');
    function exhibit(on){
      nearGoal=on?1:0;
      orbit.turnGoal=-.34;orbit.tiltGoal=.1;
      document.body.classList.toggle('exhibit-view',on);
      for(const part of document.querySelectorAll('.room>.room-inner,.room>.project-visual'))part.inert=on;
      exhibitButton.setAttribute('aria-pressed',String(on));
      exhibitButton.textContent=on?'Back to the room':'View the exhibit';
      askFrame();
    }
    function turnBy(x,y){
      orbit.turnGoal=Math.max(-1.05,Math.min(.95,orbit.turnGoal+x));
      orbit.tiltGoal=Math.max(-.16,Math.min(.46,orbit.tiltGoal+y));
      askFrame();
    }
    if(exhibitButton){
      exhibitButton.addEventListener('click',()=>exhibit(!nearGoal));
      addEventListener('pointerdown',e=>{
        if(nearGoal&&e.button===0&&!e.target.closest('a,button,section.audio-guide,input'))grab={id:e.pointerId,x:e.clientX,y:e.clientY};
      });
      addEventListener('pointermove',e=>{
        if(!grab||grab.id!==e.pointerId)return;
        turnBy((grab.x-e.clientX)*.005,e.pointerType==='touch'?0:(e.clientY-grab.y)*.003);
        grab.x=e.clientX;grab.y=e.clientY;
      },{passive:true});
      for(const type of ['pointerup','pointercancel'])addEventListener(type,()=>{grab=null;});
      addEventListener('keydown',e=>{
        if(!nearGoal)return;
        if(e.key==='Escape')exhibit(false);
        else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turnBy(e.key==='ArrowLeft'?-.16:.16,0);}
      });
    }
    let shown=scrollGoal,last=0,frameId=0,lost=false,rendered=false;
    let width=0,height=0,ratio=0,compact=narrow.matches;
    function resize(){
      if(!canAnimate()||failed||lost)return;
      const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight);
      const low=light||constrained();
      const maxPixels=low?900000:2800000;
      const pixelRatio=Math.min(devicePixelRatio||1,low?1:1.45,Math.sqrt(maxPixels/(w*h)));
      if(w!==width||h!==height||ratio!==pixelRatio){
        width=w;height=h;ratio=pixelRatio;
        if(renderer.getPixelRatio()!==ratio)renderer.setPixelRatio(ratio);
        renderer.setSize(width,height,false);
      }
      compact=narrow.matches;
      camera.aspect=w/h;camera.fov=compact?60:47;camera.updateProjectionMatrix();askFrame();
    }
    function pause(){
      if(frameId)cancelAnimationFrame(frameId);
      frameId=0;last=0;
    }
    function askFrame(){
      if(!frameId&&!lost&&!failed&&!document.hidden&&canAnimate())frameId=requestAnimationFrame(draw);
    }
    function draw(now){
      frameId=0;
      if(lost||failed||document.hidden||!canAnimate())return;
      if(renderer.getContext().isContextLost()){fallback();return;}
      if((light||compact||(dust.material&&Math.abs(scrollGoal-shown)<.0004))&&last&&now-last<32){askFrame();return;}
      const dt=last?Math.min(.05,Math.max(.008,(now-last)*.001)):.016;last=now;
      if(Math.abs(scrollGoal-shown)<.0004){shown=scrollGoal;}
      else shown+=(scrollGoal-shown)*(1-Math.exp(-dt*10));
      const t=Math.max(0,Math.min(1,shown/LAST));
      path.getPoint(t,currentPos);gaze.getPoint(t,targetPos);
      if(compact){currentPos.x+=1.65;targetPos.x+=1.35;}
      if(reduced.matches||Math.abs(yawGoal-yaw)<.001)yaw=yawGoal;
      else yaw+=(yawGoal-yaw)*(1-Math.exp(-dt*11));
      targetPos.sub(currentPos).applyAxisAngle(up,yaw).add(currentPos);
      const settle=reduced.matches?1:1-Math.exp(-dt*4.2);
      near+=(nearGoal-near)*settle;if(Math.abs(nearGoal-near)<.0006)near=nearGoal;
      orbit.turn+=(orbit.turnGoal-orbit.turn)*(reduced.matches?1:1-Math.exp(-dt*9));
      orbit.tilt+=(orbit.tiltGoal-orbit.tilt)*(reduced.matches?1:1-Math.exp(-dt*9));
      const turning=Math.abs(orbit.turnGoal-orbit.turn)+Math.abs(orbit.tiltGoal-orbit.tilt)>.0008;
      // House lights go down as you step up to a piece; its own spotlight stays.
      renderer.toneMappingExposure=1.2-near*.56;ambient.intensity=.65-near*.5;directional.intensity=2.25-near*1.2;
      for(const lamp of lamps)lamp.intensity=lamp.userData.full*(1+near*1.15);
      if(near){
        const at=Math.min(LAST-.0001,Math.max(0,shown)),k=Math.floor(at),f=at-k;
        piece.copy(pieces[k]).lerp(pieces[k+1],f);
        const distance=(reach[k]+(reach[k+1]-reach[k])*f)*(camera.aspect<1?1.36:1);
        stand.set(Math.sin(orbit.turn)*Math.cos(orbit.tilt),Math.sin(orbit.tilt),Math.cos(orbit.turn)*Math.cos(orbit.tilt)).multiplyScalar(distance).add(piece);
        stand.x=Math.max(-6.6,Math.min(6.6,stand.x));stand.y=Math.max(.5,Math.min(5.8,stand.y));
        const ease=near*near*(3-2*near);
        currentPos.lerp(stand,ease);targetPos.lerp(piece,ease);
      }
      camera.position.copy(currentPos);camera.lookAt(targetPos);
      if(dust.material&&!reduced.matches){for(const move of moving)move(now*.001);dust.material.uniforms.time.value=now*.001;dust.material.uniforms.scale.value=renderer.getPixelRatio()*height/900;}
      try{renderer.render(scene,camera);}
      catch{failed=true;fallback();renderer.dispose();return;}
      if(!rendered){
        document.documentElement.classList.add('gallery-ready');
        if(viewControls)viewControls.hidden=false;
        rendered=true;
      }
      if(shown!==scrollGoal||yaw!==yawGoal||near!==nearGoal||turning||(dust.material&&!reduced.matches))askFrame();
    }
    addEventListener('scroll',askFrame,{passive:true});
    addEventListener('resize',resize,{passive:true});
    canvas.addEventListener('webglcontextlost',e=>{
      e.preventDefault();lost=true;rendered=false;pause();fallback();
    });
    canvas.addEventListener('webglcontextrestored',()=>{lost=false;renderer.shadowMap.needsUpdate=true;resize();});
    sceneControls={
      pause,
      hide(){pause();rendered=false;fallback();},
      resume:resize
    };
    resize();
  }

  function loadThree(){
    if(window.THREE)return Promise.resolve(window.THREE);
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      script.src=vendorUrl;script.async=true;script.fetchPriority='low';
      script.onload=()=>window.THREE?resolve(window.THREE):reject(new Error('Three did not load'));
      script.onerror=reject;
      document.head.append(script);
    });
  }

  function scheduleBoot(){
    enable.hidden=canAnimate();
    if(bootScheduled||booting||sceneControls||failed||document.hidden||!canAnimate())return;
    bootScheduled=true;
    const boot=async()=>{
      bootScheduled=false;
      if(document.hidden||!canAnimate())return;
      if(!window.WebGLRenderingContext&&!window.WebGL2RenderingContext){failed=true;return;}
      booting=true;
      try{
        const T=await loadThree();
        await Promise.race([Promise.all(['104px "Bodoni Moda"','italic 34px "Bodoni Moda"','30px "Hanken Grotesk"'].map(f=>document.fonts?.load(f))),new Promise(r=>setTimeout(r,1500))]).catch(()=>{});
        // Separate vendor parsing from scene setup and leave room for intervening input.
        await new Promise(resolve=>setTimeout(resolve,0));
        if(!document.hidden&&canAnimate())start(T);
      }catch{failed=true;fallback();}
      finally{booting=false;}
    };
    const afterPaint=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if('requestIdleCallback'in window)window.requestIdleCallback(boot,{timeout:1400});
      else setTimeout(boot,180);
    }));
    if(document.readyState==='complete')afterPaint();
    else addEventListener('load',afterPaint,{once:true});
  }

  function updatePreference(){
    enable.hidden=canAnimate();
    if(!canAnimate()){sceneControls?.hide();return;}
    if(sceneControls)sceneControls.resume();
    else scheduleBoot();
  }
  reduced.addEventListener?.('change',updatePreference);
  connection?.addEventListener?.('change',updatePreference);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)sceneControls?.pause();
    else updatePreference();
  });
  scheduleBoot();
})();

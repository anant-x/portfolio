// A closed trefoil with parallel fluting and baked occlusion at the crossings.
(() => {
  const host = document.querySelector('.art');
  const canvas = host.querySelector('canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.THREE) return;
  const requested=new URLSearchParams(location.search).get('view')==='3d';
  const preferStill=()=>reduced.matches && !requested;
  const lightweight=navigator.hardwareConcurrency<=4 || navigator.deviceMemory<=4;

  const T = window.THREE;
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ canvas, alpha:true, antialias:true });
  } catch { return; }

  // Every shape shares the same indexed surface. Interpolate in the vertex
  // shader so scrolling never allocates a new mesh or uploads a new texture.
  const {sin,cos,PI} = Math;
  const shapes = [
    t=>[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)*1.12],
    t=>[(2.23+.62*cos(5*t))*sin(t),(2.23+.62*cos(5*t))*cos(t),.81*sin(5*t)],
    t=>[2.82*sin(t),1.52*sin(2*t),.92*cos(t)],
    t=>[2.8*sin(t)**3,2.28*cos(t)-.88*cos(2*t)-.35*cos(3*t)-.17*cos(4*t)+.38,.65*sin(2*t)]
  ];
  const radii=[.71,.47,.59,.49];
  const steps=lightweight?180:260, sides=lightweight?32:56;
  const surfaces=shapes.map((shape,index)=>{
    const points=Array.from({length:160},(_,i)=>new T.Vector3(...shape(i*2*PI/160)));
    const curve=new T.CatmullRomCurve3(points,true);
    const surface=new T.TubeGeometry(curve,steps,radii[index],sides,true);
    const {position,normal}=surface.attributes;
    const tangent=new Float32Array(position.count*3);
    const shade=new Float32Array(position.count);
    const axis=curve.getSpacedPoints(54).slice(0,-1);
    const point=new T.Vector3(), n=new T.Vector3(), delta=new T.Vector3();
    for(let i=0;i<position.count;i++){
      surface.tangents[Math.floor(i/(sides+1))].toArray(tangent,i*3);
      point.fromBufferAttribute(position,i);
      n.fromBufferAttribute(normal,i);
      let occlusion=0;
      for(const center of axis){
        delta.subVectors(center,point);
        occlusion+=Math.max(0,n.dot(delta))/(delta.lengthSq()**2+.01);
      }
      shade[i]=Math.exp(-.27*occlusion);
    }
    surface.setAttribute('along',new T.BufferAttribute(tangent,3));
    surface.setAttribute('shade',new T.BufferAttribute(shade,1));
    return surface;
  });
  const tube=new T.BufferGeometry();
  tube.setIndex(surfaces[0].index);
  tube.setAttribute('uv',surfaces[0].attributes.uv);
  let pair=-1;
  function selectPair(i){
    if(pair===i) return;
    pair=i;
    for(const key of ['position','normal','along','shade']){
      tube.setAttribute(key,surfaces[i].attributes[key]);
      tube.setAttribute('next_'+key,surfaces[i+1].attributes[key]);
    }
  }
  selectPair(0);
  const gold=new T.ShaderMaterial({
    side:T.DoubleSide,
    uniforms:{grooves:{value:84},blend:{value:0},sunlight:{value:new T.Vector3(1,1,1)},side:{value:-.55}},
    vertexShader:`
      uniform float grooves, blend;
      attribute vec3 along, next_along, next_position, next_normal;
      attribute float shade, next_shade;
      varying vec3 N, T;
      varying float ribs, ao;
      void main(){
        N=normalMatrix*mix(normal,next_normal,blend);
        T=normalMatrix*mix(along,next_along,blend);
        ribs=uv.y*6.2831853*grooves;
        ao=mix(shade,next_shade,blend);
        vec3 p=mix(position,next_position,blend);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform vec3 sunlight;
      uniform float side;
      varying vec3 N, T;
      varying float ribs, ao;
      float band(float x,float width){return exp(-x*x/(width*width));}
      void main(){
        vec3 n=normalize(N);
        vec3 b=normalize(cross(n,T));
        float detail=1.-smoothstep(1.4,4.8,fwidth(ribs));
        vec3 micro=normalize(n+b*.135*sin(ribs)*detail);
        vec3 r=reflect(vec3(0.,0.,-1.),micro);
        // Softbox reflections, dark flags and narrow rim strips.
        float key=dot(r,normalize(vec3(side,.72,.44)));
        float edge=dot(r,normalize(vec3(.9,-.2,.32)));
        float light=.15+.31*max(0.,micro.y)+.18*max(0.,-micro.x);
        light+=1.4*band(1.-key,.24)+1.15*band(1.-edge,.15);
        light+=.69*band(r.y-.72*r.x-.44,.21);
        light+=.61*band(r.x+.4*r.y+.75,.12);
        light+=.55*band(r.y+.85,.14)+.55*pow(1.-max(n.z,0.),3.);
        light*=mix(1.,.69+.31*cos(ribs),detail)*ao;
        vec3 bronze=vec3(.99,.72,.43)*light;
        vec3 color=mix(bronze,vec3(1.,.967,.87),smoothstep(.76,1.88,light));
        gl_FragColor=vec4(color*sunlight,1.);
      }`
  });
  // daylight.js reports the sun over Hong Kong; the metal takes its colour and direction.
  const sunTo=new T.Vector3(1,1,1);let sideTo=-.55;
  function daylight(){
    if(!window.hkLight) return;
    sunTo.fromArray(window.hkLight.metal);
    sideTo=window.hkLight.side*.85;
    if(typeof request==='function') request();
  }
  const mesh = new T.Mesh(tube,gold);
  mesh.frustumCulled=false;
  const scene = new T.Scene();
  scene.add(mesh);
  const camera = new T.OrthographicCamera(-3.85,3.85,3.85,-3.85,.1,30);
  camera.position.z = 10;
  let x=0,y=0,spin=0,pitch=0,drag=null,scroll=0;
  const pause = document.querySelector('.pause');
  let paused=false;
  pause.addEventListener('click',()=>{
    if(!paused) {
      pitch=mesh.rotation.x-.14;
      spin=mesh.rotation.y+.14;
    }
    paused=!paused;
    pause.setAttribute('aria-label',paused?'Resume sculpture motion':'Pause sculpture motion');
    pause.classList.toggle('paused',paused);
    request();
  });
  const stops=[host,...document.querySelectorAll('.shape-stop')];
  const sections=[document.querySelector('.intro'),...document.querySelectorAll('main > section.block')];
  const header=document.querySelector('#top');
  const mix=(a,b,t)=>a+(b-a)*t;
  let route=[],dirty=true,lastScroll=-1,threadY=0;
  function measure(){
    const threads=document.querySelector('.ribbons').getBoundingClientRect();
    threadY=threads.top+scrollY+threads.height/2;
    const end=document.documentElement.scrollHeight-innerHeight;
    route=stops.map((stop,i)=>{
      const r=stop.getBoundingClientRect();
      const section=sections[i].getBoundingClientRect();
      const at=i===0?0:i===3?end:Math.min(end,Math.max(0,section.top+scrollY-header.offsetHeight));
      return {at,x:r.left+r.width/2,y:r.top+scrollY+r.width/2,size:r.width};
    });
    // The work stage and contact stage can be taller than a phone screen.
    // Keep the model at the edge while reading, then bring it into the next slot.
    route[1].at=Math.min(route[1].at,route[3].at*.62);
    route[2].at=Math.min(route[2].at,route[3].at-1);
    route[2].at=Math.max(route[1].at+1,route[2].at);
    dirty=false;
  }
  function travel(){
    if(!dirty && lastScroll===scrollY) return;
    if(dirty) measure();
    lastScroll=scrollY;
    const y=Math.max(0,scrollY);
    let i=0;
    while(i<2 && y>=route[i+1].at) i++;
    const a=route[i],b=route[i+1];
    const u=Math.min(1,Math.max(0,(y-a.at)/Math.max(1,b.at-a.at)));
    const t=u*u*(3-2*u);
    const arc=Math.sin(PI*t);
    const mobile=innerWidth<=900;
    const size=mix(a.size,b.size,t);
    const edge=mobile?innerWidth-18:innerWidth*.96;
    const side=i===2 ? innerWidth-edge : edge;
    let cx=mix(mix(a.x,b.x,t),side,arc*(mobile ? .98 : .24));
    let center=mix(a.y-a.at,b.y-b.at,t);
    let width=mix(size,mobile ? 86 : 295,arc);
    let dim=arc*(mobile ? .8 : .18);
    // Move along the margin while the report or video is in view. Cross
    // the page on the gold threads, then descend into the portrait slot.
    if(i===1){
      const ease=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
      const leave=ease((y-a.at)/Math.min(255,(b.at-a.at)*.25));
      const cross=ease((y-threadY+innerHeight*.78)/(innerHeight*.48));
      const arrive=ease((y-b.at+Math.min(168,innerHeight*.22))/(Math.min(168,innerHeight*.22)));
      const exit=mix(a.x,edge,leave);
      const enter=mix(innerWidth-edge,b.x,arrive);
      cx=mix(exit,enter,cross);
      const marginSize=mobile?78:Math.min(135,innerWidth*.095);
      const bridge=Math.sin(cross*PI);
      width=mix(mix(a.size,marginSize,leave),b.size,arrive)+bridge*(mobile?64:160);
      center=mix(mix(a.y-a.at,innerHeight*.46,leave),b.y-b.at,arrive);
      center=mix(center,threadY-y,bridge);
      dim=(mobile ? .74 : .27)*leave*(1-arrive)*(1-bridge);
    }
    if(mobile && i!==1){
      // Clear the heading before changing sides on narrow screens.
      const move=Math.min(1,arc*2.4);
      cx=mix(mix(a.x,b.x,t),side,move);
      width=mix(size,72,move);
      dim=move*.68;
    }
    canvas.style.transform='translate3d('+(cx-width/2)+'px,'+(center-width/2)+'px,0) scale('+width/host.clientWidth+')';
    canvas.style.opacity=1-dim;
    canvas.style.pointerEvents=arc>.08?'none':'auto';
    selectPair(i);
    gold.uniforms.blend.value=t;
    gold.uniforms.grooves.value=host.clientWidth<380?44:72;
    scroll=i+t;
  }
  function mount(){
    if(preferStill() || lost){
      if(canvas.parentNode!==host) host.append(canvas);
      canvas.removeAttribute('style');
      canvas.classList.remove('traveler');
      selectPair(0);
      gold.uniforms.blend.value=scroll=0;
    }else{
      canvas.classList.add('traveler');
      document.body.append(canvas);
      canvas.style.width=canvas.style.height=host.clientWidth+'px';
      dirty=true;
      travel();
    }
  }
  let visible=false,frame=0,last=0,phase=0,lost=false;
  const clamp = v => Math.max(-1,Math.min(1,v));
  function resize() {
    const size = Math.min(1400,Math.round(host.clientWidth*Math.min(lightweight?1:2,devicePixelRatio)));
    gold.uniforms.grooves.value = host.clientWidth < 380 ? 44 : 84;
    if(size) renderer.setSize(size,size,false);
    if(canvas.classList.contains('traveler')) canvas.style.width=canvas.style.height=host.clientWidth+'px';
    dirty=true;
    request();
  }
  function request() {
    if (!frame && (visible || !preferStill()) && !document.hidden && !lost) frame=requestAnimationFrame(draw);
  }
  function draw(now) {
    frame=0;
    if((!visible && preferStill()) || document.hidden || lost) return;
    if(!preferStill()) travel();
    const dt=Math.min(.05,(now-last)/1000);
    last=now;
    const auto=!preferStill() && !paused;
    if(auto && !drag) phase+=dt*.55;
    const ease=auto?1-Math.exp(-dt*(drag?18:6)):1;
    const targetX=pitch+.14+(auto?y*.42+.09*Math.sin(phase)+Math.sin(scroll*PI)*.42:0);
    const targetY=spin-.14+(auto?x*.56+.12*Math.sin(phase*.8)+Math.sin(scroll*PI)*.66:0);
    const targetZ=paused ? mesh.rotation.z : -.42*Math.max(0,1-scroll)+(auto ? .06*Math.sin(phase*.6)+.38*Math.sin(scroll*PI):0);
    mesh.rotation.x+=(targetX-mesh.rotation.x)*ease;
    mesh.rotation.y+=(targetY-mesh.rotation.y)*ease;
    mesh.rotation.z+=(targetZ-mesh.rotation.z)*ease;
    gold.uniforms.sunlight.value.lerp(sunTo,ease);
    gold.uniforms.side.value+=(sideTo-gold.uniforms.side.value)*ease;
    renderer.render(scene,camera);
    if (canvas.hidden) {
      if(renderer.info.programs.some(p=>p.diagnostics?.runnable===false)) return;
      canvas.hidden=false;
      pause.hidden=false;
      host.classList.add('ready');
      mount();
    }
    if(auto) request();
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request();}).observe(host);
  new ResizeObserver(resize).observe(host);
  document.addEventListener('visibilitychange',request);
  reduced.addEventListener('change',()=>{mount();request();});
  const layout=new ResizeObserver(()=>{dirty=true;request();});
  layout.observe(document.body);
  sections.forEach(section=>layout.observe(section));
  window.addEventListener('resize',resize);
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();lost=true;canvas.hidden=true;pause.hidden=true;host.classList.remove('ready');mount();
  });
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;resize();});
  window.addEventListener('scroll',request,{passive:true});
  window.addEventListener('pointermove',e=>{
    if(drag && drag.id===e.pointerId){
      spin=drag.spin+(e.clientX-drag.x)*5/canvas.getBoundingClientRect().width;
      pitch=drag.pitch+(e.clientY-drag.y)*4/canvas.getBoundingClientRect().width;
      request();
    }else if(!drag && e.pointerType!=='touch'){
      x=clamp(e.clientX/innerWidth*2-1);
      y=clamp(e.clientY/innerHeight*2-1);
    }
  });
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0 || drag) return;
    canvas.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,spin,pitch};
  });
  canvas.addEventListener('lostpointercapture',()=>drag=null);
  canvas.addEventListener('keydown',e=>{
    if(e.key==='Home') spin=pitch=x=y=0;
    else if(e.key==='ArrowRight') spin+=.28;
    else if(e.key==='ArrowLeft') spin-=.28;
    else if(e.key==='ArrowUp') pitch-=.28;
    else if(e.key==='ArrowDown') pitch+=.28;
    else return;
    e.preventDefault();request();
  });
  window.addEventListener('hk-light',daylight);
  daylight();
  resize();
})();

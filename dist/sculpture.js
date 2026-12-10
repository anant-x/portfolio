// A closed trefoil with parallel fluting and baked occlusion at the crossings.
(() => {
  const host = document.querySelector('.art');
  const canvas = host.querySelector('canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!window.THREE || navigator.connection?.saveData) return;
  const T = window.THREE;
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ canvas, alpha:true, antialias:true });
  } catch { return; }

  class Trefoil extends T.Curve {
    getPoint(u, point = new T.Vector3()) {
      const t = u * 2 * Math.PI;
      return point.set(Math.sin(t)+2*Math.sin(2*t),
        Math.cos(t)-2*Math.cos(2*t), -Math.sin(3*t)*1.12);
    }
  }
  const curve = new Trefoil();
  const steps = 300, sides = 72;
  const tube = new T.TubeGeometry(curve, steps, .71, sides, true);
  const { position, normal } = tube.attributes;
  const tangent = new Float32Array(position.count*3);
  const shade = new Float32Array(position.count);
  const axis = curve.getSpacedPoints(72).slice(0,-1);
  const point = new T.Vector3(), n = new T.Vector3(), delta = new T.Vector3();
  for (let i=0; i<position.count; i++) {
    tube.tangents[Math.floor(i/(sides+1))].toArray(tangent, i*3);
    point.fromBufferAttribute(position,i);
    n.fromBufferAttribute(normal,i);
    let occlusion = 0;
    for (const center of axis) {
      delta.subVectors(center,point);
      const d = delta.lengthSq();
      occlusion += Math.max(0,n.dot(delta))/(d*d+.01);
    }
    shade[i] = Math.exp(-.24*occlusion);
  }
  tube.setAttribute('along',new T.BufferAttribute(tangent,3));
  tube.setAttribute('shade',new T.BufferAttribute(shade,1));
  const gold = new T.ShaderMaterial({
    uniforms:{ grooves:{value:84} },
    vertexShader:`
      uniform float grooves;
      attribute vec3 along;
      attribute float shade;
      varying vec3 N, T;
      varying float ribs, ao;
      void main(){
        N=normalMatrix*normal;
        T=normalMatrix*along;
        ribs=uv.y*6.2831853*grooves;
        ao=shade;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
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
        float key=dot(r,normalize(vec3(-.55,.72,.44)));
        float edge=dot(r,normalize(vec3(.9,-.2,.32)));
        float light=.15+.31*max(0.,micro.y)+.18*max(0.,-micro.x);
        light+=1.4*band(1.-key,.24)+1.15*band(1.-edge,.15);
        light+=.69*band(r.y-.72*r.x-.44,.21);
        light+=.61*band(r.x+.4*r.y+.75,.12);
        light+=.55*band(r.y+.85,.14)+.55*pow(1.-max(n.z,0.),3.);
        light*=mix(1.,.69+.31*cos(ribs),detail)*ao;
        vec3 bronze=vec3(.99,.72,.43)*light;
        vec3 color=mix(bronze,vec3(1.,.967,.87),smoothstep(.76,1.88,light));
        gl_FragColor=vec4(color,1.);
      }`
  });
  const mesh = new T.Mesh(tube,gold);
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
  let visible=false,frame=0,last=0,phase=0,lost=false;
  const clamp = v => Math.max(-1,Math.min(1,v));
  function resize() {
    const size = Math.min(1400,Math.round(host.clientWidth*Math.min(2,devicePixelRatio)));
    gold.uniforms.grooves.value = host.clientWidth < 380 ? 44 : 84;
    if(size) renderer.setSize(size,size,false);
    request();
  }
  function request() {
    if (!frame && visible && !document.hidden && !lost) frame=requestAnimationFrame(draw);
  }
  function draw(now) {
    frame=0;
    if(!visible || document.hidden || lost) return;
    const dt=Math.min(.05,(now-last)/1000);
    last=now;
    const auto=!reduced.matches && !paused;
    if(auto && !drag) phase+=dt*.55;
    const ease=auto?1-Math.exp(-dt*(drag?18:6)):1;
    const targetX=pitch+.14+(auto?y*.42+.09*Math.sin(phase)+scroll*.55:0);
    const targetY=spin-.14+(auto?x*.56+.12*Math.sin(phase*.8)+scroll*1.25:0);
    const targetZ=paused ? mesh.rotation.z : -.42+(auto ? .06*Math.sin(phase*.6)-scroll*.46:0);
    mesh.rotation.x+=(targetX-mesh.rotation.x)*ease;
    mesh.rotation.y+=(targetY-mesh.rotation.y)*ease;
    mesh.rotation.z+=(targetZ-mesh.rotation.z)*ease;
    renderer.render(scene,camera);
    if (canvas.hidden) {
      if(renderer.info.programs.some(p=>p.diagnostics?.runnable===false)) return;
      canvas.hidden=false;
      pause.hidden=false;
      host.classList.add('ready');
    }
    if(auto) request();
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;request();}).observe(host);
  new ResizeObserver(resize).observe(host);
  document.addEventListener('visibilitychange',request);
  reduced.addEventListener('change',request);
  canvas.addEventListener('webglcontextlost',e=>{
    e.preventDefault();lost=true;canvas.hidden=true;pause.hidden=true;host.classList.remove('ready');
  });
  canvas.addEventListener('webglcontextrestored',()=>{lost=false;resize();});
  window.addEventListener('scroll',()=>{scroll=Math.min(1,Math.max(0,scrollY/innerHeight));},{passive:true});
  window.addEventListener('pointermove',e=>{
    if(drag && drag.id===e.pointerId){
      spin=drag.spin+(e.clientX-drag.x)*5/host.clientWidth;
      pitch=drag.pitch+(e.clientY-drag.y)*4/host.clientWidth;
      request();
    }else if(!drag && e.pointerType!=='touch' && visible){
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
  resize();
})();

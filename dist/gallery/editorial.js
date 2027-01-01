(() => {
  const root=document.documentElement;
  const motion=matchMedia('(prefers-reduced-motion: no-preference)');
  const pointer=matchMedia('(pointer: fine) and (hover: hover)');
  const rooms=[...document.querySelectorAll('.room')];
  const visuals=[...document.querySelectorAll('.project-visual')];
  const index=document.querySelector('.chapter-index');
  const ring=document.querySelector('.pointer-ring');
  const preview=document.querySelector('.pointer-preview');
  const previewImage=preview.querySelector('img');
  let lenis=null,frame=0;
  function startMotion(){
    const enabled=motion.matches&&!navigator.connection?.saveData;
    root.classList.toggle('motion-ready',enabled);
    if(enabled&&pointer.matches&&typeof window.Lenis==='function'&&!lenis){
      lenis=new window.Lenis({autoRaf:true,anchors:true,allowNestedScroll:true,stopInertiaOnNavigate:true,syncTouch:false,lerp:.115});
    }else if((!enabled||!pointer.matches)&&lenis){
      lenis.destroy();
      lenis=null;
    }
    requestProgress();
  }
  if('IntersectionObserver' in window){
    const observer=new IntersectionObserver(items=>{
      items.forEach(({isIntersecting,target})=>{
        if(!isIntersecting)return;
        target.classList.add('room-in');observer.unobserve(target);
      });
    },{threshold:.13,rootMargin:'0px 0px -7% 0px'});
    rooms.forEach((room,i)=>{if(!i)room.classList.add('room-in');else observer.observe(room);});
  }else{rooms.forEach(room=>room.classList.add('room-in'));}
  function requestProgress(){
    if(frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      const start=rooms[1].offsetTop,end=rooms[rooms.length-2].offsetTop;
      const focus=scrollY+Math.min(innerHeight*.28,210);
      const p=Math.min(100,Math.max(0,(focus-start)/(end-start)*100));
      index.style.setProperty('--progress',p.toFixed(2)+'%');
      if(motion.matches&&pointer.matches&&innerWidth>800){
        visuals.forEach(v=>{
          const b=v.getBoundingClientRect();
          if(b.bottom<0||b.top>innerHeight)return;
          const distance=b.top+b.height/2-innerHeight/2;
          v.style.setProperty('--image-shift',Math.min(18,Math.max(-18,-distance*.041))+'px');
        });
      }else{visuals.forEach(v=>v.style.removeProperty('--image-shift'));}
    });
  }
  addEventListener('scroll',requestProgress,{passive:true});
  addEventListener('resize',requestProgress,{passive:true});
  motion.addEventListener?.('change',startMotion);
  pointer.addEventListener?.('change',startMotion);
  startMotion();
  let previewURL='';
  document.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!pointer.matches||!motion.matches)return;
    const target=e.target.closest('a,button,summary,video');
    root.classList.add('pointer-on');
    root.classList.toggle('pointer-link',Boolean(target));
    ring.style.setProperty('--x',e.clientX+'px');
    ring.style.setProperty('--y',e.clientY+'px');
    if(target?.dataset.preview){
      if(previewURL!==target.dataset.preview){
        previewURL=target.dataset.preview;
        previewImage.src=previewURL;
      }
      preview.classList.toggle('visible',previewImage.complete&&previewImage.naturalWidth>0);
      preview.style.setProperty('--px',Math.max(8,Math.min(innerWidth-249,e.clientX+17))+'px');
      preview.style.setProperty('--py',Math.max(8,Math.min(innerHeight-187,e.clientY+19))+'px');
    }else{preview.classList.remove('visible');}
  },{passive:true});
  document.addEventListener('pointerleave',()=>{root.classList.remove('pointer-on','pointer-link');preview.classList.remove('visible');});
  document.addEventListener('focusin',()=>{root.classList.remove('pointer-on','pointer-link');preview.classList.remove('visible');});
})();


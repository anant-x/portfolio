(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(pointer:fine)');
  const hero = document.querySelector('.intro');
  const stages = [...document.querySelectorAll('.device-stage')];
  const layers = [];
  let smooth, frame, observer;
  const clamp = v => Math.min(1,Math.max(0,v));

  // Two counter-moving fans of fine gold threads share the sculpture's fluting.
  document.querySelectorAll('.ribbons').forEach((section,index)=>{
    for(let plane=0;plane<2;plane++){
      const id='thread-'+index+'-'+plane;
      let paths='';
      for(let i=0;i<40;i++){
        const t=i/39;
        const d=plane
          ? 'M-240 '+(245-t*135)+' C340 '+(-240+390*t)+' 680 '+(540-365*t)+' 1440 '+(36+t*118)
          : 'M-240 '+(10+t*145)+' C340 '+(510-350*t)+' 830 '+(-275+380*t)+' 1440 '+(240-t*186);
        paths+='<path d="'+d+'"/>';
      }
      section.insertAdjacentHTML('beforeend',`<svg viewBox="0 0 1200 260" preserveAspectRatio="none">
        <defs><linearGradient id="${id}"><stop stop-color="#805329" stop-opacity=".1"/>
        <stop offset=".35" stop-color="#c58c45"/><stop offset=".6" stop-color="#ffe1a7"/>
        <stop offset=".88" stop-color="#86562b"/><stop offset="1" stop-color="#ffe1a7"/></linearGradient></defs>
        <g stroke="url(#${id})" stroke-width=".85" opacity="${plane ? .38 : .68}" fill="none">${paths}</g></svg>`);
      layers.push({section,group:section.lastElementChild.querySelector('g'),plane});
    }
  });

  function paint(){
    frame=0;
    if(reduce.matches) return;
    const height=innerHeight;
    const progress=clamp(scrollY/hero.offsetHeight);
    const boxes=layers.map(({section})=>section.getBoundingClientRect());
    const active=stages.find(stage=>stage.offsetWidth);
    const bounds=active?.getBoundingClientRect();
    hero.style.setProperty('--drift',progress*height*.085+'px');
    hero.style.setProperty('--fade',clamp(1.4-progress*1.8));
    if(bounds && bounds.top<height && bounds.bottom>0){
      const offset=(bounds.top+bounds.height/2-height/2)/height;
      active.style.setProperty('--shift',Math.max(-12,Math.min(12,offset*32))+'px');
    }
    layers.forEach(({group,plane},i)=>{
      const rect=boxes[i];
      if(rect.bottom<0 || rect.top>height) return;
      const distance=(rect.top+rect.height/2-height/2)/(height+rect.height);
      group.setAttribute('transform','translate('+distance*(plane?360:-360)+' 0)');
    });
  }
  function schedule(){if(!frame && !reduce.matches) frame=requestAnimationFrame(paint);}
  function configure(){
    smooth?.destroy();
    smooth=null;
    observer?.disconnect();
    document.querySelectorAll('.waiting').forEach(el=>el.classList.remove('waiting'));
    if(reduce.matches) {
      layers.forEach(({group})=>group.removeAttribute('transform'));
      return;
    }
    if(desktop.matches && window.Lenis){
      smooth=new Lenis({autoRaf:true,lerp:.105,syncTouch:false,stopInertiaOnNavigate:true});
    }
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>{
        for(const entry of entries){
          if(!entry.isIntersecting) continue;
          entry.target.classList.remove('waiting');
          observer.unobserve(entry.target);
        }
      },{rootMargin:'0px 0px -4% 0px'});
      const selector='.heading h2,.tabs,.project-room,.split h2,.split>div+div>*,.ledger-head,.ledger-list li,#contact>:not(.ribbons,.shape-stop),footer';
      document.querySelectorAll(selector).forEach(el=>{
        if(el.getBoundingClientRect().top<innerHeight && el.offsetWidth) return;
        if(el.matches('.split p, #contact h2, .tabs')) el.style.setProperty('--delay','.09s');
        el.classList.add('reveal','waiting');
        observer.observe(el);
      });
    }
    schedule();
  }
  // Keep native history and deep links. Align wheel interpolation with anchor jumps.
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#"]');
    if(!smooth || !link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target=document.getElementById(link.hash.slice(1));
    if(!target) return;
    event.preventDefault();
    if(location.hash!==link.hash) history.pushState(null,'',link.hash);
    const destination=target.id==='top'?0:target.getBoundingClientRect().top+scrollY-document.querySelector('#top').offsetHeight;
    smooth.scrollTo(destination,{onComplete:()=>{
      if(!target.hasAttribute('tabindex')) target.tabIndex=-1;
      target.focus({preventScroll:true});
    }});
  });
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  document.querySelector('.tabs').addEventListener('click',schedule);
  document.querySelector('details').addEventListener('toggle',schedule);
  desktop.addEventListener('change',configure);
  reduce.addEventListener('change',configure);
  configure();
})();

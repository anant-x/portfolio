(() => {
  const guide=document.querySelector('#guide');
  const viewer=document.querySelector('#viewer');
  const launch=document.querySelector('.ask');
  const header=document.querySelector('#top');
  const links=[...header.querySelectorAll('nav a')];
  const sections=links.map(link=>document.querySelector(link.hash));
  function track(){
    const max=document.documentElement.scrollHeight-innerHeight;
    header.style.setProperty('--read',Math.max(0,Math.min(1,scrollY/(max||1))));
    const index=scrollY>=max-2 ? links.length-1 : sections.findLastIndex(section=>section.getBoundingClientRect().top<innerHeight*.42);
    links.forEach((link,i)=>{
      if(i===index) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll',track,{passive:true});
  new ResizeObserver(track).observe(document.body);
  track();

  function openGuide(){
    guide.showModal();
    const field=guide.querySelector('input');
    if(field.offsetWidth && matchMedia('(pointer:fine)').matches) field.focus();
  }
  launch.hidden=false;
  launch.onclick=openGuide;
  document.querySelector('[data-guide]').onclick=e=>{e.preventDefault();openGuide();};
  const home=document.querySelector('.logo');
  home.addEventListener('click',event=>{
    if(!document.documentElement.classList.contains('lenis')){
      event.preventDefault();
      history.pushState(null,'','#top');
      window.scrollTo({top:0});
    }
  });
  if(location.hash==='#ask-anant') openGuide();
  for(const dialog of [guide,viewer]){
    dialog.querySelector('.close').onclick=()=>dialog.close();
    dialog.addEventListener('click',e=>{
      if(e.target===dialog){
        const rect=dialog.getBoundingClientRect();
        if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) dialog.close();
      }
    });
  }
  guide.addEventListener('click',e=>{
    const link=e.target.closest('a');
    if(!link || !link.getAttribute('href').startsWith('#')) return;
    guide.close();
    const id=link.hash.slice(1);
    document.querySelector('.tabs button[aria-controls="'+id+'"]')?.click();
    if(id==='solverplug') document.querySelector('#about details').open=true;
  });
  addEventListener('keydown',e=>{
    if(e.key==='/' && !e.altKey && !e.metaKey && !e.ctrlKey && !document.querySelector('dialog[open]') && !e.target.matches('input,textarea,[contenteditable]')){
      e.preventDefault();openGuide();
    }
  });
  launch.title='Ask about Anant’s work (/)';
  viewer.addEventListener('close',()=>viewer.querySelector('.preview-body').replaceChildren());
  for(const panel of document.querySelectorAll('.project-room')){
    const figure=panel.querySelector('figure');
    const tools=document.createElement('div');
    tools.className='tools';
    const expand=document.createElement('button');
    expand.textContent='Enlarge preview';
    expand.onclick=()=>{
      const original=figure.querySelector('video,img');
      const media=original.cloneNode(true);
      if(original.tagName==='VIDEO'){
        original.pause();
        media.preload='metadata';
        media.currentTime=original.currentTime;
      }else media.loading='eager';
      viewer.querySelector('h2').textContent=panel.querySelector('h2').textContent;
      viewer.querySelector('.preview-body').replaceChildren(media);
      viewer.showModal();
    };
    const share=document.createElement('button');
    share.textContent='Copy project link';
    share.onclick=async()=>{
      const url=panel.querySelector('a.primary').href;
      try{
        await navigator.clipboard.writeText(url);
        share.textContent='Link copied';
        setTimeout(()=>share.textContent='Copy project link',2200);
      }catch{window.prompt('Copy this project link',url);}
    };
    tools.append(expand,share);
    figure.append(tools);
  }
})();

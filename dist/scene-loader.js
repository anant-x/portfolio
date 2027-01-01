(() => {
  const connection=navigator.connection;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const requested=new URLSearchParams(location.search).get('view')==='3d';
  const enable=document.querySelector('[data-enable-scene]');
  const preferStill=()=>!requested && (motion.matches || connection?.saveData);
  const load=src=>new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.onload=resolve;
    script.onerror=reject;
    script.src=src;
    document.head.append(script);
  });
  let started=false;
  async function start(){
    enable.hidden=!preferStill();
    if(started || document.hidden || preferStill()) return;
    started=true;
    try{
      await load('gallery/vendor/three.min.js');
      await load('sculpture.js?v=2');
    }catch{ /* The still artwork remains visible. */ }
  }
  function schedule(){
    if('requestIdleCallback' in window) requestIdleCallback(start,{timeout:1200});
    else setTimeout(start,180);
  }
  if(document.readyState==='complete') schedule();
  else window.addEventListener('load',schedule,{once:true});
  document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',schedule);
})();

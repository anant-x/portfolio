(() => {
  const connection=navigator.connection;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const constrained=connection?.saveData || /(^|-)2g$|^3g$/.test(connection?.effectiveType)
    || navigator.deviceMemory<=4 || navigator.hardwareConcurrency<=4;
  if(constrained) return;
  const load=src=>new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.onload=resolve;
    script.onerror=reject;
    script.src=src;
    document.head.append(script);
  });
  let started=false;
  async function start(){
    if(started || document.hidden || motion.matches) return;
    started=true;
    try{
      await load('gallery/vendor/three.min.js');
      await load('sculpture.js');
    }catch{ /* The still artwork remains visible. */ }
  }
  function schedule(){
    if('requestIdleCallback' in window) requestIdleCallback(start,{timeout:1200});
    else setTimeout(start,180);
  }
  window.addEventListener('load',schedule,{once:true});
  document.addEventListener('visibilitychange',schedule);
  motion.addEventListener('change',schedule);
})();

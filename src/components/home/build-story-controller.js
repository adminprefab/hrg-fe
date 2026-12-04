export function mountBuildStory(scene) {
  const abort = new AbortController();
  const on = (target, event, fn) => target.addEventListener(event, fn, { signal: abort.signal });
  let observer;
  const $=(s)=>scene.querySelector(s);
  const stages=[
    {label:'Foundation', start:0, title:'It starts with your site.', text:'Your contractor prepares the site and builds the foundation to the approved plans.', tipTitle:'A solid starting point', tip:'Slope, soil and access can change what the site needs. The highlighted outline is a visual guide, not a footing plan.'},
    {label:'Wall panels', start:35, title:'The rooms take shape.', text:'Prefabricated wall panels are delivered to the property. Your contractor assembles them on site.', tipTitle:'Panels and openings', tip:'Doors and windows are coordinated with the panel layout. The overlay shows where openings sit in this concept.'},
    {label:'Finished home', start:73, title:'Now picture your life here.', text:'Coffee on the deck. Dinner with friends. Space you can use every day.', tipTitle:'The finished look', tip:'Finishes and glazing shape how a space feels. What’s included depends on the package you select.'}
  ];
  const input=$('#bs-timeline'), media=$('video'), play=$('#bs-play'), point=$('.bs-point'), tip=$('#bs-tip');
  const playText=$('#bs-play-text');
  const prefers=window.matchMedia('(prefers-reduced-motion: reduce)');
  let value=0, chapter=-1, req=0, playing=false, startedAt=0, startedValue=0;
  let loaded=false, requested=false;
  function setTip(open){
    tip.hidden=!open;
    point.setAttribute('aria-expanded',String(open));
    point.firstElementChild.textContent=open?'−':'+';
  }
  function stageFor(v){return v>=73?2:v>=35?1:0;}
  function highlight(index){
    const d=stages[index];scene.dataset.bstage=String(index);
    $('#bs-note-title').textContent=d.title;$('#bs-note-text').textContent=d.text;
    $('#bs-frame-caption').textContent=d.label;$('#bs-position').textContent='0'+(index+1)+' / 03';
    point.setAttribute('aria-label','Read about '+d.label.toLowerCase());
    $('#bs-tip-title').textContent=d.tipTitle;$('#bs-tip-text').textContent=d.tip;
    for(const btn of scene.querySelectorAll('[data-bs-step]'))btn.setAttribute('aria-pressed',String(Number(btn.dataset.bsStep)===index));
    setTip(false);
  }
  function seek(){
    if(chapter!==2||!loaded||!Number.isFinite(media.duration)||media.seeking)return;
    const t=Math.max(0,Math.min(media.duration-.06,(value-73)/27*media.duration));
    if(Math.abs(t-media.currentTime)>.045)media.currentTime=t;
    else if(media.readyState>=2)scene.classList.add('bs-video-ready');
  }
  function change(v){
    value=Math.max(0,Math.min(100,v));
    const next=stageFor(value);
    input.value=String(Math.round(value));input.setAttribute('aria-valuetext',stages[next].label);
    if(next!==chapter){chapter=next;highlight(chapter);}
    seek();
  }
  function stop(){
    playing=false;cancelAnimationFrame(req);req=0;
    play.firstElementChild.textContent='▶';
    playText.textContent=value>=100?'Replay the reveal':'Play the reveal';
  }
  function frame(now){
    if(!playing)return;
    const speed=(100/10000);
    change(startedValue+Math.max(0,now-startedAt)*speed);
    if(value>=100)stop();else req=requestAnimationFrame(frame);
  }
  function load(){
    if(requested)return;
    requested=true;media.preload='auto';media.load();
  }
  on(media,'loadeddata',()=>{loaded=true;seek();});
  on(media,'seeked',seek);
  on(media,'error',()=>{loaded=false;scene.classList.remove('bs-video-ready');});
  function activate(i){
    stop();
    if(i===2)load();
    change(stages[i].start);
  }
  scene.querySelectorAll('[data-bs-step]').forEach(b=>on(b,'click',()=>activate(Number(b.dataset.bsStep))));
  on(input,'input',()=>{stop();if(Number(input.value)>=73)load();change(Number(input.value));});
  on(point,'click',()=>setTip(tip.hidden));
  on(scene,'keydown',ev=>{if(ev.key==='Escape'&&!tip.hidden){setTip(false);point.focus();}});
  on(play,'click',()=>{
    if(playing){stop();return;}
    load();if(value>=100)change(0);
    playing=true;startedAt=performance.now();startedValue=value;
    play.firstElementChild.textContent='Ⅱ';playText.textContent='Pause reveal';
    req=requestAnimationFrame(frame);
  });
  on(document,'visibilitychange',()=>{if(document.hidden&&playing)stop();});
  on(prefers,'change',()=>{if(playing)stop();});
  if('IntersectionObserver' in window&&!prefers.matches){
    observer=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){load();observer.disconnect();}},{rootMargin:'120px 0px'});
    observer.observe(scene);
  }
  change(0);stop();
  return () => { abort.abort(); observer?.disconnect(); if(playing)stop(); };
}

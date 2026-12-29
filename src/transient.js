// Timed sideband. Only the next opening and the archive are persistent.
const rare=n=>n>=20&&n<23
let visit=null
function remainingBurst(){return visit?Math.max(0,Math.ceil((visit.until-Date.now())/1000)):0}
function incoming(){return visit&&remainingBurst()>0&&!stored(visit.n)&&id!==visit.n?visit.n:-1}
function waiting(){
 const signal=incoming()>=0,live=rare(id)&&!stored(id)
 document.body.classList.toggle('carrier',signal&&!sweep)
 $('lamp').hidden=!signal||!!sweep
 $('lamp').title='捕获窄带信号 · 点击接收'
 $('scanKey').title=signal?'接收偶发信号 · S':'自动搜索未存信号 · S'
 if(signal&&!sweep)$('scanKey').textContent='接收'
 if(rare(id)&&!sweep&&!settling&&!tuning)$('sig').textContent=live?'LIVE':'TAPE'
 if(live&&!sweep&&!settling&&!tuning)$('source').textContent=timerText(remainingBurst())
}
function signalTick(){
 const now=Date.now()
 if(!visit&&playing&&cfg.burstEnds>now&&[20,21,22].includes(cfg.previousBurst)&&!stored(cfg.previousBurst)){
  visit={n:cfg.previousBurst,until:cfg.burstEnds,back:id}
  keys()
 }
 if(visit&&now>=visit.until){
  const lost=visit.n,back=visit.back;cfg.burstEnds=0;save()
  visit=null
  if(sweep?.dest===lost)abortSearch()
  if(id===lost&&!stored(id)){
   if(sweep)abortSearch()
   if(modal.open)closeBox()
   if(playing)lock(back)
   else{tuning=null;stopScan();switchTo(back)}
   toast('载波消失 · 已调回原台')
  }
  keys()
 }
 if(!visit&&playing&&!document.hidden){
  let pool=[20,21,22].filter(n=>!stored(n))
  if(pool.length&&!cfg.due){cfg.due=now+45000+Math.floor(Math.random()*45000);save()}
  if(pool.length&&now>=cfg.due&&!sweep&&!tuning){
   if(pool.length>1)pool=pool.filter(n=>n!==cfg.previousBurst)
   const n=pool[Math.floor(Math.random()*pool.length)]
   visit={n,until:now+90000,back:cfg.id}
   cfg.previousBurst=n;cfg.burstEnds=visit.until;cfg.due=visit.until+360000+Math.floor(Math.random()*360000);save()
   keys()
  }
 }
 waiting()
}

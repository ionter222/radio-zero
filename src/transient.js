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
function rareView(g,w,h,n,t){
 const scale=Math.max(w/960,h/540),u=t/60%1,A=u*Math.PI*2
 g.save();g.translate((w-960*scale)*channels[n][9]/100,(h-540*scale)/2);g.scale(scale,scale)
 const {sin,cos}=Math
 function flare(x,y,r,color,v){
  const q=g.createRadialGradient(x,y,0,x,y,r)
  q.addColorStop(0,'rgba('+color+','+v+')');q.addColorStop(1,'rgba('+color+',0)')
  g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)
 }
 g.globalCompositeOperation='screen'
 for(let [a,b,c,d] of grains.slice(0,170)){
  const x=a*960,y=b*(n===22?90:255)
  if(n===20&&Math.hypot(x-512,y-203)<105)continue
  g.fillStyle='rgba(218,231,255,'+(.34+.33*cos(A*9+d*92))+')';g.fillRect(x,y,1+c,1+c)
 }
 if(n===20){
  const angle=-.73+.18*sin(A*2)
  flare(512+104*cos(angle),203+104*sin(angle),61,'255,165,75',.64+.3*cos(A*6))
  for(let [a,b,c] of grains.slice(0,225)){
   const p=a*6.283+A,r=104+37*b*(1+.5*sin(A*4+63*a))
   g.strokeStyle='rgba(255,186,115,'+(.09*c)+')';g.beginPath();g.moveTo(512+102*cos(p),203+102*sin(p));g.lineTo(512+r*cos(p),203+r*sin(p));g.stroke()
  }
  for(let [a,b,c] of grains.slice(0,80)){
   const x=((a+u)%1)*1030-35
   g.fillStyle='rgba(255,218,153,'+(.74*c)+')';g.fillRect(x,337-.22*x+26*(b-.5),1+c,1)
  }
 }else if(n===21){
  for(let i=0;i<48;i++){
   const [a,b,c,d]=grains[i],p=(u+i/48)%1*46
   if(p>=1)continue
   const x=105+a*925-295*p,y=10+b*93+156*p,len=49+c*95
   const l=g.createLinearGradient(x,y,x+len,y-len*.53)
   l.addColorStop(0,'#fff9db');l.addColorStop(1,'#91ccff00')
   g.globalAlpha=sin(Math.PI*p)*(.36+.64*d);g.strokeStyle=l;g.lineWidth=.7+c;g.beginPath();g.moveTo(x,y);g.lineTo(x+len,y-len*.53);g.stroke()
   flare(x,y,8,'168,220,255',.85)
  }
  g.globalAlpha=1
  for(let [a,b,c] of grains.slice(0,320)){
   g.fillStyle='rgba(213,224,255,'+c*.48+')';g.fillRect(((a-u+1)%1)*980-10,((b+u*(1+Math.floor(c*4)))%1)*560-10,1+c,1+c)
  }
 }else{
  let x=784+61*cos(A)
  flare(x,172+.00036*(x-420)**2-.19*(x-420),76,'255,132,60',.6+.3*sin(A*2))
  for(let [a,b,c] of grains.slice(0,12)){
   let q=(a+u*3)%1,shine=Math.max(0,cos(q*2*Math.PI))**95
   flare(96+728*b,295+c*165,18+46*c,'117,168,255',shine*.69)
  }
  for(let j=0;j<3;j++){
   let x=((u+j*.333)%1)*1080-60,y=109+.00028*(x-450)**2-.17*(x-450)+j*9
   flare(x,y,7,'203,229,255',.8);g.fillStyle='#fef8e0';g.fillRect(x,y,2,1)
  }
 }
 g.restore()
}

sceneFactories.set("drift", function(plates) {
const veilSheet=plates[0]
// C band. Positions are in a 960 x 540 reference viewport. Wrap bodies off screen.
function driftScene(g,w,h,n,time){
 const S=Math.max(w/960,h/540),V=w/S,X=(960-V)*channels[n][9]/100
 const u=time/72%1,A=u*2*Math.PI,{sin,cos}=Math,small=Math.min(1,V/490)
 g.save();g.translate(-X*S,(h-540*S)/2);g.scale(S,S)
 const dot=(x,y,r,c,k)=>{
  const b=g.createRadialGradient(x,y,0,x,y,r)
  b.addColorStop(0,'rgba('+c+','+k+')');b.addColorStop(1,'rgba('+c+',0)')
  g.fillStyle=b;g.fillRect(x-r,y-r,2*r,2*r)
 }
 function mist(left,y,width,height,alpha){
  if(!veilSheet.naturalWidth)return
  g.save();g.globalAlpha=alpha;g.globalCompositeOperation='screen'
  g.drawImage(veilSheet,left+48*sin(A),y+10*cos(2*A),width,height);g.restore()
 }
 function whale(x,y,size,phase,alpha){
  const beat=sin(phase),tail=16*beat
  g.save();g.translate(x,y);g.scale(size,size);g.rotate(-.07+.056*cos(phase))
  g.globalAlpha=alpha
  const skin=g.createLinearGradient(0,-30,0,28)
  skin.addColorStop(0,'#783850');skin.addColorStop(.24,'#3c1e3a');skin.addColorStop(.64,'#22162d');skin.addColorStop(1,'#522744')
  g.fillStyle=skin
  g.beginPath();g.moveTo(-105,3);g.bezierCurveTo(-106,-19,-67,-25,-24,-24)
  g.bezierCurveTo(1,-24,13,-20,26,-17);g.quadraticCurveTo(41,-16,48,-21)
  g.quadraticCurveTo(47,-16,50,-11)
  g.bezierCurveTo(68,-5,89,tail,117,tail)
  g.quadraticCurveTo(128,tail-14,153,tail-16);g.quadraticCurveTo(142,tail-4,127,tail+3)
  g.quadraticCurveTo(146,tail+5,155,tail+18);g.quadraticCurveTo(126,tail+16,116,tail+7)
  g.bezierCurveTo(58,tail+5,36,26,-28,23);g.bezierCurveTo(-78,25,-104,18,-105,3);g.fill()
  g.lineWidth=.7;g.strokeStyle='#ee978255'
  for(let j=0;j<5;j++){
   g.beginPath();g.moveTo(-102+j,7+j*1.2);g.quadraticCurveTo(-77,10+j*3,-49,8+j*3.5);g.stroke()
  }
  g.fillStyle='#2c1832';g.beginPath();g.moveTo(-42,9)
  g.bezierCurveTo(-37,29,4,46+beat*20,22,44+beat*21)
  g.quadraticCurveTo(-4,27+beat*13,-7,11);g.fill()
  for(let j=0;j<41;j++){
   let [a,b,c]=grains[j];g.fillStyle='rgba(255,197,156,'+(.15+.48*b)+')'
   g.fillRect(-67+a*122,-13+sin(a*9)*3+c*6+a*8,b*1.6+.4,1)
  }
  dot(-64,4,5,'255,169,88',.7);g.fillStyle='#ffeab3';g.fillRect(-65,3,2.7,1.6)
  g.restore()
 }
 if(n===13){
  dot(725,246,134,'255,179,113',.19+.08*sin(A*4))
  mist(-100,293,1180,240,.2)
  for(const [i,p,y,r,k] of [[0,.27,269,.32,.44],[1,.35,237,.48,.58],[2,.53,162,1.13,.97],[3,.39,107,.41,.83],[4,.83,96,.74,.76],[5,.065,164,.3,.5]]){
   const size=r*small
   whale(X-175*size+((p-u+1)%1)*(V+350*size),y+15*sin(A*3+i),size,A*7+i,k)
  }
  for(let [a,b,r,q] of grains.slice(0,94)){
   let x=((a+u)%1)*1020-30,y=350-175*b+24*cos(A*8+r*77)
   g.fillStyle='rgba(255,217,143,'+(.27+.56*r)+')';g.fillRect(x,y,1+3*q*cos(A*17+b*77),1+r)
  }
 }
 if(n===14){
  mist(-170,139,625,338,.36);mist(-90,340,1180,190,.17+.11*sin(A*7))
  for(let [a,b,r,q] of grains){
   let speed=2+Math.floor(5*r),x=1060*((a-u*speed*2+16)%1)-50+16*cos(A*9+b*44)
   let y=596*((b+u*speed)%1)-25+13*sin(A*12+q*69)
   g.strokeStyle='rgba(255,239,222,'+(.15+.57*q)+')';g.lineWidth=.48+1.8*r**5
   g.beginPath();g.moveTo(x,y);g.lineTo(x-1-6*r**4,y+.7+1.8*r);g.stroke()
  }
  for(const [x,y] of [[412,236],[546,173],[655,319]]){
   dot(x,y,10,'255,105,36',.45*Math.max(0,cos(A*16+x))**5)
  }
 }
 if(n===15){
  g.save();g.globalCompositeOperation='screen'
  for(let i=0;i<11;i++){
   const x=219+i*12+9*sin(A*6+i),s=x+(i*28-65)+32*cos(A*4+i)
   const l=g.createLinearGradient(0,47,0,475)
   l.addColorStop(0,'rgba(115,253,228,'+(.07+.055*sin(A*9+i*5))+')');l.addColorStop(1,'#48dcca00')
   g.fillStyle=l;g.beginPath();g.moveTo(x,44);g.lineTo(x+4+i%4,44);g.lineTo(s+60,475);g.lineTo(s,475);g.fill()
  }
  for(let i=0;i<12;i++){
   const [a,b,c,d]=grains[i],p=A*19+i*11
   const x=i===0?410+24*sin(A*2):190+430*a+26*cos(A*3+i)
   const y=880*((1+(i===0?.46:b)-u)%1)-230+4*sin(p)
   g.save();g.translate(x,y);g.scale(i===0?1:.16+.49*d,i===0?1:.16+.49*d)
   g.globalAlpha=i===0?.93:.28+.5*c
   const R=27+4*cos(p)
   dot(0,0,66,'86,253,234',.36)
   for(let j=-6;j<=6;j++){
    g.beginPath()
    for(let k=0;k<92+j*5;k+=2)g.lineTo(j*R*.137+(.9+5*k/100)*sin(p-k*.11+j)+k*.13*sin(A*7+j),k)
    g.strokeStyle=j%3?'#bcfff36e':'#beffffbe';g.lineWidth=j%3?.65:1.2;g.stroke()
   }
   let cap=g.createLinearGradient(0,-29,0,5)
   cap.addColorStop(0,'#e1ffff');cap.addColorStop(.55,'#45fbeb44');cap.addColorStop(1,'#98fffcdd')
   g.fillStyle=cap;g.beginPath();g.ellipse(0,0,R,24-3*cos(p),0,Math.PI,2*Math.PI)
   for(let j=0;j<=12;j++)g.lineTo(R-j*R/6,2+j%2*2);g.closePath();g.fill()
   g.strokeStyle='#dbffffcf';g.stroke();g.restore()
  }
  for(let [a,b,c,d] of grains.slice(0,335)){
   g.fillStyle='rgba(176,250,236,'+(.12+.45*d)+')';g.fillRect(a*960+9*sin(A*6+c*17),550*((b-u*(1+Math.floor(3*c))+4)%1)-5,1+c,1+c)
  }
  g.restore()
 }
 if(n===16){
  mist(-134,241,1270,324,.32);mist(-176,325,1130,282,.21)
  for(let [a,b,c,d] of grains.slice(0,235)){
   if(a>.51&&b<.45||a>.66||a<.49&&b<.52)continue
   g.fillStyle='rgba(199,226,255,'+(.43+.4*sin(A*10+d*70))+')';g.fillRect(a*960,b*252,1+c,1+c)
  }
  for(let [x,y,z] of [[761,245,0],[409,284,1.3],[259,282,2.6]]){
   const v=Math.max(0,cos(A*9-z))**15
   dot(x,y,17,'255,139,75',v*.9);g.fillStyle='rgba(255,237,188,'+v+')';g.fillRect(x-1,y-1,3,2)
  }
  const f=(u*4+.96)%1
  if(f<.089){
   const x=605-f*3250,y=133+f*1330
   g.globalAlpha=sin(Math.PI*f/.089)
   let l=g.createLinearGradient(x,y,x+91,y-37);l.addColorStop(0,'#edffff');l.addColorStop(1,'#acdbff00')
   g.strokeStyle=l;g.beginPath();g.moveTo(x,y);g.lineTo(x+91,y-37);g.stroke();dot(x,y,6,'204,237,255',.8)
  }
 }
 g.restore()
}

return driftScene
})

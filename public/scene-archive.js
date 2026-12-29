sceneFactories.set("archive", function(plates) {
// Atlas coordinates in a virtual 836 × 470 aperture. All phases are integral cycles/min.
function archiveFrame(g,w,h,id,t){
 const img=plates[0],{PI,sin,cos,pow}=Math,turn=2*PI,a=(t%60)/60*turn
 const wave=(n,p=0)=>(1+sin(n*a+p))/2, peak=(n,k,p=0)=>pow(wave(n,p),k)
 const frac=x=>x-Math.floor(x),seed=i=>frac(sin(i*157.18+id)*12577)
 g.save();g.scale(w/836,h/470);g.drawImage(img,0,0,836,470)
 function rect(x,y,W,H,color,alpha=1){
  g.globalAlpha=alpha;g.fillStyle=color;g.fillRect(x,y,W,H);g.globalAlpha=1
 }
 function oval(x,y,r,b,color,alpha=1){
  g.globalAlpha=alpha;g.fillStyle=color;g.beginPath();g.ellipse(x,y,r,b,0,0,turn);g.fill();g.globalAlpha=1
 }
 function glow(x,y,r,color,alpha,b=r){
  g.save();g.translate(x,y);g.scale(1,b/r);g.globalCompositeOperation='screen'
  let q=g.createRadialGradient(0,0,0,0,0,r)
  q.addColorStop(0,color);q.addColorStop(1,color+'00');rect(-r,-r,r*2,r*2,q,alpha);g.restore()
 }
 function line(x,y,X,Y,color,width=1){
  g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
 }
 function slice(x,y,W,H,dx,dy){
  g.drawImage(img,x*img.width/836,y*img.height/470,W*img.width/836,H*img.height/470,x+dx,y+dy,W,H)
 }
 function water(top){
  for(let y=top;y<470;y+=2){
   let d=(y-top)/(470-top),s=d*(3*sin(y*.22+12*a)+1.6*cos(y*.71-19*a))
   slice(6,y,824,2,s,0)
  }
  for(let j=0;j<110;j++){
   const x=seed(j)*836,y=top+seed(j+310)*(470-top)
   rect(x+4*sin(8*a+j),y,2+10*seed(j+87),.65,'#fffded',.55*peak(11+j%4,9,j))
  }
 }
 function motes(count,color){
  for(let j=0;j<count;j++){
   let d=seed(j+175),x=seed(j)*836+16*sin(a+j),y=490*frac(seed(300+j)-a/turn*(1+j%2))-10
   oval(x,y,.4+d,.32+d,color,.05+.39*wave(5,j))
  }
 }
 function steam(x,y){
  for(let j=0;j<14;j++){
   const f=frac(j/14+a*9/turn)
   glow(x+f*9*sin(9*f+3*a),y-f*85,3+f*12,'#ffeaca',.12*sin(PI*f),14)
  }
 }
 switch(id){
 case 4:{
  const v=peak(2,8),power=1-.67*peak(3,18)-.18*peak(17,10)
  glow(400,36,286,'#ffeabb',.27*power,100)
  rect(0,0,836,470,'#150e09',1-power)
  oval(443,237,18+5*v,18+5*v,'#0f0b07')
  // A procession of low shadows in the gaps between cubicles
  for(let j=0;j<3;j++)glow(149+40*j,277,30,'#e1be65',.24*peak(3,10,j),66)
  glow(444+6*sin(a*3),234,3,'#ffeecc',peak(2,20),2)
  motes(81,'#fbe899');break
 }
 case 5:{
  const r=28+20*wave(4)*wave(3),x=431+8*Math.tanh(4*sin(2*a))
  for(let j=0;j<117;j++){
   const b=j*turn/117
   line(x+r*cos(b),166+r*sin(b),431+(r+12)*cos(b),166+(r+12)*sin(b),'#25191765',1.2)
  }
  oval(x,166,r+1,r+1,'#181a21',.95);glow(477,140,22,'#b8e6ff',.6)
  for(const [j,X] of [261,411,575,726].entries()){
   let y=[294,284,289,288][j]
   glow(X,y,61,'#47ffed',.1+.15*wave(7,j))
   line(X-25,y-20+40*frac(a*17/turn+j*.32),X+25,y-20+40*frac(a*17/turn+j*.32),'#baffff66')
  }
  break
 }
 case 6:{
  water(292)
  for(let j=0;j<5;j++){
   let f=frac(12*a/turn+j/5)
   g.strokeStyle='rgba(225,255,255,'+(.48*(1-f))+')';g.lineWidth=.9
   g.beginPath();g.ellipse(380,302+f*18,8+f*125,1+f*13,0,0,turn);g.stroke()
  }
  glow(349,53,73,'#ce1408',.32*peak(3,4),30);break
 }
 case 7:{
  // Pulse follows the orange cable, then empties the sky.
  const points=[[248,470],[310,439],[375,416],[395,360],[438,336],[510,320],[569,300],[560,276],[527,247],[553,229],[584,219],[614,178]]
  let p=frac(a*3/turn)*15,j=Math.floor(p)
  if(j<points.length-1){
   let [x,y]=points[j],[X,Y]=points[j+1]
   glow(x+(X-x)*(p-j),y+(Y-y)*(p-j),25-j*1.4,'#ff9c32',.85)
  }
  glow(579,159,43,'#ffcf72',peak(3,18,2.9))
  const dusk=peak(1,4,3.2)
  rect(0,0,836,470,'#030826',dusk*.67)
  glow(251,98,126,'#142654',.12*wave(3))
  g.save();g.globalCompositeOperation='multiply';glowMoon()
  function glowMoon(){let q=g.createRadialGradient(251,104,35,251,104,130);q.addColorStop(0,'#020517');q.addColorStop(1,'#02051700');rect(120,-24,262,260,q,dusk)}
  g.restore()
  for(let y=321;y<470;y+=2)slice(4,y,828,2,1.7*sin(y*.07+a*10)*(y-321)/149,0)
  break
 }
 case 8:{
  const pulse=peak(13,9)+.36*peak(13,13,-1.6)
  glow(474,227,47,'#ffe0aa',.58*pulse,92)
  glow(473,367,23,'#ffad83',.4*pulse,98)
  for(let j=0;j<25;j++){
   const x=j%2?289+seed(j)*62:593+seed(j)*69,y=60+275*frac(seed(40+j)+a*3/turn)
   line(x,y,x-.3,y+6,'#ffebe470',.7)
  }
  glow(703,410,90,'#ff1202',.38*wave(6));break
 }
 case 9:{
  g.save();g.beginPath();g.roundRect(291,36,425,259,42);g.clip()
  for(let y=38;y<293;y+=2){
   let k=sin(PI*(y-38)/255)
   slice(291,y,425,2,k*(3*sin(6*a+y*.04)+2*sin(3*a)),0)
  }
  for(let j=0;j<55;j++){
   let x=293+423*seed(j),y=299-265*frac(seed(j+16)+a*(2+j%3)/turn)
   oval(x,y,.7,.92,'#9deaff',.48)
  }
  glow(538,89,150,'#36c1ff',.34*wave(6));g.restore();steam(393,317);break
 }
 case 10:{
  for(let j=0;j<23;j++){
   const x=1200*frac(seed(j)+a*(2+j%2)/turn)-180,y=367+seed(j+66)*74
   glow(x,y,165,'#ebae75',.16,6+seed(70+j)*29)
  }
  for(let j=0;j<84;j++)rect(840*frac(seed(j)+a*(4+j%6)/turn),360+seed(130+j)*100,6,.7,'#fcd6a0',.45)
  for(const x of [473,496,518])glow(x,322,14,'#ffce76',peak(6,5,x*.3))
  glow(484,195,49,'#fc6731',.16*peak(3,9))
  break
 }
 case 11:{
  const dark=peak(3,6)
  rect(0,0,836,470,'#100e17',dark*.72)
  for(let x of [413,504])glow(x,140,28,'#ffffd4',dark*.76)
  const stare=peak(3,12)
  for(let x of [437,469])glow(x+sin(a*6)*7,255,3,'#ffefd1',stare,2)
  const f=frac(a*3/turn),y=341+166*f*f,x=453+55*f
  oval(x+2,y+10,14+f*10,6,'#27131c',.4*Math.min(1,f*15))
  let q=g.createRadialGradient(x-5,y-6,0,x,y,12+f*10)
  q.addColorStop(0,'#ffc7ac');q.addColorStop(.24,'#ce5042');q.addColorStop(1,'#511414')
  oval(x,y,12+f*10,12+f*10,q,Math.min(1,f*15))
  break
 }
 case 12:{
  rect(0,0,836,470,'#051214',.28+.15*wave(2))
  const lamps=[[604,463],[588,408],[596,312],[664,257],[775,327],[601,180],[751,182],[683,106],[506,114],[234,47]]
  lamps.forEach(([x,y],j)=>{
   let f=frac(a*2/turn-j*.081)
   const on=Math.min(1,40*f,Math.max(0,(.21-f)*21))
   glow(x,y,j===9?175:17+j*6,'#ffe7ae',.57*on)
   glow(x,y,j===9?30:7,'#fffae1',on,3)
  })
  glow(219,216,3,'#ffdd9c',peak(2,25,2));motes(38,'#d1f2dd');break
 }
 case 13:{
  for(let j=0;j<16;j++){
   let x=492+106*sin(j)+102*sin(2*a+j*23),y=135+78*cos(j*34+a*3)
   glow(x,y,122,'#f3d6db',.13,78)
  }
  for(let j=0;j<28;j++){
   let f=frac(j/28+a*3/turn),y=360-f*160
   for(let k of [0,1]) {
    let x=437+k*83+f*(84-27*k)
    line(x,y,x+36-19*f,y,'rgba(235,221,204,'+(.2*(1-f))+')',.8)
   }
  }
  glow(729,286,88,'#ff3394',.42*wave(3));glow(728,408,43,'#ff4a92',.3*wave(3),78)
  break
 }
 case 14:{
  const screens=[[427,277,116,92],[102,227,58,62],[510,182,49,34],[741,187,62,40],[337,171,37,28],[204,162,30,24],[123,154,25,18],[449,157,29,20]]
  screens.forEach(([x,y,W,H],j)=>{
   g.save();g.translate(x,y);g.rotate(j===0?.097:.06)
   g.beginPath();g.roundRect(-W/2,-H/2,W,H,3);g.clip()
   const f=frac(a*7/turn+j*.21)
   rect(-W/2,H*(f-.5),W,H*.08,'#ceffff',.22)
   rect(-W/2,-H/2,W,H,'#08121a',peak(3,11,j*.69)*.95)
   for(let k=0;k<9;k++)rect(-W/2,H*(frac(k*.117+f)-.5),W,.7,'#071120',.14)
   g.restore()
  })
  glow(429,308,168,'#95ceff',.12*wave(4));break
 }
 case 15:{
  for(let j=0;j<285;j++){
   let v=1+j%4,x=860*frac(seed(j)+v*3*a/turn)-14,y=490*frac(seed(j+80)+a*2*v/turn)-11
   line(x,y,x+2*v,y+v,'#dfeaff58',.32*v)
  }
  glow(149,266,69,'#ff9b58',.58*peak(8,5),97)
  for(let j=0;j<22;j++){
   let x=284+j*21,y=98+j*5.76,f=peak(2,20,-j*.205)
   rect(x,y,4,7,'#ffeabc',f);glow(x,y,15,'#ffcb96',f*.7)
  }
  break
 }
 case 16:{
  for(let y=346;y<470;y+=2)slice(6,y,824,2,(y-345)*.038*sin(9*a+y*.038),0)
  glow(672,198,190,'#ff9552',.25*wave(3),49)
  for(let j=0;j<61;j++){
   let x=850*frac(seed(j)+a/turn*(j%2+1)),y=327+93*sin(a*4+j)
   line(x,y,x+3,y+1,'#e0ae6659',1)
  }
  for(let j=0;j<3;j++)glow(394+j*6,115,3,'#eecc90',peak(3,42,-.38*j))
  rect(0,0,836,470,'#211930',.22*wave(2));break
 }
 case 17:{
  let r=29+6*wave(3)
  glow(527,213,158,'#ff8a19',.4*wave(3))
  for(let j=0;j<80;j++){
   const b=j*turn/80+a*2,len=r+4+seed(j)*15*wave(6,j)
   line(527+r*cos(b),213+r*sin(b),527+len*cos(b),213+len*sin(b),'#ffac4c7e',1.3)
  }
  oval(527,213,r+1,r+1,'#ffbe60');oval(527,213,r,r,'#230e07')
  const f=frac(a*7/turn)
  line(58,178+f*48,106,178+f*48,'#b4ebffaa')
  glow(207,237,17,'#fc3c1e',peak(11,7));glow(440,290,141,'#ff9840',.28*wave(3),33);break
 }
 case 18:{
  steam(259,324);steam(418,219)
  for(let j=0;j<6;j++){
   g.beginPath();g.moveTo(649,157+j*10)
   g.bezierCurveTo(590,168,603+sin(a*4+j)*18,263,565,288)
   g.quadraticCurveTo(588+23*sin(a*2+j),355,500+j*8+23*sin(a*3+j),407+20*sin(a*3+2*j))
   g.strokeStyle='#1b110dde';g.lineWidth=3;g.stroke()
   g.lineWidth=.67;g.strokeStyle='#ad84664d';g.stroke()
  }
  glow(621,119,124,'#ff9943',.27*wave(5))
  motes(73,'#ffeaac');break
 }
 case 19:{
  water(352)
  for(let j=0;j<36;j++){
   let x=[65,171,267,687,742,785][j%6]+9*seed(j),y=158+190*frac(seed(j)+a*(7+j%4)/turn)
   line(x,y,x,y+5,'#c6ebff55',.8)
  }
  let v=peak(2,6)
  glow(441,189,19+v*58,'#d3f7ff',.22+v*.62,328)
  glow(440,348,175,'#ddfbff',v*.74,40)
  for(let [x,y] of [[56,76],[200,121],[241,200],[645,201],[687,122],[805,78]])glow(x,y,17,'#ff2a10',peak(7,5))
  break
 }
 case 20:{
  const f=peak(2,5)
  glow(422,226,101,'#ffb64a',.34*(1-f))
  rect(380,199,80,50,'#060b12',.93*f)
  rect(420,230,5,5,'#ffe9ac',f);glow(422,232,11,'#ffb045',.9*f)
  for(let [x,y] of [[133,167],[316,165],[508,255],[306,351],[683,346]]){
   for(let j=0;j<3;j++){
    let b=j*turn/3+a*18
    line(x,y,x+5*cos(b),y+5*sin(b),'#61615c6b',2)
   }
  }
  for(let j=0;j<46;j++)rect(seed(j)*836,seed(j+46)*74,1,1,'#e5faff',wave(4,j))
  break
 }
 }
 // Common receiver texture, stationary scan lines and drifting tape wear
 for(let y=0;y<470;y+=3)rect(0,y,836,.56,'#09070e',.17)
 for(let j=0;j<56;j++)rect(836*frac(seed(j)+a*4/turn),470*seed(j+83),1+seed(j+91)*3,.58,'#fffbe4',.18*wave(17,j))
 g.restore()
}

return archiveFrame
})

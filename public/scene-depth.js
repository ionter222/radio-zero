sceneFactories.set("depth", function(plates) {
// Each receiver builds its own planes. No source images, remote textures or pre-baked frames.
const W=768,H=432,{PI,sin,cos,exp,abs,sqrt,pow,floor}=Math,T=2*PI
let g,planes,which,rng,phase
function rnd(){rng=(Math.imul(1664525,rng)+1013904223)>>>0;return rng/4294967296}
const frac=x=>x-floor(x),wave=(n,k=0)=>.5+.5*sin(n*phase+k)
function surface(){
 const c=document.createElement('canvas');c.width=W;c.height=H;return c
}
function bake(fn,w=W,h=H){
 const old=g,c=surface();if(w!==W||h!==H){c.width=w;c.height=h}
 g=c.getContext('2d');fn();g=old;return c
}
function layer(fn){planes.push(bake(fn))}
function move(fn){planes.push(fn)}
function box(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
function line(x,y,u,v,c,d=1){g.strokeStyle=c;g.lineWidth=d;g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}
function poly(c,...p){g.fillStyle=c;g.beginPath();for(let i=0;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()}
function oval(x,y,w,h,c,r=0){g.beginPath();g.ellipse(x,y,w,h,r,0,T);g.fillStyle=c;g.fill()}
function arc(x,y,w,h,c,d=1,start=0,end=T,rotation=0){g.beginPath();g.ellipse(x,y,w,h,rotation,start,end);g.strokeStyle=c;g.lineWidth=d;g.stroke()}
function wire(x,y,u,v,s,c,d=1){g.strokeStyle=c;g.lineWidth=d;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+u)/2,(v+y)/2+s,u,v);g.stroke()}
function grad(x,y,u,v,...colors){let p=g.createLinearGradient(x,y,u,v);colors.forEach((c,i)=>p.addColorStop(i/(colors.length-1),c));return p}
function sky(...c){box(0,0,W,H,grad(0,0,0,H,...c))}
function haze(x,y,w,h,c,a=1){
 g.save();g.translate(x,y);g.scale(w,h);g.globalAlpha*=a
 const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,c);q.addColorStop(1,c+'00')
 box(-1,-1,2,2,q);g.restore()
}
function lamp(x,y,c,r=15,a=1){haze(x,y,r,r,c,a*.55);box(x-1,y-1,2,2,c)}
function pipe(x,y,w,h,colors=['#101219','#464953','#8b8776','#343338','#12151d']){
 box(x,y,w,h,grad(x,0,x+w,0,...colors))
 for(let j=y+23;j<y+h;j+=74){box(x-1,j,w+2,4,'#09091299');box(x-1,j,w+2,1,'#dddfd455')}
}
function cable(x,y,u,v,n){
 for(let j=0;j<n;j++)wire(x,y+j*3,u,v+rnd()*16,20+rnd()*113,'#0e0c17',.5+rnd()*1.6)
}
function stars(n){for(let i=0;i<n;i++)box(rnd()*W,rnd()*H,rnd()**4*1.5+.4,1,rnd()>.6?'#f7e5cfa1':'#d2e8ff66')}
function dust(n,c,v=1){
 const points=Array.from({length:n},()=>[rnd(),rnd(),rnd()])
 move(()=>{for(const [x,y,z] of points){
  g.globalAlpha=.25+.62*wave(3,x*99)
  box(frac(x+phase/T*v)*790-8,frac(y-phase/T*(1+floor(2*z)))*450-7,1.9*z+.4,z+.3,c)
 }g.globalAlpha=1})
}
function clouds(x,y,w,h,color,n=85){
 for(let j=0;j<n;j++){
  let f=rnd(),r=(.12+rnd()*.59)*h
  haze(x+(f-.5)*w,y+(rnd()-.5)*h,r*2,r,color,.31)
 }
}
function mist(y,col){
 const m=bake(()=>{for(let j=0;j<10;j++)clouds(j*89-30,y+30*rnd(),228,39,col,24)})
 move(()=>{g.globalAlpha=.53;g.drawImage(m,-42+40*sin(phase),6*cos(2*phase),W+86,H);g.globalAlpha=1})
}
function grain(){
 const noise=bake(()=>{
  const d=g.createImageData(W,H),p=d.data
  for(let i=0;i<p.length;i+=4){
   rng=(rng*1664525+1013904223)>>>0
   p[i]=p[i+1]=p[i+2]=rng>>>31?255:0;p[i+3]=(rng>>>19)%22
  }
  g.putImageData(d,0,0)
  for(let y=0;y<H;y+=3)box(0,y,W,.7,'#04041226')
  let v=g.createRadialGradient(386,211,132,386,211,453)
  v.addColorStop(0,'#02010b00');v.addColorStop(1,'#03010ae6');box(0,0,W,H,v)
 })
 planes.push(noise)
}
function reflect(y,strength){
 const copy=surface(),ctx=copy.getContext('2d')
 move(()=>{
  ctx.drawImage(g.canvas,0,0)
  for(let j=y;j<H;j+=2){
   const b=(j-y)/(H-y),dx=b*(6*sin(j*1.89+phase*9)+10*cos(j*.3-6*phase))
   g.globalAlpha=strength*(1-.68*b)
   g.drawImage(copy,0,y-(j-y)*.92-2,W,2,-16+dx,j,W+32,2)
  }
  g.globalAlpha=1
 })
}
function floorGrid(y,x,c){
 for(let i=-17;i<=17;i++)line(x,y,x+i*112,H,c)
 for(let j=1;j<19;j++){const v=y+(H-y)/(1+j*.46);line(0,v,W,v,c)}
}
function laundry(){
 layer(()=>{
  sky('#111519','#8db9ae','#0c2023');haze(438,192,295,148,'#c9ffe3')
  box(0,332,W,100,grad(0,332,0,432,'#254849','#0d2226'))
  floorGrid(304,425,'#00121c98')
  for(let j=0;j<30;j++)line(j*50,0,436,199,'#141c20',2)
  for(let x of [125,413,699]){
   box(x-115,34,230,12,'#131820');box(x-105,45,210,6,'#d4fff5');haze(x,51,182,34,'#98ffe6',.42)
   cable(x,10,x+177,-20,3)
  }
  for(let j=0;j<8;j++)pipe(j*128-12,54,9,60)
  box(0,84,768,254,'#071118')
  for(let i=0;i<7;i++)for(let j=0;j<2;j++){
   const x=113*i-12,y=89+123*j
   box(x,y,109,120,grad(x,y,x+20,y+131,'#a2b8ac','#436367','#1c343b'))
   box(x+2,y+3,105,20,'#213133');box(x+5,y+7,26,10,'#0b1919')
   for(let k=0;k<5;k++)box(x+9+k*4,y+9,2,6,k%2?'#e7ac6b':'#854933')
   for(let k=0;k<7;k++)line(x+44+k*5,y+8,x+44+k*5,y+15,'#97ae9f77',2)
   oval(x+92,y+13,7,7,'#939f8c');oval(x+92,y+14,5,5,'#2a3334')
   const u=x+54,v=y+70
   oval(u,v+2,44,44,'#0c171a')
   oval(u,v,43,43,grad(u-20,v-33,u+18,v+50,'#edebc7','#334048','#647473','#131921'))
   oval(u,v,37,37,'#0c2128');oval(u,v,31,31,'#060e14')
   for(let k=0;k<19;k++){let z=x+rnd()*104;box(z,y+116-rnd()*7,1,2+rnd()*4,'#22272577')}
  }
 })
 move(()=>{
  for(let j=0;j<14;j++){
   let x=42+113*(j%7),y=159+123*floor(j/7)
   if(j===10)continue
   for(let k=0;k<7;k++){
    let b=phase*(j%2?11:-8)+k*.89+j
    arc(x,y,25-k,25-k,k%2?'#62858178':'#254451',5,b,b+1.65)
   }
   arc(x,y,33,33,'#caf6f197',2,3.4,4.8)
   lamp(x+25,y-57,'#a1ffe1',6,.2+wave(5,j))
  }
  haze(381,282,36,36,'#ff5623',.3*wave(3))
  for(let x of [375,388])oval(x+4*sin(phase*2),282,2,1.3,'#ffd08d',0)
 })
 reflect(339,.42)
 layer(()=>{
  for(let x of [8,732]){pipe(x,0,25,432);pipe(x+23,0,9,432)}
  for(let i=0;i<15;i++)line(98+i*8,325,110+i*7,376,'#151b1e',2)
  for(let j=0;j<6;j++)line(96,325+j*9,216,325+j*9,'#10191b',3)
  line(117,376,94,296,'#0e1116',5);line(94,296,68,296,'#080e11',7)
  for(let x of [125,196])oval(x,384,8,8,'#081419')
 })
}
function greenhouse(){
 layer(()=>{
  sky('#332039','#fa8668','#e3a884','#251e26')
  haze(503,176,276,218,'#ffdc89');oval(502,178,62,62,'#ffdf9d')
  for(let j=0;j<9;j++)clouds(rnd()*800,126+rnd()*140,224,41,'#994657')
  for(let j=0;j<16;j++)arc(386,385,80+j*42,381,'#211a29ae',2,PI,T)
  for(let j=0;j<9;j++)arc(386,385,571,137+j*32,'#2a1a2b',j%4?1:5,PI,T)
  for(let x=0;x<800;x+=76)box(x,211,3,200,'#352131')
  for(let j=0;j<800;j++){
   let x=rnd()*W,y=H-rnd()*102-85*abs(sin(x*.005+1.2))
   line(x,432,x+16,y,'#271b30',1);oval(x+16,y,3+rnd()*6,10+rnd()*29,'#271c2f',rnd()*1.8-1)
  }
 })
 mist(308,'#ee9d8a')
 const flowers=[]
 for(let j=0;j<13;j++){
  let x=j*65,y=60+rnd()*172,r=12+rnd()*20
  if(j===5){x=337;y=185;r=62}
  const side=Math.ceil(3*r)
  const bloom=bake(()=>{
   g.translate(side/2-x,side/2-y)
   for(let k=0;k<12;k++){
    let b=k*T/12
    oval(x+sin(b)*r*.56,y+cos(b)*r*.66,r*.29,r*.62,grad(x,y-r,x,y+r,'#270f24','#8a2645','#ff9868'),-b)
   }
   oval(x,y,r*.52,r*.63,'#4b1229')
   for(let k=0;k<125;k++){
    let b=rnd()*T,d=rnd()*r*.52
    oval(x+sin(b)*d,y+cos(b)*d,1.2,1.6,k%3?'#f88349':'#ffc984')
   }
   for(let k=0;k<38;k++){
    let b=rnd()*T
    line(x+cos(b)*r*.59,y+sin(b)*r*.63,x+cos(b+.12)*r*.91,y+sin(b+.12)*r*1.08,'#ffe59150',.6)
   }
   oval(x,y,r*.21,r*.42,'#32132b')
   oval(x+2,y-4,r*.063,r*.22,'#ffd89d')
  },side,side)
  flowers.push({x,y,r,bloom,side})
 }
 move(()=>{
  for(let {x,y,r,bloom,side} of flowers){
   let q=sin(phase*3+x)*5
   wire(x,-5,x+q,y,-24,'#1c1523',r*.09)
   for(let j=0;j<6;j++)wire(x+q+j*3-8,y,x+q+sin(j*17+phase*4)*16,y+r*(1.6+.43*sin(j)),33,'#481329',1)
   g.drawImage(bloom,x-side/2+q,y-side/2)
   haze(x+q,y,r*1.45,r*1.42,'#ffa55b',.14+.61*wave(4,x))
  }
 })
 dust(170,'#ffd885',1)
 layer(()=>{
  for(let i=0;i<260;i++){let x=rnd()*W;oval(x,447-rnd()*73,4+rnd()*11,15+rnd()*49,'#130f1d',rnd()*2-1)}
  cable(-44,-25,450,-58,6)
 })
}
function basilica(){
 layer(()=>{
  sky('#0e0b18','#ab6e3a','#24101a')
  haze(384,121,246,230,'#ffa845')
  for(let k=0;k<4;k++)arc(384,115,83+k*6,83+k*6,'#ffe598',k===1?3:.8)
  for(let j=0;j<48;j++){
   let b=T*j/48
   line(384+81*cos(b),115+81*sin(b),384+225*cos(b),115+225*sin(b),'#ffe29775',j%4?1:4)
  }
  oval(384,115,79,79,'#100b15')
  for(let side of [-1,1])for(let i=0;i<32;i++){
   let x=384+side*(28+12*i)-5,y=245-i*8-47*sin(.48*i)-rnd()*20
   pipe(x,y,11,341-y,['#160f13','#85472b','#ebaf59','#49241f','#130d13'])
   box(x+1,y+14,9,6,'#170e12');line(x,y+20,x+10,y+20,'#fed789')
  }
  box(0,333,W,99,'#1a1015')
  for(let j=0;j<6;j++)box(237-9*j,331+j*4,294+j*18,2,'#a26438')
  poly('#662021',357,353,410,353,477,H,281,H)
  for(let j=0;j<7;j++)for(let d of [-1,1]){
   let x=384+d*(50+j*12),y=340+j*j*2.8
   poly('#100d12',x,y,x+d*380,y-5,x+d*380,y+17,x,y+9)
   line(x,y,x+d*380,y-5,'#b97c40',1.7)
  }
  for(let x of [45,141,616,713]){pipe(x,0,32,H,['#120d13','#40221a','#6f472c','#1a0f14','#100a13']);box(x-7,285,46,12,'#211318')}
  for(let j=0;j<3;j++)arc(384,335,327-j*3,374,'#120b13',7,PI,T)
 })
 move(()=>{
  for(let i=0;i<9;i++){
   const a=phase*2+i*T/9
   arc(384,115,64,64,'#d39855',1.5,a,a+.51)
   oval(384+64*cos(a),115+64*sin(a),2,2,'#ffe8a1')
  }
  let x=384+60*sin(phase)
  poly('#ffe6a226',380,115,388,115,x+54,354,x-54,354)
  haze(x,350,97,16,'#ffbe62',.6)
  line(384,115,384,335,'#ffe095',1+wave(5)*2)
 })
 dust(160,'#ffce70',0)
}
function mail(){
 layer(()=>{
  sky('#172333','#799098','#151827');haze(422,146,216,298,'#fff5d8')
  for(let d of [-1,1])for(let i=26;i>=0;i--){
   const f=1/(1+i*.155),b=1/(1+(i+1)*.155),x=424+460*f*d,u=424+460*b*d
   for(let j=-9;j<14;j++){
    const y=142+54*j*f,v=142+54*j*b
    const c=rnd()>.17?grad(x,y,x,y+54*f,'#ae8b67','#674035','#34232a'):'#150f1a'
    poly(c,x,y,u,v,u,v+52*b,x,y+52*f)
    line(x,y,x,y+54*f,'#201924',2*f)
    const l=(x+u)*.5,m=(y+v)*.5,p=abs(x-u)*.59
    box(l-p/2,m+11*f,p,9*f,rnd()>.14?'#e4ce9e':'#211623')
    box(l-p/2,m+25*f,p,6*f,'#1c1620')
    line(l-p/2,m+25*f,l+p/2,m+25*f,'#ebc58c',f)
   }
   box(Math.min(x,u),0,abs(x-u)+.5,H,'rgba(17,22,32,'+(.18+.52*f)+')')
  }
  for(let j=0;j<10;j++)cable(-50,70*j-300,818,70*j-300,2)
  haze(426,173,185,370,'#f8d197',.44)
 })
 const letters=Array.from({length:62},()=>[rnd(),rnd(),rnd()])
 move(()=>{
  for(let [a,b,z] of letters){
   const x=425+(a-.5)*(190+z*646)+46*sin(phase*3+b*17),y=530*frac(b-phase/T*(1+floor(3*z)))-51
   g.save();g.translate(x,y);g.rotate(sin(a*12+phase*4));g.scale(.2+z*z*1.5,.07+abs(sin(phase*6+a*18))*z)
   box(-12,-8,24,16,'#f4dbaf')
   poly('#b99d83',-12,-8,12,-8,0,2);poly('#ebd6ad',-12,-8,12,-8,0,.4)
   box(7,-6,3,5,'#97483b');g.restore()
  }
 })
 layer(()=>{
  for(let d of [-1,1]){const x=384+d*289;pipe(x,0,19,432);pipe(x-9,0,8,432)}
  for(let j=0;j<4;j++)line(0,405+j*4,768,364+j*4,'#0b101b',3)
 })
}
function sonar(){
 layer(()=>{
  sky('#226677','#092437','#040812','#000310')
  for(let i=0;i<26;i++){let x=rnd()*W;poly('#83efef08',x,0,x+23,0,x-108,392,x-234,392)}
  clouds(366,169,692,132,'#237387')
 })
 const jaw=bake(()=>{
  // Oblique profile of a deep-water animal. The cheek continues past the glass.
  g.save()
  g.beginPath();g.moveTo(184,217)
  g.bezierCurveTo(268,77,450,45,595,102)
  g.bezierCurveTo(714,148,755,131,815,90)
  g.lineTo(824,414);g.lineTo(430,402);g.lineTo(179,349)
  g.lineTo(393,241);g.closePath();g.clip()
  sky('#357381','#102431','#050c17','#08121e')
  haze(338,139,155,95,'#40717b',.49)
  for(let j=0;j<6300;j++){
   const x=181+rnd()*607,y=63+rnd()*317
   oval(x,y,rnd()*4+.3,rnd()*2+.3,j%4?'#020b1737':'#87b8ae23',-.4)
  }
  for(let j=0;j<48;j++){
   let x=451+j*5
   wire(x,82,x+48,387,18,j%4?'#627e8423':'#0208108a',1+rnd()*3)
  }
  for(let j=0;j<23;j++){
   const x=477+j*13,y=148+44*sin(j*.19)
   oval(x,y,2+rnd()*2,2,'#37707b');haze(x,y,7,7,'#55dfed',.18)
  }
  g.restore()
  for(let j=0;j<30;j++){
   let x=394+j*11,y=86+.00055*(x-434)**2
   poly('#0c202d',x,y+14,x+24+rnd()*57,y-rnd()*52,x+14,y+14)
  }
  g.beginPath();g.moveTo(182,216);g.quadraticCurveTo(292,147,485,257)
  g.quadraticCurveTo(359,366,176,352);g.lineTo(304,263);g.fillStyle='#010611';g.fill()
  for(let k of [-1,1])for(let i=0;i<114;i++){
   const f=i/114,x=172+f*290,y=k<0?212-105*f+149*f*f:352+25*f-115*f*f
   const v=(24+rnd()*98)*(1-f*.77),c=grad(x,y,x,y-v*k,'#10252e','#6a9a9d','#add6cc')
   const dx=v*(.19+rnd()*.36)
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+dx*.16,y-v*k*.62,x+dx,y-v*k)
   g.quadraticCurveTo(x+dx*.22+2,y-v*k*.56,x+1+rnd()*3,y);g.fillStyle=c;g.fill()
   if(i%3===0)oval(x,y,6,4,'#24434b')
  }
  for(let j=0;j<4;j++){
   wire(173,210+j,454,256+j,-118,'#102029',4)
   wire(171,351+j,461,262+j,91,'#192c35',4)
  }
  for(let j=0;j<13;j++)arc(362,145,21+j,19+j,'#08131b',2,2.4,5.7)
  oval(362,145,22,21,'#517580');oval(362,145,20,20,'#08101a')
  oval(356,138,4,3,'#c2ffff');haze(357,135,15,9,'#5da8ae',.38)
  for(let i=0;i<17;i++)wire(199+5*i,351+i,98+7*i,478,55,'#09121b',1.7)
 })
 move(()=>{
  let x=29*sin(phase),y=9*cos(phase*2)
  g.drawImage(jaw,x,y)
  let u=203+29*cos(phase*3),v=137+14*sin(phase*4)
  wire(419+x,111+y,u,v,-181,'#071722',4)
  haze(u,v,88,92,'#4ff5e8',.42+.22*wave(5));oval(u,v,7,10,'#bafffa')
 })
 dust(267,'#8ccecb',-1)
 layer(()=>{
  for(let i=0;i<7;i++)arc(384,224,347+i*32,243+i*32,'#050910',35)
  for(let i=0;i<4;i++)arc(384,224,330+7*i,228+7*i,i%2?'#29434a':'#090f18',4)
  for(let j=0;j<50;j++)oval(384+362*cos(T*j/50),224+254*sin(T*j/50),5,5,'#49575a')
  for(let x of [0,620]){box(x,362,155,70,'#0b121a');for(let k=0;k<6;k++){box(x+22*k,378,15,25,'#24333a');box(x+22*k,377,13,3,k===3?'#ff7536':'#94b6af')}}
  cable(-23,24,229,-76,6)
 })
}
function blocks(x,y,w,h,c,light){
 box(x,y,w,h,c)
 for(let j=0;j<w;j+=5){
  let u=rnd()*h*.4
  box(x+j,y-u,4,u+1,c);box(x+j,y,1,h,'#06071544')
  for(let k=y;k<y+h;k+=6)if(rnd()>.74)box(x+j,k,2,1,light)
 }
}
function dismantle(){
 layer(()=>{
  sky('#150d23','#a22f38','#ff9060','#230f21');stars(525)
  haze(472,172,281,245,'#ff5a2e');oval(472,173,130,130,'#ffb65b')
  g.save();g.beginPath();g.arc(472,173,129,0,T);g.clip()
  for(let k=0;k<310;k++){let y=28+rnd()*273;box(329+rnd()*150,y,rnd()*264,rnd()*3,'#f347294b')}
  g.restore()
  for(let n=0;n<3;n++)for(let x=0;x<W;x+=15){let h=10+rnd()*65;blocks(x,359+n*34-h,16,h+63,['#97413b','#602437','#260f23'][n],'#ffb97c88')}
 })
 const ring=bake(()=>{
  for(let j=0;j<115;j++){
   let b=T*j/128
   arc(472,173,157,157,'#211124',17,b,b+.046)
   arc(472,173,149,149,'#ffb579',1,b,b+.046)
   line(472+139*cos(b),173+139*sin(b),472+165*cos(b),173+165*sin(b),'#301021',2)
  }
 })
 move(()=>{
  g.save();g.translate(472,173);g.rotate(phase);g.drawImage(ring,-472,-173);g.restore()
  for(let j=0;j<36;j++){
   let b=T*j/36+phase,d=176+11*sin(phase*3+j)
   box(472+d*cos(b),173+d*sin(b),j%7+1,3,'#160d1d')
  }
 })
 mist(348,'#ed563a')
 layer(()=>{
  for(let [x,y,L] of [[111,115,233],[711,203,-152],[235,254,78]]){
   blocks(x-12,y,26,431-y,'#130d1d','#ff8d46')
   line(x-L*.24,y,x+L,y-46,'#130d1d',11)
   for(let k=0;k<22;k++){
    let u=x+L*k/22,v=y-9-37*k/22
    line(u,v-5,u+L/22,v+6,'#945245',1)
    if(k%5===0)wire(u,v,u+L*.22,v-8,18+rnd()*16,'#160f19')
   }
   for(let k=0;k<3;k++){
    const v=y+29+k*56
    box(x-18,v,38,4,'#110f1c')
    for(let m=-16;m<18;m+=5)line(x+m,v,x+m,v-7,'#140a1b')
    line(x-17,v-7,x+18,v-7,'#140a1b')
   }
   for(let j=0;j<19;j++)line(x+L*j/19,y-8-2*j,x,y-81,'#1b0e1e',.8)
   for(let j=0;j<3;j++)line(x+L+j*3,y-46,x+L+j*3,y+73,'#1c1121',1)
   blocks(x+L-8,y+62,21,32,'#1b0a19','#ff8a44')
   lamp(x,y-81,'#ff4921')
  }
  cable(-5,100,111,107,5);cable(111,157,235,270,4)
  for(let j=0;j<85;j++)box(rnd()*768,425-rnd()*31,14,46,'#0d0b15')
 })
}
function optic(){
 layer(()=>{
  sky('#181624','#632d41','#14121e')
  oval(390,216,306,198,grad(0,30,0,400,'#4c2235','#f6ba92','#421626'))
  for(let i=0;i<160;i++){
   let b=rnd()*T,x=390+306*cos(b),y=216+198*sin(b)
   for(let j=0;j<29;j++){let u=x-5*cos(b)+rnd()*9-4,v=y-4*sin(b)+rnd()*9-4;line(x,y,u,v,'#98163566',1-j/32);x=u;y=v}
  }
 })
 const iris=bake(()=>{
  oval(385,216,163,163,grad(0,63,0,376,'#060d16','#1e5c65','#122432'))
  for(let i=0;i<2900;i++){
   let b=T*rnd(),r=41+rnd()*95,d=R(r+rnd()*58)
   line(385+r*cos(b),216+r*sin(b),385+d*cos(b+.018),216+d*sin(b+.018),['#83dac47a','#00667280','#fbab5382','#11102098'][i%4],.3+rnd()*1.7)
  }
  function R(v){return Math.min(158,v)}
 })
 move(()=>{
  const x=39*Math.tanh(5*sin(phase*3)),y=14*cos(phase*5),r=42+40*wave(4)
  g.drawImage(iris,x,y);oval(385+x,216+y,r+4,r+4,'#291b23');oval(385+x,216+y,r,r,'#03030b')
  for(let j=0;j<4;j++)box(438+j*13,102+j*4,10,28,'#d7fffcc9')
  haze(452,113,52,59,'#ffffff',.3)
  const b=phase*2
  arc(385,216,180,180,'#f8eead',2,b,b+.56)
  line(186,216+149*sin(b),582,216+149*sin(b),'#a2fdeb80')
 })
 layer(()=>{
  for(let j=0;j<10;j++)arc(385,216,285+j*26,202+j*26,'#0a0c13',29)
  for(let j=0;j<6;j++)arc(385,216,275+j*6,190+j*6,j%2?'#3b4850':'#171d27',5)
  for(let j=0;j<180;j++){
   let b=T*j/180,d=j%5?4:11
   line(385+299*cos(b),216+214*sin(b),385+(299-d)*cos(b),216+(214-d)*sin(b),'#f1cf8a')
  }
  for(let x of [0,670]){
   pipe(x+27,0,33,432);box(x,144,99,157,'#151a23')
   for(let k=0;k<9;k++)box(x+9,155+14*k,69,6,k===5?'#ff6e43':'#39414b')
  }
 })
}
function pasture(){
 layer(()=>{
  sky('#311b50','#cf5f88','#ffbe96','#351738')
  for(let j=0;j<90;j++){let x=rnd()*768;haze(x,169+rnd()*33,118,41,'#ffa98b',.33)}
  oval(553,155,61,61,'#ffdfaa')
 })
 const cloud=bake(()=>{
  for(let j=0;j<235;j++){
   let x=rnd()*860-35,y=176+34*sin(x*.012)+rnd()*35,r=7+rnd()**3*46
   oval(x,y,r*1.5,r,grad(x,y-r,x,y+r,'#ffd4b2','#d182a3','#965486'))
  }
  for(let j=0;j<11;j++)clouds(72*j,218,203,49,'#85477b')
 })
 move(()=>g.drawImage(cloud,24*sin(phase),3*cos(phase*2)))
 layer(()=>{
  for(let k=0;k<4;k++)for(let x=0;x<W;x++){
   let y=225+k*34+19*sin(x*.009+k)
   box(x,y,1,H-y,['#87426d','#643059','#45234c','#251636'][k])
   for(let j=0;j<5;j++){let h=rnd()*18;line(x,y+3,x-4,y-h,'#fa91907a',.6)}
  }
  for(let k=0;k<8;k++){
   let x=62+k*84,y=91+k*24
   if(k>4)break
   box(x,y,6,306-y,'#21142c');box(x-23,y+9,52,4,'#21142c')
   for(let j=0;j<3;j++)wire(x-84,y-16+j*4,x,y+9+j*3,36,'#301632')
  }
  box(430,132,80,176,'#291227');box(433,134,76,174,'#ff965e');box(439,140,65,168,'#160c24')
  poly('#271431',430,307,510,307,714,432,568,432)
 })
 move(()=>{
  let u=502-60*wave(2)
  box(439,141,64,166,grad(0,141,0,307,'#211235','#ee5741','#fff4ad'))
  poly('#391a30',438,139,u,139+(502-u)*.44,u,307-(502-u)*.18,438,307)
  line(u,139+(502-u)*.44,u,307-(502-u)*.18,'#ffaf75',2)
  lamp(u-6,226,'#ffce88',4)
  haze(478,309,95,17,'#ff9683',wave(2,PI)*.82)
 })
 const blades=Array.from({length:1700},()=>[rnd()*W,335+rnd()*116,4+rnd()*31,rnd()])
 move(()=>{for(let [x,y,h,z] of blades){
  let u=x+h*.31*sin(phase*6+x*.036+z)
  poly(z>.2?'#24132f':'#8c3e69',x-1,y,u,y-h,x+2,y)
  if(z<.06)oval(u,y-h,1.5,2.7,'#ffba93')
 }})
}
function harbour(){
 layer(()=>{
  sky('#152342','#8cc5c5','#dfcab3','#3c688a','#0a1326')
  haze(291,195,258,102,'#fff8d1')
  for(let i=0;i<4;i++)for(let x=0;x<W;x+=17){
   let h=rnd()*41+(1+cos(x*.016+i))*18
   blocks(x,314-h+i*7,18,h,['#96afb3','#608398','#305474','#162844'][i],'#cdecff')
  }
  box(0,321,W,111,grad(0,321,0,431,'#7197ad','#081426'))
 })
 const towers=bake(()=>{
  g.translate(0,188);g.scale(1,-1)
  for(let j=0;j<3;j++)for(let x=-40;x<840;){
   let w=9+rnd()*48,h=60+rnd()*(79-j*17)+43*(1+cos(x*.014))
   blocks(x,239-h,w,h,['#48677a','#1d384d','#0e1c33'][j],'#ffd99c')
   if(rnd()<.4){line(x,239-h,x,185-h,'#152139',1);lamp(x,185-h,'#ff5c3e',9)}
   x+=w-1
  }
 })
 move(()=>g.drawImage(towers,-26+20*sin(phase),0))
 mist(154,'#acc9dc')
 reflect(321,.89)
 layer(()=>{
  for(let x of [29,55,622,708]){pipe(x,343,17,115);box(x-2,344,22,4,'#30231e')}
  cable(29,337,55,337,2);cable(622,340,712,340,2)
  poly('#111829',522,343,530,258,549,258,562,343)
  box(523,252,33,10,'#111827');box(528,234,21,17,'#ffe1a1');poly('#121a2b',519,234,538,221,558,234)
 })
 move(()=>{
  let d=550*sin(phase*4)
  poly('#fff2bc42',537,241,538,246,538+d,244+abs(d)*.06,538+d,244-abs(d)*.16)
  haze(538,242,44,44,'#ffe39a',.3+wave(4,1.5)*.55)
 })
}
function census(){
 layer(()=>{
  sky('#040811','#623426','#060815')
  for(let i=0;i<10;i++)for(let x of [i*20,751-i*20]){
   pipe(x,0,15,H)
   for(let j=0;j<32;j++)box(x+2,j*14,11,7,'#03070a')
  }
  for(let j=0;j<6;j++)cable(-50,23*j,216,15*j,3)
  cable(565,-44,820,107,12)
  box(190,12,388,408,'#11131a');box(197,21,374,390,'#04070b')
  for(let i=0;i<12;i++)for(let j=0;j<13;j++){
   box(199+31*i,22+30*j,29,28,'#231e1e')
   box(199+31*i,22+30*j,29,1,'#584236')
  }
 })
 const points=[]
 for(let i=0;i<52;i++)for(let j=0;j<60;j++){
  let x=(i-25.5)/21,y=(j-28)/26,d=x*x+y*y
  let eye=((abs(x)-.398)**2*28+(y+.13)**2*127),smile=abs(y-.54+.52*x*x)
  let v=d<1?(.78-.33*d-.24*x+.11*cos(15*x))*Math.min(1,(1-d)*7):.02
  if(abs(x)<.13&&y<.27&&y>-.12)v+=.25
  if(smile<.066&&abs(x)<.56)v=.01
  points.push([i*7+205,j*6.35+29,v,eye,rnd(),x,y])
 }
 move(()=>{
  const shut=pow(wave(3),26),scan=frac(phase*4/T)
  for(let [x,y,v,e,k,u,r] of points){
   if(e<1.35-shut*1.3)v=e<.17?.99:.01
   if(abs(r-.52+.52*u*u)<wave(2)*.09&&abs(u)<.46)v=.015
   g.globalAlpha=Math.min(1,Math.max(.05,v*(.84+.16*sin(5*phase+89*k))+(abs(y-scan*432)<4?.24:0)))
   box(x,y,4.3,3.7,'#ff9f4e')
  }
  g.globalAlpha=1
  haze(368,224,216,215,'#fd5424',.17+.11*wave(4))
  for(let j=0;j<35;j++){
   let x=44+j*4,y=14*(j%27)
   box(x,y,7,2,wave(5,j)>.5?'#ffaf57':'#150d13');box(752-x,398-y,7,2,'#79b484')
  }
 })
 layer(()=>{cable(32,370,317,428,6);cable(532,376,768,331,5)})
}
const frame=surface().getContext('2d')
function depthFrame(target,w,h,id,t){
 if(which!==id){
  which=id;rng=5321*id;planes=[]
  ;[laundry,greenhouse,basilica,mail,sonar,dismantle,optic,pasture,harbour,census][id-21]()
  grain()
 }
 phase=T*(t%60)/60;g=frame
 for(const plane of planes){
  if(typeof plane==='function'){g.save();plane();g.restore()}
  else g.drawImage(plane,0,0)
 }
 target.save();target.imageSmoothingEnabled=false;target.drawImage(g.canvas,0,0,w,h);target.restore()
}

return depthFrame
})

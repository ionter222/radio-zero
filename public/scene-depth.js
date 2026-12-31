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
// Material buffers are computed locally. Sub-pixel jitter is tied to the object, not time.
const sat=v=>v<0?0:v>1?1:v
const table=new Float32Array(65536)
function noise(x,y){
 const u=x-floor(x),v=y-floor(y)
 // floor negatives before wrapping, to keep both sides of zero continuous
 const a=(floor(x)&255),b=(floor(y)&255)<<8,c=(a+1)&255,d=(b+256)&65535
 return (table[a+b]*(1-u)+table[c+b]*u)*(1-v)+(table[a+d]*(1-u)+table[c+d]*u)*v
}
function fb(x,y){
 return noise(x,y)*.49+noise(x*2.13,y*2.13)*.25+noise(x*4.44,y*4.44)*.14+noise(x*9.1,y*9.1)*.08+noise(x*21,y*21)*.04
}
function pixels(w,h,fn){
 const c=surface();c.width=w;c.height=h
 const ctx=c.getContext('2d'),im=ctx.createImageData(w,h),p=im.data
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){
  const v=fn(x,y)
  if(!v)continue
  p[i]=v[0];p[i+1]=v[1];p[i+2]=v[2];p[i+3]=v[3]??255
 }
 ctx.putImageData(im,0,0)
 return c
}
function metal(x,y,w,h,tint){
 box(x,y,w,h,grad(x,y,x+w*.12,y+h,'#566361','#272d2d','#11181c'))
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip()
 for(let j=0;j<w*h/22;j++){
  const u=x+rnd()*w,v=y+rnd()*h,d=rnd()
  box(u,v,1+d*2,d**7*35+1,j%3?'#1410103d':'#c6cfac20')
  if(d>.96)line(u,v,u-9*rnd(),v+6*rnd(),'#cdb88137',.6)
 }
 box(x,y,w,h,tint)
 line(x,y,x+w,y,'#c7b98794',2);line(x,y+h,x+w,y+h,'#030508',4)
 for(let a of [x+11,x+w-11])for(let b of [y+10,y+h-10]){
  oval(a,b+1,5,5,'#111615');oval(a,b,3.7,3.7,'#686355');line(a-3,b+2,a+3,b-2,'#111716',1.6)
 }
 g.restore()
}
function label(s,x,y,color,size=10){
 g.fillStyle=color;g.font='bold '+size+'px monospace';g.fillText(s,x,y)
}
function sonar(){
 layer(()=>{
  sky('#174046','#051f28','#030d17','#010508')
  for(let i=0;i<35;i++){
   let x=rnd()*630
   poly('#88cbc507',x,0,x+rnd()*30,0,x-156,381,x-302,411)
  }
  clouds(235,143,422,108,'#285859')
 })
 // The animal is larger than the camera frustum. Upper palate and mandible
 // articulate around the same joint. Teeth are grown along each dental ridge.
 const joint=625
 const ridge=(x,side)=>side<0?48+.00081*(x-248)**2+.00000096*(x-248)**3:394-.00084*(x-258)**2-.00000113*(x-258)**3
 const plates=[-1,1].map(side=>{
  const skin=pixels(W,H,(x,y)=>{
   const d=side*(y-ridge(x,side)),f=fb(x/39,y/39),z=fb(x*.19+f*6,y*.14),edge=d+f*22+z*4
   if(edge<0)return
   const r=1/(1+edge*.039),wet=pow(sat(.48+z+f*.6),4)
   let b=(19+42*r+45*f+35*z+28*sin(edge*.82)*r+wet*133)*sat((x-42)/248)*sat((830-x)/225)
   if(x>joint)b*=.45
   return [3+b*.46+r*11,10+b*.92,14+b,255*sat(edge/4)]
  })
  const teeth=bake(()=>{
   for(let row=0;row<3;row++)for(let j=0;j<70;j++){
    const x=67+j*7.85+rnd()*6,d=sat((joint-x)/240)
    const y=ridge(x,side)+side*(rnd()*12-9+row*6)
    const length=(.26+rnd()**2)*d*(row===2?189:105)+6
    const w=(2+rnd()*5)*(.4+length/144),tip=x+length*(.1+rnd()*.47),v=y-side*length
    const m=(x+tip)/2-length*.22,b=y-side*length*.57
    g.globalAlpha=(.18+row*.25)*sat((x-53)/168)
    let q=grad(x,y,tip,v,'#122c31','#7c9d93','#d3d5b1','#758f7c')
    g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(m-w,b,tip,v);g.quadraticCurveTo(m+w*.5,b,x+w,y);g.fillStyle=q;g.fill()
    g.beginPath();g.moveTo(x-w*.2,y);g.quadraticCurveTo(m-w*.25,b,tip,v)
    g.strokeStyle='#233337aa';g.lineWidth=.8;g.stroke()
   }
   g.globalAlpha=1
  })
  return {skin,teeth,side}
 })
 const filament=Array.from({length:66},()=>[rnd()*486+82,rnd()*29+8,rnd()*6])
 move(()=>{
  const breath=wave(3),open=wave(2,1)*.086+.025*breath
  haze(378,206,283,185,'#07161b',.48)
  for(const {skin,teeth,side} of plates){
   g.save();g.translate(joint,200);g.rotate(side*(open-.034)*(side<0?.6:1));g.translate(-joint,-200)
   g.drawImage(teeth,0,0);g.drawImage(skin,0,0)
   for(let [x,len,k] of filament){
    let y=ridge(x,side)+side*6
    wire(x,y,x+len*.32+7*sin(phase*5+k),y-side*len,5,'#87aaa338',.7)
   }
   g.restore()
  }
  const u=318+22*sin(phase*2),v=186+15*sin(phase*3)
  g.beginPath();g.moveTo(505,-3);g.bezierCurveTo(481,144,306,61,u,v)
  g.lineWidth=4;g.strokeStyle='#0c2527';g.stroke();g.lineWidth=.85;g.strokeStyle='#76b6ae';g.stroke()
  const light=.42+.41*wave(5)+.15*wave(13)
  haze(u,v,214,239,'#458f8f',light*.48);haze(u,v,51,51,'#88fcf2',light)
  oval(u,v,4,8,'#eaffdb',-.32)
  // The lost diver's identification lamps are well behind the nearest teeth.
  for(let j=0;j<3;j++)haze(501+j*7,215+j*.7,3,2,'#fe8447',pow(wave(8,j*.45),4))
 })
 mist(305,'#174455');dust(298,'#9dbfbe',-1)
 layer(()=>{
  for(let d of [0,1]){
   g.save();if(d){g.translate(W,0);g.scale(-1,1)}
   metal(-8,0,68,H,'#030e13aa');pipe(56,0,12,H);cable(44,-10,127,-45,5)
   for(let i=0;i<12;i++)line(68,122+i*14,74+(i%3===0?6:0),122+i*14,'#b3d6b580')
   g.restore()
  }
  for(let j=0;j<62;j++){
   let x=62+rnd()*646,y=rnd()*420
   arc(x,y,1+rnd()*5,3+rnd()*7,'#88c3cb39',.7,1,2.9)
  }
  label('CAM  06   /   6142 M',97,388,'#a8d2beaa',13)
 })
}
function optic(){
 // View through a slit in a pressure hatch. Fibres are sampled in polar space.
 const cx=382,cy=224
 const lid=(x,upper)=>{
  let u=(x-cx)/283,f=1-u*u
  return cy+(upper?-111:84)*f+u*16+sin(7*u)*4+noise(x*.076,7)*3
 }
 const tissue=pixels(W,H,(x,y)=>{
  const u=(x-cx)/283,v=(y-cy)/111,n=fb(x*.033,y*.035),s=fb(x*.21,y*.29)
  const edge=Math.min(y-lid(x,true),lid(x,false)-y)
  const value=(.93-.43*u*u-.17*v*v)*(.28+.72*sat(edge/78))
  const t=fb(x*.008+n*.08,y*.049+n*.25)
  const vein=Math.max(0,1-abs(t)*49)*sat(abs(u)*1.4)
  const b=value*(189+63*n+24*s)
  return [b+18+vein*11,b*.89+6-vein*48,b*.68+6-vein*39]
 })
 const iris=pixels(300,300,(x,y)=>{
  let u=x-150,v=y-150,r=sqrt(u*u+v*v),a=Math.atan2(v,u)
  let warp=fb(u*.035,v*.035)*11,d=r+warp*.35
  if(d>138)return
  let k=sin(a*127+warp*.45)+.55*cos(a*311+warp)+.5*sin(a*521)
  let q=fb(a*54+81+warp*.2,r*.032)*61+fb(u/8,v/8)*15+k*12
  let l=(57+q+26*sin(r*.11+warp*.22))*sat((136-d)/17)*sat((r-47)/25)*(.78+v*.002)
  return [10+l*.79,13+l*.88,12+l*.66,255*sat((138-d)/6)]
 })
 const cheek=pixels(W,H,(x,y)=>{
  const edge=Math.max(lid(x,true)-y,y-lid(x,false))
  const n=fb(x*.023,y*.055),q=fb(x*.27,y*.33),f=sin(edge*.27+5*n)
  let b=(38+q*38+n*28+14*f+33*exp(-abs(edge-5)*.25))*sat(1-edge/92)
  return [20+b,11+b*.59,9+b*.44]
 })
 layer(()=>g.drawImage(tissue,0,0))
 move(()=>{
  let blink=pow(wave(3,.7),85),shift=Math.tanh(8*sin(2*phase-.85))
  let x=cx+54*shift+3*cos(phase*7),y=cy+3*sin(phase*6)-5
  const pupil=64+17*wave(3)+6*wave(7)
  g.drawImage(iris,x-150,y-150)
  for(let i=0;i<180;i++){
   let b=T*i/180
   line(x+cos(b)*pupil,y+sin(b)*pupil,x+cos(b)*(pupil+7+4*sin(43*b)),y+sin(b)*(pupil+8),'#151509a1',1.6)
  }
  oval(x,y,pupil,pupil,'#060809')
  // Fixed reflection of the lit corridor, including a shape crossing the light.
  g.save();g.translate(324+shift*6,188);g.rotate(-.11)
  for(let i=0;i<4;i++)box(i*15,0,13,5+i,'#fffad5d4')
  box(15,8,8,32,'#ccfdf626');box(28,8,8,32,'#ccfdf628')
  oval(28+4*sin(phase),23,3,5,'#101713');box(24+4*sin(phase),27,8,14,'#08100d')
  g.restore();haze(347,190,76,34,'#c1d9ae',.18)
  const top=u=>lid(u,true)*(1-blink)+blink*(cy+31)
  const bottom=u=>lid(u,false)*(1-blink)+blink*(cy+31)
  for(let side of [-1,1]){
   const curve=side<0?top:bottom
   g.beginPath();g.moveTo(0,side<0?0:H)
   for(let i=0;i<=W;i+=2)g.lineTo(i,curve(i))
   g.lineTo(W,side<0?0:H);g.closePath();g.save();g.clip()
   g.drawImage(cheek,0,0);g.restore()
   for(let k=0;k<12;k++){
    g.beginPath()
    for(let i=97;i<668;i+=4)g.lineTo(i,curve(i)-side*k*2)
    g.strokeStyle=k===0?'#140c09':'rgba(23,9,6,'+(.44*(1-k/12))+')';g.lineWidth=2.4;g.stroke()
   }
   for(let i=112;i<=649;i+=3){
    let y=curve(i),l=(8+5*sin(143*i))*(side<0?1:.5)
    line(i,y,i+sin(31*i)*6,y+side*l,'#1a0a08af',1)
    if(side===1&&sin(i*53)>.51)box(i,y-6,2,.9,'#f6deaf9a')
   }
  }
 })
 layer(()=>{
  for(let j of [0,1]){
   g.save();if(j){g.translate(W,H);g.rotate(PI)}
   metal(0,-14,768,151,'#2018055e')
   box(0,131,W,16,'#090b0c');line(0,147,W,147,'#8e7959',1)
   box(0,147,W,37,grad(0,147,0,184,'#0b0606ec','#13080700'))
   for(let x of [78,666]){pipe(x,-5,20,137);metal(x-12,63,45,78,'#281b135e')}
   for(let i=0;i<48;i++)box(110+11*i,116,1,5+(i%5===0?6:0),'#dfd7a081')
   g.restore()
  }
  label('OCULAR SEAL    /    02',138,91,'#c2b17fab',14)
  label('KEEP  CLOSED',509,363,'#c2b17f96',16)
  for(let x of [-83,659]){metal(x,0,190,432,'#110f12a7');pipe(x+41,0,19,H)}
 })
}
function pasture(){
 const hill=x=>215+18*sin(.009*x)+15*sin(x*.002+.2)
 const world=pixels(W,H,(x,y)=>{
  const d=y-hill(x),n=fb(x/102,y/66),m=fb(x/17,y/17)
  if(d<0){
   const air=sat(y/250),ridge=hill(x)-11+fb(x*.017,17)*37+4*m
   if(y>ridge){let c=82+24*n+20*m;return [c*.9,c,c*.76]}
   const c=98+77*air+110*n+24*m-24*sat(x/450)
   return [c*1.025+10,c*1.03+16,c*.85+21]
  }
  let scale=1+d*.072
  const seed=fb(x/scale,y*.6)
  let path=sat(1-abs(x-416+sin(y*.05)*15-d*.34)/(12+.35*d))
  let c=(80+43*m+38*seed+22*n+14*rnd())*(1-.42*sat(d/223))
  return [c*.89+path*26,c+path*15,c*.43+path*22]
 })
 const mess=[]
 layer(()=>{
  g.drawImage(world,0,0)
  for(let i=0;i<19;i++){
   let x=rnd()*768,y=hill(x)
   line(x,y,x-3,y-10-rnd()*9,'#3f4437',.7)
  }
  for(let j=0;j<12500;j++){
   const x=rnd()*768,y=hill(x)+rnd()*236,k=(y-191)*.053
   if(abs(x-411-.34*(y-221))<rnd()*(y-150)*.32)continue
   if(y>296&&j%5===0)mess.push([x,y,k,rnd()*T])
   const h=(.21+rnd())*k*2
   line(x,y,x-1-rnd()*k*.6,y-h,['#a6a04b9c','#0e211892','#283514ba','#a38d4991'][j%4],.42+rnd()*.9)
  }
  for(let j=0;j<7;j++){
   let x=158-j*30,y=236-j*3,h=144/(j*.6+1)
   line(x,y,x+5,y-h,'#302d21',5/(1+.5*j))
   line(x-9,y-h+5,x+16,y-h+5,'#2a2920',2)
   wire(x+4,y-h+6,x-26,y-144/(1.6+.6*j)+3,11,'#3a352a',.7)
  }
  wire(162,98,365,65,114,'#201f17',1.4)
  wire(161,102,362,67,110,'#353529',.7)
  poly('#0b130ba8',335,291,480,290,320,402,74,433)
  // Cast concrete foundation, exposed rebar, ragged remnants of the wall.
  for(let x=312;x<509;x++){
   let y=73+rnd()*11+Math.max(0,abs(x-408)-58)*5
   const c=61+floor(24*noise(x*.13,42)+rnd()*15)
   box(x,y,1.3,297-y,'rgb('+c+','+c+','+(c-11)+')')
   if(x%11===0)line(x,y,x+rnd()*11,y-19-rnd()*17,'#352e22',1)
  }
  metal(343,72,128,224,'#433e2242')
  for(let j=0;j<650;j++){
   let x=338+rnd()*135,y=70+rnd()*214
   box(x,y,1,1+rnd()*13,j%3?'#221c1366':'#a1926a4d')
  }
  box(354,87,106,204,'#141510')
  box(359,92,95,194,'#060b08')
  for(let i=0;i<9;i++){
   const d=.76**i,x=406-47*d,y=192-99*d
   line(x,y,406+47*d,y,'#637562',d*2)
   line(x,y,x,192+94*d,'#32493e',d*3)
   line(406+47*d,y,406+47*d,192+94*d,'#335645',d*2)
   box(406-11*d,y+8*d,21*d,2*d,'#cffabc')
  }
  poly('#4c6151',359,286,406,192,453,286)
  for(let i=0;i<13;i++){
   let d=1/(1+.3*i)
   line(406-47*d,192+94*d,406+47*d,192+94*d,'#1c2e2399')
  }
  box(342,286,135,9,'#7d785b');box(336,295,146,5,'#333325')
  label('12',398,84,'#e6dac2')
 })
 const door=bake(()=>{
  metal(0,0,98,195,'#6b270ed9')
  for(let i=0;i<530;i++)box(rnd()*98,rnd()*195,rnd()*4,rnd()*10,i%2?'#1d231e51':'#b57c5037')
  for(let j of [13,116]){box(9,j,80,68,'#2d1c14');box(11,j+2,77,65,'#6d3826');box(11,j+67,77,2,'#af7751')}
  box(80,91,9,23,'#231f16');box(68,95,17,3,'#c0945e')
  box(29,36,42,12,'#1a1411');box(30,38,40,1,'#c79a69')
 },98,195)
 move(()=>{
  const angle=.09+1.25*pow(wave(2,-.45),1.6),dx=sin(angle)*98
  const person=pow(wave(2,-.45),6),x=410+5*sin(phase*3),y=226+52*person
  const s=.24+.71*person
  haze(411,196,46,90,'#afd397',.21)
  g.save();g.translate(x,y);g.scale(s,s)
  oval(0,-119,10,16,'#050907')
  poly('#030605',-5,-109,-15,-103,-21,-53,-17,-50,-11,-83,-13,-45,-9,0,-4,0,0,-45,5,0,10,0,12,-75,18,-42,22,-47,15,-103,5,-109)
  g.restore()
  // Project the slab around the jamb, including its visible end grain and cast shadow.
  const end=359+98*cos(angle)/(1-dx/515),foot=286+dx*.33
  poly('#0c110ab5',359,288,end,foot,end-dx*1.9,foot+dx*.92,297,328)
  for(let u=0;u<98;u++){
   const d=sin(angle)*u,x=359+u*cos(angle)/(1-d/515),b=359+(u+1)*cos(angle)/(1-(d+sin(angle))/515)
   g.drawImage(door,u,0,1,195,x,92-d*.096,b-x+.68,195+d*.426)
  }
  poly('#281b13',end,92-dx*.096,end+dx*.065,94-dx*.096,end+dx*.065,foot-2,end,foot)
  line(end,92-dx*.096,end,foot,'#ac8154',1.2)
  for(let [x,y,k,p] of mess){
   let u=x-k*.58+sin(phase*5+x*.018+p*.35)*k*.45
   poly(p>3?'#0c190f':'#777732',x-1,y,u,y-k*2.4,x+1,y)
  }
 })
 layer(()=>{
  for(let j=0;j<750;j++){
   const x=300+rnd()*219,y=289+rnd()*30
   if(x>352&&x<457)continue
   line(x,y,x-6*rnd(),y-rnd()*26,j%3?'#25331a':'#a09b51')
  }
 })
}
function census(){
 // Reconstruct a face as a relief. A grazing light is computed from finite differences
 // on the nose, cheeks, sockets and lips before being sampled by the display.
 const gauss=(x,y)=>exp(-x*x-y*y)
 function relief(x,y){
  const u=abs(x),e=(u-.351)/.263,b=(y+.181)/.148
  return .47*sqrt(sat(1-x*x-y*y*.68))+.078*gauss(e,b+1.06)-.18*gauss(e,b)
   +.13*gauss(e*1.39,b*1.52)+.12*gauss((u-.45)/.3,(y-.1)/.23)
   +.22*gauss(x/.119,(y+.01)/.45)+.14*gauss(x/.144,(y-.186)/.122)
   -.1*gauss((u-.103)/.047,(y-.24)/.05)-.064*gauss((u-.24-y*.39)/.055,(y-.36)/.27)
   +.1*gauss(x/.27,(y-.89)/.16)
 }
 const X=152,Y=123,mask=new Float32Array(X*Y),fail=[]
 for(let j=0;j<Y;j++)for(let i=0;i<X;i++){
  const x=(i-78)/56,y=(j-61)/52,u=abs(x)
  const dx=(relief(x+.01,y)-relief(x-.01,y))*50,dy=(relief(x,y+.01)-relief(x,y-.01))*50
  const z=relief(x,y),shade=sat((.46-dy*.93+dx*.44)/sqrt(1+dx*dx+dy*dy))
  let b=(.06+shade)*sat((z-.073)*4)*sat(.68-x*.59)*1.63
  b*=1-.8*gauss((u-.35)/.26,(y+.18)/.15)
  b*=1-.98*gauss((u-.11)/.058,(y-.246)/.053)
  mask[j*X+i]=b*(.76+.45*rnd())
  if(rnd()<.012)fail.push(j*X+i)
 }
 layer(()=>{
  sky('#090f10','#202324','#07090c')
  for(let side of [0,1]){
   g.save();if(side){g.translate(W,0);g.scale(-1,1)}
   for(let j=0;j<7;j++){
    metal(-5,j*66-12,156,64,'#050b0cba')
    for(let k=0;k<12;k++){box(17+k*6,66*j+6,4,27,'#060708');box(18+k*6,66*j+6,1,26,'#50514b')}
    for(let k=0;k<4;k++)box(94+10*k,66*j+13,7,4,k===j%4?'#f9b556':'#50200f')
   }
   pipe(127,0,25,H);pipe(154,0,7,H);cable(-30,-44,145,116,6);g.restore()
  }
  metal(140,5,488,420,'#24222385')
  box(151,20,466,383,'#030608')
  label('ARRIVALS      /      LAST  KNOWN  IMAGE',172,418,'#ccb996',10)
 })
 const screen=surface();screen.width=X;screen.height=Y
 const ctx=screen.getContext('2d'),img=ctx.createImageData(X,Y)
 move(()=>{
  const gape=pow(wave(2,.5),4),p=img.data,blink=pow(wave(4),72)
  for(let j=0;j<Y;j++){
   const y=(j-61)/52,shift=sin(j*.15+phase*7)*.004+pow(wave(3+j%2,j*.13),43)*.029
   const scan=wave(5,j*.061)
   for(let i=0;i<X;i++){
    const at=j*X+i,x=(i-78)/56+shift,u=abs(x)
    let v=mask[at]
    const e=((u-.35)/.192)**2+((y+.18)/(.066-.06*blink))**2
    if(e<1)v=abs(u-.352-.04*sin(phase*2))<.072?.012:.76-.15*e
    const lip=(y-.531+1.04*x*x)/(.07+.154*gape)
    const m=lip*lip+(x/.411)**2
    if(m<1.3)v=.14+.23*sat(lip)
    if(m<1)v=lip<-.36+.27*(1-gape)&&u<.355&&frac(x*11)>.1?.58-.33*u:.004
    if(j%24===0||i%38===0)v*=.51
    const f=v*(.56+.55*scan)+.012*(1+sin(j*74+i*862+phase*7))
    p[at*4]=5+f*303;p[at*4+1]=9+f*222;p[at*4+2]=9+f*137;p[at*4+3]=255
   }
  }
  for(const n of fail)p[n*4]=p[n*4+1]=p[n*4+2]=5
  ctx.putImageData(img,0,0);g.imageSmoothingEnabled=false;g.drawImage(screen,156,26,456,369)
  haze(304,190,205,200,'#df7e3e',.09+.08*wave(5))
 })
 layer(()=>{
  for(let i=0;i<X;i++)box(155+3*i,26,1,369,'#03060a6b')
  for(let i=0;i<Y;i++)box(156,25+3*i,456,1,'#03060a95')
  for(let i=0;i<21;i++)line(173+rnd()*207,28,218+rnd()*136,381,'#bec9ae05')
  cable(37,299,191,423,7);cable(625,287,819,264,6)
 })
}

const frame=surface().getContext('2d')
function depthFrame(target,w,h,id,t){
 if(which!==id){
  which=id;rng=5321*id;planes=[]
  if([25,27,28,30].includes(id))for(let j=0;j<table.length;j++)table[j]=rnd()-.5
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

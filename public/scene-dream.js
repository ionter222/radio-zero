sceneFactories.set("dream", function(plates) {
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
const K='#080914',P='#ffedc2',B='#aeede1',red='#ff4531'
function txt(s,x,y,n,c=P){g.font='bold '+n+'px "Noto Sans CJK SC",sans-serif';g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y)}
function umbrella(x,y,r,color,tilt){
 g.save();g.translate(x,y);g.rotate(tilt)
 line(0,-r*.45,0,r*1.16,K,r*.063);arc(-r*.12,r*1.16,r*.12,r*.13,K,r*.06,0,PI)
 for(let j=0;j<8;j++){
 let u=-1+j/4;g.beginPath();g.moveTo(0,-r*.77);g.quadraticCurveTo(r*u,-r*.54,r*u,0);g.quadraticCurveTo(r*(u+.125),-r*.095,r*(u+.25),0);g.quadraticCurveTo(r*(u+.25),-r*.54,0,-r*.77)
 g.fillStyle=color;g.fill();g.fillStyle='rgba(19,3,27,'+(.07+abs(j-2)*.1)+')';g.fill()
 }
 line(0,-r*.87,0,-r*.75,K,1);g.restore()
}
function rain(n){let drops=Array.from({length:n},()=>[rnd(),rnd(),rnd()]);move(()=>{for(let [x,y,d]of drops){let u=x*W,v=frac(y+phase/T*(8+floor(d*14)))*460-25;line(u,v,u-d*4,v+18*d,'#d6fbff43',.3+d*.6)}})}
function sash(x,y,w,h,c){box(x-3,y-3,w+6,h+6,K);box(x,y,w,h,c);box(x+w*.5,y,2,h,K);box(x,y+h*.25,w,2,K);box(x-5,y+h,w+10,4,'#10111a')}
function landscape(y,c,k=1){for(let x=0;x<W;x++){let h=y+k*(60*fb(x/140,14)+12*fb(x/18,33));box(x,h,1,500,c)}}
function fog(c){let f=bake(()=>{g.drawImage(pixels(W,H,(x,y)=>[...c,Math.max(0,70+146*fb(x/172,y/51))]),0,0)});move(()=>g.drawImage(f,-65+61*sin(phase),-11+10*sin(2*phase),908,460))}
function seat(x,y,h,c){for(let j of [-1,1]){line(x+j*.22*h,y,x+j*.17*h,y-h,c,h*.043);line(x+j*.27*h,y-2,x+j*.21*h,y-.46*h,c,h*.04)}
 box(x-h*.195,y-h,h*.39,h*.24,c);box(x-h*.24,y-h*.51,h*.48,h*.08,c)}
function skyNoise(){for(let j=0;j<6;j++)clouds(138*j,120+rnd()*60,200,55,'#e4e1d6',45)}
function school(){
 layer(()=>{sky('#173348','#bad1b4','#4e6767');landscape(99,'#384e51');landscape(141,'#24353a')
 for(let x of [-80,503]){box(x,81,354,167,'#343739');for(let j=0;j<4;j++){
 for(let i=0;i<13;i++)sash(x+i*26,95+j*39,19,24,rnd()<.1?'#fdac69':'#10242b')
 box(x,88+j*39,356,4,'#69635a')}
 box(x-6,79,368,5,K)}
 box(0,240,W,200,grad(0,240,0,420,'#795649','#2c2c36'))
 for(let j=0;j<6;j++)arc(375,351,299+15*j,82+j*9,'#e6ccac76')
 box(383,44,2,208,K);poly('#8f2221',385,49,457,64,443,91,385,80)
 for(let j=0;j<6;j++)for(let i=-8;i<=8;i++){if(abs(i)<2)continue;let x=382+i*(23+j*4),y=268+j*21,r=9+j*1.25
 oval(x,y,r,2+j*.4,'#140f1977');umbrella(x,y-1.58*r,r,'#c83439',rnd()*.23-.11)}
 })
 move(()=>{let u=wave(1,-1.46),y=318-114*u;umbrella(382+5*sin(phase*4),y,26,P,.14*sin(phase*4));haze(382,y-9,34,28,P,.38)
 for(let j=0;j<6;j++){let f=frac(j/6+phase*6/T);arc(383,349,35*f,8*f,'rgba(255,222,200,'+(.55-.55*f)+')',.7)}})
 rain(650);layer(()=>{for(let x of [0,660]){box(x,0,82,H,'#080f16');pipe(x+80,0,10,H)}box(0,394,W,38,K);box(0,394,W,6,'#667074')})
}
function recursive(){
 const room=bake(()=>{sky('#63513e','#aa8053','#201513')
 for(let x=0;x<W;x+=31)for(let y=0;y<316;y+=26){wire(x,y,x+30,y,19,'#3a251767',1.8);oval(x+15,y+13,4,7,'#65423d86')}
 box(0,315,W,117,'#241414');floorGrid(304,375,'#a97a4e56')
 sash(46,43,137,196,'#e89c63');for(let j=0;j<17;j++)box(37,43+j*11,153,5,'#30221a')
 for(let j=0;j<12;j++)poly('#fbcc7c14',50,80+j*11,182,80+j*11,560,410+j*11,145,410+j*11)
 seat(592,369,172,'#211315');seat(590,367,172,'#3b2316')
 box(249,111,267,198,K);metal(252,113,261,187,'#401e0ba1');box(267,130,196,145,K)
 for(let j=0;j<2;j++){oval(488,153+j*39,13,13,K);arc(488,153+j*39,11,11,'#b69566')}
 for(let j=0;j<12;j++)box(471,220+j*5,34,2,K)
 box(273,303,219,63,'#301e19');line(366,112,312,35,K,2);line(366,112,427,29,K,2)
 arc(584,78,38,38,K,6);line(584,78,584,47,K,2);line(584,78,604,75,K,2)})
 move(()=>{for(let i=0;i<4;i++){
 g.drawImage(room,0,0)
 if(i){let n=1+floor(wave(1,-1.52)*12)
 for(let j=0;j<n;j++){let x=73+j*54;seat(x,391+8*sin(j),134+9*cos(j),K);box(x-23,263+8*sin(j)-9*cos(j),46,6,'#c77e42')}
 g.globalCompositeOperation='screen';box(0,0,W,H,'#44788e6b');g.globalCompositeOperation='source-over'
 }else{
 for(let j=0;j<6;j++){box(295+j*30,318,25,5,'#b0815d');line(295+j*30,323,320+j*30,323,K)}
 wire(248,249,79,341,99,K,3);box(60,339,21,9,K);line(61,343,50,343,K,2);line(61,347,50,347,K,2)}
 haze(360,200,260,190,B,.18+.12*wave(19));g.translate(271,133);g.scale(188/W,139/H)}})
 dust(85,P)
}
function desktop(){
 layer(()=>{sky('#0032a2','#49beff','#e5ffed');skyNoise()
 for(let x=0;x<W;x++){let y=254+38*sin(x/152)+9*fb(x/36,4)
 box(x,y,1,230,grad(0,y,0,425,'#beea2e','#467513','#203b0a'));for(let i=0;i<55;i++)box(x,y+165*rnd(),1,2,'#12230829')}
 for(let j=0;j<4;j++){let y=31+j*73;box(39,y,32,23,'#473c19');box(36,y-3,30,22,'#ffca56');box(36,y-8,14,6,'#ffed8e');txt(['家','家 (2)','家 (3)','回收站'][j],52,y+36,12,'white')}
 box(0,406,W,26,'#bbbcb9');txt('开始',38,425,14,K);txt('23:59',704,425,14,K)})
 move(()=>{let n=1+floor(9*wave(1,-1.55));for(let j=0;j<n;j++){let x=201+16*j,y=97+j*12
 box(x+3,y+4,275,115,K);box(x,y,275,115,'#cecfce');box(x+3,y+3,269,19,'#112881');txt('连接错误',x+45,y+17,12,'#ffffff');txt('另一位用户正在使用你的家。',x+133,y+59,14,K);box(x+94,y+77,87,26,K);box(x+93,y+76,86,25,'#dfdfda');txt('等他离开',x+136,y+94,12,K)}
 let x=447+32*sin(phase*2),y=270+8*sin(phase*4);poly(K,x,y,x+2,y+31,x+10,y+22,x+24,y+21);poly('#fff',x+2,y+4,x+4,y+26,x+9,y+20,x+20,y+19)})
}
function deep(){
 layer(()=>{sky('#07111b','#18767b','#041720')
 for(let j=0;j<24;j++){let x=32*j;box(x,0,1,H,'#07161abc');box(0,j*24,W,1,'#08161993')}
 for(let i=-1;i<9;i++){let x=i*100+12;sash(x,144,72,89,grad(0,150,0,232,'#3d211e','#ffb666'));for(let j=0;j<25;j++)box(x+3*j,144,1,89,'#5e1f1f61');let u=x+53;line(u,144,u,171,K);poly('#fce186',u-5,168,u+5,168,u+12,178,u-12,178);haze(u,179,25,27,'#ffcb63',.77)
 box(x+4,212,29,16,'#2b191e');box(x+9,206,20,7,'#905239');box(x+12,201,4,8,K);box(x+17,192,5,16,K);box(x+36,143,3,91,K)}
 box(0,0,W,77,'#0c131d');for(let j=0;j<8;j++){box(j*104,43,73,4,B);haze(j*104+36,47,71,36,B,.43)}
 for(let i=0;i<2;i++){let x=535+62*i;pipe(x,101,9,320);arc(x+22,103,18,29,B,6,PI,T)}
 for(let i=0;i<13;i++)box(540,121+22*i,61,6,'#adbcb4');txt('深 水 区    6.0 m',294,111,16,B)
 box(0,316,W,116,K)})
 move(()=>{for(let j=0;j<8;j++){let x=j*100+12,y=227-77*wave(1,-1.59+j*.28)
 for(let i=0;i<72;i++){let v=y+1.6*sin(i*.17+phase*7+j);box(x+i,v,1,233-v,'#003b49de');box(x+i,v,1,1,'#9df9fcbb')}
 for(let i=0;i<14;i++){let a=frac(i*.71+phase*4/T);oval(x+5+61*frac(i*.39),231-a*(229-y),.8,.9,B)}
 box(x+35,145,3,89,K)
 }})
 reflect(317,.85)
}

function woods(){
 layer(()=>{sky('#200d24','#fe9164','#562142');haze(296,210,217,200,'#ffdb98')
 for(let j=0;j<5;j++){for(let i=0;i<105;i++){let x=rnd()*W,y=288+j*24,w=(1+j)*rnd()*2+1,c=['#9d4945','#773840','#582935','#35182c','#160e1c'][j];if(abs(x-312)<37+j*20)continue
 line(x,y,x+w*2,-35,c,w);for(let k=0;k<11;k++){let l=rnd()*260;line(x+w,l,x+w*(rnd()*15-7),l-53,c,w*.18)}}
 landscape(297+25*j,['#87433b','#683039','#592439','#301427','#120e19'][j],.4)}
 for(let j=0;j<4300;j++)box(rnd()*768,315+rnd()*117,1+rnd()*4,1,'#f4924533')})
 const trees=[[124,202,39],[203,166,27],[466,216,39],[585,89,55],[664,246,44],[45,133,38]]
 layer(()=>{for(let [x,y,r] of trees){for(let i=-r;i<r;i++){let a=.5+i/(2*r);let col='rgb('+(18+47*a)+',13,'+(24+15*a)+')'
 if(x>340)col='rgb('+(65-47*a)+',13,'+(39-15*a)+')'
 for(let j=0;j<432;j+=4){let d=fb(i/7,j/97);box(x+i+5*noise(j/90,x)+d*4,j,2,5,col);box(x+i,j,1,4,d>0?'#ffab6815':'#0a010f75')}}
 for(let j=0;j<23;j++){let v=r*(.38+.034*j);arc(x,y,v*.85,v*1.6,j%2?'#1107139a':'#ef907128',1,0,T,.04*sin(j))}
 }})
 move(()=>{for(let [x,y,r]of trees){let a=wave(1,-1.61+x*.001),w=r*.7,h=w*.62*sat((a-.13)*2.6)
 g.save();g.translate(x,y);g.beginPath();g.moveTo(-w,0);g.quadraticCurveTo(-3,-2*h,w,0);g.quadraticCurveTo(3,2*h,-w,0);g.fillStyle=grad(0,-h-.1,0,h+.1,'#2b0c13','#dc8e48','#8e3932');g.fill();g.strokeStyle=K;g.lineWidth=2;g.stroke();g.clip()
 let u=w*.38*sin(phase*2+x*.005);oval(u,0,w*.43,w*.59,'#42101b');for(let z=0;z<50;z++){let a=z*6.28/50;line(u+w*.21*cos(a),w*.31*sin(a),u+w*.4*cos(a),w*.56*sin(a),'#e887394a',.7)};oval(u,0,w*.24,w*.52,K);oval(u-2,-4,2,2,P);g.restore()}})
 mist(298,'#ff9454');dust(123,'#ffa75b')
}
function chart(){
 layer(()=>{sky('#242c2b','#070e16');metal(205,-34,358,498,'#101c1ec0');box(220,0,328,H,'#e7e5bd')
 for(let j=0;j<8;j++){txt('0.'+(j+1),238,49+j*46,9,K);box(524,45+j*46,16,2,red)}
 haze(384,205,352,393,'#fff7ca',.23)
 txt('请  遮  住  左  眼',385,398,12,K)})
 const order=Array.from({length:35},()=>floor(rnd()*4))
 move(()=>{let a=wave(1,-1.43)
 for(let j=0;j<7;j++)for(let i=-2;i<=2;i++){
 if(j<3&&abs(i)>1)continue
 let x=384+i*(j<3?80:52),y=[53,132,203,258,299,331,355][j],n=[59,50,41,31,23,17,12][j]
 let q=sat(2.45*a-(6-j)*.185)
 g.save();g.translate(x,y)
 if(q<.95){g.rotate(PI*.5*order[5*j+i+2]+q*PI);for(let k=0;k<3;k++)box(-n/2,n*(k*.4-.5),n,n*.2,K);box(-n/2,-n/2,n*.2,n,K)}
 else txt(['看这里','再靠近','停一下','你能看见我','我也看见你','请遮住左眼','换我读给你'][j][i+(j<3?1:2)],0,n*.39,n,K)
 g.restore()}
 for(let j of [-1,1]){let y=210+j*(229-227*wave(2,-1.55)**24);oval(384,y+j*464,1600,464,'#060509')}})
}

function flats(){
 layer(()=>{sky('#25181c','#070912');for(let i=0;i<11;i++)for(let j=0;j<5;j++){
 let x=i*66+20,y=j*72+28;g.save();g.translate(x,y);g.scale(.64,.75);x=y=0;metal(x,y,101,93,'#4e302d44');sash(x+12,y+13,75,62,grad(x,y,x,y+74,'#150e18','#46262a'))
 for(let a=0;a<5;a++)line(x+13+a*17,y+59,x+13+a*17,y+82,K,2);box(x+7,y+59,84,3,K);g.restore()
 }})
 const mask=['01001110111','11000010001','01000110111','01000010100','11101110111']
 move(()=>{for(let i=0;i<11;i++)for(let j=0;j<5;j++){
 let x=i*66+27,y=j*72+38,q=wave(1,-1.63),k=i+11*j;g.save();g.translate(x,y);g.scale(.64,.75);x=y=0
 g.globalAlpha=sat((q*6-2.5*frac(k*.63)-.15)*4)*(1-sat((q-.55)*5)*+(mask[j][i]!=='1'))
 box(x,y,75,62,grad(x,y,x,y+62,'#fe7930','#ffde95','#904431'))
 let u=x+13+k%5*11;line(u,y,u,y+24,K);poly(K,u-3,y+22,u+3,y+22,u+8,y+27,u-8,y+27)
 for(let a=0;a<4;a++)box(x+4+a*6,y,5,62,'#5a0e1988')
 box(x+36,y,3,62,K);box(x,y+12,75,2,K);box(x,y+46,75,3,K)
 for(let a=0;a<7;a++)line(x+3+a*11,y+46,x+3+a*11,y+62,K,1)
 haze(x+38,y+20,89,66,'#ff8c43',.34);g.restore()
 }})
 layer(()=>{cable(0,26,811,93,4);cable(-45,201,850,140,6);pipe(612,0,14,H)})
}
function negative(){
 layer(()=>{sky('#210713','#8f1e1a','#13050b');haze(275,61,303,237,'#fa2112');box(0,360,W,74,'#15080d')
 for(let i=0;i<9;i++){box(i*91,351,78,22,K);box(i*91,353,71,4,'#97221e')}
 for(let j=0;j<6;j++){line(0,40+j*10,W,100-j*14,'#200812',2)}
 })
 let cards=[]
 for(let j=0;j<5;j++)cards.push(bake(()=>{
 box(0,0,154,182,'#f5cba3');box(6,6,142,149,grad(0,0,0,170,'#ad8167','#e9d1a8','#542b24'))
 for(let i=0;i<33;i++){let x=rnd()*145;box(6+x*.91,62+rnd()*46,3,45,'#2b161939')}
 for(let i=-1;i<=1;i++){
 let x=76+i*43,y=98+sin(i*7+j)*7,c='#351c19'
 oval(x,153,26,30,c);box(x-6,y+9,12,24,'#91644b')
 poly('#ba8c75',x-11,y+24,x,y+36,x+11,y+24,x,y+51)
 oval(x,y-5,18,25,'#251915');oval(x,y+2,14,21,grad(x-16,0,x+13,0,'#694635','#dea97b','#a07559','#513022'))
 for(let z of [-1,1]){oval(x+z*6,y,5,3,'#513026');line(x+z*3,y-4,x+z*10,y-6,c,1.6);oval(x+z*6,y,2,1,'#cba88c');box(x+z*6,y,1,2,K);oval(x+z*14,y+3,2,5,'#946149')}
 poly('#6a3c2a',x-1,y,x-4,y+9,x+2,y+8);wire(x-5,y+13,x+5,y+13,1,K,1.5)
 for(let u=-15;u<16;u++)line(x+u,y-15,x+u+3,y-13+cos(u/5+j)*3+rnd()*4,c,1.7)
 }
  for(let y=0;y<146;y+=3)box(6,6+y,142,1,'#50191b37')
 txt('19  /  08  /  0'+(j+1),76,172,10,K)
 },154,182))
 move(()=>{for(let j=0;j<5;j++){g.save();g.translate(40+172*j,70+14*j);g.rotate(.07*sin(phase*3+j)+.072);g.drawImage(cards[j],-77,0);box(-6,-20,12,33,'#452118')
 for(let i=-1;i<=1;i++){let q=sat(8*wave(1,-1.48)-j*1.12-i*.16-.47);for(let l=0;l<27;l++){let x=i*43,y=78+1.45*l+7*sin(i*7+j);line(x-16+4*cos(l*7),y,x-16+q*(29+8*sin(l*17+j)),y+6*sin(l*4),'#150908ed',2.6)}}
 g.restore()}
 box(0,0,W,H,'rgba(116,0,0,'+(.36+.35*wave(4))+')');haze(275,65,307,68,red,.31)})
 dust(120,'#ff807a')
}
function bars(){
 layer(()=>{sky('#090812','#101010');let a=['#c5c5c3','#c4c112','#28beb4','#0ab741','#aa169d','#c32426','#0e1aad']
 for(let j=0;j<7;j++){box(58+j*93,34,94,251,a[j]);box(58+j*93,286,94,26,j%2?K:a[6-j])}
 box(58,313,142,76,'#122344');box(199,313,142,76,'#fff');box(341,313,142,76,'#3a1655')
 box(225,55,318,42,K);txt('请 在 听 到 提 示 音 后 离 开',384,84,19)
 for(let j=0;j<200;j++)box(0,rnd()*H,W,1,'#eeffff15')})
 const thumb=bake(()=>{for(let j=0;j<46;j++){
 g.beginPath()
 for(let i=0;i<360;i++){let a=i*T/360,r=1+j*1.94+a*.26,x=cos(a)*r,y=sin(a)*r*1.16;let u=x+7*sin(y*.04+x*.012)+y*.11,v=y+5*cos(x*.056)-6*sin(y*.024)+3*fb(x/14,y/30)
 g.lineTo(385+u*.81,199+v*.94)}
 g.strokeStyle=j%4?'#10101a':'#18101bd4';g.lineWidth=1.06;g.stroke()
 }})
 move(()=>{let r=wave(1,-1.5);g.save();g.beginPath();g.rect(180,101,413,194*r);g.clip();g.drawImage(thumb,0,0);g.restore()
 box(191,101+194*r,390,1,P);haze(385,101+194*r,246,17,'#fcffdc',.86)

 box(0,460*frac(phase/T*4)-35,W,26,'#ffffff11');txt('●  LIVE     '+String(1+floor(111*wave(1,-1.26))).padStart(3,'0'),570,365,20,'#fff')})
}
function telephone(){
 layer(()=>{sky('#1a1040','#cb5292','#ffac51');stars(225)
 for(let j=0;j<9;j++){let y=40+rnd()*180;box(rnd()*W,y,262,rnd()*4,'#ffb48e72')}
 landscape(247,'#773853');box(0,270,W,170,'#391937')
 for(let j=0;j<1300;j++)box(rnd()*W,270+rnd()*170,rnd()*53,1,'#da687020')
 for(let side of [-1,1]){let old;for(let j=15;j>0;j--){let h=284/j,x=384+side*h*1.15,y=274+h*.35
 box(x-h*.016,y-h,h*.032,h,K);box(x-h*.136,y-h*.9,h*.27,h*.035,K)
 if(old)for(let i=-1;i<=1;i++)wire(x+h*.124*i,y-h*.89,old[0]+old[1]*.124*i,274-old[1]*.54,h*.31,K,h*.005)
 old=[x,h]}}
 })
 move(()=>{for(let i=0;i<540;i++){let x=i+114,v=(.5+.5*sin(phase*4))**3,y=174+116*(.18+v)*sin(i*.067+phase*9)*cos(i*.24-6*phase)*exp(-(((i-270)/118)**2));line(x,174,x,y,P,.65);box(x,y,1,2,'#fff')};haze(384,174,271,80,'#ff7673',.34)})
 reflect(310,.5)
 layer(()=>{pipe(89,71,12,310);box(71,67,52,82,K);for(let j=0;j<6;j++)box(79,79+5*j,35,2,'#625664')
 wire(90,112,151,190,87,K,3);line(150,177,147,217,K,8);for(let y of [177,217])oval(145,y,10,7,K)})
}
function elevator(){
 const levels=bake(()=>{for(let i=0;i<3;i++){let y=i*144;box(0,y,W,144,grad(0,y,0,y+144,'#281d14','#e1ad56','#4f2e1d'))
 for(let x=0;x<W;x+=27)box(x,y,1,144,'#10090f59');box(0,y+92,W,24,'#462622');box(0,y+116,W,28,K)
 txt('1 2 F',384,y+76,46,'#37181d');box(329,y+12,111,5,P);haze(384,y+17,132,83,P,.53)
 for(let x of [240,523]){box(x-35,y+10,69,106,'#251612');box(x-28,y+16,55,99,'#614329');box(x-21,y+24,42,29,'#34211d');box(x-16,y+33,32,11,K);txt(x===240?'1201':'1202',x,y+41,8,P);oval(x+18,y+70,3,3,goldLift());box(x-26,y+111,52,3,i===2?'#fffbb1':K)}
 function goldLift(){return '#9c895e'}
 }})
 move(()=>{let u=432*frac(phase/T*4);g.drawImage(levels,0,-u);g.drawImage(levels,0,432-u)})
 layer(()=>{for(let x of [0,614])metal(x,0,154,H,'#170d0c8b')
 for(let x=-500;x<1300;x+=89){line(x,-5,x+230,445,K,9);line(x,446,x+230,-6,K,8);line(x,-5,x+230,445,'#875838',1)}
 metal(0,0,768,51,'#211f1188');metal(0,351,768,81,'#1919147a');box(328,4,112,40,K);txt('▼  12',384,34,27,red);pipe(140,0,24,H);pipe(602,0,24,H)})
}
function stage(){
 layer(()=>{sky('#130914','#351528','#160e14');for(let i=0;i<7;i++){arc(384,120,160+i*49,88+i*34,'#895138',2,0,PI);arc(384,120,160+i*49,94+i*34,'#130f12',9,0,PI)}
 for(let j=0;j<6;j++){for(let i=-12;i<=12;i++){let x=384+i*(25+j*5),y=153+29*j+(i*i)*.28;oval(x,y,12+j*2,19,'#6c111e');oval(x,y+3,11+j*2,17,'#2a0d18');oval(x,y-8,7+j,10+j,K);if(i!==0){box(x-4,y-9,2,2,'#dfba93');box(x+3,y-9,2,2,'#dfba93')}}}
 box(0,334,W,100,'#42231e');floorGrid(314,384,'#12080a');oval(384,384,163,44,'#d9995857');line(384,376,384,195,K,5);oval(384,197,11,18,ink());for(let j=-3;j<=3;j++)box(375,196+j*3,18,1,'#897762');wire(384,376,694,390,61,K,3)})
 function ink(){return '#120a0d'}
 let curtain=bake(()=>{for(let x=0;x<430;x++){let h=394+11*cos(x*.064);box(x,0,1,h,'rgb('+(64+31*sin(x*.18)+22*sin(x*.32))+',9,23)');box(x,h-12,1,3,'#cd9149')}})
 move(()=>{let w=396-302*wave(1,-1.57);for(let s of [1,-1]){g.save();if(s<0){g.translate(W,0);g.scale(-1,1)}g.drawImage(curtain,0,0,w,H);g.restore()}})
}
function shaft(){
 layer(()=>{sky('#191611','#c6b793','#311c1a')
 for(let i=0;i<780;i++){let x=rnd()*W;box(x,0,2,rnd()*H,'#513c251a')}
 for(let i=0;i<17;i++){let x=i*57-60;line(x,0,391,186,'#361d1866');line(x,H,391,186,'#361d1866')}
 for(let j=0;j<13;j++){let w=327*.79**j,h=w*.85
 g.save();g.translate(387,198);g.rotate(.29+j*PI/2)
 for(let i=0;i<22;i++){let x=-w+i*w/11,y=-h+i*h/56;box(x,y,w/11+1,h*.47,'#4f473c');box(x,y,w/11+1,h*.06,'#e1cdaa');line(x,y,x,y-h*.25,K,1)}
 line(-w,-h*1.25,w,-h*.86,K,2)
 box(-w*.7,-h*.55,1.4*w,1.1*h,'#100e13')
 g.restore()}})
 move(()=>{for(let j=0;j<27;j++){let x=383+12*cos(j);wire(x,205,303+10*j,-10,53*sin(j+phase*3),K,1.4)}
 let y=197+91*wave(1);line(388,0,388,y,K,2);oval(388,y,6,9,P);haze(388,y,126,145,'#ffdd97',.31+.43*wave(7))})
 dust(120,P)
}
function zebra(){
 layer(()=>{sky('#070d19','#44535d','#0e1216');for(let i=0;i<41;i++){let x=rnd()*768,y=55+rnd()*132;box(x,y,42,238,'#161820');for(let j=0;j<25;j++)box(x+6+7*(j%4),y+15+14*floor(j/4),5,6,rnd()<.17?'#cd6445':'#070e18')}
 box(0,242,W,192,grad(0,242,0,432,'#3e464c','#10121f'))
 for(let i=-5;i<6;i++)poly('#b7bfb887',379+i*32,247,397+i*32,247,422+i*95,432,366+i*95,432)
 for(let x of [97,658]){pipe(x,0,9,252);box(x-25,76,57,108,K);oval(x+4,104,19,19,'#c92318');oval(x+4,156,19,19,'#0c291b');haze(x,102,84,84,red,.67)}})
 mist(247,'#d9864c')
 layer(()=>{for(let i=0;i<1500;i++){let x=rnd()*768,y=246+185*rnd();box(x,y,1+rnd()*12,1,'#04151c43')}
 for(let j=0;j<9;j++){let x=130+63*j;line(x,203,x,242,K,4);lamp(x,204,P,18)}
 for(let i=0;i<2;i++)wire(0,82+i*4,768,19+i*7,70,K,1)})
 move(()=>{let u=wave(1,-1.59)
 for(let j=0;j<13;j++){let r=j/12,x=391+(j%2?-1:1)*(4+12*r),y=250+r*r*158,s=.22+r*r*1.26
 g.save();g.translate(x,y);g.rotate(j%2?.11:-.11);g.scale(s*1.2,s*.72)
 g.globalAlpha=sat((u-.82*r)*16);oval(0,-6,7,11,'#160a13');oval(0,8,6,5,'#120a14')
 for(let k=-3;k<=3;k++)line(-5,-5+2*k,5,-3+2*k,'#81796e66',.8)
 g.restore()}
 for(let x of [101,662]){haze(x,101,133,127,red,.4*wave(5));txt(String(9-floor(8*u)),x,111,20,P);for(let j=0;j<25;j++)box(x+sin(j*17)*j,257+j*6,j+1,2,'#ff382025')}
 })
 rain(411)
}
function cord(){
 layer(()=>{sky('#090b24','#6863a3','#ef9a94','#080e1b');stars(530)
 haze(463,157,202,191,'#ff9c99');oval(463,157,111,111,'#ffeecc')
 g.save();g.beginPath();g.arc(463,157,111,0,T);g.clip()
 for(let j=0;j<137;j++)clouds(350+rnd()*227,48+rnd()*224,75,10,'#b45c68',6)
 g.restore();landscape(282,'#48304a',.28);box(0,289,W,145,'#19162c')})
 layer(()=>{for(let j=0;j<65;j++){let x=385+rnd()*155;let y=157+sqrt(111**2-(x-463)**2)-rnd()*14;line(x,y,x,y+15*rnd(),'#35152a',1.7)}
for(let j=0;j<11;j++){let x=398+13*j,y=157+sqrt(111**2-(x-463)**2);box(x-4,y-9,8,16,K);box(x-7,y-7,14,2,K);line(x,y-4,x+6,y-4,red)}})
move(()=>{for(let j=0;j<11;j++){let x=398+13*j,y=157+sqrt(111**2-(x-463)**2);let d=18+4*sin(j*5)+13*sin(phase*2+j*.08)
 wire(278,259,x,y+3,d,K,j%3===0?2.2:.9);wire(278,258,x,y+2,d,'#ffbd9185',.5)
 let u=frac(phase/T*3+j*.22);if(j%3===0)lamp(278+(x-278)*u,259+(y-256)*u+2*(1-u)*u*d,'#ff573d',7)}
 haze(462,246,95,38,red,.45*wave(3))})
  reflect(289,.78);mist(285,'#d57988')
 layer(()=>{poly(K,94,300,336,300,297,322,119,316);box(143,283,66,18,K);box(155,271,45,13,K);box(167,236,2,48,K);cable(114,272,169,239,2);line(278,302,278,255,K,4);line(278,256,303,300,K,3);wire(202,279,278,258,22,K,2);lamp(164,277,P)})
}
function inside(){
 layer(()=>{sky('#0a111b','#785134','#170f14');sash(130,-45,489,336,grad(0,0,0,242,'#253754','#daa580'));landscape(153,'#1c1d28',.65)
 for(let x of [175,463,560]){line(x,44,x,181,K,3);for(let i=0;i<6;i++)line(x-18,46+8*i,x+18,46+8*i,K,1)}
 cable(0,0,647,44,3);box(0,336,W,96,'#241312')
 metal(101,96,563,273,'#3e180aab');box(121,114,520,231,K);box(132,124,500,209,'#342421')
 for(let x of [165,603]){joint(x,293)}
 function joint(x,y){oval(x,y,25,25,'#0b090b');arc(x,y,22,22,'#91694f',3);line(x,y,x+15,y-16,'#ffbe60',2)}
 for(let j=0;j<6;j++)box(150,147+j*16,469,7,'#110d0f')
 box(227,262,315,54,'#f59b42');for(let j=0;j<96;j++)box(231+j*3.2,266,1,j%6?7:15,K)
 txt('88     92     96    100    104    108',385,302,15,K)
 for(let x of [211,551])pipe(x,128,9,199)
 })
 move(()=>{let u=wave(1,-1.5)
 box(233+u*298,257,3,64,red);haze(387,292,205,69,'#ff8117',.53)
 for(let j=0;j<30;j++){let x=230+10*j,h=3+u*35*(.6+.4*cos(j*.55+phase*6));box(x,189-h,4,h*2,'#fb7c25')}
 haze(385,188,142,71,red,u*.46)
 g.globalAlpha=sat((u-.42)*3);txt('我 这 边 也 有 一 台',384,238,17,P)})
 layer(()=>{for(let j=0;j<122;j++)box(222+2.67*j,134,1,114,'#040c1252');cable(-60,210,114,378,7);cable(646,376,822,114,6)})
 dust(55,P)
}
// D — graveyard shift
function balcony(){
 layer(()=>{sky('#130e22','#733745','#ff9970','#dd6261');stars(484)
 for(let j=0;j<4;j++)for(let i=0;i<46;i++){let x=i*18,y=220+j*46-rnd()*74;box(x,y,24,270,['#9e5053','#6d3846','#382238','#181421'][j]);line(x+6,y,x+6,y-20*rnd(),K)
 for(let a=0;a<19;a++)box(x+3+a%4*5,y+6+floor(a/4)*8,3,4,rnd()>.72?'#ffbb6977':'#0d0d2644')}
 for(let x of [87,510,673]){let y=139+x%53;line(x,y-110,x,y+152,K,2);for(let j=0;j<15;j++)line(x-31+j*4,y-47-j,x+31-j*4,y-46-j,K)}
 })
 move(()=>{for(let j=0;j<8;j++){let x=130+j*70,y=199-115*wave(1,j*.32)
 g.save();g.translate(x,y);g.rotate(.08*cos(phase*3+j));box(-24,-38,48,73,K);box(-20,-34,40,63,'#e2ad8580')
 for(let k=0;k<9;k++)box(-20,-32+k*7,40,3,'#3b1628');if(j===4){box(-19,-33,38,60,P);haze(0,0,74,90,'#ffac52',.72);seat(0,26,48,K)}g.restore()}})
 layer(()=>{for(let x=44;x<W;x+=26)box(x,254,4,184,K);box(0,249,W,8,K);box(0,246,W,3,'#ba7762')
 for(let x of [0,640]){box(x,0,128,H,'#0e101dee');for(let i=0;i<36;i++)wire(x+93+i,0,x+87+i,432,-11,'#342133',1)}
 box(0,388,W,44,'#070c16');cable(-50,-10,765,20,3)})
}
function till(){
 layer(()=>{sky('#070e18','#012630','#07151a');floorGrid(298,360,'#8dbba129')
 for(let j=0;j<42;j++)pipe(20*j,0,8,342)
 metal(233,21,295,337,'#af3015ac');box(247,38,265,169,K)
 for(let j=0;j<3;j++){let y=46+j*55;box(250,y,259,38,grad(0,y,0,y+38,'#d8ffcf','#529fa3'))
 for(let i=0;i<10;i++){let x=263+i*25;box(x-9,y+2,18,35,grad(x-9,0,x+8,0,K,'#65767e',K));oval(x,y+4,8,2,P);box(x-7,y+13,14,9,['#ef6854','#f2c947','#e8f7d9'][i%3]);txt(String((i+j*10+1)%24).padStart(2,'0'),x,y+21,8,K);lamp(x,y+44,i===4?red:B,7)}}
 box(390,220,110,38,K);metal(263,219,91,34,'#0008');box(279,230,55,4,K);box(268,276,223,63,K);txt('24 H   /   NIGHT SERVICE',379,34,10)
 box(0,359,W,76,K);haze(393,118,217,153,B,.16)})
 move(()=>{let u=wave(2,-1.5);txt(u>.54?'− 01:00':'00:00',443,245,19,red)
 g.save();g.beginPath();g.rect(268,276,222,62);g.clip();let y=226+74*u;box(315,y,127,62,'#20202a');box(320,y+3,117,15,P);txt('03 : 00  —  04 : 00',378,y+14,10,K);for(let x of [339,417])arc(x,y+37,13,13,'#747372',5);g.restore();haze(378,302,120,38,red,u*.38)})
 reflect(360,.58);rain(233)
}
function sleeper(){
 layer(()=>{sky('#0b1926','#155165','#f9ad89','#211836');stars(460);oval(489,133,63,63,'#ffe5ba');landscape(225,'#22334b');box(0,237,W,200,'#111931')})
 reflect(237,.81)
 move(()=>{for(let j=0;j<10;j++){let x=950*frac(j/10-phase*4/T)-72;line(x,105,x,235,K,4);line(x-17,144,x+17,144,K,3);wire(x,144,x+95,144,22,K)}})
 layer(()=>{for(let i=0;i<4;i++)metal(-33+i*264,0,48,315,'#0c202ad1');metal(0,-10,W,95,'#2f322c93');metal(0,279,W,166,'#231c1a85')
 for(let i=0;i<14;i++){let x=i*59;box(x,298,57,85,grad(x,298,x,380,'#652731','#320f1c','#993c40','#48131e'));box(x,382,57,5,K)}
 pipe(109,0,7,432);pipe(651,0,7,432);box(283,24,202,41,K);txt('终 点  ·  本 站',384,52,20,'#ffbe58')})
 move(()=>{for(let i=0;i<10;i++){let x=50+i*74,u=x+16*sin(phase*4+i*.26);line(x,74,u,122,P,3);arc(u,133,12,12,P,4)}})
}
function tide(){
 layer(()=>{sky('#0b0821','#5c4079','#df798e','#0b1639');stars(900);landscape(183,'#271c39',.37);box(0,190,W,242,'#1d1630')
 for(let j=0;j<2900;j++)box(rnd()*W,191+rnd()*240,rnd()*19,1,'#ce95b516')
 for(let j=0;j<11;j++){let x=j*76+11,y=178+18*cos(j*4);line(x,y-53,x,y+16,K,2);arc(x,y-63,13,13,'#ee929f',2);for(let k=0;k<8;k++)line(x+13*cos(k*PI/4),y-63+13*sin(k*PI/4),x,y-63,'#a75381')}
 })
 mist(170,'#d0779c')
 move(()=>{for(let j=0;j<11;j++){let x=j*76+11,y=178+18*cos(j*4);haze(x,y-63,37,38,'#ffa853',wave(3,j)**5)}})
 reflect(194,.42)
 layer(()=>{for(let j=0;j<54;j++){let t=j/53,d=t**3,y=195+224*d,w=10+174*d
 box(384-w,y,w*2,1+14*t*t,grad(384-w,0,384+w,0,K,'#986664','#2b1527'));line(384-w,y,384+w,y,K,1)
 if(j%4===0)for(let s of [-1,1]){let x=384+s*w;box(x,y-8-64*d,3+7*d,13+76*d,K);lamp(x,y-8-64*d,P,7+12*d)}}})
 move(()=>{let u=wave(1);for(let j=0;j<32;j++){let y=197+7*j;if(j%2)box(363-5*j,y,42+10*j,6,'rgba(18,12,36,'+sat(2*u-j/18)+')')}})
}
function tally(){
 layer(()=>{sky('#060911','#19131a','#070811')
 for(let j=0;j<25;j++){let x=rnd()*W;pipe(x,0,7,H);wire(x,0,x-54,430,137,'#3c2023',2)}
 for(let j=0;j<5;j++)metal(-5,j*85,778,82,'#140e16b8')})
 move(()=>{for(let j=0;j<5;j++)for(let i=0;i<13;i++){
 let x=59*i+5,y=85*j+5;box(x,y,51,70,'#100d11')
 let q=j===2&&i>=5&&i<8,a=frac(phase*6/T+i*.08+j*.2)
 let d=q?'132'[i-5]:String(floor(10*frac(a*3)))
 txt(d,x+26,y+55,47,q?'#ff4e34':'#c6a884');box(x,y+36,51,2,K)
 if(!q){let u=frac(a*30);box(x,y+36,51,32*cos(PI*u),'rgba(20,17,22,'+sin(PI*u)*.92+')')}
 else haze(x+25,y+35,53,56,red,.32+.15*wave(3))
 }})
}
function ice(){
 layer(()=>{sky('#213045','#ced3ce','#819daf');landscape(246,'#788a9a');landscape(279,'#dee1dc')
 for(let i=0;i<2900;i++)box(rnd()*W,291+141*rnd(),rnd()*14,1,'#586b7d2a')
 for(let j=0;j<17;j++){let x=j*53,y=273+19*sin(j);box(x,y-55,2,67,K);poly('#a53633',x,y-54,x+25,y-45,x,y-38)}
 for(let i=0;i<23;i++){let x=446+i*7,y=213-43*sin(PI*i/22);pipe(x,y,7,283-y)}
 box(477,234,66,49,'#191622');txt('00',510,222,17,K);cable(165,202,448,186,3)
 for(let j=0;j<1300;j++){let x=rnd()*W;box(x,288+143*rnd(),1,1,'#eeffff99')}})
 move(()=>{let a=wave(1,-1.3);for(let j=0;j<17;j++){
 let u=j/17;if(a<u)break;let x=505-u*268+(j%2?8:-8),y=286+u*u*149;oval(x,y,2+u*4,1+u*10,'#364a60',1.19)}
 haze(510,261,52,36,'#ffa344',.85*wave(5))})
 dust(980,'#ffffff',4);fog([175,200,219])
}
function mural(){
 layer(()=>{sky('#10091c','#2d0c3b','#070d12');floorGrid(279,380,'#c6268466')
 for(let j=0;j<13;j++){let x=j*65-7;box(x,41,59,243,'#140619');for(let z=0;z<14;z++)box(x+3,48+16*z,52,1,'#87397451')}
 box(0,287,W,145,K)})
 let bulbs=[]
 layer(()=>{for(let j=0;j<8;j++){let x=27+99*j,y=87+45*cos(j*5),c=['#ff3373','#37ffe0','#ffd51f'][j%3]
 for(let i=0;i<5;i++){let a=i*1.256;arc(x+24*cos(a),y+24*sin(a),16,16,c,2.5)}
 arc(x,y,13,13,c,2);wire(x,y+40,x,276,0,c,2);arc(x+15,219,23,8,c,2,0,T,-.8)
 bulbs.push([x,y,c])}})
 move(()=>{for(let [x,y,c] of bulbs){haze(x,y,66,73,c,.69*wave(3,x*.021));let u=wave(1,x*.002);line(x-7,y-5,x-7,y+1,c,2);line(x+7,y-5,x+7,y+1,c,2);wire(x-6,y+5,x+6,y+5,11-23*u,c,1.5)}})
 reflect(288,.44)
}
function organ(){
 layer(()=>{sky('#040716','#53172d','#130811');stars(633)
 for(let j=0;j<84;j++){let x=j*9.25,h=rnd()**2*201+25;pipe(x,239-h,9,h,['#1a0d18','#653441','#d98c71','#291321']);oval(x+4,239-h,4,2,K)}
 metal(0,238,W,32,'#440f0bcc')
 for(let j=0;j<20;j++)wire(384,0,j*48,253,66,'#160817',1.6)
 oval(384,121,77,77,K);for(let j=0;j<14;j++)arc(384,121,11+4*j,11+4*j,'#703128')})
 move(()=>{for(let i=0;i<34;i++){let x=i*23,u=wave(3,-i*.65)**10
 box(x,270,22,114+u*14,grad(x,270,x,389,'#6f5352','#edd7b4','#cab8a3'));box(x,383+u*14,22,9,'#763c3a')
 if([0,1,3,4,5].includes(i%7))box(x+16,270,12,69,K)
 haze(x,382,29,43,red,u*.72)}
 for(let j=0;j<129;j++){let a=j*T/128,r=35+23*sin(j*.15+phase*9)*sin(j*.34+phase*6);line(384+27*cos(a),121+27*sin(a),384+r*cos(a),121+r*sin(a),'#ff8157',1.5)}})
 dust(113,'#ffaf82')
}
function farSide(){
 layer(()=>{sky('#09091a','#250e26','#c54333','#301024');stars(1672)
 for(let j=0;j<8;j++)landscape(252+j*22,'rgb('+(127-15*j)+',23,36)',1.1)
 for(let j=0;j<2100;j++){let x=rnd()*W,y=rnd()*159+277;box(x,y,1+rnd()*6,1,'#ff826132')}
 for(let s of [-1,1]){let x=386+s*197;line(x,308,x,140,K,6);line(x,145,386,180,K,2);wire(x,144,386,181,63,K,2);lamp(x,140,red)}
 for(let j=0;j<420;j++){let x=rnd()*W,y=279+85*rnd();if(abs(x-380)<156)box(x,y,3,rnd()*13,'#4d121f')}
 })
 const globe=bake(()=>{g.drawImage(pixels(140,140,(x,y)=>{let u=(x-70)/68,v=(y-70)/68,d=u*u+v*v;if(d>1)return
 let a=sqrt(1-d),n=fb(3*u+1,3*v+4),c=sat(fb(u*8,v*9)*3-.5),l=sat(.4+.7*a+.48*u-.42*v)
 return [22+l*(n>.11?74:3)+c*175*l,18+l*(n>.11?124:82)+c*146*l,29+l*(n>.11?89:130)+c*122*l]}),0,0)},140,140)
 move(()=>{let y=91+19*wave(1);haze(371,y,126,122,'#739feb',.33);g.drawImage(globe,301,y-70)
 for(let i=0;i<90;i++){let x=282+i*2;box(x,297,2,-112*wave(2,i*.089)**9,'#100918')}})
 layer(()=>{for(let x of [109,646]){box(x,0,14,H,K);wire(x,33,378,-4,156,K,2)}box(0,0,109,H,K);box(660,0,109,H,K);box(0,380,W,52,K);for(let j=0;j<28;j++)lamp(147+j*17,395,j%5?red:B,9)})
}
function rewind(){
 layer(()=>{sky('#0a0c14','#302222','#0d0b12');metal(33,18,702,398,'#161018ae');box(61,55,646,285,K)
 for(let i=0;i<12;i++){box(72,65+i*20,624,1,'#71766137');pipe(349+6*i,71,5,80)}
 for(let x of [108,669]){oval(x,302,19,19,'#99998a');oval(x,302,14,14,K)}
 box(201,355,359,38,'#decca1');txt('零 号 站    /    睡 眠 监 测    /    空 白',380,381,17,K)})
 move(()=>{for(let j=0;j<2;j++){
 let x=231+303*j,y=190,d=84+19*sin(phase+j*PI)
 oval(x,y,116,116,'#4f4840');oval(x,y,111,111,K)
 for(let r=43;r<d;r+=3)arc(x,y,r,r,'#5a3529',1)
 for(let i=0;i<3;i++){let a=i*T/3+phase*4;arc(x,y,73,73,'#9f987d68',64,a,a+.39)}
 oval(x,y,38,38,'#9e9784');oval(x,y,27,27,K)
 for(let i=0;i<6;i++){let a=i*T/6+phase*4;oval(x+27*cos(a),y+27*sin(a),5,5,'#a9a696')}
 line(x+(j?d:-d),190,j?686:91,303,'#9b6652',2)}
 wire(91,303,686,303,29*wave(3),'#ab674f',2);lamp(635,377,red,12+21*wave(6))
 let t=24-floor(24*phase/T);txt('−00:'+String(t).padStart(2,'0'),382,210,15,'#f2b062')})
}

const makers=[school,recursive,desktop,deep,woods,chart,flats,negative,bars,telephone,elevator,stage,shaft,zebra,cord,inside,balcony,till,sleeper,tide,tally,ice,mural,organ,farSide,rewind]
const frame=surface().getContext('2d')
function dreamFrame(target,w,h,id,t){
 if(which!==id){which=id;rng=5399*id;planes=[];for(let j=0;j<table.length;j++)table[j]=rnd()-.5
 makers[id-34]();layer(()=>{g.globalCompositeOperation='soft-light';g.drawImage(pixels(W,H,(x,y)=>{let c=120+95*fb(x/80,y/61)+fb(x/10,y/6)*46;return [c,c,c,94]}),0,0)});grain()}
 phase=T*(t%24)/24;g=frame
 for(const p of planes)if(typeof p==='function'){g.save();p();g.restore()}else g.drawImage(p,0,0)
 target.save();target.imageSmoothingEnabled=false;target.drawImage(g.canvas,0,0,w,h);target.restore()
}

return dreamFrame
})

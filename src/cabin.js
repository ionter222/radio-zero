// The planet is a ray/sphere lookup table. The fixed camera faces a synchronous primary; zonal winds move east across the disk.
let orrery,skyPlates
function movingGiant(g,a){
 const {sin,cos,sqrt,PI}=Math
 if(!orrery){
  let c=document.createElement('canvas');c.width=c.height=300
  let ctx=c.getContext('2d'),im=ctx.createImageData(300,300),lut=[],textures=new Float32Array(300*1024)
  for(let y=0;y<300;y++){
   let v=(y-149.5)/150,lat=Math.asin(v)
   for(let i=0;i<1024;i++){
    const l=i*PI/512
    let h=lat+.026*sin(4*l+6*lat)+.014*sin(11*l+25*lat)+.006*sin(28*l+51*lat)+.002*sin(70*l+lat*153)
    let curl=Math.hypot(2.3*sin(l*1.5),6*(lat-.29))
    h+=.0035*sin(104*l+lat*157+2*sin(11*l+lat*35))+.002*sin(185*l+h*219)
    let f=.49+.18*sin(h*22+.44*sin(5*l))+.14*sin(h*52)+.085*sin(h*126+l*3)+.04*sin(h*283)+.056*cos(l*174+h*100)+.075*sin(412*h+5*sin(19*l+57*h))
    if(curl<1)f+=(.36*sin(24*curl)+.15)*(1-curl)
    textures[y*1024+i]=Math.max(0,Math.min(1,f))
   }
   for(let x=0;x<300;x++){
    let u=(x-149.5)/150,b=1-v*v-u*u
    if(b<=0)continue
    let z=sqrt(b),L=Math.atan2(u,z)*512/PI
    let m=Math.max(0,-.84*u-.39*v+.17*z)**.65
    let j=(y*300+x)*4;im.data[j+3]=255*Math.min(1,b*4,Math.max(0,(Math.abs(v)-.082)*10),Math.max(0,(.80-v)*5))
    lut.push([j,y*1024,L,m,(1-z)**3,Math.sin(lat)**2])
   }
  }
  orrery={c,ctx,im,lut,textures}
 }
 const {c,ctx,im,lut,textures}=orrery,p=im.data
 const shear=.075*sin(a)
 for(let k=0;k<lut.length;k++){
  const [j,row,l,m,b,v]=lut[k],u=l-(a+shear*v)*512/PI+2048,i=u|0
  let f=textures[row+(i&1023)]*(1-u+i)+textures[row+((i+1)&1023)]*(u-i)
  p[j]=120+(f-.5)*218+m*44+b*15
  p[j+1]=102+(f-.5)*175+m*38+b*17
  p[j+2]=128+(f-.5)*120+m*24+b*19
 }
 ctx.putImageData(im,0,0)
 // Moving weather is confined to the disk, leaving the fine painted terminator visible.
 g.save();g.translate(598,150);g.rotate(-.236)
 g.beginPath();g.arc(0,0,124,0,2*PI);g.clip()
 g.beginPath();g.rect(-132,-132,264,264);g.rect(-132,-14,264,28);g.clip('evenodd')
 g.globalCompositeOperation='overlay';g.globalAlpha=.42
 g.drawImage(c,-126,-126,252,252);g.restore()
}
function worldSky(g,a,state,orbit){
 const {sin,cos,PI}=Math,wet=state.weather==='rain',snow=state.weather==='snow'
 const [,planet,moon,cloud]=skyPlates
 const dx=3,dy=-11
 g.save();g.translate(dx,dy);g.drawImage(planet,0,0,900,506.25)
 movingGiant(g,orbit);g.restore()
 g.drawImage(moon,-4,13,900,506.25)
 const dawn=(1-cos(orbit*2))*.5
 let m=g.createLinearGradient(0,0,0,346)
 m.addColorStop(0,wet?'#0713279f':snow?'#20354d92':'rgba(78,41,99,'+dawn*.22+')')
 m.addColorStop(.74,wet?'#3f5066bb':snow?'#8da3b7c7':'rgba(255,143,80,'+dawn*.52+')')
 m.addColorStop(1,'#0a27430c')
 g.fillStyle=m;g.fillRect(0,0,900,357)
 function cloudSea(y,h,k,op,start,span){
  g.save();g.beginPath();g.rect(start,0,span,355);g.clip()
  let u=900*((orbit*4*k/(PI*2)+k*.28)%1)
  g.globalAlpha=op
  for(let x=u-900;x<900;x+=900)g.drawImage(cloud,x,y+2*sin(orbit*4*k),901,h)
  g.restore()
 }
 g.save()
 g.beginPath();g.moveTo(258,139);g.lineTo(850,90);g.lineTo(846,316);g.lineTo(403,332);g.lineTo(279,293);g.closePath();g.clip()
 cloudSea(204,64,1,.25,257,600)
 cloudSea(245,49,2,.24,258,590)
 cloudSea(269,58,3,.27,256,620)
 g.restore()
 if(wet||snow)cloudSea(105,195,1,.32,0,900)
 for(let i=0;i<220;i++){
  let [u,v,r]=grains[i],x=u*900,y=v*235
  if(Math.hypot(x-598-dx,y-150-dy)<136)continue
  g.fillStyle='rgba(219,238,255,'+(.42+.39*cos(a*(3+i%9)+i))+')';g.fillRect(x,y,r*1.3,r*1.3)
 }
 for(let [x,y] of [[102,144],[210,162],[64,231],[259,244]]){
  let gl=g.createRadialGradient(x,y,0,x,y,12)
  gl.addColorStop(0,'#ffaa66');gl.addColorStop(1,'#ff340000')
  g.globalAlpha=.82*Math.max(0,cos(a*18+x))**5;g.fillStyle=gl;g.fillRect(x-12,y-12,24,24)
 }
 g.globalAlpha=1
 if(!wet&&!snow)return
 for(let i=0;i<550;i++){
  const [u,v,r,b]=grains[i],p=(v+a/(2*Math.PI)*(wet?34+Math.floor(r*34):4+Math.floor(r*9)))%1
  let y=p*410-24,x=1040*u-36+(snow?29*sin(a*6+u*234+p*4):0)-p*56
  if(snow){
   g.fillStyle='rgba(230,245,255,'+(.25+b*.6)+')';g.beginPath();g.arc(x,y,.36+1.65*r*r,0,7);g.fill()
  }else{
   g.strokeStyle='rgba(200,228,255,'+(.11+.31*b)+')';g.lineWidth=.35+r*.7;g.beginPath();g.moveTo(x,y);g.lineTo(x-1.6-r,y+9+r*9);g.stroke()
  }
 }
 if(wet)for(let i=0;i<96;i++){
  const [u,v,r,b]=grains[490-i],p=(b+a/(2*Math.PI)*(1+Math.floor(4*r)))%1
  let x=900*u+Math.sin(7*p)*1.8,y=v*312+Math.pow(p,3)*74
  g.globalAlpha=Math.sin(p*Math.PI);g.fillStyle='#0011279c';g.beginPath();g.ellipse(x,y,1+1.6*r,1.5+4*r,0,0,7);g.fill()
  g.fillStyle='#c2e5ff';g.fillRect(x-1,y+1,1.3,1.6)
 }
 g.globalAlpha=1
}
// All coordinates use the original desk's 900 x 506 reference plane.
let wxBuffer;const cabinState={weather:"clear",lamp:true,frost:false,playing:false,wipes:[],aim:null}
// Recover foreground hardware at the native resolution of the painted backplate.
// Cable gaps remain part of the sky even inside the loops.
let wiring
function cabinWiring(g,img){
 if(!wiring){
  wiring=document.createElement('canvas');wiring.width=1672;wiring.height=228
  const ctx=wiring.getContext('2d');ctx.drawImage(img,0,0,1672,941)
  for(const [x0,w] of [[90,285],[1360,232]]){
   const map=ctx.getImageData(x0,0,w,228),d=map.data
   for(let y=0;y<228;y++)for(let j=0;j<w;j++){
    let x=x0+j,k=(y*w+j)*4
    const lamp=(y<133&&x<157)||(y>=126&&y<=141&&Math.abs(x-135)<(y-126)*1.1+24)||(y>137&&((x-133)/33)**2+((y-152)/43)**2<1)||(x>=129&&x<=139&&y<=204)
    const cable=x<375?(y<199&&x<252||y<175&&x<360):y<150
    const chroma=d[k+2]-d[k]
    d[k+3]=lamp?255:cable?255*Math.min(1,Math.max(0,(chroma<15?1:(39-chroma)/24)),Math.max(0,(72-d[k+2])/23)):0
   }
   ctx.putImageData(map,x0,0)
  }
 }
 for(let [x,w] of [[90,285],[1360,232]])g.drawImage(wiring,x,0,w,228,x*900/1672,0,w*900/1672,228*506.25/941)
}
function cabin(g,w,h,t,state=cabinState){
 const a=2*Math.PI*(t%51)/51,S=Math.max(w/900,h/506.25),ox=Math.max((w-900*S)*.57,-354*S),oy=(h-506.25*S)*.5
 const sin=Math.sin,cos=Math.cos
 function line(path,col,weight=1){
  g.strokeStyle=col;g.lineWidth=weight;g.beginPath();path.forEach(([x,y])=>g.lineTo(x,y));g.stroke()
 }
 function glow(x,y,r,c){
  let q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c);q.addColorStop(1,'transparent');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)
 }
 function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill()}
 g.save();g.translate(ox,oy);g.scale(S,S)
 if(!skyPlates)skyPlates=cabinURLs.map(src=>{const img=new Image;img.src=src;return img})
 if(!skyPlates.every(i=>i.width&&i.complete!==false)){g.restore();return}
 g.drawImage(skyPlates[0],0,0,900,506.25)
 g.save();g.beginPath()
 for(const [x,y] of [[41,355],[48,195],[54,64],[176,50],[328,33],[605,0],[851,0],[844,152],[836,353],[822,353],[822,324],[801,316],[801,312],[779,306],[771,301],[662,305],[660,308],[643,309],[639,312],[639,326],[597,326],[591,322],[549,322],[543,325],[521,325],[517,328],[517,349],[487,349],[483,342],[425,343],[421,346],[359,347],[356,353]])g.lineTo(x,y)
 g.closePath();g.clip()
 worldSky(g,a,state,2*Math.PI*(t%1224)/1224)
 if(state.previousWeather){
  const f=state.wxProgress??Math.min(1,(performance.now()-state.wxStart)/950)
  if(f<1){
   if(!wxBuffer){wxBuffer=document.createElement('canvas');wxBuffer.width=900;wxBuffer.height=506}
   const prev=wxBuffer.getContext('2d')
   prev.drawImage(skyPlates[0],0,0,900,506)
   worldSky(prev,a,{weather:state.previousWeather},2*Math.PI*(t%1224)/1224)
   g.save();g.globalAlpha=1-f*f*(3-2*f);g.drawImage(wxBuffer,0,0);g.restore()
  }else state.previousWeather=null
 }
 let q=g.createLinearGradient(0,0,0,363)
 for(const [p,c] of [[0,'#031a3524'],[.35,'#75ccff0c'],[.74,'#609cb510'],[1,'#6bc4ff15']])q.addColorStop(p,c)
 g.fillStyle=q;g.fillRect(0,0,900,366)
 // Double glazing with reflected cabin fixtures and a soft inner rim.
 g.save();g.transform(1,-.064,-.52,1,0,0)
 for(const [x,d,b] of [[214,9,.11],[232,1,.22],[240,47,.05],[357,5,.04],[843,27,.08],[878,6,.13],[904,2,.2]]){
  const m=g.createLinearGradient(0,0,0,352);m.addColorStop(0,'rgba(204,236,255,'+b+')');m.addColorStop(1,'#bedcff01')
  g.fillStyle=m;g.fillRect(x,0,d,400)
 }
 g.restore()
 if(state.lamp){
  glow(116,101,64,'#ffa54850')
  glow(115,100,16,'#ffc6754d')
  
 }
 g.save();g.translate(694,260);g.transform(1,.035,-.11,-.63,0,0);g.globalAlpha=.028
 glow(0,0,88,'#f99739');rect(-53,-45,106,90,'#312533');rect(-39,-33,76,63,'#ff9739')
 for(let i=-35;i<35;i+=2){let v=1+Math.abs(sin(i*.18+a*7)*cos(i*12+a*17))*18;rect(i,-v,1,v*2,'#ffdf95')}
 for(let j=0;j<7;j++)rect(-32+10*j,-55,6,5,'#ffbc67')
 g.restore()
 for(let i=0;i<260;i++){
  let [u,v,r]=grains[i],x=u*900,y=v*366
  if(x>160&&x<772&&y>60&&y<300&&i%5)continue
  dot(x,y,r*1.22,'#0d1a323d');dot(x+.35,y+.48,r*.75,'#ceefff62')
 }
 if(state.frost){
  for(let j=0;j<135;j++){
   const [u,v,r]=grains[j],x=u*900,y=v*376
   if((state.wipes||[]).some(([xx,yy])=>Math.hypot(x-xx,y-yy)<61))continue
   glow(x,y,35+r*43,'#c9e8ff32')
  }
 }
 cabinWiring(g,skyPlates[0])
 g.restore()
 // WX selector retrofitted to the recorder's left cartridge bay.
 const pos=['clear','rain','snow'].indexOf(state.weather)
 const progress=state.leverTime??Math.max(0,Math.min(1,((typeof performance==='undefined'?0:performance.now())-(state.leverStart??-1e6))/270))
 const value=state.dragWx??((state.leverFrom??pos)+(pos-(state.leverFrom??pos))*progress*progress*(3-2*progress))
 g.save()
 g.translate(430,398)
 const metal=g.createLinearGradient(-36,-26,33,0)
 for(const [k,col] of [[0,'#30212b'],[.32,'#19131c'],[.9,'#352025'],[1,'#140f19']])metal.addColorStop(k,col)
 rect(-32,-28,65,28,'#100c16');rect(-30,-26,61,25,metal)
 line([[-31,-26],[-31,-28],[32,-28],[32,-25]],'#875044',.85)
 for(let j=0;j<34;j++)rect(-30+j*1.8,-25,.55,22,j%3?'#ffbd6b09':'#05071730')
 for(let j=-1;j<2;j++){
  let x=j*24,y=-37,on=pos===j+1,c=on?'#ffe59a':'#bc8871'
  rect(x-9,y-7,18,13,'#160f17');rect(x-8,y-6,16,11,on?'#643014':'#311d1d')
  if(on)glow(x,y,16,'#ff81185a')
  g.save();g.translate(x,y);g.lineCap='round'
  if(j===-1){dot(0,0,2,c);for(let k=0;k<8;k++){g.rotate(Math.PI/4);line([[0,3.2],[0,4.2]],c,.85)}}
  if(j===0){line([[-4,-1],[-3,-2],[0,-3],[3,-2],[4,-1]],c,1.4);for(let k of [-3,0,3])line([[k,0],[k-1,2.8]],c,1)}
  if(j===1)for(let k=0;k<6;k++){g.rotate(Math.PI/3);line([[0,0],[0,4.6]],c,.85);line([[-1.4,3.6],[0,2.4],[1.4,3.6]],c,.8)}
  g.restore()
 }
 for(let i=-6;i<=6;i++){
  let x=4*i,y=-24+Math.abs(i)*.6
  line([[x,y],[x,y+(i%6===0?4:1.6)]],i%6?'#805a49':'#ffc072',.85)
 }
 for(let x of [-28,28])for(let y of [-24,-5]){dot(x,y,1.2,'#784639');line([[x-.85,y+.5],[x+.85,y-.5]],'#120e15',.7)}
 function ellipse(x,y,w,h,c){g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);g.fillStyle=c;g.fill()}
 ellipse(1,2,16,6,'#080916ca')
 for(let k=4;k>=0;k--){ellipse(0,-8+k*2,7+1.3*k,3.9,'#0b0910');ellipse(0,-9+k*2,7+1.3*k,3,'#422a29');ellipse(0,-9+k*2,6+1.3*k,2.4,'#17121c')}
 let x=24*(value-1),y=-25+6*(value-1)**2
 g.lineCap='round'
 line([[1,-6],[x+4,y+4]],'#070712bd',6)
 line([[0,-8],[x,y]],'#0d0a12',5.8)
 line([[0,-8],[x,y]],'#865142',3.8)
 line([[-.7,-9],[x-.7,y-1]],'#f5b879',1.4)
 const ball=g.createRadialGradient(x-3,y-4,.5,x,y,9)
 for(let [k,c] of [[0,'#ffd183'],[.22,'#be6832'],[.48,'#813a22'],[.78,'#371722'],[.92,'#6a3021'],[1,'#180e15']])ball.addColorStop(k,c)
 dot(x+1,y+1,9.6,'#0b0714');dot(x,y,8.9,ball);ellipse(x-3,y-4,1.8,.8,'#ffe0a1cc')
 g.restore()
 // Turntable reels rotate around three cutouts. Power follows the real transport.
 for(let x of [557,604]){
  g.save();g.translate(x,350)
  let p=state.playing?a*34:0
  g.beginPath();g.arc(0,0,18.4,0,Math.PI*2);g.clip();g.rotate(p)
  g.drawImage(skyPlates[0],-x,-350,900,506.25)
  g.restore()
 }
 g.save();g.beginPath();g.roundRect(652,321,85,66,10);g.clip()
 rect(651,320,87,70,'#321413bc');glow(698,353,53,'#eb6f146e')
 for(let i=0;i<16;i++)rect(652+i*6,321,1,67,'#ffc96a22')
 for(let i=0;i<12;i++)rect(651,321+i*6,87,.6,'#ffc96a28')
 let pts=[]
 for(let i=0;i<85;i++){
  let u=i/85,v=(sin(i*12.2+a*65)+.58*cos(i*51-a*47)+.32*sin(i*19+a*75))*sin(u*9-a*11)*cos(u*14+a*7)*15
  pts.push([652+i,354+v*(state.playing?1:.34)])
 }
 line(pts,'#ff920766',4);line(pts,'#ffe68b',1.15);rect(652+84*((a*9/(2*Math.PI))%1),321,1,67,'#ffffb041')
 g.restore()
 if(!state.lamp){
  rect(-ox/S,-oy/S,w/S,h/S,'#03153735')
  glow(71,77,69,"#070e1af2");glow(71,77,35,"#0a1221fa")
  let d=g.createLinearGradient(0,340,0,506);d.addColorStop(0,'#02102700');d.addColorStop(1,'#020419b8');g.fillStyle=d;g.fillRect(0,340,900,167)
 }else glow(71,77,75,'#ffad423c')
 for(let j=0;j<4;j++){
  let path=[]
  for(let i=0;i<44;i++){
   let y=390-i,x=623+j*2+sin(a*12-i*.13+j)*(.4+i*.13)+i*.12
   path.push([x,y])
  }
  const fog=g.createLinearGradient(0,352,0,395);fog.addColorStop(0,'#ffffff00');fog.addColorStop(.73,'#ffe7c62d');fog.addColorStop(1,'#eeffff00')
  line(path,fog,1.9)
 }
 g.restore()
}

// Receiver RF raster. Grain is spatially correlated; each band has its own line timing.
let rfMode=0
const rfNames=['细雪','蓝频色散','黑底横波','反相雪团','紫雾星尘','磁带失步']
function nextRF(){
 const fixed=Number(cfg.noise)
 rfMode=fixed>=0&&fixed<6?fixed:(rfMode+1+Math.floor(Math.random()*5))%6
}
function noiseFrame(g,w,h,t,m,idle=false){
 const buf=g.createImageData(w,h),p=buf.data,rand=Math.random
 const phase=(t*(idle?.00011:.00082))%1
 let j=0
 for(let y=0;y<h;y++){
  const d=(y/h-phase+1)%1,scan=(y%2?.79:1),roll=d<.012?1.22:d<.155?.38+d*4:1
  const level=scan*roll*(idle?.52:1),band=(.5+.5*Math.sin(d*6.283))**4
  const offset=Math.floor(4*Math.sin(y*.17+t*.012)+band*19*rand()),salt=rand()
  let v=0,last=0,past=0
  for(let x=0;x<w;x++){
   const r=rand(),s=r*r
   let R,G,B
   if(!m){v=10+167*s;R=v;G=v+3;B=v+8}
   else if(m===2||m===4){
    if(rand()<(m===2?.34:.55))v=rand()<(m===2?.06+band*.64:.028)?rand()*190:0
    let q=5+v*(.35+.65*salt)+s*21
    R=q+(m===4?20:0);G=q+(m===4?6:0);B=q+(m===4?34:0)
   }else if(m===5){
    const stripe=(y+phase*h)%52
    v=stripe<5?s*195:7+s*21+band*salt*80
    R=v+50*band;G=v+12;B=v+38*(1-band)
   }else{
    const a=x+offset
    const f=Math.sin(a*.066+Math.sin(y*.06+t*.004)*2)+Math.sin(y*.094+t*.006)+Math.sin(a*.117+y*.145-t*.009)*.65
    v=f+1.65*r>1.62?75+175*r:6+16*s
    if(m===1){R=.8*past+band*31;G=last+29*band;B=79+67*band+.55*v}
    else{R=192-.74*past;G=206-.78*last;B=198-.64*v}
   }
   p[j++]=level*R;p[j++]=level*G;p[j++]=level*B;p[j++]=255
   past=last;last=v
  }
 }
 g.putImageData(buf,0,0)
}
function offlineRaster(c,g){
 const size=Math.min(1,420/Math.max(innerWidth,innerHeight))
 c.width=Math.max(1,Math.round(innerWidth*size));c.height=Math.max(1,Math.round(innerHeight*size))
 function idle(){
  noiseFrame(g,c.width,c.height,performance.now(),id===23?2:4,true)
  if(!cfg.low&&!quietMotion.matches)anim=setTimeout(idle,92)
 }
 idle()
}

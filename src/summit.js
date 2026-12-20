// Switchback relay, 64 seconds per orbit. A close traverse reveals the horizon.
const veilSheet=new Image()
veilSheet.src=vapor
function overlook(out,w,h,back,facade,seconds){
 const u=seconds/64%1,A=2*Math.PI*u,drift=Math.sin(A),rise=Math.cos(A)
 const g=ctx2,S=Math.max(w/960,h/540),vw=w/S
 const narrow=Math.min(1,Math.max(0,(620-vw)/370))
 const start=(960-vw)*(.55+.053*narrow)
 const near=1-.425*narrow
 const left=Math.round(narrow*(start-135*near))
 const dy=-132+68*Math.cos(A+1.85)
 const blip=(x,y,r,c,k)=>{
  let b=g.createRadialGradient(x,y,0,x,y,r)
  b.addColorStop(0,'rgba('+c+','+k+')');b.addColorStop(1,'rgba('+c+',0)')
  g.fillStyle=b;g.fillRect(x-r,y-r,r*2,r*2)
 }
 g.imageSmoothingEnabled=true
 g.drawImage(back,-6+3*drift,-7+5*rise,972,554)
 const bx=Math.round(609+3*drift),by=Math.round(37+5*rise)
 const pulse=t=>Math.pow(Math.max(0,Math.cos(t)),18)
 const reply=pulse(A*8-1.25)
 blip(bx,by,12,'255,97,60',reply*.94)
 g.fillStyle='rgba(255,218,165,'+(.24+reply*.76)+')';g.fillRect(bx-1,by,3,2)
 if(veilSheet.naturalWidth){
  for(let i=0;i<3;i++){
   let x=(u+i*.36)%1*960
   g.globalAlpha=[.98,.59,.47][i]
   let y=(i-1)*40+9*Math.sin(A*2+i*3)
   g.drawImage(veilSheet,x,y);g.drawImage(veilSheet,x-960,y)
  }
  g.globalAlpha=1
 }
 // Gliders beyond the parapet
 for(let i=0;i<11;i++){
  const x=Math.floor((u*1210+363+i*15)%1210-120)
  const y=Math.floor(176+21*Math.sin(A*2)+Math.sin(i*17)*9+Math.abs(i-6)*4)
  let sy=Math.round(Math.sin(A*(47+i)+i*13)*2)
  g.fillStyle='#634c66';g.fillRect(x,y,2,1);g.fillRect(x+2,y+sy,2,1);g.fillRect(x-2,y+sy,2,1)
 }
 g.save()
 g.translate(left,dy);g.scale(near,1)
 g.drawImage(facade,0,0)
 blip(121,400,82,'255,123,39',.38+.04*Math.sin(A*5))
 blip(230,424,23,'255,146,52',.52)
 blip(381,392,13,'255,80,30',pulse(A*8))
 // Worn paired windsocks, fixed to the mast, not the viewport
 for(let j=0;j<2;j++){
  let len=j?61:88
  for(let i=0;i<len;i++){
   let f=i/len,dy= Math.round(f*(Math.sin(i*.115-A*17)*5+Math.sin(i*.045-A*8)*9-7+j*13)+Math.sin(A*12-i*.25)*f*2)
   let y=401+j*9+dy,thick=1+Math.floor((j?4:8)*(1-f))
   g.fillStyle=Math.cos(i*.115-A*17)>.2?'#b63e32':'#832533'
   g.fillRect(382+i,y,1,thick);g.fillStyle='#f47039';g.fillRect(382+i,y,1,1)
  }
 }
 g.restore()
 for(let i=0;i<73;i++){
  const [a,b,z]=grains[i]
  let x=(a+u*(1+Math.floor(2*z)))%1*1000-20
  g.fillStyle='rgba(255,222,149,'+(.26+.25*Math.sin(A*8+i))+')'
  g.fillRect(x|0,(b*540+23*Math.sin(A*4+i)+10*Math.cos(x/22))|0,2,1)
 }
 g.imageSmoothingEnabled=false;out.imageSmoothingEnabled=false
 out.drawImage(bed,-S*start,(h-540*S)/2,960*S,540*S)
}

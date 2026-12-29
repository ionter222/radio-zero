sceneFactories.set("weather", function(plates) {
const bed=document.createElement('canvas');bed.width=960;bed.height=540
const ctx2=bed.getContext('2d',{alpha:false})

// RGB fields are not pictures. Read density, directional light and turbulence separately.
const winds=plates
const air=document.createElement('canvas');air.width=1024;air.height=256
const airG=air.getContext('2d',{willReadFrequently:true}),dataBanks=[]
const bankFrame=airG.createImageData(640,170)
const reflection=document.createElement("canvas");reflection.width=960;reflection.height=357;const seaG=reflection.getContext("2d")
const pigment=[
 [[124,102,142],[255,206,191]],[[65,77,115],[255,232,218]],[[33,39,72],[189,195,227]],
 [[172,76,78],[255,220,139]],[[140,63,73],[255,199,128]],[[69,34,62],[237,141,89]],
 [[40,69,91],[140,203,195]],[[37,66,82],[146,202,184]],[[57,91,103],[170,220,204]]
]
function weather(out,w,h,n,t){
 const sceneIndex=n-17,base=5,g=ctx2,u=t/120%1,A=2*Math.PI*u
 if(!winds.slice(base,base+3).every(m=>m.naturalWidth)||!winds.slice(0,5).every(m=>m.naturalWidth))return
 if(!dataBanks.length)for(let i=0;i<5;i++){
  airG.drawImage(winds[i],0,0);dataBanks.push(airG.getImageData(0,0,1024,256).data)
 }
 const {sin,cos,floor}=Math
 function bank(i,top,height,width,cycles,opacity=1,thin=false){
  const idx=i+sceneIndex*3,src=dataBanks[[0,1,2,3,0,1,3,4,3][idx]],turb=dataBanks[(i+sceneIndex+1)%3]
  const [lo,hi]=pigment[idx],a=bankFrame.data
  const dx=1024*cycles*u+idx*197,phase=1024*u*2,sh=4*sin(A*3+i)
  const sx=960/width*1024/640,rows=Math.min(170,Math.ceil(height*.65))
  for(let j=0,k=0;j<rows;j++){
   let y=j*255/rows,swirl=3*sin(y*.042+A*5+i),sy=(floor(y+sh+255)&255)<<10
   let atten=thin?Math.max(0,Math.min(1,(238-y)/84)):1
   for(let x=0;x<640;x++,k+=4){
    let X=x*sx-dx
    let noise=turb[((sy+((X+phase+4096|0)&1023))<<2)+2]-128
    let hx=X+swirl+.048*noise+4096,ix=hx|0,frac=hx-ix
    let iy=Math.min(255,Math.max(0,y+.052*noise+sh))|0
    let p=((iy<<10)+(ix&1023))*4,b=((iy<<10)+((ix+1)&1023))*4
    let density=(src[p]*(1-frac)+src[b]*frac)
    density+=noise*.0015*Math.min(255-density,density)*4
    let light=(src[p+1]*(1-frac)+src[b+1]*frac+noise*.115)/255
    light=light*1.04+.04
    if(n===18)light+=.31*Math.max(0,1-Math.abs(x-201)/190)
    if(n===17)light+=.13*Math.max(0,1-Math.abs(x-461)/210)
    a[k]=lo[0]+(hi[0]-lo[0])*light;a[k+1]=lo[1]+(hi[1]-lo[1])*light;a[k+2]=lo[2]+(hi[2]-lo[2])*light
    a[k+3]=Math.min(255,thin?density:Math.max(density,(y-179)*4))*atten
   }
  }
  airG.clearRect(0,0,1024,256);airG.putImageData(bankFrame,0,0,0,0,640,rows)
  g.imageSmoothingEnabled=true;g.globalAlpha=opacity;g.drawImage(air,0,0,640,rows,0,top,960,height);if(!thin&&top+height<540)g.drawImage(air,0,rows-1,640,1,0,top+height,960,540-top-height);g.globalAlpha=1;g.imageSmoothingEnabled=false
 }
 function glow(x,y,r,c,v){
  let l=g.createRadialGradient(x,y,0,x,y,r);l.addColorStop(0,'rgba('+c+','+v+')');l.addColorStop(1,'rgba('+c+',0)')
  g.fillStyle=l;g.fillRect(x-r,y-r,r*2,r*2)
 }
 g.save();g.imageSmoothingEnabled=false;g.drawImage(winds[base],0,0)
 if(n===17){
  for(let [x,y,z] of grains.slice(0,145)){
   g.fillStyle='rgba(255,238,201,'+(.45+.43*cos(z*70+A*24))+')';g.fillRect(x*960,y*193,1+z,1+z)
  }
  bank(0,167,282,1000,1);g.drawImage(winds[base+1],0,0)
  bank(1,180,381,1400,1)
  g.drawImage(winds[base+2],0,0)
  glow(456,85,13,'255,135,62',.55+.4*sin(15*A));glow(581,96,6,'255,194,168',Math.max(0,cos(15*A-1.5))**5)
  bank(2,286,335,1880,1)
 }else if(n===18){
  bank(0,41,176,1390,-1,.64,true);g.drawImage(winds[base+1],0,0)
  bank(1,243,310,1240,-1)
  for(let x of [542,592,672]){
   for(let i=0;i<24;i++){
    let [a,b,c,d]=grains[i+x%71]
    let v=g.createLinearGradient(0,174,0,418)
    v.addColorStop(0,'rgba(255,222,153,'+(.4+a*.32)+')');v.addColorStop(1,'#ffc69600')
    g.fillStyle=v;g.beginPath();g.moveTo(x+18*a,170);g.lineTo(x+18*a+1.5,170);g.lineTo(x-38+26*a+6*cos(A*21+i),456);g.fill()
    let q=(u*(65+floor(c*22))+b)%1
    g.fillStyle='rgba(255,242,182,'+(.58*(1-q)*Math.min(1,q*16))+')';g.fillRect(x+18*a-41*q*q,179+242*q*q,1,4+q*18)
   }
  }
  g.drawImage(winds[base+2],0,0);bank(2,330,260,1630,-1)
 }else{
  bank(0,31,162,1380,1,.6,true)
  bank(1,144,164,1300,1,.82,true)
  g.drawImage(winds[base+1],0,0)
  bank(2,248,175,1760,1,.55,true)
  g.drawImage(winds[base+2],0,0)
  const x=596+741*cos(A*7),y=145+39*sin(A*7)
  const beam=g.createLinearGradient(596,145,x,y);beam.addColorStop(0,'#ffeba57d');beam.addColorStop(1,'#ffda8c00')
  g.fillStyle=beam;g.beginPath();g.moveTo(596,137);g.lineTo(x,y-67);g.lineTo(x,y+67);g.lineTo(596,151);g.fill()
  glow(596,143,51,'255,189,74',.6+.29*sin(A*7));glow(596,44,11,'255,106,56',Math.max(0,cos(A*40))**7)
  seaG.drawImage(bed,0,0)
  for(let j=0;j<183;j++){
   let r=j/182,[a,b,c]=grains[j],d=(2+15*r)*(sin(A*25+49*a)+.42*cos(A*14+j*.41))
   g.drawImage(reflection,0,Math.max(0,356-(j*1.78+7*sin(17*A+b*59))|0),960,1,d-26,357+j,1012,1)
   g.fillStyle='rgba(6,31,49,'+(.26+.55*r+.1*c)+')';g.fillRect(0,357+j,960,1)
   if(b>.47){g.fillStyle='rgba(255,193,94,'+(.1+.4*a)+')';g.fillRect(593+d+48*r*(c-.5),357+j,3+12*b,1)}
  }
 }
 g.restore()
 const s=Math.max(w/960,h/540)
 out.imageSmoothingEnabled=false;out.drawImage(bed,(w-s*960)*channels[n][9]/100,(h-s*540)*.5,960*s,540*s)
}

return weather
})

sceneFactories.set("landscape", function(plates) {
const bed=document.createElement('canvas');bed.width=960;bed.height=540
const ctx2=bed.getContext('2d',{alpha:false})

const veilSheet=plates[2]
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

function landscape(out,w,h,n,t){
 const [bg,fg]=plates;if(!bg.naturalWidth||!fg.naturalWidth)return
 if(n===12)return overlook(out,w,h,bg,fg,t)
 const g=ctx2,cycle=t/48%1,phase=2*Math.PI*cycle,{sin,cos,floor}=Math
 const wave=(speed,shift=0)=>sin(phase*speed+shift)
 const rect=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(floor(x),floor(y),a,b)}
 function bloom(x,y,r,c,k){
  let f=g.createRadialGradient(x,y,0,x,y,r)
  f.addColorStop(0,'rgba('+c+','+k+')');f.addColorStop(1,'rgba('+c+',0)')
  g.fillStyle=f;g.fillRect(x-r,y-r,r*2,r*2)
 }
 function lamp(x,y,k=1,r=12){
  bloom(x,y,r,'255,120,41',.58*k);rect(x-1,y-1,3,2,'rgba(255,235,151,'+k+')')
 }
 function ripple(y,c){
  for(let j=y;j<540;j++){
   let d=(j-y)/(540-y),offset=Math.round(d*(4*wave(5,j*.73)+3*wave(8,j*.19)))
   g.drawImage(bg,6+offset*.74,j,948,1,0,j,960,1)
  }
  for(let [a,b,z,p] of grains){
   const k=Math.max(0,wave(4+floor(7*z),a*432))
   if(k>.35)rect(a*960+wave(3,p*8)*6,y+b*(540-y),1+floor(z*13),1,'rgba('+c+','+(.48*k*p)+')')
  }
 }
 g.drawImage(bg,0,0)
 if(n===6){
  g.globalCompositeOperation='screen'
  for(let j=0;j<960;j+=4){
   let y=110+69*sin(j*.006)+27*cos(j*.012)+8*sin(j*.027)+5*wave(2,j*.023)
   let v=.06*(1+wave(2,j*.018))*(1+.42*wave(4,j*.23)),f=g.createLinearGradient(0,y-116,0,y+6)
   f.addColorStop(0,'#47ffdf00');f.addColorStop(.87,'rgba(47,255,187,'+v+')');f.addColorStop(1,'#47ffdf00')
   g.fillStyle=f;g.fillRect(j,y-116,4,122)
  }
  g.globalCompositeOperation='source-over'
  lamp(466,273,.5+.5*wave(12),20);bloom(549,353,50,'255,183,97',.13+.04*wave(14))
 }
 if(n===7){
  let head=(cycle+.48)%1*1860-123
  for(let j=0;j<7;j++){
   const x=head-j*90,y=244
   rect(x-4,y+13,6,3,'#241b30');rect(x,y,87,20,'#2a2138')
   rect(x+5,y-3,72,3,'#513345');rect(x,y,87,2,'#dfa66e');rect(x,y+14,87,3,'#b25139')
   for(let i=0;i<11;i++){
    rect(x+4+i*7,y+5,5,6,(i+j)%6?'#ffbc65':'#8c5947')
    if((i+j*2)%3===1)rect(x+5+i*7,y+8,3,3,'#543443')
   }
   rect(x+7,264,12,4,'#1b1727');rect(x+69,264,12,4,'#1b1727')
  }
  lamp(head+87,257,1,25)
  for(let j=0;j<8;j++){
   let x=(cycle*1320+j*15)%1320-138,y=115+11*sin(j*7)+14*wave(2,j*.31),s=wave(81,j*3)
   rect(x,y,3,1,'#543145');rect(x-2,y-s*2,2,1,'#543145');rect(x+3,y-s*2,2,1,'#543145')
  }
 }
 if(n===8){
  ripple(413,'177,237,201')
  for(let [a,b,z,p] of grains){
   let k=p<.33?232:p<.88?565:638
   let x=k+a*(k===232?36:k===565?59:7)
   let y=283+((b+cycle*(43+floor(z*17)))%1)*124
   rect(x,y,1,Math.min(1+floor(14*z),410-y),'rgba(232,255,237,'+(.36*a*Math.min(1,(y-283)/7,(407-y)/6))+')')
   if(p<.5)rect(x+wave(11,a*90)*8,409-12*Math.abs(wave(36,z*8)),2,1,'#dbffe178')
  }
 }
 if(n===9){
  ripple(422,'72,180,243')
  for(let [x,y] of [[726,180],[636,274],[797,297],[206,238],[338,310],[147,312]])bloom(x,y,80,'43,255,225',.13+.11*wave(4,x))
  lamp(501,345,.55+.2*wave(7),19)
 }
 if(n===10){
  for(let j=0;j<2;j++){
   let x=j?575:475,y=((cycle+(j?.27:.42))%1)*668-64
   if(j)y=540-37-y
   rect(x-15,y,31,37,'#25162c');rect(x-13,y+5,27,19,'#6b3341')
   for(let i=-10;i<=10;i+=6)rect(x+i,y+7,4,9,'#ffbb76')
   for(let k=0;k<3;k++)rect(x-18,y+3+k*14,37,2,'#301629')
   lamp(x,y+3,.91,20)
  }
  for(let y of [64,195,319])for(let x of [430,630])lamp(x,y,.55+.45*wave(16,y))
 }
 if(n===11){
  ripple(377,'255,181,136')
  for(let j of [0,6,12,18,24,30,36]){
   const x=342+126*cos(j*Math.PI/20),y=238+126*sin(j*Math.PI/20)
   lamp(x,y,.42+.42*wave(3,j),19)
  }
  bloom(678,346,58,'255,131,70',.16+.06*wave(4))
 }
 for(let i=0;i<grains.length;i++){
  let [a,b,z,p]=grains[i],x,y
  if(n===6){
   x=(a+cycle+1)%1*1010-25+wave(9,b*10)*9
   y=(b+cycle*(3+floor(z*5)))%1*560-10
   rect(x,y,p>.79?2:1,p>.8?2:1,'rgba(225,246,255,'+(.26+p*.7)+')')
  }else if(n===8){
   x=960*a;y=(b+cycle*(35+floor(p*14)))%1*570-15
   rect(x,y,1,6+z*6,'rgba(211,253,229,'+(.05+p*.17)+')')
  }else if(n===9||n===10){
   if(i>225)break
   x=a*960+wave(3,b*13)*18
   y=((b+1-cycle*(1+floor(z*2)))%1+1)%1*580-20
   let k=(.5+.5*wave(6,a*381))*p
   if(n===9&&k>.45)bloom(x,y,6,'133,239,255',k*.66)
   rect(x,y,n===9?2:3,1,n===9?'rgba(191,255,255,'+k+')':'rgba(255,212,129,'+k*.62+')')
  }
 }
 // A separate near layer masks trains, precipitation, cabin and water.
 const ox=3*wave(1),oy=2*wave(2);g.imageSmoothingEnabled=true
 g.drawImage(fg,-4+ox,-3+oy,968,546);g.imageSmoothingEnabled=false
 if(n===11||n===8||n===6){
  for(let j=0;j<63;j++){
   let [a,b,z,p]=grains[j],x=960*a+wave(2,z*31)*15,y=395+120*b+11*wave(3,j)
   if(n===6){rect((x+cycle*1040)%1040-40,(y+cycle*3360)%560-10,2,3,'#dcfdffab');continue}
   let k=Math.pow(.5+.5*wave(6+floor(z*3),p*100),4)
   bloom(x,y,7,'250,199,71',.53*k);rect(x,y,2,1,'rgba(249,234,142,'+k+')')
  }
 }
 const scale=Math.max(w/960,h/540)
 out.imageSmoothingEnabled=false
 out.drawImage(bed,(w-960*scale)*channels[n][9]/100,(h-540*scale)/2,960*scale,540*scale)
}

return landscape
})

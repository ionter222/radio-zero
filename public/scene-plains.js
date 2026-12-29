sceneFactories.set("plains", function(plates) {
const plainMist=plates[0]
function openPlains(g,w,h,id,t,z){
 if(!z||!z.width||z.complete===false)return

 let scale=Math.max(w/1280,h/720),p=t/72%1,A=p*2*Math.PI,S=Math.sin,C=Math.cos
 g.save();g.translate((w-1280*scale)*channels[id][9]/100,(h-720*scale)/2);g.scale(scale,scale)
 let seed=703,r=()=>((seed=seed*16807%2147483647)/2147483647)
 function mist(y,H,s,a){
  if(!plainMist.width)return
  g.globalAlpha=a;let x=(s*p%1)*1280
  g.drawImage(plainMist,x-1280,y-H/2,1280,H);g.drawImage(plainMist,x,y-H/2,1280,H);g.globalAlpha=1
 }
 if(id===25){
  for(let y=446;y<720;y+=4){
   let d=(y-446)/274
   for(let x=0;x<1280;x+=80){
    let q=S(x*.014+y*.053-A*9+S(y*.063+A*3))+S(.036*x-y*.025-A*15)*.35
    let sx=Math.min(1200,Math.max(0,x-q*d*3))
    g.drawImage(z,sx,y,80,4,x,y,80,4)
   }
  }
  for(let j=0;j<2200;j++){
   let x=r()*1280,y=478+r()*297,d=(y-440)/300,k=6+d*d*(22+r()*30)
   let wind=.4+.25*S(x*.016-A*11+y*.04)+.13*C(x*.031-A*17)+.17*r(),a=x+k*wind,b=y-k*(1-wind*.36)
   g.strokeStyle=['#ffd679af','#ffea9a80','#80401389','#c78732ae'][j%4];g.lineWidth=.85;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+k*.14,y-k*.46,a,b);g.stroke()
   g.beginPath();g.moveTo(a,b);g.lineTo(a+k*.29,b-k*(.29-.19*wind));g.lineWidth=d*2.4;g.stroke()
  }
  mist(265,99,1,.37);mist(416,77,2,.34)
  for(let i=0;i<85;i++){
   let q=(r()+p*3)%1;g.fillStyle='#fff2b38a';g.fillRect(q*1280,461+r()*245+13*S(A*13+i),2,1)
  }
 }else if(id===26){
  mist(346,110,1,.47);mist(527,108,3,.32)
  for(let j=0;j<1150;j++){
   let d=r(),x=((r()+p*(4+Math.floor(d*8)))%1)*1280,y=((r()+p*(3+Math.floor(d*4)))%1)*720
   g.fillStyle='rgba(251,253,255,'+(.17+.64*d)+')';g.fillRect(x+S(A*9+j)*6,y,1+d*d*4,.56+d)
  }
 }else{
  let h0=id===27?437:473
  for(let y=h0;y<720;y+=2){
   let d=(y-h0)/260,k=(S(y*.41+A*9)+S(y*.17-A*13)+C(y*1.1+A*17))*d
   g.drawImage(z,7+k*2,y,1266,2,7,y,1266,2)
  }
  for(let j=0;j<730;j++){
   let u=r(),x=r()*1280,y=h0+u*u*270,k=Math.pow(Math.max(0,C(A*(6+j%13)+j)),8)
   g.globalAlpha=k*(id===27?.47:.15+.6*Math.exp(-(((x-737)/56)**2)))
   g.fillStyle=id===27?'#e6ffff':'#ffe3b1';g.fillRect(x+u*6*S(A*7+j),y,1+u*12,.45+u)
  }
  g.globalAlpha=1;mist(h0-26,159,1,.38);mist(h0+6,54,2,.26)
 }
 g.restore()
}

return openPlains
})

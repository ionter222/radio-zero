sceneFactories.set("omega", function(plates) {
function renderOmega(g,img,i,t){
 const a=Math.PI*2*((t%60)/60),sin=Math.sin,cos=Math.cos
 g.drawImage(img,0,0)
 g.save()
 if(i===0){
  const x=640+sin(a)*29,y=245+sin(2*a)*12,r=71+19*cos(3*a)+6*sin(a*7)
  let q=g.createRadialGradient(x,y,0,x,y,r+12)
  q.addColorStop(0,'#030205');q.addColorStop(.84,'#090104');q.addColorStop(1,'#26040800')
  g.fillStyle=q;g.fillRect(x-r-13,y-r-13,2*r+26,2*r+26)
  g.fillStyle='#ffc1a646';g.beginPath();g.ellipse(x-34,y-37,12,4,-.56,0,7);g.fill()
  g.fillStyle='rgba(90,0,0,'+(.1+.09*cos(6*a))+')';g.fillRect(0,0,1280,720)
 }else if(i===1){
  for(let y=470;y<720;y+=2){
   const dx=(2*sin(y*.37+a*12)+4*sin(y*.11-a*5))*(y-462)/200
   g.drawImage(img,8+dx,y,1264,2,8,y,1264,2)
  }
  g.fillStyle='#112926';g.font='bold 17px monospace';g.fillText('EXIT',619,89)
  g.globalAlpha=.22+.21*cos(4*a)
  g.fillStyle='#c5ffb7';g.shadowBlur=35;g.shadowColor='#daffd7';g.fillRect(610,72,60,20)
  g.fillRect(566,113,3,357)
 }else{
  for(let j=0;j<44;j++){
   const x=640+718*sin(j*9+a*(1+j%2)),y=390+74*sin(j*17-a)
   g.save();g.translate(x,y);g.scale(1,.28)
   let q=g.createRadialGradient(0,0,0,0,0,238)
   q.addColorStop(0,'#e7deda22');q.addColorStop(1,'#e7deda00')
   g.fillStyle=q;g.fillRect(-240,-240,480,480);g.restore()
  }
  g.fillStyle='rgba(242,225,208,'+(.65*Math.pow(Math.max(0,sin(a*2)),6))+')'
  for(let x of [621,644])g.fillRect(x,109,5,2)
 }
 g.restore()
 g.fillStyle='#05040729'
 for(let y=0;y<720;y+=4)g.fillRect(0,y,1280,1)
 g.fillStyle='#fff6df38'
 for(let j=0;j<310;j++)g.fillRect(640+650*cos(j*19+a),360+374*sin(13*j+a*(2+j%4)),1+j%3,1)
}

return (g,w,h,n,t)=>renderOmega(g,plates[0],n,t)
})

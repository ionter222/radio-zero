// node src/test-tapes.cjs [sheet.jpg]   (requires @napi-rs/canvas)
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs'),assert=require('node:assert/strict')
const sceneFactories=new Map(), {omega}=require('./catalog.json')
for(const key of ['dream','dusk']){
 const js=fs.readFileSync(__dirname+'/../public/scene-'+key+'.js','utf8')
 new Function('sceneFactories','document',js)(sceneFactories,{createElement:()=>createCanvas(1,1)})
}
const tapes=omega.filter(row=>!row.gallery)
assert(tapes.length>=40)
const sheet=createCanvas(1164,1650),ctx=sheet.getContext('2d')
ctx.fillStyle='#0b0a0d';ctx.fillRect(0,0,1164,1650)
for(const row of tapes.filter(row=>row.id>=31&&row.id<=59)){
 const c=createCanvas(768,432),g=c.getContext('2d'),draw=sceneFactories.get(row.renderer)([])
 const frame=t=>{draw(g,c.width,c.height,row.variant,t);return Buffer.from(c.data())}
 const first=frame(0),last=frame(24)
 assert(first.equals(last),row.title+' seam')
 assert(!first.equals(frame(5)),row.title+' static')
 if(row.id<50)continue
 const n=row.id-50,x=4+n%2*580,y=4+Math.floor(n/2)*329
 ctx.drawImage(c,x,y,576,324)
 ctx.fillStyle='#101015de';ctx.fillRect(x+10,y+10,54,28)
 ctx.font='17px monospace';ctx.fillStyle='#f1d7b4';ctx.fillText('D'+String(n+1).padStart(2,'0'),x+21,y+30)
}
if(process.argv[2])fs.writeFileSync(process.argv[2],sheet.toBuffer('image/jpeg',94))
console.log('29 tapes animated, identical frames at 0s and 24s')

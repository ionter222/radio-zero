const {chromium}=require('playwright'), assert=require('node:assert/strict')
const url=process.argv[2]||'http://127.0.0.1:8765/'
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,args:['--no-sandbox']})
 try{
 const p=await browser.newPage({viewport:{width:800,height:450}})
 const errors=[],files=[]
 p.on('pageerror',e=>{errors.push(e.message);console.log(e.stack?.slice(0,200))})
 p.on('console',e=>{if(['error','warning'].includes(e.type()))console.log(e.text().slice(0,130))})
 p.on('request',r=>files.push(new URL(r.url()).pathname.split('/').pop()))
 await p.goto(url)
 await p.waitForTimeout(650)
 console.log('cold',files.length,await p.evaluate(()=>performance.getEntriesByType('navigation').concat(performance.getEntriesByType('resource')).reduce((a,x)=>a+x.encodedBodySize,0)))
 if(process.argv[3]==='baseline')return
 console.log(files)
 assert(!files.some(x=>/bank|^[1-9]|note.css|scene-(?!cabin)/.test(x)))
 await p.evaluate(()=>finishBoot?.())
 for(let n=0;n<29;n++){
  await p.evaluate(n=>switchTo(n),n)
  await p.waitForFunction(n=>activeScene?.id===n&&activeScene.ready&&(lostBand(n)||$('still').naturalWidth),n,{timeout:4500})
  let state=await p.evaluate(()=>[id,activeScene.key,!!activeScene.draw])
  if(state[1])assert(state[2],state.join())
  await p.waitForTimeout(80)
 }
 assert.equal(errors.length,0)
 console.log('normal 29 OK')
 await p.evaluate(()=>{for(let i=0;i<40;i++)switchTo([6,12,17,19,13,25,0][i%7]);switchTo(4)})
 await p.waitForTimeout(400)
 assert(await p.evaluate(()=>activeScene.id===4&&!activeScene.draw))
 for(const {id:n,poster,gallery} of require("./catalog.json").omega){
  await p.evaluate(n=>location.hash='ch=omega-'+n,n)
  if(gallery){
   await p.waitForSelector('#receiveArchive')
   assert.equal(await p.locator('#gateCode').count(),0)
   await p.click('#receiveArchive')
  }else if(n===1){
   await p.waitForSelector('#gateCode',{timeout:3000})
   assert(!files.includes(poster))
   await p.fill('#gateCode','132')
   await p.click('#gateForm button')
  }
  await p.waitForFunction(()=>darkSession?.timer,undefined,{timeout:4500})
  assert.equal(await p.locator('#gateCode:visible').count(),0)
  await p.click('#omegaLeave')
  assert(await p.evaluate(()=>!darkSession&&activeScene.id===4))
 }
 console.log('omega OK')
 await p.evaluate(()=>{location.hash='';cfg.memory.push(25);cfg.fav=[25];switchTo(25);save()})
 await p.reload()
 await p.waitForFunction(()=>activeScene?.id===25&&!!activeScene.draw&&cfg.fav.includes(25),undefined,{timeout:5000})
 await p.evaluate(()=>{cfg.low=true;switchTo(18)})
 assert(await p.evaluate(()=>activeScene.key===null))
 assert.equal(errors.length,0);console.log('rapid changes, bookmarks, low power OK')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

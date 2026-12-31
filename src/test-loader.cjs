// No network or npm packages needed.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict')
const read=name=>fs.readFileSync(__dirname+'/'+name,'utf8')
const {stations,omega}=require('./catalog.json')
const scripts=[],requests=[],images=new Set(),gates=[]
let failed=false
class Image{
 set src(url){images.add(this);requests.push(url);this.url=url}
 removeAttribute(){images.delete(this)}
 async decode(){if(failed)throw Error('simulated asset error')}
}
const dom={createElement:()=>({remove(){},getContext:()=>({createImageData:()=>({})})}),head:{append:s=>{
 scripts.push(s.src)
 setImmediate(()=>{if(s.src.includes('scene-archive')&&!s.src.includes('retry'))return s.onerror();vm.runInContext(read('../public/'+s.src.split("?")[0]),box);s.onload()})
}}}
const html=read('../public/index.html')
const data=html.slice(html.indexOf('const {stations,'),html.indexOf('function field('))
const box=vm.createContext({document:dom,Image,setTimeout,clearTimeout,console:{warn(){}},effects(){},toast(){},cfg:{low:false},URLSearchParams,location:{},omegaScreen:{},modal:{},sweep:null,stopScan(){},finishBoot:null,omegaGate:i=>gates.push(i)})
const run=s=>vm.runInContext(s,box)
run(data+read('loader.js'))
const drain=()=>new Promise(resolve=>setImmediate(resolve))
;(async()=>{
 run('prepareScene(0)')
 await drain()
 assert.deepEqual(requests,stations[0].layers)
 assert.equal(scripts.length,1)
 assert.equal(typeof run('activeScene.draw'),'function')
 assert(!requests.some(x=>/bank|2[345]\.webp/.test(x)))
 assert(run('stations.slice(0,29).every(s=>!s.poster||s.thumb)'))
 for(let i=0;i<40;i++)run('prepareScene('+[6,13,17,19,12,25,20,0][i%8]+')')
 await drain()
 assert.equal(run('activeScene.id'),0)
 assert.equal(images.size,4)
 assert.equal(scripts.length,6)
 for(let i=0;i<stations.length;i++){
  run('prepareScene('+i+')');await drain()
  assert.equal(images.size,stations[i].layers.length)
  assert.equal(run('!!activeScene.draw'),!!stations[i].renderer)
 }
 run('cfg.low=true;prepareScene(17)')
 assert.equal(images.size,0)
 failed=true;run('cfg.low=false;prepareScene(18)');await drain()
 assert(run('activeScene.ready&&!activeScene.draw'));assert.equal(images.size,0)
 failed=false;run('prepareScene(0);dropScene()');await drain()
 assert.equal(images.size,0)
 const launch=read('launch.js')
 run(launch.slice(launch.indexOf('function tuneLink'),launch.indexOf("window.addEventListener('hashchange'")))
 run(read('dark.js').split('function omegaList')[0])
 for(let n of [1,3,10,20,21,30,50,59])run("location.hash='#ch=omega-"+n+"';tuneLink()")
 assert.deepEqual(gates,[0,2,9,19,20,29,49,58]);assert.equal(run('omegaNumber(19)'),'20')
 assert(!requests.some(x=>/^2[345]\.webp/.test(x)))
 for(let row of omega){
  run("globalThis.paint=null;globalThis.session=loadRenderer('"+row.renderer+"'," +JSON.stringify([row.poster].filter(Boolean))+ ",draw=>globalThis.paint=draw,()=>{})")
  await drain();await drain();assert.equal(typeof run('paint'),'function',row.title);assert.equal(images.size,row.poster?1:0)
  run('session.dispose()');assert.equal(images.size,0)
 }
 assert.equal(scripts.filter(x=>x.includes('scene-archive')).length,2)
 console.log('OK: cold start, rapid tuning, 29 stations, fallback, resource cleanup, Ω 01/03/10/20/21/30/50/59 routes')
})().catch(e=>{console.error(e);process.exitCode=1})

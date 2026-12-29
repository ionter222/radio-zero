// Factories contain code only. Images, working canvases and lookup tables belong to one tune.
const sceneFactories=new Map(), pendingScripts=new Map()
let activeScene=null
function rendererFor(key){
 if(sceneFactories.has(key))return Promise.resolve(sceneFactories.get(key))
 if(pendingScripts.has(key))return pendingScripts.get(key)
 const task=new Promise((resolve,reject)=>{
  function attempt(retry){
   const script=document.createElement('script')
   const end=()=>{
    script.remove()
    const factory=sceneFactories.get(key)
    if(!factory&&!retry)return attempt(true)
    pendingScripts.delete(key)
    if(factory)resolve(factory)
    else reject(new Error('Missing scene: '+key))
   }
   script.onload=script.onerror=end
   script.src=sceneFiles[key]+(retry?'&retry=1':'')
   document.head.append(script)
  }
  attempt(false)
 })
 pendingScripts.set(key,task)
 return task
}
function loadRenderer(key,urls,success,failure){
 let alive=true
 const plates=urls.map(url=>{const img=new Image();img.src=url;return img})
 function dispose(){
  if(!alive)return
  alive=false;clearTimeout(timeout)
  for(const img of plates)img.removeAttribute('src')
  plates.length=0
 }
 function fail(error){
  if(!alive)return
  dispose();console.warn(key,error);failure()
 }
 const timeout=setTimeout(()=>fail('timeout'),20000)
 Promise.all([rendererFor(key),...plates.map(async(img,i)=>{
  try{await img.decode()}
  catch(error){
   if(!alive)throw error
   img.src=urls[i]+'?retry=1'
   await img.decode()
  }
 })]).then(([create])=>{
  if(!alive)return
  clearTimeout(timeout)
  success(create(plates))
 }).catch(fail)
 return {dispose}
}
function dropScene(){
 activeScene?.resources?.dispose()
 activeScene=null
}
function prepareScene(n){
 const info=stations[n],key=cfg.low&&n!==0?null:info.renderer
 if(activeScene?.id===n&&activeScene.key===key)return activeScene
 dropScene()
 const slot=activeScene={id:n,key,ready:!key}
 if(key)slot.resources=loadRenderer(key,info.layers,draw=>{
  if(activeScene!==slot)return
  slot.draw=draw;slot.ready=true;effects()
 },()=>{
  if(activeScene!==slot)return
  slot.draw=null;slot.ready=true
  toast('动态图层暂不可用 · 已保留静态画面')
 })
 return slot
}

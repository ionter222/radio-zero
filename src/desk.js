const toolsDesk=[['舱灯',71,77,29,()=>{cfg.dim=!cfg.dim;save();updateDesk();effects()}],['搜台天线',185,195,58,search],['磁带机',577,365,50,toggle],['接收屏',697,353,46,directory],['热饮 · 玻璃凝雾',630,413,23,()=>{cfg.foggy=!cfg.foggy;cabinState.wipes=[];save();updateDesk();effects();toast(cfg.foggy?'舷窗起雾 · 在玻璃上擦拭':'除雾已开启')}],['桌上星图',510,426,34,showDesk]]
const wxModes=['clear','rain','snow'],wxLabels=['晴夜','雨','雪']
function wxIndex(){return Math.max(0,wxModes.indexOf(cabinState.weather))}
function weatherKey(i,from=wxIndex()){
 const mode=wxModes[i]
 cabinState.dragWx=null
 cabinState.leverFrom=cfg.low?i:from
 cabinState.leverStart=performance.now()
 if(mode!==cabinState.weather){
  cabinState.previousWeather=cfg.low?null:cabinState.weather
  cabinState.wxStart=performance.now();cfg.weather=mode
  save();updateDesk()
 }
 if(mode!=='clear')init()
 weatherSound();syncPower()
 effects()
}
toolsDesk.push(['天气摇杆 · 左右拖动或轻点换挡',430,379,38,()=>weatherKey((wxIndex()+1)%3)])
function mountSelector(b){
 b.setAttribute('role','slider');b.setAttribute('aria-valuemin','0');b.setAttribute('aria-valuemax','2')
 let grab=null,skipClick=false
 const choose=e=>Math.max(0,Math.min(2,1+(e.clientX-grab.mid)/(24*grab.scale)))
 b.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||grab)return
  const r=b.getBoundingClientRect()
  grab={id:e.pointerId,mid:r.left+r.width/2,x:e.clientX,scale:r.width/76,moved:false}
  skipClick=false;b.setPointerCapture(e.pointerId)
 }
 b.onpointermove=e=>{
  if(!grab||grab.id!==e.pointerId)return
  if(Math.abs(e.clientX-grab.x)>3)grab.moved=true
  if(!grab.moved)return
  cabinState.dragWx=choose(e)
  if(cfg.low)effects()
 }
 b.onpointerup=e=>{
  if(!grab||grab.id!==e.pointerId)return
  const value=choose(e),snap=Math.round(value)
  const next=grab.moved||snap!==wxIndex()?snap:(wxIndex()+1)%3
  const from=cabinState.dragWx??wxIndex()
  grab=null;skipClick=true;weatherKey(next,from)
 }
 b.onlostpointercapture=b.onpointercancel=()=>{if(grab){grab=null;weatherKey(wxIndex(),cabinState.dragWx??wxIndex())}}
 b.onclick=e=>{if(!e.detail||!skipClick)weatherKey((wxIndex()+1)%3);skipClick=false}
 b.onkeydown=e=>{
  const i=wxIndex(),next={ArrowRight:i+1,ArrowLeft:i-1,ArrowUp:i+1,ArrowDown:i-1,Home:0,End:2}[e.key]
  if(next===undefined)return
  e.preventDefault();e.stopPropagation();weatherKey(Math.max(0,Math.min(2,next)))
 }
}
function updateDesk(){
 cabinState.weather=cfg.weather||'clear';cabinState.playing=playing;cabinState.lamp=!cfg.dim;cabinState.frost=!!cfg.foggy
 $('desk').hidden=id!==0
 const s=Math.max(innerWidth/900,innerHeight/506.25)
 for(const [i,[name,x,y,r]] of toolsDesk.entries()){
  const b=$('hot'+i)
  if(!b)continue
  const u=x*s+Math.max((innerWidth-900*s)*.57,-354*s),v=y*s+(innerHeight-506.25*s)*.5
  b.style.cssText='left:'+u+'px;top:'+v+'px;width:'+Math.max(40,r*1.8*s)+'px;height:'+Math.max(38,r*1.5*s)+'px'
  if(i===6){
   b.setAttribute('aria-valuenow',wxIndex());b.setAttribute('aria-valuetext',wxLabels[wxIndex()])
   b.style.width=76*s+'px';b.style.height=54*s+'px';b.style.touchAction='none';b.style.cursor='ew-resize'
  }
  b.hidden=u<0||u>innerWidth||v<0||v>innerHeight
 }
}
function showDesk(){
 openBox('desk','休息舱　/　02','<p class="routeInfo">舱压 101.3 kPa　·　双层舷窗密封正常</p><p>收起面板后，可直接点舱灯、天线、磁带机、接收屏和杯子。左右拨动磁带机左侧的摇杆，或轻点天气图标换挡。起雾后在玻璃上滑动擦拭。</p>'+toolsDesk.slice(0,5).map(([name],i)=>'<button class="action" data-desk="'+i+'">'+[cfg.dim?'打开舱灯':'关闭舱灯','天线 · 搜台',playing?'磁带机 · 暂停':'磁带机 · 接入信号','接收屏 · 台表',cfg.foggy?'舷窗 · 除雾':'热饮 · 让舷窗起雾'][i]+'</button>').join(''))
 body.insertAdjacentHTML('afterbegin','<small>窗外天气</small><div class="group">'+['晴夜','下雨','下雪'].map((n,i)=>'<button data-wx="'+i+'" class="'+(cabinState.weather===['clear','rain','snow'][i]?'active':'')+'">'+n+'</button>').join('')+'</div>')
 body.querySelectorAll('[data-wx]').forEach(b=>b.onclick=()=>{weatherKey(+b.dataset.wx);closeBox();fold(true);toast('窗外 · '+b.textContent)})
 body.querySelectorAll('[data-desk]').forEach(b=>b.onclick=()=>{closeBox();toolsDesk[b.dataset.desk][4]()})
}
for(let [i,[name,x,y,r,fn]] of toolsDesk.entries()){
 let b=document.createElement('button');b.id='hot'+i;b.title=name;b.setAttribute('aria-label',name);b.onclick=fn;if(i===6)mountSelector(b);$('desk').append(b)
}
let wipeId=null
function wipe(e){
 let s=Math.max(innerWidth/900,innerHeight/506.25)
 const x=(e.clientX-Math.max((innerWidth-900*s)*.57,-354*s))/s,y=(e.clientY-(innerHeight-506.25*s)*.5)/s
 const pts=cabinState.wipes
 if(y>333||pts.some(p=>Math.hypot(x-p[0],y-p[1])<19))return
 pts.push([x,y]);if(pts.length>200)pts.shift();if(cfg.low)effects()
}
document.addEventListener('pointermove',e=>{if(e.pointerId===wipeId)wipe(e)})
for(const event of ['pointerup','pointercancel'])document.addEventListener(event,e=>{if(wipeId===e.pointerId)wipeId=null})
window.addEventListener('resize',updateDesk)
$('still').addEventListener('load',()=>{if(!id)effects()})

function weatherSound(ramp=.36){
 if(!ctx||id||!scene.wx)return
 const m=$('omegaScreen').open?'clear':cfg.weather,t=ctx.currentTime
 const level=m==='rain' ? .27*cfg.rainVol/100 : m==='snow' ? .35*cfg.snowVol/100 : 0
 scene.wx.gain.setTargetAtTime(level,t,ramp)
 scene.wind.frequency.setTargetAtTime(m==='rain'?3350:265,t,.34)
}

const slugs='home pump mist descent ocean solar aurora night-train garden fungi lift park wall whales frost dome lunar meridian rain-city lighthouse eclipse meteor unknown earth moonport wheat trench tide salt'.split(' ')
const onlineRadio=/^https?:$/.test(location.protocol)
let installEvent=null
window.addEventListener('beforeinstallprompt',e=>{
 e.preventDefault();installEvent=e
 if(page==='install')showInstall()
})
window.addEventListener('appinstalled',()=>{installEvent=null;if(page==='install')showInstall()})
function showInstall(){
 const installed=matchMedia('(display-mode: standalone)').matches||navigator.standalone
 openBox('install','添加到主屏幕','<p>零号电台　/　RADIO ZERO</p>'+(installed?'<p>已从主屏幕启动。</p>':!onlineRadio?'<p>请在浏览器中打开在线版，再添加到主屏幕。</p>':(installEvent?'<button class="action route" id="installNow">安装零号电台</button>':'')+'<p>安卓 · 用 Chrome 打开本站，在菜单中选择「添加到主屏幕」或「安装应用」。</p><p>iPhone · 用 Safari 打开本站，在分享菜单中选择「添加到主屏幕」。</p><p class="routeInfo">如在聊天软件内打开，请先切换到系统浏览器。在线版需要联网接收。</p>')+'<button id="backSetup" class="action">返回系统</button>')
 if($('installNow'))$('installNow').onclick=async()=>{const ev=installEvent;installEvent=null;try{await ev.prompt();await ev.userChoice}catch{}if(page==='install')showInstall()}
 $('backSetup').onclick=settings
 modal.scrollTop=0
}
function stationTitle(title=channels[id][1]){document.title=title+' · 零号电台'}
function channelShare(omega=-1){
 const key=omega<0?slugs[id]:'omega-'+(omega+1)
 const title=omega<0?channels[id][1]:'异常频段 Ω 0'+(omega+1)
 const url=new URL(location.href);url.search='';url.hash='ch='+key
 const tip=omega>=0?'链接只会打开恐怖内容警告，仍需输入密码。':rare(id)?'打开后可接收 90 秒。已存台的听众可直接回放。':lostBand(id)?'这条频率已失联，只能收到雪花与底噪。':'打开链接直接调到此台。接入信号后开始播放声音。'
 openBox('share','分享频率','<p>'+title+'</p><p class="routeInfo">'+tip+'</p>'+(onlineRadio?'<input id="linkOut" readonly aria-label="频道链接"><button class="action route" id="copyLink">复制频道链接</button>'+(navigator.share?'<button class="action" id="sendLink">系统分享</button>':'')+'<p role="status" id="copyStatus" class="routeInfo"></p>'+(location.hostname.endsWith('chatgpt.site')?'<p class="routeInfo">此链接沿用当前站点的访问权限。</p>':''):'<p>本地文件无法生成他人可访问的链接，请在在线版分享。</p>')+'<button class="action" id="shareBack">返回</button>')
 modal.scrollTop=0
 $('shareBack').onclick=()=>omega<0?$('log').onclick():omegaGate(omega)
 if(!onlineRadio)return
 const field=$('linkOut'),status=$('copyStatus')
 field.value=url.href;field.onclick=()=>field.select()
 $('copyLink').onclick=async()=>{
  try{await navigator.clipboard.writeText(url.href);status.textContent='链接已复制'}
  catch{field.focus();field.select();status.textContent='已选中链接，请使用系统复制。'}
 }
 if($('sendLink'))$('sendLink').onclick=async()=>{try{await navigator.share({title:title+' · 零号电台',url:url.href})}catch(e){if(e.name!=='AbortError')status.textContent='请使用复制链接。'}}
}
function addShare(omega=-1){
 const b=document.createElement('button');b.className='action route';b.textContent='分享频道链接';b.onclick=()=>channelShare(omega);body.append(b)
}
function addSetup(){
 $('full').insertAdjacentHTML('beforebegin','<button class="action route" id="installApp">添加到主屏幕</button><button class="action" id="replayIntro">重看空间站唤醒</button>')
 $('installApp').onclick=showInstall
 $('replayIntro').onclick=()=>{closeBox();wakeStation(true)}
}
const boot=$('boot')
let finishBoot=null
function wakeStation(replay=false){
 if(!replay&&(cfg.awake||cfg.low||quietMotion.matches))return
 cfg.awake=true;save()
 const c=boot.querySelector('canvas'),g=c.getContext('2d'),label=boot.querySelector('.status')
 boot.classList.remove('out');boot.showModal();$('skipWake').focus()
 const w=c.width=innerWidth,h=c.height=innerHeight,start=performance.now()
 let timer
 function finish(){
  clearTimeout(timer);finishBoot=null
  boot.classList.remove('out');boot.close()
 }
 finishBoot=finish
 boot.oncancel=e=>{e.preventDefault();finish()}
 $('skipWake').onclick=finish
 function frame(){
  const t=(performance.now()-start)/1000
  if(t>3.34){boot.classList.add('out');timer=setTimeout(finish,400);return}
  label.textContent=t<1.04?'辅助电源接通':t<2.22?'天线阵列对准中':'接收机就绪'
  g.clearRect(0,0,w,h);g.fillStyle='#fff2d5'
  for(const [x,y,z] of stars){
   g.globalAlpha=.17+.4*z;g.fillRect(w*x,h*y,1.4,1.4)
  }
  g.globalAlpha=1;g.save();g.translate(w/2,h/2);g.strokeStyle='#f7af5a52';g.lineWidth=1
  const r=Math.min(w*.39,h*.37)
  for(let i=0;i<80;i++){
   const a=i*Math.PI/40
   if(Math.abs(Math.cos(a))<.57)continue
   g.beginPath();g.moveTo(Math.cos(a)*r,Math.sin(a)*r);g.lineTo(Math.cos(a)*(r+(i%5?3:10)),Math.sin(a)*(r+(i%5?3:10)));g.stroke()
  }
  const a=quietMotion.matches?0:Math.min(1,t/3.1)*Math.PI*2
  g.strokeStyle='#ffd299';g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r,3,0,Math.PI*2);g.stroke()
  g.restore();timer=setTimeout(frame,quietMotion.matches?300:42)
 }
 frame()
}
function tuneLink(){
 const code=new URLSearchParams(location.hash.slice(1)).get('ch')
 if(!code)return
 finishBoot?.()
 if(omegaScreen.open)leaveOmega()
 if(modal.open)closeBox()
 if(sweep)abortSearch()
 tuning=null;stopScan()
 if(/^omega-[123]$/.test(code)){omegaGate(Number(code.slice(-1))-1);return}
 const n=slugs.indexOf(code)
 if(n<0){toast('未识别此频率');return}
 if(rare(n)&&!stored(n)){
  const now=Date.now()
  visit={n,until:now+90000,back:cfg.id}
  cfg.previousBurst=n;cfg.burstEnds=visit.until;cfg.due=visit.until+360000;save()
 }
 switchTo(n);fold(false)
 if(!stored(n))toast('已接收分享频率 · 按「存台」保留')
}
window.addEventListener('hashchange',tuneLink)
if(new URLSearchParams(location.hash.slice(1)).has('ch'))tuneLink()
else wakeStation()

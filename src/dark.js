// Isolated manual receiver. No persistent station id, no previews.
const anomalies=omegaCatalog.map(s=>s.title)
const omegaNumber=i=>String(omegaCatalog[i].id).padStart(2,'0')
const tapes=omegaCatalog.map((s,i)=>s.gallery?-1:i).filter(i=>i>=0)
let deckUnlocked=false,tapeBox=Math.floor((tapes.length-1)/10)
function tapeCode(i){
 const n=tapes.indexOf(i)
 return String.fromCharCode(65+Math.floor(n/10))+String(n%10+1).padStart(2,'0')
}
function omegaList(gallery=false){
 if(!gallery)return tapeShelf()
 const rows=anomalies.map((s,i)=>omegaCatalog[i].gallery?'<button class="action" data-omega="'+i+'">◇ '+omegaNumber(i)+'　 /　'+s+'</button>':'').join('')
 openBox('omega','异境档案','<p>从旧频段整理出的空城、异星与无人设施。保留原档号，无需口令。</p>'+rows+'<button class="action" id="backList">返回台表</button>')
 body.querySelectorAll('[data-omega]').forEach(b=>b.onclick=()=>omegaGate(+b.dataset.omega))
 $('backList').onclick=directory
 modal.scrollTop=body.scrollTop=0
}
function lockDeck(){
 deckUnlocked=false
 if(darkSession)leaveOmega()
 tapeShelf()
}
function tapeShelf(){
 const boxes=['天线残响','无人值守','倒录信号','夜班梦录']
 const tabs=boxes.map((label,k)=>'<button data-box="'+k+'" aria-pressed="'+(k===tapeBox)+'">'+String.fromCharCode(65+k)+' '+label+'</button>').join('')
 const rows=tapes.slice(tapeBox*10,tapeBox*10+10).map(i=>'<button class="cassette" data-tape="'+i+'" aria-pressed="'+(i===darkSession?.index)+'"><b>'+tapeCode(i)+'</b>'+anomalies[i]+'</button>').join('')
 openBox('omega','VTR–00　/　磁带机','<p class="nightnote">天线拆除后，夜班员仍每天领走一卷空白带。交班表上，录像机的启动时间和他入睡的时间分秒不差。</p><small class="risk">⚠ 恐怖影像与低频声　·　'+(deckUnlocked?'已解锁，刷新后上锁':'已锁定，选带后查看警告')+'</small><div class="bins">'+tabs+'</div><div class="rack">'+rows+'</div><div class="bins"><button id="shelfBack">'+(darkSession?'返回播放':'返回台表')+'</button>'+(darkSession?'<button id="shareTape">分享本卷</button>':'')+(deckUnlocked?'<button id="lockShelf">上锁</button>':'')+'</div>')
 body.querySelectorAll('[data-box]').forEach(b=>b.onclick=()=>{tapeBox=+b.dataset.box;tapeShelf()})
 body.querySelectorAll('[data-tape]').forEach(b=>b.onclick=()=>omegaGate(+b.dataset.tape))
 $('shelfBack').onclick=darkSession?closeBox:directory
 if(deckUnlocked)$('lockShelf').onclick=lockDeck
 if(darkSession)$('shareTape').onclick=()=>channelShare(darkSession.index)
 modal.scrollTop=body.scrollTop=0
}
function underside(back){
 if(!noteStyles.isConnected)document.head.appendChild(noteStyles)
 openBox('underside','RX–00　 /　机身底面','<div id="metal"><div id="paper">这将会打破<br>美好与宁静，<br>请谨慎决定。<br><span>密码　132</span></div></div><button class="action" id="turnOver">翻回正面</button>')
 $('turnOver').onclick=back;modal.scrollTop=0
}
$('slip').onclick=()=>underside(closeBox)
function omegaGate(i){
 if(omegaCatalog[i].gallery){
  openBox('omega','◇ '+omegaNumber(i)+'　'+anomalies[i],'<p>异境档案　/　'+omegaCatalog[i].log+'</p><button class="action primary" id="receiveArchive">接收画面</button><button class="action" id="archives">返回异境档案</button>')
  addShare(i)
  $('receiveArchive').onclick=()=>{closeBox();receiveOmega(i)}
  $('archives').onclick=()=>omegaList(true)
  modal.scrollTop=body.scrollTop=0
  return
 }
 tapeBox=Math.floor(tapes.indexOf(i)/10)
 if(deckUnlocked){closeBox();receiveOmega(i);return}
 openBox('warning','磁带 '+tapeCode(i)+'　'+anomalies[i],'<p class="risk">⚠ 恐怖内容警告</p><p>接下来可能出现令人不安的巨型形体、凝视感和持续的低频声。感到不适时，可随时退出。</p><form id="gateForm" autocomplete="off"><label for="gateCode">输入三位机身口令</label><input id="gateCode" type="password" inputmode="numeric" maxlength="3" autocomplete="off"><span role="alert" id="gateError"></span><button class="action risk" type="submit">解锁并放入磁带</button></form><button class="action" id="lookBelow">翻看机身底面</button><button class="action" id="decline">返回磁带架</button>')
 modal.scrollTop=0
 addShare(i)
 $('decline').onclick=tapeShelf
 $('lookBelow').onclick=()=>underside(()=>omegaGate(i))
 $('gateForm').onsubmit=e=>{
  e.preventDefault()
  if(!modal.open||page!=='warning')return
  const ok=$('gateCode').value==='132';$('gateCode').value=''
  if(!ok){$('gateError').textContent='口令错误，带仓未解锁。';$('gateCode').focus();return}
  deckUnlocked=true;closeBox();body.replaceChildren();receiveOmega(i)
 }
}
const omegaScreen=$('omegaScreen')
let darkSession=null
// Filtered air, submerged noise and line hiss. One shared gain control.
function archiveNoise(ac,out,id){
 const profiles=[
  [115,4,0.28,3],[820,2,.15,6],[330,1,.66,5],[1550,.6,.28,3],
  [148,2,.48,13],[235,3,.47,6],[710,.8,.46,2],[970,5,.19,3],
  [470,4,.23,10],[810,1,.31,3],[3400,.8,.085,7],[748,.67,.51,4],
  [1150,.85,.37,9],[1660,4,.16,7],[2200,.8,.18,9],[170,1,.77,2],[219,4,.19,2],
  [142,2,.51,12],[1680,.8,.24,2],[198,6,.39,3],[1060,1,.27,7],[165,2,.66,3],
  [464,3,.43,5],[2490,4,.13,6],[872,.8,.42,4],[274,1,.48,2],[122,1,.43,8]
 ]
 const [freq,q,amp,rate]=profiles[(id-4)%profiles.length]
 const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),level=ac.createGain()
 const buf=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),data=buf.getChannelData(0)
 for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1
 src.buffer=buf;src.loop=true;filter.type='bandpass'
 filter.frequency.value=freq;filter.Q.value=q;level.gain.value=amp
 const mod=ac.createOscillator(),depth=ac.createGain()
 mod.frequency.value=rate/60;depth.gain.value=amp*.78
 mod.connect(depth);depth.connect(level.gain)
 src.connect(filter);filter.connect(level);level.connect(out);mod.start();src.start()
}
function ejectTape(s){
 clearTimeout(s.timer);s.resources?.dispose()
 if(s.audio)s.audio.close()
}
function receiveOmega(i){
 const prev=darkSession
 if(!omegaCatalog[i].gallery&&!deckUnlocked)return
 if(prev)ejectTape(prev)
 else{
  abortSearch();stopScan()
 }
 const s=darkSession={index:i,resume:prev?.resume??playing,vol:prev?.vol??cfg.vol,last:prev?.last}
 if(!prev){
  if(playing)toggle()
  clearTimeout(anim);dropScene();$('vid').pause()
 }
 const c=$('voidSky'),g=c.getContext('2d'),entry=omegaCatalog[i]
 g.fillStyle='#030405';g.fillRect(0,0,1280,720)
 s.gallery=!!entry.gallery
 if(!s.gallery)tapeBox=Math.floor(tapes.indexOf(i)/10)
 omegaScreen.classList.toggle('vcr',!s.gallery)
 $('omegaNext').textContent=s.gallery?'换台':'选带'
 $('omegaLeave').textContent=s.gallery?'×　返回电台':'⏏　退带回电台'
 $('omegaGain').setAttribute('aria-label',s.gallery?'档案音量':'磁带音量')
 $('omegaTitle').textContent=(s.gallery?'◇ '+omegaNumber(i):tapeCode(i))+'　'+anomalies[i]
 const log=$('omegaLog'),title=$('omegaTitle')
 log.textContent=(s.gallery?'观测记录':entry.id>=50?'夜班员录音转写':'带盒附注')+'　/　'+omegaCatalog[i].log
 log.hidden=true;title.setAttribute('aria-expanded','false')
 title.onclick=()=>{log.hidden=!log.hidden;title.setAttribute('aria-expanded',String(!log.hidden))}
 $('omegaPanel').hidden=false
 c.onclick=()=>$('omegaPanel').hidden=!$('omegaPanel').hidden
 stationTitle(anomalies[i]);if(!omegaScreen.open)omegaScreen.showModal();weatherSound(.025);syncPower()
 if(!prev)$('omegaLeave').focus()
 s.resources=loadRenderer(entry.renderer,[entry.poster,...(entry.layers||[])].filter(Boolean),draw=>{
  if(darkSession!==s)return
  const start=performance.now()
  function frame(){
   if(darkSession!==s||document.hidden)return
   draw(g,1280,720,entry.variant||0,(performance.now()-start)/1000)
   if(!cfg.low&&!quietMotion.matches)s.timer=setTimeout(frame,45)
  }
  s.frame=frame;frame()
 },()=>{if(darkSession===s){leaveOmega();toast('接收失败，已返回原台')}})
 const slider=$('omegaGain'),key=$('omegaMute')
 function setLevel(v){
  if(v)s.last=v
  s.vol=v;slider.value=v;key.textContent=v?'静音':'开声'
  if(s.out)s.out.gain.setTargetAtTime(v*.0013,s.audio.currentTime,v?.45:.015)
 }
 slider.oninput=()=>setLevel(+slider.value)
 key.onclick=()=>setLevel(s.vol?0:s.last||25)
 slider.disabled=false
 setLevel(s.vol)
 try{
  const ac=s.audio=new AudioContext(),out=s.out=ac.createGain()
  out.gain.value=0;out.connect(ac.destination);ac.resume()
  const base=entry.hz,voice=entry.renderer!=='omega'?i%3:entry.variant||0
  if(s.gallery||entry.renderer!=='omega')archiveNoise(ac,out,entry.id===2?6:entry.id)
  if(!s.gallery)[1,1.017,2.01,3.09+voice*.26,6.03+voice].forEach((ratio,j)=>{
   const o=ac.createOscillator(),level=ac.createGain(),lfo=ac.createOscillator(),mod=ac.createGain()
   o.frequency.value=base*ratio;level.gain.value=[.44,.24,.17,.075,.028][j]
   mod.gain.value=level.gain.value*.75;lfo.frequency.value=(j+1+voice)/60
   lfo.connect(mod);mod.connect(level.gain);lfo.start();o.connect(level);level.connect(out);o.start()
  })
  setLevel(s.vol)
 }catch{key.textContent='无音频';slider.disabled=true}
}
function leaveOmega(next=false,restore=true){
 const s=darkSession;if(!s)return
 darkSession=null;ejectTape(s);$('omegaTitle').onclick=$('voidSky').onclick=null
 $('omegaMute').onclick=$('omegaGain').oninput=null
 $('voidSky').width=1280
 omegaScreen.close();stationTitle()
 if(restore){video();effects()}
 if(restore){weatherSound();syncPower()}
 if(restore&&s.resume&&!playing)toggle()
 if(next)omegaList(s.gallery)
}
$('omegaLeave').onclick=()=>leaveOmega()
function stepTape(d){
 if(!deckUnlocked||!darkSession||darkSession.gallery||modal.open)return
 receiveOmega(tapes[(tapes.indexOf(darkSession.index)+d+tapes.length)%tapes.length])
}
$('omegaNext').onclick=()=>darkSession?.gallery?leaveOmega(true):tapeShelf()
$('tapeLock').onclick=lockDeck
$('tapePrev').onclick=()=>stepTape(-1)
$('tapeForward').onclick=()=>stepTape(1)
omegaScreen.onkeydown=e=>{
 if(e.repeat||e.target.tagName==='INPUT'||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')stepTape(e.key==='ArrowLeft'?-1:1)
}
omegaScreen.oncancel=e=>{e.preventDefault();leaveOmega()}
window.addEventListener('pagehide',()=>{deckUnlocked=false;leaveOmega(false,false);if(['warning','underside','omega'].includes(page))closeBox();if($('gateCode'))$('gateCode').value=''})
modal.addEventListener('close',()=>{if(!modal.open&&$('gateCode'))$('gateCode').value=''})

document.addEventListener('visibilitychange',()=>{
 if(!darkSession)return
 clearTimeout(darkSession.timer)
 if(!document.hidden)darkSession.frame?.()
})

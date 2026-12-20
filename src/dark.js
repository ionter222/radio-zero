// Isolated manual receiver. No persistent station id, no previews.
const anomalies=['日全食之后','水位线以上','低云人口普查']
function omegaList(){
 openBox('omega','Ω　异常频段','<p class="risk">⚠ 可能含有恐怖画面与压迫性声音。自动搜台已跳过此频段。</p>'+anomalies.map((s,i)=>'<button class="action" data-omega="'+i+'">Ω 0'+(i+1)+'　 /　'+s+'</button>').join('')+'<button class="action" id="backList">返回台表</button>')
 body.querySelectorAll('[data-omega]').forEach(b=>b.onclick=()=>omegaGate(+b.dataset.omega))
 $('backList').onclick=directory
 modal.scrollTop=0
}
function underside(back){
 openBox('underside','RX–00　 /　机身底面','<div id="metal"><div id="paper">这将会打破<br>美好与宁静，<br>请谨慎决定。<br><span>密码　132</span></div></div><button class="action" id="turnOver">翻回正面</button>')
 $('turnOver').onclick=back;modal.scrollTop=0
}
$('slip').onclick=()=>underside(closeBox)
function omegaGate(i){
 openBox('warning','Ω 0'+(i+1)+'　'+anomalies[i],'<p class="risk">⚠ 恐怖内容警告</p><p>接下来可能出现令人不安的巨型形体、凝视感和持续的低频声。感到不适时，可随时退出。</p><form id="gateForm" autocomplete="off"><label for="gateCode">输入三位接收密码</label><input id="gateCode" type="password" inputmode="numeric" maxlength="3" autocomplete="off"><span role="alert" id="gateError"></span><button class="action risk" type="submit">确认并接收</button></form><button class="action" id="lookBelow">翻看机身底面</button><button class="action" id="decline">取消，返回台表</button>')
 modal.scrollTop=0
 addShare(i)
 $('decline').onclick=directory
 $('lookBelow').onclick=()=>underside(()=>omegaGate(i))
 $('gateForm').onsubmit=e=>{
  e.preventDefault()
  if(!modal.open||page!=='warning')return
  const ok=$('gateCode').value==='132';$('gateCode').value=''
  if(!ok){$('gateError').textContent='密码错误，信号仍被隔离。';$('gateCode').focus();return}
  closeBox();body.replaceChildren();receiveOmega(i)
 }
}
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
const omegaScreen=$('omegaScreen')
let darkSession=null
function receiveOmega(i){
 if(darkSession)return
 abortSearch();stopScan()
 const s=darkSession={resume:playing,vol:cfg.vol}
 if(playing)toggle()
 clearTimeout(anim)
 const c=$('voidSky'),g=c.getContext('2d'),img=new Image()
 g.fillStyle='#030405';g.fillRect(0,0,1280,720)
 $('omegaTitle').textContent='Ω 0'+(i+1)+'　'+anomalies[i]
 const log=$('omegaLog'),title=$('omegaTitle')
 log.textContent='观测记录　/　'+['当地日全食预计持续 4 分 12 秒。\n第 91 天，日食仍停在接收机正上方。','过去六小时，水位上涨了十七米。\n出口也上升了十七米。','殖民地撤离完毕，地表人口归零。\n三天后，气象站申请把低云计入人口。'][i]
 log.hidden=true;title.setAttribute('aria-expanded','false')
 title.onclick=()=>{log.hidden=!log.hidden;title.setAttribute('aria-expanded',String(!log.hidden))}
 $('omegaPanel').hidden=false
 c.onclick=()=>$('omegaPanel').hidden=!$('omegaPanel').hidden
 stationTitle(anomalies[i]);omegaScreen.showModal();weatherSound(.025);syncPower()
 $('omegaLeave').focus()
 img.onload=()=>{
  if(darkSession!==s)return
  let start=performance.now()
  function frame(){
   if(darkSession!==s)return
   renderOmega(g,img,i,(performance.now()-start)/1000)
   if(!cfg.low&&!quietMotion.matches)s.timer=setTimeout(frame,45)
  }
  frame()
 }
 img.onerror=()=>{if(darkSession===s){leaveOmega();toast('接收失败，已返回原台')}}
 img.src=darkPics[i]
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
  const base=[55,73.42,46.25][i]
  ;[1,1.017,2.01,3.09+i*.26,6.03+i].forEach((ratio,j)=>{
   const o=ac.createOscillator(),level=ac.createGain(),lfo=ac.createOscillator(),mod=ac.createGain()
   o.frequency.value=base*ratio;level.gain.value=[.44,.24,.17,.075,.028][j]
   mod.gain.value=level.gain.value*.75;lfo.frequency.value=(j+1+i)/60
   lfo.connect(mod);mod.connect(level.gain);lfo.start();o.connect(level);level.connect(out);o.start()
  })
  setLevel(s.vol)
 }catch{key.textContent='无音频';slider.disabled=true}
}
function leaveOmega(next=false,restore=true){
 const s=darkSession;if(!s)return
 darkSession=null;clearTimeout(s.timer)
 if(s.audio)s.audio.close()
 $('omegaMute').onclick=$('omegaGain').oninput=null
 $('voidSky').width=1280
 omegaScreen.close();stationTitle();effects()
 if(restore){weatherSound();syncPower()}
 if(restore&&s.resume&&!playing)toggle()
 if(next)omegaList()
}
$('omegaLeave').onclick=()=>leaveOmega()
$('omegaNext').onclick=()=>leaveOmega(true)
omegaScreen.oncancel=e=>{e.preventDefault();leaveOmega()}
window.addEventListener('pagehide',()=>{leaveOmega(false,false);if(['warning','underside','omega'].includes(page))closeBox();if($('gateCode'))$('gateCode').value=''})
modal.addEventListener('close',()=>{if(!modal.open&&$('gateCode'))$('gateCode').value=''})

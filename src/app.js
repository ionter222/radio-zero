const $=id=>document.getElementById(id), paths={
timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M12 14l3-4M10 2h4m-2 0v3m6 3 2-2',
settings:'M9 4L10 2h4l1 2 2 1 2-.3 2 3.4-1.5 2v3.8l1.5 2-2 3.4-2-.3-2 1-1 2h-4l-1-2-2-1-2 .3-2-3.4 1.5-2v-3.8L3 8.1l2-3.4L7 5Z M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
full:'M3 9V4h6M15 4h6v5M3 15v5h6m6 0h6v-5',prev:'M5 5h1v14H5zM19 5v14L8 12z',next:'M19 5h-1v14h1zM5 5v14l11-7z',play:'M6 4L20 12 6 20Z',pause:'M6 5h3v14H6zM15 5h3v14h-3z',vol:'M11 4L5 9H2v6h3l6 5zM15 8q4 4 0 8m3-11q7 7 0 14',silent:'M11 4L5 9H2v6h3l6 5zM16 9l6 6m0-6-6 6',
heart:'M12 21 3 12C-2 5 7-1 12 6c5-7 14-1 9 6Z',mix:'M5 3v9m0 4v5M12 3v4m0 4v10M19 3v11m0 4v3M2 12h6v4H2zM9 7h6v4H9zM16 14h6v4h-6z',list:'M3 5h1m4 0h13M3 12h1m4 0h13M3 19h1m4 0h13',close:'M5 5l14 14M19 5 5 19',check:'M4 12l5 5L20 6'};
function icon(k,f=false){return '<svg viewBox="0 0 24 24" fill="'+(f||['play','pause','next','prev'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(b=>{b.insertAdjacentHTML('afterbegin',icon(b.dataset.i));b.setAttribute('aria-label',b.title)})
const channels=[
[0,'零号空间站','本地信号','深空环境','Orbiting Home','通风系统','接收机底噪','你把飞船停在二号气闸。舱内还留着一点空气，头盔里能听见天线转动的声音。接收机的电源键下压着一张纸，背面是十年前的值班表。',50,57,2.7],
[7,'七号泵站','地球','雨夜工业区','After the Last Train','雨幕','远方铁轨','信号延迟二十年。泵站的窗户彻夜亮着，每隔一段时间，有一班列车经过河面。',31,50,2],
[18.6,'雾海','格里泽港','晨雾高架','Fogbound','高空风声','机组低鸣','当地清晨五点。雾气淹过了下层住宅区，最早的通勤列车已经开往塔群。',43,54,2.4],
[27.1,'下行','深井城','第十一层','Below the Surface','风井回声','升降机','升降机铭牌上的最后一层是十一层。轿厢停稳后，你还听得见脚下的列车。',38,49,2.8],
[32.16,'海洋行星','ELP-032','第四观测站','Tidal Letters','海浪','海岸风声','这颗星球几乎全部被海洋覆盖。观测站已经有三百一十七年无人维护，灯塔至今仍在定时闪烁。',48,73,2.25],
[88.8,'恒星遗迹','赫利俄斯','戴森球外缘','The Unfinished Sun','遥测噪声','谐振低音','人类离开以后，自动工程船仍然每天校正轨道。最近一次回报里，又有一块采能板完成了安装。',33,50,3.3],
[101.2,'极光哨所','白夜星','北纬八十度','Polar Dispatch','雪原风声','短波底噪','天线结冰以后，值班员每天都得爬上去敲一遍。交班簿最后一行写着，明早别叫醒我，等太阳出来再说。',46,56,3.2],
[113.7,'峡谷夜车','赤峡','西线高架','Last Crossing','峡谷长风','车轮声','列车过桥时，车厢里的灯总会暗一下。旧时刻表说，过了这道桥就能看见海。',41,41,2.2],
[124.4,'雨林水道','青穹','旧温室','Rain Almanac','落雨','泄水口','温室停用的第九年，根系顶开了检修门。现在从门口进去，要沿着水声才能找到路。',49,53,2.65],
[139.9,'地下菌海','蓝井','地下渡口','Undercurrent','洞风','滴水','摆渡人靠菌伞的明暗辨认水位。今晚亮到了第三排，木屋门口的台阶只剩一级。',39,53,3.65],
[152.3,'轨道升降港','暮环','赤道缆索','Counterweight','热风','牵引机','上行舱运走了最后一批住户。下行舱里只有一筐从轨道农场寄回来的橘子。',36,55,2.95],
[188.8,'沉没乐园','潮汐湾','旧游园地','After Closing','水岸晚风','小浪','潮水漫过了售票窗。摩天轮已经停了许多年，每晚闭园前，海面上仍会依次亮起七盏灯。',45,36,2.8],
[196.13,'高墙之外','白垩星','613 层检修道','Across the Inversion','高空风','拉索低鸣','爬到六百一十三层，雨声突然停了。墙外的风把两条红布吹得笔直。我们试着亮了一下检修灯。隔着一整片云海，远塔也亮了一下。',47,60,3.45],
[203.4,'暮鲸回游','绯海','浮花崖','Soundings','云上风','鲸鸣','天快黑了，第一头鲸从花崖旁游过。我们把麦克风伸到崖外，耳机里传来两声更小的回应。',41,74,4.1],
[218.6,'封冻风口','砾川','北坡进气井','Still Blades','山谷风','风道共鸣','值班表上写着每周三清一次雪。风机停转后的第九十七个冬天，雪终于漫过了门槛。',38,49,4.65],
[247.2,'潮下穹顶','溟星','旧城大浴场','Glass Bells','深水','气泡','海水从穹顶灌进来那天，人们把钟拆走了。现在每天正午，透明的钟又从池底一口一口升起。',48,39,3.85],
[279.9,'月背监听','弦月','悬挂天文台','Quiet Arc','稀薄气流','接收机','旧天文台的天线始终朝着脚下。把接收器调慢八倍，终于听清了云层里的雷声。',36,76,5.15],
[301.7,'失落子午环','望星台','南天仪室','Meridian','云层风','铜环共振','刻度上的铜字已经磨平。月亮升到缺口时，隔着云层还能听到对面校时的低音。',43,37,3.8],
[326.4,'倒悬雨城','晴渊','第七蓄水区','Overflow','瀑布','峡谷风','旱季的最后一晚，城底的三道闸门打开了。山谷里的人把空桶放在院子里，等着明早的雨。',40,41,3.15],
[355.8,'雾潮灯塔','青屿','外海航标','Green Water','海风','涌浪','航道早已改线。守塔人仍把灯留了一盏，给每年从北方飞回来的鸟。',45,60,4.5],
[361.08,'食甚','环尘带','内环观测阵列','Corona','太阳风','天线低鸣','日冕观测专线。仅在主星被遮住时开机。',39,54,5.2],
[377.13,'群星落雪','北穹','雪线天文台','Perseids','山风','雪声','流星监测台共用画面。三座穹顶同时朝北时，能看到整场流星雨。',47,58,3.4],
[398.47,'未标明的夜面','来源不明','轨道相机','Distant Lights','舱内风声','遥测','遥测时间比本站早二十年。坐标栏是空的。',42,64,4.7]]
let offset=0,last=5
const presets=[0,1,4,6,12,13,17,19]
const lostBand=n=>n===23||n===24
const expired=[
 ['地球夜面','从渤海往东北，沿着灯火能找到沈阳。'],
 ['月港全景','七号泊位。腊月二十七，年前最后一班回地球的船。']
]
expired.forEach(([name,note],i)=>channels.push([410.09+i*.01,name,'信号中断','太阳系','仅接收底噪','接收底噪','短波干扰',note,40,50,4]))
channels.push(
 [356.4,'大穗原','穗星','北部粮区','Late Harvest','麦浪','高空风','收割机从塔下出发，往东开了十二天，还在同一块田里。',48,65,3.6],
 [357.2,'负三百米的春天','白原','越冬沟七区','First Thaw','风雪','供暖机组','核冬天的第十九年，七区学校申请在沟底增设一门课。孩子们想知道，雪融化以后是什么样子。',43,33,4.9],
 [358.1,'满潮线','沉湾','旧船闸','High Water','远浪','闸室回声','旧海图上，拱顶下方标着三座城镇。今天是这一带水位最低的一天。',45,34,4.2],
 [359.6,'盐湖校时台','余晖','西岸','Sun Marks','晚风','授时长音','每年有两天，太阳会从最后两根标柱之间落下。沿岸各站在这时把钟拨回六点。',50,46,4.5])
const total=channels.length
const bandOf=n=>lostBand(n)?23:rare(n)?20:n>=17?17:n>=13?13:n>=6?6:0
const bandLetter=n=>({0:'A',6:'B',13:'C',17:'D',20:'X',23:'E'})[bandOf(n)]
const nextBand=()=>({0:6,6:13,13:17,17:cfg.memory.some(rare)?20:23,20:23,23:0})[offset]
const stored=n=>lostBand(n)||cfg.memory.includes(n)
const known=()=>channels.map((c,i)=>i).filter(i=>stored(i)||i===id)
let slots=[],sweep=null,storageOK=true
function mapSlots(){
 offset=bandOf(id);slots=known().filter(n=>bandOf(n)===offset)
 last=slots.length-1;position=slots.indexOf(id);dial.setAttribute('aria-valuemax',last)
}
function keys(){
 let fresh=!stored(id),fav=cfg.fav.includes(id)
 $('like').textContent=fresh?'存台':fav?'已藏':'收藏'
 $('like').classList.toggle('active',fresh||fav)
 $('like').title=fresh?'将这个频率写入台表':fav?'取消收藏':'收藏频道'
 $('scanKey').textContent=sweep?'停止':'搜台'
 $('scanKey').classList.toggle('active',!!sweep)
 $('like').disabled=!!sweep
 waiting()
 $('band').textContent='波段 '+bandLetter(nextBand())
 $('band').setAttribute('aria-label','切换至 '+bandLetter(nextBand())+' 频段')
}
function writeMemory(){
 wake()
 if(sweep)return
 if(!stored(id)){
  if(rare(id)&&!remainingBurst()){signalTick();return}
  cfg.memory.push(id);cfg.id=id;save();transport()
  toast(storageOK?(rare(id)?'已留存回放 · ':'已存台 · ')+channels[id][1]:'浏览器未开放存储，仅本次保留')
 }else{
  let fav=cfg.fav.includes(id)
  cfg.fav=fav?cfg.fav.filter(i=>i!==id):[...cfg.fav,id]
  save();transport();toast(fav?'已取消收藏':'已收藏 · '+channels[id][1])
 }
}
function directory(){
 if(sweep)abortSearch()
 const initial=presets.map((n,i)=>entry(n,i+1)).join('')
 const found=cfg.memory.slice(presets.length).map((n,i)=>entry(n,i+11)).join('')
 const lostRow=n=>'<button data-n="'+n+'" class="silent lost '+(id===n?'tuned':'')+'"><small>'+(n===23?'09':'10')+'　/　信号中断　'+(id===n?'已调入':'调入 ↗')+'</small><strong>'+channels[n][1]+'</strong><p>'+channels[n][7]+'</p></button>'
 const old=lostRow(23)+lostRow(24)
 function entry(i,no){
  let c=channels[i]
  return '<button data-n="'+i+'" class="chan '+(i===id?'selected':'')+'"><img alt="" src="'+images[i]+'"><div class="copy"><strong>'+c[1]+'</strong><small>'+String(no).padStart(2,'0')+'　'+(rare(i)?'回放':bandLetter(i))+' · '+c[0].toFixed(2)+' MHz</small></div>'+(i===id?icon('check'):cfg.fav.includes(i)?icon('heart',true):'')+'</button>'
 }
 const home='<div class="memo"><small>交班簿　/　最后一页</small><p>掉电后只剩十条。九号和十号已经收不到了，先别擦。换好保险丝，按「搜台」从头扫，收到的记得存。</p></div>'
 const temp=stored(id)?'':'<button class="action primary" id="keep">存台 · '+channels[id][1]+'</button>'
 let rows=filter?cfg.memory.map((n,i)=>cfg.fav.includes(n)?entry(n,i<8?i+1:i+3):'').join('')+[23,24].filter(n=>cfg.fav.includes(n)).map(lostRow).join(''):(home+temp+'<button class="action" id="find">搜台　／　寻找新信号</button>'+initial+old+found)
 openBox('list','零号站 · 台表','<div class="group"><button id="all" class="'+(!filter?'active':'')+'">记录 '+(cfg.memory.length+2)+'</button><button id="stars" class="'+(filter?'active':'')+'">收藏 '+cfg.fav.length+'</button></div>'+(rows||'<p>收听已存频道时按「收藏」，可把它留在这里。</p>'))
 body.querySelector('.group').insertAdjacentHTML('beforeend','<button id="omega">⚠ 异常频段</button>')
 $('omega').onclick=omegaList
 $('all').onclick=()=>{filter=false;directory()};$('stars').onclick=()=>{filter=true;directory()}
 if($('find')){$('find').onclick=()=>{closeBox();search()};if(incoming()>=0)$('find').textContent='接收偶发信号'}
 if($('keep'))$('keep').onclick=()=>{writeMemory();directory()}
 body.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{closeBox();lock(+b.dataset.n)})
 modal.scrollTop=0;body.scrollTop=0
}
function abortSearch(){
 if(!sweep)return
 cancelAnimationFrame(sweep.raf);sweep=null;stopScan();transport();wake()
}
function search(){
 if(sweep){abortSearch();return}
 if(tuning)return
 signalTick()
 const target=incoming()
 if(target<0&&cfg.memory.filter(n=>!rare(n)).length===24){toast('常规频段已扫完');return}
 if(!playing)toggle()
 clearTimeout(notice);$('toast').style.opacity=0
 fold(false);stopScan();clearTimeout(hide)
 const candidates=channels.map((_,i)=>i).filter(i=>!stored(i)&&!rare(i))
 const dest=target>=0?target:candidates.find(i=>i>cfg.cursor)??candidates[0]
 const start=rare(dest)?360:dest<=cfg.cursor?0:channels[cfg.cursor]?.[0]||0
 const end=channels[dest][0],dur=1550+Math.min(2050,(end-start)*26)
 const task=sweep={dest,start,end,hz:start,begin:performance.now(),dur,raf:0}
 keys();interfere(1);crackle(.95)
 function run(now){
  if(task!==sweep)return
  let p=clamp((now-task.begin)/dur,0,1)
  task.hz=start+(end-start)*(1-(1-p)**1.35)
  scanFilter.frequency.setTargetAtTime(620+task.hz*4+85*Math.sin(p*25),ctx.currentTime,.05)
  readout()
  if(p<1){task.raf=requestAnimationFrame(run);return}
  sweep=null
  if(rare(dest)){
   if(incoming()!==dest){stopScan();transport();signalTick();return}
   visit.back=id
  }else cfg.cursor=dest
  save();keys();lock(dest)
  toast(rare(dest)?'偶发信号 · 按「存台」留存回放':'捕获信号 · 按「存台」写入台表')
 }
 run(task.begin)
}
function sweepMeter(g,w,h){
 const {hz,end}=sweep
 const left=14,right=w-14,y=h*.72
 const low=clamp(hz-35,0,rare(sweep.dest)?340:300),high=low+60
 const X=f=>left+(f-low)/60*(right-left)
 g.font='10px monospace';g.textAlign='left';g.fillStyle='#ffce89'
 g.fillText('RZ–00   /   AUTO SEEK',left,15)
 g.textAlign='right';g.fillText(rare(sweep.dest)?'X / 360 — 400':'0 — 360 MHz',right,15)
 g.strokeStyle='#82502d';g.lineWidth=1;g.beginPath()
 for(let i=Math.ceil(low);i<=high;i++){let a=X(i);g.moveTo(a,y);g.lineTo(a,y+(i%10?4:9))}
 g.stroke();g.textAlign='center'
 for(let i=Math.ceil(low/10)*10;i<=high;i+=10)g.fillText(i,X(i),y+20)
 for(let i of cfg.memory){if(channels[i][0]<low||channels[i][0]>high)continue;g.fillStyle='#96683f';g.fillRect(X(channels[i][0])-1,y-10,2,10)}
 const s=X(hz),gl=g.createLinearGradient(s-w*.16,0,s,0)
 gl.addColorStop(0,'#f49a3100');gl.addColorStop(1,'#f49a314f')
 g.fillStyle=gl;g.fillRect(s-w*.16,23,w*.16,y-23)
 g.strokeStyle='#ffb258';g.beginPath()
 for(let a=left;a<=right;a++){
  let k=Math.exp(-(((a-s)/8)**2)),m=Math.max(0,1-(end-hz)/8)
  g.lineTo(a,y-5-(.04+.06*Math.abs(Math.sin(a*7+hz*.35))+k*(.11+m*.6))*h*.55)
 }
 g.stroke();g.fillStyle='#ffe3a1';g.fillRect(s-1,21,2,y-13)
}

let cfg={id:0,cursor:-1,memory:[...presets],vol:57,levels:[],rainVol:34,snowVol:32,fav:[],staticFx:true,staticSound:true,low:false,crt:true,hide:true}
try{Object.assign(cfg,JSON.parse(localStorage.radiozero13||'{}'))}catch{}
// Upgrade only inherited settings once. Later explicit choices, even 0, are retained.
cfg.levels=channels.map((_,k)=>{
 const defaults=k===0?[80,18,5]:[80,48,24]
 const old=cfg.levels?.[k]
 return defaults.map((v,i)=>{
  const n=old?.[i]
  if(!Number.isFinite(n)||(!cfg.mix28&&n===[56,48,24][i]))return v
  return Math.min(100,Math.max(0,n))
 })
})
cfg.mix28=true
cfg.memory=[...new Set([...presets,...cfg.memory.filter(n=>Number.isInteger(n)&&channels[n]&&!lostBand(n))])]
cfg.fav=cfg.fav.filter(stored)
if(!stored(cfg.id))cfg.id=0
let id=cfg.id,playing=false,ctx,bus,receiver,music,sleepAudio,scene,source,gains=[],beat=0,nextTime=0,file=null,lastVol=60,notice,hide,deadline=0,remain=0,mins=25,page='',filter=false
const save=()=>{try{localStorage.radiozero13=JSON.stringify(cfg);storageOK=true}catch{storageOK=false}}
function toast(s){$('toast').textContent=s;$('toast').style.opacity=1;clearTimeout(notice);notice=setTimeout(()=>$('toast').style.opacity=0,2100)}
function gain(parent,v=1){let g=ctx.createGain();g.gain.value=v;g.connect(parent);return g}
function init(){
 if(ctx)return
 ctx=new AudioContext()
 const limit=ctx.createDynamicsCompressor();limit.threshold.value=-14;limit.connect(ctx.destination)
 bus=gain(limit,cfg.vol/100);receiver=gain(bus,0);music=gain(receiver,cfg.levels[id][0]/100);source=ctx.createMediaElementSource($('tape'));source.connect(music)
 const buf=ctx.createBuffer(2,ctx.sampleRate*8,ctx.sampleRate)
 for(let k=0;k<2;k++){const a=buf.getChannelData(k);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
 ctx.bufferNoise=buf;build();setInterval(schedule,180)
}
function build(){
 if(!ctx)return
 let old=scene
 if(old){clearInterval(old.job);old.wx?.gain.setTargetAtTime(0,ctx.currentTime,.042);old.out.gain.setTargetAtTime(0,ctx.currentTime,.042);setTimeout(()=>{old.sources.forEach(s=>{try{s.stop()}catch{}});old.wx?.disconnect();old.out.disconnect()},1700)}
 scene={out:gain(receiver,0),sources:[]};scene.out.gain.setTargetAtTime(1,ctx.currentTime,.23)
 gains=cfg.levels[id].map((_,i)=>gain(scene.out,mixLevel(i)))
 if(!id){
  const w=ctx.createBufferSource();w.buffer=ctx.bufferNoise;w.loop=true
  scene.wx=gain(bus,0);scene.wind=ctx.createBiquadFilter();scene.wind.type='lowpass'
  w.connect(scene.wind);scene.wind.connect(scene.wx);w.start(0,5.6);scene.sources.push(w);weatherSound()
 }
 const freq=[[430,3000],[1750,98],[680,64],[290,83],[1250,510],[810,48],[490,2650],[370,84],[2230,810],[327,1500],[590,57],[410,1050],[648,73],[470,86],[1010,62],[330,850],[375,55],[680,74],[1640,412],[590,1070],[440,78],[608,2310],[375,65],[1450,480],[620,2300],[1700,480],[810,56],[1030,84],[555,73]][id]
 freq.forEach((f,k)=>{
 if(id===13&&k)return;let node,filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=f
 if(f>90){node=ctx.createBufferSource();node.buffer=ctx.bufferNoise;node.loop=true;node.connect(filter);node.start(0,k*3)}
 else{node=ctx.createOscillator();node.frequency.value=f;node.connect(filter);node.start()}
 let amp=gain(gains[k+1],f<=90?.096:f<500?.68:.39)
 filter.connect(amp)
 const lfo=ctx.createOscillator();lfo.frequency.value=[.09,.051,.11,.23,.148,.076,.071,.115,.126,.052,.095,.16,.058,.068,.087,.12,.041,.069,.105,.084,.061,.085,.11,.036,.067,.127,.064,.084,.041][id]*(k?1.25:1)
 lfo.connect(gain(amp.gain,amp.gain.value*(id===4||id===19?.76:id===12?.55:.24)));lfo.start()
 scene.sources.push(node,lfo)
 })
 if(id===7||id===9||id===15||id===13){
 const ch=id,port=scene
 const tick=()=>{
  if(scene!==port||ctx.state!=='running')return
  const t=ctx.currentTime
  if(ch===13){
   const voice=ctx.createOscillator(),v=gain(gains[2],0)
   voice.frequency.setValueAtTime(137,t);voice.frequency.exponentialRampToValueAtTime(205,t+1.7);voice.frequency.exponentialRampToValueAtTime(119,t+4.8)
   v.gain.linearRampToValueAtTime(.075,t+1.6);v.gain.exponentialRampToValueAtTime(.0001,t+5.3)
   voice.connect(v);voice.start(t);voice.stop(t+5.4)
  }else if(ch===9||ch===15){let hz=690+Math.random()*650
   let s=ctx.createOscillator(),m=gain(gains[2],0)
   s.frequency.setValueAtTime(hz*.66,t);s.frequency.exponentialRampToValueAtTime(hz,t+.034)
   m.gain.linearRampToValueAtTime(.036,t+.008);m.gain.exponentialRampToValueAtTime(.0001,t+.6)
   s.connect(m);s.start(t);s.stop(t+.64)
  }else{
   for(let a of [0,.14]){let m=gain(gains[2],0),s=ctx.createOscillator()
    s.frequency.value=111;m.gain.setValueAtTime(0,t+a);m.gain.linearRampToValueAtTime(.063,t+a+.012);m.gain.exponentialRampToValueAtTime(.0001,t+a+.18)
    s.connect(m);s.start(t+a);s.stop(t+a+.19)}
  }
 }
 port.job=setInterval(tick,ch===7?640:ch===13?13500:ch===15?2240:3520)
 }
 beat=0;nextTime=ctx.currentTime+.05;volume();syncPower()
}
function note(at,midi,v,dest,len){
 let osc=ctx.createOscillator(),g=gain(dest,0)
 osc.type='sine';osc.frequency.value=440*2**((midi-69)/12)
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+.042);g.gain.exponentialRampToValueAtTime(.0001,at+len)
 osc.connect(g);osc.start(at);osc.stop(at+len+.01);osc.onended=()=>g.disconnect()
}
function schedule(){
 if(!playing||!ctx||file||lostBand(id)||cfg.ambientOnly)return
 let now=ctx.currentTime;if(nextTime<now)nextTime=now+.04
 const root=channels[id][8],unit=channels[id][10]/4
 while(nextTime<now+1.35){
 let j=Math.floor(beat/8)%4
 let n=root+[[0,-5,-9,-7],[0,5,-2,3],[0,-2,-4,-5],[0,-4,-7,-2],[0,4,5,-3],[0,-7,-5,-9],[0,7,4,-5],[0,-2,5,3],[0,2,7,5],[0,-5,3,-2],[0,-3,-5,-7],[0,3,5,-2],[0,-5,2,-3],[0,5,9,7],[0,-5,-2,-7],[0,2,-3,5],[0,-7,-5,2],[0,5,-3,2],[0,3,7,-2],[0,-5,-2,5],[0,5,-5,2],[0,2,-2,7],[0,-2,-5,-7],[],[],[0,5,2,-5],[0,-5,-2,-7],[0,7,5,2],[0,4,7,5]][id][j]
 let base=gains[0]
 if(beat%8===0){[0,7,14].forEach((k,i)=>note(nextTime+i*.16,n+k,.118-i*.024,base,unit*13))}
 if(beat%3===0||Math.random()<.36){
 let b=root+[0,2,4,7,9,12,14][Math.floor(Math.random()*7)]+12
 if([1,3,5,7,9,11].includes(id))b=root+[0,3,5,7,10,12,15][Math.floor(Math.random()*7)]+12
 note(nextTime,b,.095,base,unit*6);note(nextTime+.012,b+12,.021,base,unit*2);note(nextTime+unit*.75,b,.024,base,unit*6)
 }
 beat++;nextTime+=unit
 }
}
function range(e,v){e.value=v;e.style.setProperty('--pct',v+'%')}
function mixLevel(i){
 if(i===0&&(file||cfg.ambientOnly))return 0
 if(lostBand(id))return cfg.staticSound?cfg.levels[id][i]*.0015:0
 return cfg.levels[id][i]/100
}
function volume(){
 if(ctx){
 let t=ctx.currentTime,L=cfg.levels[id];bus.gain.setTargetAtTime(cfg.vol/100,t,.025);music.gain.setTargetAtTime(L[0]/100,t,.05)
 gains.forEach((g,i)=>g.gain.setTargetAtTime(mixLevel(i),t,.06))
 }
 save()
}
function transport(){
 updateDesk()
 oscilloscope()
 readout()
 document.body.classList.toggle('on',playing);$('play').setAttribute('aria-pressed',playing)
 $('song').textContent=currentTitle()
 keys()
}
function weatherActive(){
 return id===0&&(cfg.weather==='rain'||cfg.weather==='snow')&&!$('omegaScreen').open
}
function syncPower(){
 if(!ctx)return
 clearTimeout(sleepAudio)
 receiver.gain.setTargetAtTime(playing?1:0,ctx.currentTime,.018)
 if(playing||weatherActive())ctx.resume().catch(()=>{})
 else sleepAudio=setTimeout(()=>{if(!playing&&!weatherActive())ctx.suspend().catch(()=>{})},650)
}
function toggle(){
 if(sweep)abortSearch()
 init();playing=!playing
 syncPower()
 if(playing){schedule();tapePlay()}else $('tape').pause()
 transport();wake()
}
function switchTo(n){
 clearTimeout(lockTimer);id=(n+total)%total;if(stored(id))cfg.id=id;mapSlots();save();stationTitle();let c=channels[id]
 driftStart=performance.now()/1000
 $('freq').textContent=c[0].toFixed(2).padStart(5,'0')+' MHz'
 $('sky').style.setProperty('--pos',c[9]+'%')
 $('still').hidden=lostBand(id);if(!lostBand(id))$('still').src=images[id];video();build();transport();wake();effects()
}
function video(){
 let v=$('vid');v.pause();v.style.opacity=0;v.removeAttribute('src');v.load()
 if(movies[id]&&!cfg.low){v.src=movies[id];v.muted=true;v.play().catch(()=>{})}
}
$('vid').onplaying=()=>{$('vid').style.opacity=1}
const modal=$('modal'),body=$('body')
function openBox(key,title,html){
 page=key;modal.querySelector('h2').textContent=title;body.innerHTML=html
 if(!modal.open)modal.showModal()
}
function closeBox(){modal.close();page='';wake()}
modal.onclose=()=>{page='';wake()}
modal.onclick=e=>{if(e.target===modal){let b=modal.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeBox()}}
$('close').onclick=closeBox
function mixer(){
 const c=channels[id],ch=id
 const strips=[['总音量',cfg,'vol'],['音乐',cfg.levels[ch],0],[c[5],cfg.levels[ch],1],[c[6],cfg.levels[ch],2]]
 if(ch===0){
  strips.push(['雨声',cfg,'rainVol'],['雪天风声',cfg,'snowVol'])
  const active=cfg.weather==='snow'?5:4
  if(active>0)strips.splice(2,0,strips.splice(active,1)[0])
 }
 openBox('mix','混音台','<small>'+c[1]+'</small>'+strips.map(([s],i)=>'<div class="section audioStrip"><label class="row between" for="r'+i+'">'+s+'<span></span></label><input id="r'+i+'" type="range"></div>').join('')+(ch===0?'<button class="action" id="rainOnly">'+(!playing&&ctx&&cfg.weather==='rain'&&cfg.rainVol?'停雨 · 恢复晴夜':'只听雨声')+'</button><small class="wxHint">天气声独立于电台。拨回晴夜即可关闭。</small>':'')+'<button class="action" id="records">曲库　/　<span id="trackNow"></span>　↗</button><button class="action" id="import">＋ 导入本地音乐</button>')
 $('trackNow').textContent=currentTitle()
 if(!ch)$('rainOnly').onclick=()=>{
  const stop=!playing&&ctx&&cfg.weather==='rain'&&cfg.rainVol
  if(!stop&&!cfg.rainVol)cfg.rainVol=34
  if(playing)toggle()
  weatherKey(stop?0:1)
  save();closeBox();fold(true)
 }
 $('records').onclick=records
 strips.forEach(([,target,key],i)=>{
  const e=$('r'+i)
  function update(v){range(e,v);e.previousElementSibling.lastChild.textContent=v+'%'}
  update(target[key])
  e.oninput=()=>{
   const v=+e.value;target[key]=v;update(v)
   if(key==='rainVol'||key==='snowVol'){
    if(weatherActive()){init();weatherSound(.025);syncPower()}
    $('rainOnly').textContent=!playing&&ctx&&cfg.weather==='rain'&&cfg.rainVol?'停雨 · 恢复晴夜':'只听雨声'
    save()
   }
   else volume()
  }
 })
 $('import').onclick=()=>$('file').click()

}
function settings(){
 openBox('settings','接收机设置',[['low','低功耗 · 静止画面'],['staticFx','换台雪花'],['staticSound','调频沙沙声'],['crt','屏幕扫描线'],['hide','播放时自动隐藏控件']].map(([k,l])=>'<button class="section row between" style="width:100%;height:54px" data-setting="'+k+'">'+l+'<small>'+(cfg[k]?'开启':'关闭')+'</small></button>').join('')+'<button class="action" id="full">切换全屏</button><p>青灯亮时按「接收」可收听偶发信号，倒计时结束前按「存台」可随时回放。按「搜台」从低频向高频扫描，略过已存台。捕获后按「存台」保留，或继续搜台。扫到尽头会从头再找。未存的台切走后要重新搜索。记录保存在当前浏览器。S 搜台或停止。点接入信号收听。点星图选台，左右拖动频率数字或滚动滚轮搜台。下滑隐藏，上滑展开，也可以轻点风景。音乐可调音量。点击台名可读信号档案。零号空间站的台名下还有「操作休息舱」。<br>空格　播放 / 暂停<br>← →　切换频道<br>M　静音　　H　收起或展开　　F　全屏</p><small>RADIO ZERO　/　LOCAL 20</small>')
 $('full').insertAdjacentHTML('beforebegin','<label class="row between">换台花屏<select id="texture"><option value="-1">随机轮换</option>'+rfNames.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select></label>')
 $('texture').value=cfg.noise??-1
 $('texture').onchange=e=>{cfg.noise=+e.target.value;save()}
 $('full').insertAdjacentHTML('afterend','<button class="action" id="aboutStation">关于零号电台 · 开源与许可</button>')
 $('aboutStation').onclick=()=>{
  openBox('about','关于零号电台',document.querySelector('#station-info .project-notes').outerHTML+'<button class="action" id="backToSettings">返回设置</button>')
  $('backToSettings').onclick=settings
  modal.scrollTop=0
 }
 addSetup();$('full').onclick=fullscreen;body.querySelectorAll('[data-setting]').forEach(b=>b.onclick=()=>{let k=b.dataset.setting;cfg[k]=!cfg[k];save();if(k==='low'){video();effects()}apply();volume();settings()})
}
function apply(){document.querySelector('.scan').classList.toggle('none',!cfg.crt)}
function timerText(v){return [Math.floor(v/60),v%60].map(x=>String(x).padStart(2,'0')).join(':')}
function timerBox(){
 openBox('timer','专注计时','<div class="big mono" id="counter">'+timerText(remain||mins*60)+'</div><div class="group" style="justify-content:center">'+[15,25,45,60].map(n=>'<button data-m="'+n+'" class="'+(mins===n?'active':'')+'">'+n+' 分</button>').join('')+'</div><button class="action primary" id="run">'+(deadline?'暂停':remain?'继续':'开始专注')+'</button><button class="action" id="reset">重置</button><p class="mini">时间到时提示一声，电台继续播放。</p>')
 function reset(){deadline=remain=0;tick();timerBox()}
 body.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mins=+b.dataset.m;reset()})
 $('reset').onclick=reset
 $('run').onclick=()=>{if(deadline){deadline=0;timerBox()}else{if(!playing&&!weatherActive())toggle();deadline=Date.now()+1000*(remain||mins*60);closeBox()}tick()}
}
function tick(){

 if(deadline){remain=Math.max(0,Math.ceil((deadline-Date.now())/1000))
 if(!remain){deadline=0;wake();toast('本次专注结束，休息一下吧');if(playing||weatherActive()&&ctx)[659,494].forEach((v,i)=>note(ctx.currentTime+.34*i,i?71:76,.21,bus,2));if(page==='timer')timerBox()}}
 $('timer').classList.toggle('count',!!remain);$('timer').classList.toggle('active',!!remain)
 $('remaining').textContent=remain?timerText(remain):'计时'
 if($('counter'))$('counter').textContent=timerText(remain||mins*60)
}
const tray=document.querySelector('main'),grip=$('grip')
let folded=false,gesture=null
function depth(){return tray.offsetHeight-grip.offsetHeight+40}
function slide(y){tray.style.setProperty('--y',Math.min(depth(),Math.max(0,y))+'px')}
function fold(v){
 folded=v;tray.classList.remove('drag');tray.classList.toggle('fold',v)
 $('bar').inert=v
 grip.setAttribute('aria-expanded',!v);grip.title=v?'上拉或点击展开':'下拉或点击隐藏';grip.setAttribute('aria-label',grip.title)
 slide(v?depth():0);wake()
}
function wake(){
 clearTimeout(hide)
 if(!sweep&&!folded&&cfg.hide&&playing&&!gesture&&!tuning&&!modal.open)hide=setTimeout(()=>{if(!modal.open&&!gesture&&!document.hidden)fold(true)},8500)
}
grip.onclick=()=>fold(!folded)
document.addEventListener('pointerdown',e=>{
 if($('boot').open||$('omegaScreen').open||tuning||modal.open||gesture||!e.isPrimary||e.button!==0)return
 clearTimeout(hide)
 if($('desk').contains(e.target))return
 if(!id&&cfg.foggy&&!tray.contains(e.target)&&e.clientY<innerHeight*.64){wipeId=e.pointerId;wipe(e);return}
 gesture={x:e.clientX,y:e.clientY,start:folded?depth():0,id:e.pointerId,drag:false,scene:!tray.contains(e.target)&&e.target!==$('lamp')}
})
document.addEventListener('pointermove',e=>{
 const a=gesture;if(!a||a.id!==e.pointerId)return
 const dy=e.clientY-a.y
 if(!a.drag&&Math.abs(dy)>7&&Math.abs(dy)>Math.abs(e.clientX-a.x)){
  a.drag=true;tray.classList.add('drag');document.body.setPointerCapture(a.id)
 }
 if(a.drag)slide(a.start+dy)
})
let suppress=0
document.addEventListener('click',e=>{if(e.detail&&performance.now()<suppress){e.preventDefault();e.stopImmediatePropagation()}},true)
document.addEventListener('pointerup',e=>{
 const a=gesture;if(!a||a.id!==e.pointerId)return
 gesture=null
 const dy=e.clientY-a.y
 if(a.drag){suppress=performance.now()+140;fold(Math.abs(dy)>24?dy>0:folded)}
 else if(a.scene&&Math.abs(e.clientX-a.x)<8&&Math.abs(dy)<8)fold(!folded)
 else wake()
})
document.addEventListener('pointercancel',()=>{gesture=null;fold(folded)})
tray.addEventListener('pointermove',()=>{if(!gesture&&!tuning)wake()})
window.addEventListener('resize',()=>slide(folded?depth():0))
function fullscreen(){
 if(document.fullscreenElement)document.exitFullscreen()
 else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>toast('此环境不支持全屏'))
 else toast('请使用浏览器全屏功能')
}
function mute(){if(cfg.vol){lastVol=cfg.vol;cfg.vol=0}else cfg.vol=lastVol;volume()}
$('like').onclick=writeMemory;$('scanKey').onclick=search
$('log').onclick=()=>{let c=channels[id];if(lostBand(id))openBox('log',c[1],'<small>信号中断　/　'+c[0].toFixed(2)+' MHz</small><p>'+c[7]+'</p>');else openBox('log','信号档案','<img class="preview" src="'+images[id]+'"><p>'+c[1]+'　·　'+c[0].toFixed(2)+' MHz</p><small>'+c[2]+' · '+c[3]+'</small><p>'+c[7]+'</p><small>RX / '+c[4]+'</small>');if(!id){body.insertAdjacentHTML('beforeend','<button class="action" id="controls">操作休息舱 · 切换天气</button>');$('controls').onclick=showDesk}addShare()}

$('band').onclick=()=>lock(known().find(i=>bandOf(i)===nextBand()));$('play').onclick=toggle;$('mix').onclick=mixer;$('list').onclick=directory;$('timer').onclick=timerBox;$('settings').onclick=settings
document.addEventListener('keydown',e=>{
 if($('boot').open||$('omegaScreen').open||modal.open||e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey||e.altKey)return
 wake()
 if(e.repeat&&e.key.toLowerCase()==='s')return
 const fn={s:search,escape:abortSearch,' ':toggle,arrowright:()=>seek(id+1),arrowleft:()=>seek(id-1),f:fullscreen,h:()=>fold(!folded),m:mute}[e.key.toLowerCase()]
 if(fn){e.preventDefault();fn()}
})
document.addEventListener('visibilitychange',wake)
const stars=field(715).slice(0,210)
let anim
let driftStart=0
// Frame count / 15 for the four WebMs. Other periods are exact integer oscillations.
const loopSeconds=[1224,12,32,56,48,358/15,48,48,48,48,48,48,64,72,72,72,72,120,120,120,60,60,60,0,0,72,72,72,72]
function drawStation(g,w,h,id,t,z){
 g.clearRect(0,0,w,h)
 let scale=Math.max(w/(z.naturalWidth||w),h/(z.naturalHeight||h)),sw=z.naturalWidth*scale,sh=z.naturalHeight*scale
 function point(a,b){return [a*sw-(sw-w)*channels[id][9]/100,b*sh-(sh-h)/2]}
 function light(a,b,r,color,intensity){
 let [x,y]=point(a,b),q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+color+','+intensity+')');q.addColorStop(1,'rgba('+color+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
 if(id>=25)openPlains(g,w,h,id,t,z)
 else if(rare(id))rareView(g,w,h,id,t)
 else if(id>=17)weather(g,w,h,id,t)
 else if(id>=13)driftScene(g,w,h,id,t)
 else if(id>=6)landscape(g,w,h,id,t)
 else if(id===0||id===4){
 const phase=2*Math.PI*(t/loopSeconds[id]%1)
 for(let [a,b,r] of stars){if(b>(id===0?.45:.53))continue;let [x,y]=point(a,b);g.fillStyle='rgba(211,240,255,'+(.4+.37*Math.sin(phase*(1+Math.floor(16*r))+b*800))+')';g.fillRect(x,y,r*2,r*2)}
 if(id===0){
 cabin(g,w,h,t)
 }else{
 let k=.5+.5*Math.cos(phase*11);light(.823,.244,sw*.051,'255,181,88',k*.82)
 for(let [a,b,r] of stars){let [x,y]=point(a+.012*Math.sin(phase*8+r*77),.706+b*.29);g.fillStyle='rgba(126,232,255,'+Math.max(0,.36*Math.sin(phase*16+65*r))+')';g.fillRect(x,y,2+r*sw*.024,1)}
 }
 }
}
function effects(){
 clearTimeout(anim)
 let c=$('fx'),g=c.getContext('2d'),w=c.width=innerWidth,h=c.height=innerHeight
 if($('omegaScreen').open)return
 if(lostBand(id))return offlineRaster(c,g)
 if(cfg.low){if(id===0)cabin(g,w,h,0);return}
 function loop(){
 const t=performance.now()/1000
 drawStation(g,w,h,id,t-driftStart,$('still'))
 anim=setTimeout(loop,id>=17?Math.max(8,43-(performance.now()-t*1000)):id>=6?42:50)
 }
 loop()
}
window.onresize=()=>{effects();oscilloscope()}
const dial=$('dial'),knob=$('knob'),hiss=$('snow')
let tuning=null,position=cfg.id,lockTimer,noiseControl,scanFilter,lastWheel=0
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
function noiseInit(){
 const s=ctx.createBufferSource();s.buffer=ctx.bufferNoise;s.loop=true
 scanFilter=ctx.createBiquadFilter();scanFilter.type='bandpass';scanFilter.Q.value=.65
 noiseControl=gain(receiver,0);s.connect(scanFilter);scanFilter.connect(noiseControl);s.start()
}
function crackle(v){
 if(!ctx)return
 if(!noiseControl)noiseInit()
 const t=ctx.currentTime
 scanFilter.frequency.setTargetAtTime(560+position*300,t,.045)
 noiseControl.gain.setTargetAtTime(cfg.staticSound?v*.012:0,t,.035)
 scene.out.gain.setTargetAtTime(1-v,t,.065)
 music.gain.setTargetAtTime(cfg.levels[id][0]/100*(1-v),t,.055)
}
function readout(){
 if(sweep){
  $('name').textContent='搜索信号';$('sig').textContent='SCAN';$('addr').textContent='A — D'
  $('freq').textContent=sweep.hz.toFixed(2).padStart(5,'0');$('source').textContent='扫描中'
  tray.style.setProperty('--power',Math.max(2,100-(sweep.end-sweep.hz)*13)+'%');paint();return
 }
 let p=position,i=Math.floor(p),j=Math.round(p),a=channels[slots[i]][0],b=channels[slots[Math.min(i+1,last)]][0]
 let strength=1-loss
 $('freq').textContent=(a+(b-a)*(p-i)).toFixed(2).padStart(5,'0')
 $('name').textContent=strength>.45?channels[slots[j]][1]:'搜索信号'
 $('sig').textContent= settling || tuning || p!==slots.indexOf(id) ?'SCAN':!stored(id)?'NEW':playing?'LOCK':'STBY'
 $('addr').textContent=(bandLetter(id))+' / '+(lostBand(slots[j])?(slots[j]===23?'09':'10'):stored(slots[j])?String(cfg.memory.indexOf(slots[j])+(presets.includes(slots[j])?1:3)).padStart(2,'0'):'--')
 $('power').textContent=playing?'断开信号':'接入信号'
 $('source').textContent=strength>.45?channels[slots[j]][2]:'搜索中'
 tray.style.setProperty('--power',(lostBand(slots[j])?0:Math.round(100*strength))+'%')
 $('play').title=playing?'暂停接收':'接收信号'
 $('play').setAttribute('aria-label',playing?'断开收听':'接收信号')
 if(lostBand(slots[j])&&!tuning)$('sig').textContent='LOST'
 waiting();dial.setAttribute('aria-valuenow',p.toFixed(2));dial.setAttribute('aria-valuetext',$('freq').textContent+' MHz')

 
 paint()
}
function margin(){return dial.clientWidth<500?26:42}
function paint(){
 const w=dial.clientWidth,h=dial.clientHeight,c=dial.firstChild,r=Math.min(3,devicePixelRatio||1)
 if(!w||!h)return
 if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){c.width=Math.round(w*r);c.height=Math.round(h*r)}
 const g=c.getContext('2d');g.setTransform(r,0,0,r,0,0);g.clearRect(0,0,w,h)
 if(sweep){sweepMeter(g,w,h);return}
 const pad=margin(),x=p=>last?pad+(w-2*pad)*p/last:w/2,y=i=>h*[.46,.27,.48,.3,.45,.25,.46][i],t=cfg.low?0:performance.now()/1000
 const amber='#ffc478',faint='#97552b',line=(a,b,u,v,color,width=1)=>{g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.moveTo(a,b);g.lineTo(u,v);g.stroke()}
 function ring(u,v,R,color,fill=false){g.beginPath();g.arc(u,v,R,0,Math.PI*2);if(fill){g.fillStyle=color;g.fill()}else{g.lineWidth=1;g.strokeStyle=color;g.stroke()}}
 g.save()
 g.beginPath();g.rect(0,0,w,h*.74);g.clip()
 for(let k=0;k<13;k++){g.beginPath();g.ellipse(-12,h*.92,(k+1)*w*.118,(k+1)*h*.125,-.1,0,Math.PI*2);g.strokeStyle='#a65a262e';g.stroke()}
 for(let k=0;k<11;k++)line(0,h*.88,w,k*h*.13-h*.65,'#ab68301c')
 for(let k=1;k<94;k++){g.fillStyle=k%4?'#b97e3a55':'#ffce8599';g.fillRect((k*119.37)%w,((k*k*13.6)%h),1.2,1.2)}
 g.textAlign='left';g.font='10px monospace';g.fillStyle='#e4a964';g.fillText(w>525?(offset===23?'RZ–00   /   EARTH RELAY':offset===20?'RZ–00   /   X BAND':offset===17?'RZ–00   /   CLOUD RELAY':offset===13?'RZ–00   /   TIDAL RELAY':offset?'RZ–00   /   OUTER RELAY':'RZ–00   /   DEEP SPACE RELAY'):(offset===23?'地月中继':offset===20?'窄带接收':offset===17?'云层频段':offset===13?'云海频段':offset?'外环频段':'零号电台'),10,13)
 
 let j=Math.floor(position),u=x(position),v=y(j)+(y(Math.min(last,j+1))-y(j))*(position-j)
 if(position>.12){
 let sx=x(0),sy=y(0),cx=(u+sx)/2,cy=Math.max(-h*.04,Math.min(v,sy)-(u-sx)*.17)
 g.beginPath();g.moveTo(sx,sy);g.quadraticCurveTo(cx,cy,u,v);g.strokeStyle='#ffb55eaa';g.lineWidth=1;g.stroke()
 if(playing){let m=1-(t*.4%1);g.shadowBlur=7;g.shadowColor='#ff8438';ring(sx+(u-sx)*m,(1-m)**2*sy+2*m*(1-m)*cy+m*m*v,2.3,'#fff2af',true);g.shadowBlur=0}
 }
 line(u,v,u,h*.78,'#ffb76888')
 for(let i=0;i<=last;i++){
 let a=x(i),b=y(i),active=Math.abs(i-position)<.15,ink=active?'#ffe5ab':'#e6ac67',R=h<100?5:7
 g.save();g.translate(a,b)
 ring(0,0,R+1,'#18110b',true)
 if(slots[i]===12){
  line(-9,7,9,7,ink);line(-6,6,-2,-5,ink);line(6,6,2,-5,ink);line(-6,-4,6,-4,ink);line(0,-4,0,-11,ink);ring(0,-11,1.5,ink,true)
 }else if(i===0&&!offset){
 g.strokeStyle=ink;g.lineWidth=1.4;g.strokeRect(-3,-3,6,6);line(-10,0,10,0,ink);g.strokeRect(-10,-3,4,6);g.strokeRect(6,-3,4,6)
 }else{
 ring(0,0,R,ink);g.save();g.beginPath();g.arc(0,0,R,0,7);g.clip()
 for(let o=-R;o<R;o+=2)line(-R,o,Math.sqrt(R*R-o*o)*(.65*Math.cos(i*2)),o,ink)
 g.restore()
 if(i===2||i===5){g.beginPath();g.ellipse(0,0,R*1.65,R*.42,-.44,0,7);g.strokeStyle=ink;g.stroke()}
 if(i===4)ring(9,-7,1.7,ink,true)
 }
 if(active){
 let q=R+5;g.shadowColor='#ff8a26';g.shadowBlur=4
 for(let k=0;k<4;k++){line(q-4,q,q,q,amber);line(q,q,q,q-4,amber);g.rotate(Math.PI/2)}
 g.shadowBlur=0
 if(playing)ring(0,0,q+3+(t%2)*4,'rgba(255,176,78,'+(.47-.23*(t%2))+')')
 }
 g.fillStyle=ink;g.textAlign='center';g.font=(w<380?'10':'12')+'px system-ui'
 g.fillText(['本站','地球','格里泽','深井城','海洋星','赫利俄斯','白夜星','赤峡','青穹','蓝井','暮环','潮汐湾','白垩星','绯海','砾川','溟星','弦月','望星台','晴渊','青屿','环尘带','北穹','未知'][slots[i]],0,R+(h<100?12:17))
 g.restore()
 }
 g.restore()
 let Y=h*.765
 line(6,Y,w-6,Y,'#b07640a0')
 for(let i=0;i<=last*20;i++){
 let a=x(i/20);line(a,Y,a,Y+(i%20===0?8:i%5===0?5:2),i%20===0?amber:faint)
 }
 g.textAlign='center';g.font=(w<375?(offset&&w<332?'9':'10'):'11')+'px monospace'
 slots.map(n=>channels[n]).forEach((ch,i)=>{g.fillStyle=i===Math.round(position)?'#ffe4a4':'#c98e54';g.fillText(ch[0].toFixed(2).padStart(5,'0'),x(i),h-4)})
 g.shadowColor='#ff963d';g.shadowBlur=7;g.fillStyle='#ff9745';g.fillRect(u-1,Y-8,2,17)
 g.beginPath();g.moveTo(u-4,Y-8);g.lineTo(u+4,Y-8);g.lineTo(u,Y-2);g.fill();g.shadowBlur=0
}
const grain=document.createElement('canvas');grain.width=grain.height=127
const gc=grain.getContext('2d'),dust=gc.createImageData(127,127)
for(let i=0;i<dust.data.length;i+=4){let k=Math.random()*256;dust.data[i]=dust.data[i+1]=dust.data[i+2]=k;dust.data[i+3]=255}
gc.putImageData(dust,0,0);tray.style.setProperty('--dust','url('+grain.toDataURL()+')')
// The noise raster only runs while detuned. A rolling sync band moves independently of the grain.
const raster=hiss.getContext('2d'),quietMotion=matchMedia('(prefers-reduced-motion: reduce)')
let rfFrame=0,previous=-Infinity,loss=0,settling=false,rfEnd
function rfGrain(t){
 const scale=Math.min(.85,(rfMode===0?560:338)/Math.max(innerWidth,innerHeight))
 const w=Math.max(1,Math.round(innerWidth*scale)),h=Math.max(1,Math.round(innerHeight*scale))
 if(hiss.width!==w||hiss.height!==h){hiss.width=w;hiss.height=h}
 noiseFrame(raster,w,h,t,rfMode)
}
function interfere(amount){
 loss=amount
 hiss.style.opacity=cfg.staticFx?amount:0
 if(!amount||!cfg.staticFx){
  cancelAnimationFrame(rfFrame);rfFrame=0;previous=-Infinity
  $('sky').style.transform=''
  return
 }
 if(!rfFrame){
  nextRF()
  rfGrain(previous=performance.now())
  if(!cfg.low&&!quietMotion.matches)rfFrame=requestAnimationFrame(roll)
 }
}
function roll(t){
 if(t-previous>=32){
  rfGrain(previous=t)
  const shift=(Math.random()-.5)*loss*1.8
  $('sky').style.transform='scale('+(1+loss*.021)+') translateX('+shift+'%)'
 }
 rfFrame=requestAnimationFrame(roll)
}
function stopScan(){
 clearTimeout(lockTimer);clearTimeout(rfEnd);settling=false
 hiss.style.transition='none';interfere(0);crackle(0)
}
function preview(p){
 clearTimeout(lockTimer);clearTimeout(rfEnd);settling=false;hiss.style.transition='none'
 p=clamp(p,0,last)
 let j=Math.round(p),dist=Math.abs(p-j),v=Math.min(1,dist*4.5)
 if(dist<.22&&slots[j]!==id&&stored(id))switchTo(slots[j])
 else if(!stored(id)&&slots[j]!==id)v=1
 position=p;interfere(v);crackle(v);readout()
}
function lock(n=0){
 if(sweep)abortSearch()
 let dest=(n+total)%total,change=dest!==id,drag=tuning?.moved
 tuning=null
 if(!playing)toggle()
 if(!change&&!loss){position=slots.indexOf(id);readout();wake();return}
 clearTimeout(lockTimer);clearTimeout(rfEnd)
 settling=true;hiss.style.transition='none'
 interfere(change?1:loss)
 if(change)switchTo(dest)
 position=slots.indexOf(id);crackle(loss);readout();wake()
 const calm=quietMotion.matches||cfg.low
 lockTimer=setTimeout(()=>{
  crackle(0)
  const duration=calm?125:245
  hiss.style.transition='opacity '+duration+'ms ease-out'
  hiss.style.opacity=0
  $('sky').style.transform='';loss=0
  rfEnd=setTimeout(()=>{stopScan();readout()},duration)
 },drag?110:calm?140:420)
}
function seek(n){const ids=known();lock(ids[(ids.indexOf(id)+Math.sign(n-id)+ids.length)%ids.length])}
for(let el of [dial,knob]){
 el.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 if(sweep)abortSearch()
 e.stopPropagation();clearTimeout(hide)
 el.setPointerCapture(e.pointerId)
 tuning={origin:id,x:e.clientX,y:e.clientY,p:position,pid:e.pointerId,moved:false}
 }
 el.onpointermove=e=>{
 if(!tuning||e.pointerId!==tuning.pid)return
 const dx=e.clientX-tuning.x,dy=tuning.y-e.clientY
 if(!tuning.moved&&Math.hypot(dx,dy)<5)return
 if(!tuning.moved&&-dy>Math.abs(dx))tuning.sliding=true
 tuning.moved=true
 if(tuning.sliding){tray.classList.add('drag');slide(-dy);return}
 if(!playing)toggle()
 if(el===dial)preview((e.clientX-dial.getBoundingClientRect().left-margin())*last/(dial.clientWidth-2*margin()))
 else preview(tuning.p+(dx+dy)/52)
 }
 el.onpointerup=e=>{
 if(!tuning)return
 if(tuning.sliding){let d=e.clientY-tuning.y;tuning=null;fold(d>24);return}
 if(el===dial&&!tuning.moved)position=clamp((e.clientX-dial.getBoundingClientRect().left-margin())*last/(dial.clientWidth-2*margin()),0,last)
 if(el===knob&&!tuning.moved){tuning=null;seek(id+1)}
 else lock(slots[Math.round(position)])
 }
 el.onpointercancel=()=>{if(tuning&&tuning.origin!==id)switchTo(tuning.origin);tuning=null;position=slots.indexOf(id);stopScan();readout();fold(false)}
 el.onwheel=e=>{e.preventDefault();if(Date.now()-lastWheel>245){seek(id+Math.sign(e.deltaY));lastWheel=Date.now()}}
}
knob.onclick=e=>{if(!e.detail)seek(id+1)}
setInterval(()=>{
 if(cfg.low||folded||document.hidden)return
 if(playing||tuning)paint()
},85)
window.addEventListener('resize',paint)
let analyser,trace
function oscilloscope(){
 const screen=$('trace'),g=screen.getContext('2d')
 if(!screen.offsetWidth||folded||document.hidden)return
 if(ctx&&!analyser){
  analyser=ctx.createAnalyser();analyser.fftSize=2048;bus.connect(analyser);trace=new Float32Array(analyser.fftSize)
 }
 g.clearRect(0,0,180,72)
 g.lineWidth=2;g.strokeStyle='#f5bd77'
 g.shadowBlur=6;g.shadowColor='#ff6700';g.beginPath()
 let peak=.02,start=0
 if(playing){
  analyser.getFloatTimeDomainData(trace)
  while(start<500&&!(trace[start]<0&&trace[start+1]>=0))start++
  for(let i=start;i<start+1200;i++)peak=Math.max(peak,Math.abs(trace[i]))
 }
 for(let i=0;i<180;i++){let v=playing?trace[start+i*8]/peak:.05*Math.sin(i*.12)
 g.lineTo(i,Math.round(36-v*32))}
 g.stroke();g.shadowBlur=0
}
setInterval(()=>{if(playing&&!cfg.low)oscilloscope()},80)

document.addEventListener('click',e=>{if(sweep&&!e.target.closest('#scanKey,#like,#lamp'))abortSearch()},true)
$('lamp').onclick=()=>{if(incoming()>=0)search();else signalTick()}
setInterval(signalTick,500)
document.addEventListener('visibilitychange',signalTick)
switchTo(id);volume();apply();tick();setInterval(tick,500)

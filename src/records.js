const albums=[
 ['窗台上的潮汐','柔音键盘 · 64 BPM'],['回信抵达之前','玻璃钟琴 · 58 BPM'],
 ['晴天慢车','拨弦与轻鼓 · 72 BPM'],['在木星背面入睡','长音与风琴 · 51 BPM'],
 ['星期日下午','电钢琴与轻拍 · 67 BPM'],['初雪，六点整','钟声与弦垫 · 60 BPM'],
 ['海风经过屋顶','木琴与刷鼓 · 75 BPM'],['灯塔熄灭以后','远钟与合成器 · 54 BPM'],
 ['萨蒂 · 裸体舞曲 第三首','Teknopazzo · 2:36'],
 ['肖邦 · B 大调夜曲 Op.62 No.1','Olga Gurevich · 6:20'],
 ['肖邦 · G 大调夜曲 Op.37 No.2','Olga Gurevich · 6:11'],
 ['肖邦 · c 小调夜曲 第21首','Diana Hughes · 3:13']
].map(([name,info],i)=>({name,info,src:discs[i]}))
for(const entry of earthRecords)albums.push({...entry,src:discs[albums.length]})
const libraryCount=albums.length
const albumGroups=[
 ['弦乐与古调',[12,13,14,15]],['月下琴声',[16,17,18,19,20]],['萨蒂',[21,8,22,23]],
 ['肖邦',[24,25,26,27,9,10,11]],['本站原创',[0,1,2,3,4,5,6,7]]
]
let shelf='全部',playlist='全部'
function shelves(){return [...albumGroups,['本地',albums.slice(libraryCount).map((_,i)=>libraryCount+i)]]}
function trackList(key){const groups=shelves();return key==='全部'?groups.flatMap(g=>g[1]):groups.find(g=>g[0]===key)?.[1]||[]}
let songIndex=-1,deckTicket=0
function currentTitle(){return file?file.name:cfg.ambientOnly?'仅环境音':channels[id][4]}
function tapePlay(){
 if(!file||!playing)return
 const key=++deckTicket
 $('tape').play().catch(err=>{
  if(key===deckTicket&&file&&playing&&err.name!=='AbortError'){
   chooseSong(-1,false);toast('无法播放，已恢复频道配乐')
  }
 })
}
function chooseSong(n,play=true){
 const audio=$('tape')
 deckTicket++;audio.pause()
 if(file?.local)URL.revokeObjectURL(audio.src)
 audio.removeAttribute('src')
 file=albums[n]||null;songIndex=n;cfg.ambientOnly=n===-2
 if(file){audio.loop=!!cfg.repeat;audio.src=file.local?URL.createObjectURL(file.local):file.src}
 if(play&&!playing)toggle()
 else if(file)tapePlay()
 beat=0;nextTime=(ctx?.currentTime||0)+.03
 volume();transport()
 if(page==='records')records()
 if(page==='mix')$('trackNow').textContent=currentTitle()
}
function stepSong(step){
 const key=songIndex<0?shelf:playlist
 const list=trackList(key)
 if(!list.length)return
 const at=list.indexOf(songIndex)
 playlist=key
 chooseSong(list[at<0?(step>0?0:list.length-1):(at+step+list.length)%list.length])
}
$('tape').onended=()=>{if(file&&playing&&!$('omegaScreen').open)stepSong(1)}
$('file').onchange=e=>{
 const added=Array.from(e.target.files);if(!added.length)return
 const first=albums.length
 for(let f of added)albums.push({name:f.name,info:'本机音频',local:f})
 e.target.value='';shelf=playlist='本地';records();chooseSong(first);$('record'+first)?.scrollIntoView?.({block:'nearest'})
}
function records(reset=false){
 const pos=!reset&&page==='records'?modal.scrollTop:0
 openBox('records','音乐库　/　'+albums.length,'<div class="recordTools"><button id="toMix">混音</button><button id="prevSong">上一首</button><button id="repeatSong">'+(cfg.repeat?'单曲循环':'列表循环')+'</button><button id="nextSong">下一首</button></div><p id="nowTitle"></p><button id="addFiles" class="action">＋ 加入本地音乐（可多选）</button><p class="mini">选曲后换台继续播放。选择分类再点歌曲，可在该组内连播。<br>本地文件仅在当前页面使用。</p>')
 $('nowTitle').textContent=(playing?'正在收听　':'已选择　')+currentTitle()
 $('toMix').onclick=()=>{mixer();modal.scrollTop=0}
 $('addFiles').onclick=()=>$('file').click()
 $('prevSong').onclick=()=>stepSong(-1);$('nextSong').onclick=()=>stepSong(1)
 $('repeatSong').onclick=()=>{cfg.repeat=!cfg.repeat;$('tape').loop=cfg.repeat;save();records()}
 function row(n,name,info){
  const b=document.createElement('button')
  b.className='record';b.id='record'+n;b.setAttribute('aria-pressed',n===(cfg.ambientOnly?-2:songIndex))
  b.innerHTML='<span><b></b><small></small></span><i></i>'
  b.querySelector('b').textContent=name;b.querySelector('small').textContent=info
  b.querySelector('i').textContent=b.getAttribute('aria-pressed')==='true'?'●':'▷'
  b.onclick=()=>{playlist=shelf;chooseSong(n)};body.append(b)
 }
 row(-1,'跟随频道',channels[id][4]);row(-2,'仅环境音','关闭配乐，保留环境声')
 const tabs=document.createElement('div');tabs.className='group shelves'
 for(const [name,ids] of [['全部',trackList('全部')],...shelves()]){
  if(!ids.length)continue
  const btn=document.createElement('button')
  btn.textContent=name;btn.setAttribute('aria-pressed',String(name===shelf));btn.onclick=()=>{shelf=name;records(true)};tabs.append(btn)
 }
 body.append(tabs)
 for(const [name,ids] of shelves()){
  if(!ids.length||shelf!=='全部'&&name!==shelf)continue
  body.insertAdjacentHTML('beforeend','<p class="mono">'+name+'　/　'+ids.length+'</p>')
  for(const i of ids)row(i,albums[i].name,albums[i].info)
 }
 const credits=document.createElement('details')
 credits.className='discCredits';credits.innerHTML='<summary>录音来源与许可</summary><p>录音经 MP3 转码及响度调整。各版本沿用对应录音许可。PD 为来源标注的公有领域录音。</p>'
 function link(p,href,label){const a=document.createElement('a');a.href=href;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';p.append(a)}
 for(const i of trackList('全部')){
  if(i<8||i>=libraryCount)continue
  const song=albums[i],p=document.createElement('p')
  link(p,song.url||references[i-8],song.name)
  p.append(document.createElement('br'),(song.by||song.info.split(' · ')[0])+' · ')
  link(p,song.licenseURL||'https://creativecommons.org/publicdomain/zero/1.0/',song.lic||'CC0')
  if(song.origin){p.append(' · ');link(p,song.origin,'原始来源')}
  if(song.original)p.append(document.createElement('br'),song.original,document.createElement('br'),song.note)
  credits.append(p)
 }
 body.append(credits)
 modal.scrollTop=pos
}

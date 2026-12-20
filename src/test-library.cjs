const fs=require('fs'),assert=require('assert').strict
let root=process.argv[2]||'../public'
let h=fs.readFileSync(root+'/index.html','utf8')
const js=h.slice(h.lastIndexOf('<script>')+8,h.lastIndexOf('</script>'))
new Function(js)
const discs=JSON.parse(js.match(/,discs=(\[.*?\]);/)[1])
const earthRecords=JSON.parse(fs.readFileSync('earth.json'))
const references=JSON.parse(fs.readFileSync('sources.json'))
assert.equal(discs.length,28)
for(let name of discs)assert(fs.statSync(root+'/'+name).size>100000)
let file=null,playing=true,id=0,page='records',beat,nextTime,ctx=null,channels=[['','','','','default']],cfg={},modal={scrollTop:0}
class El{setAttribute(k,v){this[k]=String(v)}getAttribute(k){return this[k]}removeAttribute(k){delete this[k]}append(...v){(this.items??=[]).push(...v)}querySelector(){return new El}play(){return Promise.resolve()}pause(){}insertAdjacentHTML(){}}
let body=new El,document={createElement:()=>new El},map={},$=k=>map[k]??=new El,openBox=()=>{body.items=[]},volume=()=>{},transport=volume,save=volume
let src=fs.readFileSync('records.js','utf8')
assert(js.includes(src))
eval(src+`
records()
assert.equal(new Set(trackList('全部')).size,28)
assert.equal(body.items.filter(x=>x.className==='record').length,30)
assert.equal(body.items.find(x=>x.className==='discCredits').items.length,20)
for(let [group,seq] of albumGroups){
 shelf=group;records()
 body.items.find(r=>r.id==='record'+seq[0]).onclick()
 for(let i of seq){assert.equal(songIndex,i);assert.equal($('tape').src,discs[i]);$('tape').onended()}
 assert.equal(songIndex,seq[0]);stepSong(-1);assert.equal(songIndex,seq.at(-1))
}
shelf='全部';records();body.items.find(r=>r.id==='record12').onclick();assert.equal(file.name,'绿袖子 · Greensleeves')
assert.equal($('tape').src,'zz00.mp3')
$('repeatSong').onclick();assert($('tape').loop)
chooseSong(-2);assert(!file&&cfg.ambientOnly)
console.log('28 tracks, 5 shelves, 20 credits, loop and controls OK')
`)

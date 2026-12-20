const fs=require('fs'),assert=require('assert').strict
const app=fs.readFileSync('app.js','utf8'),desk=fs.readFileSync('desk.js','utf8')
const section=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b,app.indexOf(a)+1))
class Param {setTargetAtTime(v){assert(Number.isFinite(v));this.value=v}}
class Node {constructor(){this.gain=new Param;this.frequency=new Param}connect(p){this.parent=p}start(){}stop(){}}
const mock={resume(){this.running=true;return Promise.resolve()},suspend(){this.running=false;return Promise.resolve()},currentTime:0,createGain:()=>new Node,createBiquadFilter:()=>new Node,createOscillator:()=>new Node,createBufferSource:()=>new Node}
const channels=[[0,'本站',0,0,0,'通风系统','接收机底噪'],[1,'泵站',0,0,0,'雨幕','远方铁轨']],presets=[0],lostBand=()=>false,stored=()=>true,records=()=>{},currentTitle=()=>'',openBox=()=>{},localStorage={}
const transport=()=>{},wake=()=>{},init=()=>{},tapePlay=()=>{},schedule=()=>{},sweep=null,fold=()=>{},closeBox=()=>{}
let storageOK,buttons={}
const $=k=>buttons[k]??={pause(){},style:{setProperty(){}},previousElementSibling:{lastChild:{}}}
const run=(old,expected)=>{
 localStorage.radiozero13=JSON.stringify(old)
 eval(section('let cfg=','function init()')+section('function build()','function note(')+section('function range(','function transport(')+section('function weatherActive()', 'function switchTo(')+section('function mixer()','function settings(')+desk.slice(desk.indexOf('function weatherSound('))+`
 assert.deepEqual(cfg.levels[0],expected)
 ctx=mock;receiver=new Node;music=new Node;bus=new Node;cfg.weather='rain'
 build();mixer();assert.equal(scene.wx.parent,bus);assert.equal(scene.out.parent,receiver);assert.equal(receiver.gain.value,0);assert(mock.running);toggle();assert.equal(receiver.gain.value,1);toggle();assert.equal(receiver.gain.value,0);assert(mock.running);assert(scene.wx.gain.value>0)
 assert.equal(gains[2].gain.value,expected[2]/100)
 assert.equal(gains[0].gain.value,expected[0]/100)
 const change=(i,n)=>{let s=$('r'+i);s.value=n;s.oninput()}
 change(2,68);const wet=scene.wx.gain.value;assert(wet>0)
 change(3,0);change(4,0);assert.equal(scene.wx.gain.value,wet)
 change(2,0);assert.equal(scene.wx.gain.value,0)
 change(2,68);change(5,11);assert.equal(scene.wx.gain.value,wet)
 cfg.weather='snow';weatherSound();assert.equal(scene.wx.gain.value,.35*11/100)
 cfg.weather='clear';weatherSound();assert.equal(scene.wx.gain.value,0)
 cfg.weather='rain';weatherSound();assert.equal(scene.wx.gain.value,wet)
 assert.equal(JSON.parse(localStorage.radiozero13).rainVol,68)
 assert.equal(cfg.levels[1][0],80)
 `)
}
run({},[80,18,5]);run({levels:[[56,48,24]]},[80,18,5]);run({levels:[[71,0,2]]},[71,0,2]);run({levels:[[56,48,24]],mix28:true},[56,48,24]);console.log('mix OK')

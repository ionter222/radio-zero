// Optional headless rendering test: npm install --no-save @napi-rs/canvas
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {createCanvas}=require('@napi-rs/canvas')
const sceneFactories=new Map()
const document={createElement(type){assert.equal(type,'canvas');return createCanvas(1,1)}}
vm.runInNewContext(fs.readFileSync(__dirname+'/../public/scene-depth.js','utf8'),{sceneFactories,document})
const rows=require('./catalog.json').omega.filter(e=>e.renderer==='depth')
assert.equal(rows.length,10)
for(const e of rows){
 assert(!e.poster&&!e.layers&&!e.video)
 const canvas=createCanvas(768,432),ctx=canvas.getContext('2d')
 const paint=sceneFactories.get('depth')([])
 function frame(t){paint(ctx,768,432,e.variant,t);return Buffer.from(canvas.data())}
 const start=frame(0)
 assert(start.equals(frame(60)),e.title)
 assert(!start.equals(frame(7.5)),e.title)
 const delta=b=>{let sum=0;for(let i=0;i<b.length;i+=4)sum+=Math.abs(b[i]-start[i]);return sum*4/b.length}
 const last=delta(frame(59.95)),next=delta(frame(.05))
 console.log(e.title,last.toFixed(2),next.toFixed(2))
 assert(last<3*next+1.5,e.title)
}

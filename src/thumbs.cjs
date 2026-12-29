// Run only when a poster changes. Requires @napi-rs/canvas.
const {createCanvas,loadImage}=require('@napi-rs/canvas')
const fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'../public')
;(async()=>{
 for(const s of require('./catalog.json').stations){
  if(!s.poster)continue
  const img=await loadImage(path.join(root,s.poster)),c=createCanvas(160,96)
  const scale=Math.max(160/img.width,96/img.height)
  c.getContext('2d').drawImage(img,(160-img.width*scale)/2,(96-img.height*scale)/2,img.width*scale,img.height*scale)
  fs.writeFileSync(path.join(root,"thumb-"+s.poster),c.toBuffer("image/webp",65))
 }
})()

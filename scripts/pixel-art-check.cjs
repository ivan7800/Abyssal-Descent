const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{
 const root=path.resolve(__dirname,'../docs'),load=p=>import(pathToFileURL(path.join(root,p)).href)
 const a=await load('pixel-art.js'),{ENEMY_DEFS,ITEM_DEFS}=await load('game/content.js')
 assert.equal(Object.keys(a.CREATURES).length,14)
 assert.equal(new Set(Object.values(a.CREATURES)).size,14)
 for(const id of Object.keys(ENEMY_DEFS)){
  assert(a.CREATURES[id],id)
  const rows=a.CREATURES[id].split('\n')
  assert.equal(rows.length,20);assert(rows.every(row=>row.length===17&&/^[.odseh]+$/.test(row)))
 }
 const surface=()=>({getContext:()=>({fillRect(){},createImageData(w,h){return{data:new Uint8ClampedArray(w*h*4)}},putImageData(im){this.pixels=im.data}})})
 const art=a.makePixelArt(surface),variants=new Set()
 assert.equal(Object.keys(a.BOSS_ART).length,4)
 assert.equal(Object.keys(art.props).length,25)
 for(const id of Object.keys(ENEMY_DEFS)){assert.equal(art.animations[id].length,7);assert(art.sprites[id].width>=51&&art.sprites[id].height>=60)}
 for(const id of Object.keys(ITEM_DEFS))assert(a.itemIcon(id).includes('<rect'),id)
 for(let f=1;f<=4;f++)for(const k of ['entry','cells','crypt','market','plaza','mirror','ritual','shore','boss'])for(let shade=0;shade<3;shade++){
  const tex=art.wall(f,k,shade);assert.equal(tex.width,128);assert.equal(tex.height,128);assert.equal(tex,art.wall(f,k,shade));variants.add(tex)
 }
 assert.equal(variants.size,108)
 console.log('Pixel art: 14 creatures, 84 animation frames, 25 props, all inventory icons, 108 cached texture variants')
})().catch(e=>{console.error(e);process.exit(1)})

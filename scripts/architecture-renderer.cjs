const assert=require('node:assert/strict')
const path=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{
 const {generateDungeon,architecturePlan,architectureAction}=await import(pathToFileURL(path.resolve(__dirname,'../docs/game/generator.js')).href)
 let operations=0,labels=[],invalid=0,lang='en'
 const ctx=new Proxy({fillText(t){labels.push(t);operations++}},{
  get(o,k){if(k in o)return o[k];return (...a)=>{operations++;if(a.some(v=>typeof v==='number'&&!Number.isFinite(v)))invalid++}},
  set(o,k,v){o[k]=v;return true}
 })
 const dirs=[[0,-1],[1,0],[0,1],[-1,0]]
 const scene={mode:'playing',floor:1,layout:generateDungeon('architecture',17,13,1),player:{x:1,y:1,dir:1},enemies:[],loot:[],hp:20,maxHp:20,sanity:20,baseMaxSanity:20,draw(){},relativeCell(side,forward){const [dx,dy]=dirs[this.player.dir],[rx,ry]=dirs[(this.player.dir+1)%4];return this.layout.map[this.player.y+dy*forward+ry*side]?.[this.player.x+dx*forward+rx*side]??'#'}}
 const game={scene,ctx,canvas:{style:{}},events:{on(){}}}
 global.window={__abyssal:{getGame:()=>game,getLanguage:()=>lang}}
 let surfaces=0
 global.document={createElement:()=>++surfaces===1?{getContext:()=>ctx}:{getContext:()=>({fillRect(){},createImageData(w,h){return{data:new Uint8ClampedArray(w*h*4)}},putImageData(){}})},body:{classList:{add(){}}},getElementById:()=>null,querySelector:()=>null}
 await import(pathToFileURL(path.resolve(__dirname,'../docs/v23-c64.js')).href)
 let views=0,maxOps=0;const names=new Set()
 for(let f=1;f<=4;f++){
  scene.floor=f;const layout=generateDungeon('architecture',17,13,f),plan=architecturePlan(layout,f)
  for(const opened of [false,true]){
  scene.layout=opened?{...layout,map:architectureAction(layout,f,new Set(['architecture-clue-'+f,...plan.need]),plan.switch).map}:layout
  for(let y=0;y<13;y++)for(let x=0;x<17;x++)if(scene.layout.map[y][x]==='.')for(let dir=0;dir<4;dir++){
   scene.player={x,y,dir};operations=0;labels=[];scene.draw()
   assert.equal(labels.length,4,'expected location, act, status, directions')
   const ray=window.__abyssalV23.traceRay(159.5)
   assert.equal(ray.dist>.50001,scene.relativeCell(0,1)==='.', 'central ray must match forward movement')
   assert(scene.layout.map[ray.y]?.[ray.x]!=='.')
   assert(labels[3].startsWith('WAYS: '))
   names.add(labels[0]);maxOps=Math.max(maxOps,operations);views++
  }
  }
 }
 assert.equal(views,3196);assert.equal(names.size,32);assert.equal(invalid,0);assert(maxOps<1400)
 lang='es';scene.floor=2;scene.layout=generateDungeon('architecture',17,13,2);scene.player={x:7,y:2,dir:1};labels=[];scene.draw()
 assert(labels.includes('MERCADO DE NOMBRES'))
 scene.layout={...scene.layout,map:scene.layout.map.map((row,i)=>i===1?row.replace('.','#'):row)}
 labels=[];scene.draw();assert.equal(labels.length,3,'legacy map must not show false location')
 console.log('Architecture render regression:',views,'views;',names.size,'locations; max',maxOps,'draw calls; legacy and Spanish OK')
})().catch(e=>{console.error(e);process.exit(1)})

const assert=require('node:assert/strict')
const path=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{
 const load=p=>import(pathToFileURL(path.resolve(__dirname,'../docs',p)).href)
 const g=await load('game/generator.js'),{DungeonScene}=await load('game/DungeonScene.js')
 const store=new Map()
 global.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}
 global.window={}
 const scene=new DungeonScene();scene.draw=()=>{};scene.emit=()=>{}
 scene.newCampaign('surveyor','FULL-PUZZLE')
 for(let floor=1;floor<=4;floor++){
  scene.setupFloor(floor)
  const plan=g.architecturePlan(scene.layout,floor),loc=p=>{scene.player={...p,dir:1}}
  loc(plan.switch);assert.equal(scene.currentInteraction().label,plan.operate)
  scene.interact();assert(!scene.questFlags.has('architecture-open-'+floor))
  loc(plan.clue);scene.interact();assert(scene.questFlags.has('architecture-clue-'+floor))
  if(floor===4){
   loc(plan.switch);scene.interact();assert(!scene.questFlags.has('architecture-open-'+floor))
   for(const p of scene.layout.altars){loc(p);scene.interact()}
  }
  loc(plan.switch);const count=scene.loot.length;scene.interact()
  assert.equal(scene.loot.length,count+1)
  assert(plan.gate.every(p=>scene.layout.map[p.y][p.x]==='.'))
  scene.loadGame();assert(scene.questFlags.has('architecture-open-'+floor));assert.equal(scene.loot.length,count+1)
  scene.interact();assert.equal(scene.loot.length,count+1)
  loc(plan.gate.at(-1));scene.checkTile(true);assert(scene.loot.at(-1).taken)
  scene.checkTile(true);scene.saveGame(false);scene.loadGame();assert(scene.loot.at(-1).taken)
 }
 console.log('Real DungeonScene puzzle/save/load/reward integration: 4/4 acts OK')
})().catch(e=>{console.error(e);process.exit(1)})

const assert=require('node:assert/strict')
const path=require('node:path'),{pathToFileURL}=require('node:url')
function verify(g){
 const key=p=>p.x+','+p.y
 for(let floor=1;floor<=4;floor++){
  const layout=g.generateDungeon('puzzle-regression',17,13,floor),p=g.architecturePlan(layout,floor),flags=new Set()
  assert(p)
  const occupied=[layout.start,layout.exit,layout.sanctuary,layout.npc,layout.miniboss,...layout.altars,...layout.setpieces,...layout.enemySpawns,...layout.lootSpawns,...layout.eventSpawns].filter(Boolean)
  assert(!occupied.some(x=>key(x)===key(p.clue)||key(x)===key(p.switch)))
  assert.equal(g.architectureAction(layout,floor,flags,p.switch).map,undefined)
  const clue=g.architectureAction(layout,floor,flags,p.clue);flags.add(clue.flag)
  assert.equal(g.architectureAction(layout,floor,flags,p.clue),null)
  if(floor===4){assert.equal(g.architectureAction(layout,floor,flags,p.switch).map,undefined);for(const f of p.need)flags.add(f)}
  const action=g.architectureAction(layout,floor,flags,p.switch);assert(action.map&&action.reward)
  const opened={...layout,map:action.map};flags.add(action.flag)
  assert(g.architecturePlan(opened,floor))
  assert.equal(g.architectureAction(opened,floor,flags,p.switch),null)
  assert.equal(g.architectureAction(opened,floor,new Set(),p.switch),null)
  for(const gate of p.gate){assert.equal(layout.map[gate.y][gate.x],'#');assert.equal(opened.map[gate.y][gate.x],'.')}
  const reach=g.bfsDistances(opened.map,opened.start)
  assert.equal(reach.size,opened.map.join('').split('.').length-1)
  assert(reach.has(key(action.reward)))
  if(floor===1){const b=layout.miniboss;const blocked=opened.map.map((row,y)=>y===b.y?row.slice(0,b.x)+'#'+row.slice(b.x+1):row);assert(!g.bfsDistances(blocked,layout.start).has(key(layout.exit)))}
  const legacy={...layout,map:layout.map.map((row,i)=>i===1?row.replace('.','#'):row)}
  assert.equal(g.architecturePlan(legacy,floor),null)
  assert.equal(g.architectureAction(legacy,floor,flags,p.switch),null)
  const saved=JSON.parse(JSON.stringify({layout:opened,flags:[...flags],loot:[action.reward]}))
  assert.equal(g.architectureAction(saved.layout,floor,new Set(saved.flags),p.switch),null)
  assert.equal(saved.loot.length,1)
 }
}
;(async()=>{for(const dir of ['docs','dist']){const g=await import(pathToFileURL(path.resolve(__dirname,'..',dir,'game/generator.js')).href);verify(g)}console.log('Architecture mechanisms: four floors, both builds, persisted state and no bypass OK')})().catch(e=>{console.error(e);process.exit(1)})

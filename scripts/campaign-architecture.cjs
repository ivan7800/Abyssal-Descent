const assert = require('node:assert/strict')
const { pathToFileURL } = require('node:url')
const path = require('node:path')
const key = p => p.x + ',' + p.y
const count = map => map.join('').split('.').length - 1
const permute = a => a.length ? a.flatMap((p,i) => permute(a.filter((_,j)=>j!==i)).map(rest=>[p,...rest])) : [[]]
function verify(generateDungeon,bfsDistances) {
  const maps = new Set()
  const metrics = []
  for (let act=1; act<=4; act++) {
    const first = generateDungeon('architecture-0',17,13,act)
    maps.add(first.map.join('\n'))
    const target = act===1 ? [first.miniboss] : first.altars
    const length = Math.min(...permute(target).map(order=>{
      let from=first.start, total=0
      for(const to of [...order,first.exit]) { total+=bfsDistances(first.map,from).get(key(to)); from=to }
      return total
    }))
    assert.equal(length,[22,48,41,39][act-1], 'mandatory route changed')
    if(act===1) {
      const blocked=first.map.map((row,y)=>y===first.miniboss.y?row.slice(0,first.miniboss.x)+'#'+row.slice(first.miniboss.x+1):row)
      assert(!bfsDistances(blocked,first.start).has(key(first.exit)), 'Warden must guard the sole passage')
    }
    const variations=new Set()
    for(let n=0;n<1000;n++) {
      const seed='architecture-'+n
      const a=generateDungeon(seed,17,13,act)
      assert.deepEqual(a,generateDungeon(seed,17,13,act))
      assert.deepEqual(a.map,first.map)
      for(const name of ['start','exit','sanctuary','npc','altars','miniboss','setpieces','enemySpawns']) assert.deepEqual(a[name],first[name])
      assert.deepEqual(a.lootSpawns.slice(0,2),first.lootSpawns.slice(0,2))
      const points=[a.start,a.exit,a.sanctuary,a.npc,a.miniboss,...a.altars,...a.setpieces,...a.enemySpawns,...a.lootSpawns,...a.eventSpawns].filter(Boolean)
      const reach=bfsDistances(a.map,a.start)
      assert.equal(reach.size,count(a.map))
      assert.equal(new Set(points.map(key)).size,points.length)
      assert(points.every(p=>reach.has(key(p))))
      assert.equal(a.map.length,13); assert(a.map.every(row=>row.length===17 && row[0]==='#' && row[16]==='#'))
      assert(/^#+$/.test(a.map[0]) && /^#+$/.test(a.map[12]))
      assert.equal(a.map[a.start.y][a.start.x+1],'.')
      assert.equal(a.enemySpawns.length,[6,8,9,10][act-1])
      assert.equal(a.lootSpawns.length,[7,8,8,9][act-1])
      assert.equal(a.eventSpawns.length,[6,8,10,12][act-1])
      assert.equal(a.altars.length,[0,2,2,3][act-1])
      variations.add(a.eventSpawns.map(key).sort().join(';'))
    }
    assert(variations.size>1,'seed variation lost')
    const padded=generateDungeon('padding',19,15,act)
    assert.equal(padded.map.length,15); assert(padded.map.every(row=>row.length===19))
    assert.equal(bfsDistances(padded.map,padded.start).size,count(padded.map))
    const fresh=generateDungeon('architecture-0',17,13,act)
    fresh.start.x=99
    assert.equal(generateDungeon('architecture-0',17,13,act).start.x,1)
    metrics.push({act,walkable:count(first.map),mandatorySteps:length,variations:variations.size})
  }
  assert.equal(maps.size,4)
  return metrics
}
;(async()=>{
  const modules=await Promise.all(['docs','dist'].map(dir=>import(pathToFileURL(path.resolve(__dirname,'..',dir,'game/generator.js')).href)))
  for(const m of modules) console.log('Authored campaign: 4000 layouts OK',verify(m.generateDungeon,m.bfsDistances))
  for(let act=1;act<=4;act++) assert.deepEqual(modules[0].generateDungeon('parity',17,13,act),modules[1].generateDungeon('parity',17,13,act))
})().catch(e=>{console.error(e);process.exit(1)})

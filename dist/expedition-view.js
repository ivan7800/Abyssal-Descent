// The expedition journal only receives discovered tiles, never the full secret layout.
const key=p=>p.x+','+p.y
export function mapModel(scene,plan){
 if(!scene?.layout||!scene.player)return null
 const l=scene.layout,seen=scene.discovered||new Set(),known=p=>p&&seen.has(key(p))&&l.map[p.y]?.[p.x]==='.'
 const markers=[]
 const add=(p,id)=>{if(known(p))markers.push({x:p.x,y:p.y,id})}
 add(l.exit,'exit');if(!scene.sanctuaryUsed?.has(scene.floor))add(l.sanctuary,'refuge')
 if(!scene.questFlags?.has('cartographer-met'))add(l.npc,'npc')
 for(const [i,p] of (l.altars||[]).entries())if(!scene.questFlags?.has('altar-'+scene.floor+'-'+i))add(p,'altar')
 if(plan){if(!scene.questFlags?.has('architecture-clue-'+scene.floor))add(plan.clue,'clue');if(!scene.questFlags?.has('architecture-open-'+scene.floor))add(plan.switch,'lever')}
 const cells=[];for(let y=0;y<l.map.length;y++)for(let x=0;x<l.map[y].length;x++)if(known({x,y}))cells.push({x,y})
 const max=typeof scene.maxSanity==='function'?scene.maxSanity():scene.baseMaxSanity||1
 return {width:Math.max(...l.map.map(row=>row.length)),height:l.map.length,cells,markers,player:{...scene.player},uncertain:scene.sanity/Math.max(1,max)<=.35}
}
export function itemComparison(item,equipped){
 if(!equipped||item.kind!==equipped.kind||item.instanceId===equipped.instanceId||!['weapon','charm'].includes(item.kind))return []
 return ['attackBonus','defenseBonus','maxSanityBonus','critBonus','sanityResist','healOnKill'].map(id=>({id,delta:(item[id]||0)-(equipped[id]||0)})).filter(x=>Math.abs(x.delta)>.00001)
}

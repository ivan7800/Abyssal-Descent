const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
function verifyExpedition(g,a,util,assert){
 let maps=0;
 for(let floor=1;floor<=4;floor++){
  const layout=g.generateDungeon('chart',17,13,floor),plan=g.architecturePlan(layout,floor);
  const seen=new Set([layout.start.x+','+layout.start.y]);
  const scene={layout,floor,player:{...layout.start,dir:1},discovered:seen,sanity:23,maxSanity:()=>23,questFlags:new Set(),sanctuaryUsed:new Set()};
  let m=util.mapModel(scene,plan);assert(m.cells.length===1&&m.markers.length===0&&!m.uncertain,'undiscovered positions exposed');
  seen.add(layout.exit.x+','+layout.exit.y);seen.add(plan.switch.x+','+plan.switch.y);
  m=util.mapModel(scene,plan);assert(m.markers.some(x=>x.id==='exit')&&m.markers.some(x=>x.id==='lever'),'discovered markers missing');
  scene.questFlags.add('architecture-open-'+floor);scene.sanity=4;m=util.mapModel(scene,plan);assert(!m.markers.some(x=>x.id==='lever')&&m.uncertain,'completed marker / sanity');
  assert(seen.size===3,'map mutated discovery');assert(a.guardianArt(floor).includes('<polygon'),'guardian illustration');maps++;
 }
 const weapon={kind:'weapon',instanceId:'a',attackBonus:4,critBonus:.14},other={kind:'weapon',instanceId:'b',attackBonus:2,critBonus:.04};
 const diff=util.itemComparison(weapon,other);assert(diff.length===2&&diff[0].delta===2&&Math.abs(diff[1].delta-.10)<.00001,'comparison');
 assert(util.itemComparison(weapon,weapon).length===0&&util.itemComparison(weapon,{kind:'charm'}).length===0,'irrelevant comparison');
 assert(new Set([1,2,3,4].map(a.guardianArt)).size===4,'distinct guardian illustrations');
 return {maps,guardianIllustrations:4,comparisons:3}
}
;(async()=>{const base=path.resolve(__dirname,'../docs'),load=p=>import(pathToFileURL(path.join(base,p)).href);console.log('Expedition UI checks:',verifyExpedition(await load('game/generator.js'),await load('pixel-art.js'),await load('expedition-view.js'),assert))})().catch(e=>{console.error(e);process.exit(1)})

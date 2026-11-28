const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
function verify(g,a,defs,install,assert){
 const atlasSurface=()=>{const can={};let hash=2166136261;const c={fillStyle:"",fillRect(x,y,w,h){assert([x,y,w,h].every(Number.isFinite),"asset coordinates");const s=[x,y,w,h,this.fillStyle].join(":");for(let i=0;i<s.length;i++)hash=Math.imul(hash^s.charCodeAt(i),16777619)},createImageData(w,h){return{data:new Uint8ClampedArray(w*h*4)}},putImageData(im){can.pixels=im.data}};can.getContext=()=>c;Object.defineProperty(can,"hash",{get:()=>hash>>>0});return can};
 let ops=0,invalid=0,labels=[],raf,blits=0,emits=0,fullBlits=[];
 const ctx=new Proxy({fillText(t){labels.push(t);ops++},drawImage(...p){ops++;blits++;if(!p[0]||p.slice(1).some(v=>typeof v==="number"&&!Number.isFinite(v)))invalid++;if(p.length===5)fullBlits.push(p)}},{get(o,k){if(k in o)return o[k];return(...p)=>{ops++;if(p.some(v=>typeof v==="number"&&!Number.isFinite(v)))invalid++}},set(o,k,v){o[k]=v;return true}});
 const dirs=[[0,-1],[1,0],[0,1],[-1,0]];
 const scene={mode:"playing",floor:1,layout:g.generateDungeon("r9",17,13,1),player:{x:1,y:1,dir:1},enemies:[],loot:[],hp:20,maxHp:20,sanity:20,baseMaxSanity:20,inventory:[],draw(){},emit(){emits++},gameFeel(){},defeatEnemy(e){e.defeated=true;this.enemies=[]},relativeCell(side,forward){const [dx,dy]=dirs[this.player.dir],[rx,ry]=dirs[(this.player.dir+1)%4];return this.layout.map[this.player.y+dy*forward+ry*side]?.[this.player.x+dx*forward+rx*side]??"#"}};
 const win={__abyssal:{getGame:()=>({scene,ctx,canvas:{style:{}},events:{on(){}}}),getLanguage:()=>"es"},requestAnimationFrame:fn=>{raf=fn}};
 let n=0;const doc={hidden:false,createElement:()=>++n===1?{getContext:()=>ctx}:atlasSurface(),body:{classList:{add(){}}},getElementById:()=>null,querySelector:()=>null};
 install(win,doc);
 const rt=win.__abyssalV23;
 scene.sanity=23;scene.baseMaxSanity=21;scene.maxSanity=()=>23;labels=[];scene.draw();assert(labels.some(t=>t.includes("SAN 23/23")),"HUD effective sanity");assert(labels.some(t=>t.startsWith("ACTO 1")),"localized HUD");
 let views=0,maxOps=0;
 for(let floor=1;floor<=4;floor++){scene.floor=floor;const l=g.generateDungeon("r9",17,13,floor),p=g.architecturePlan(l,floor);for(const opened of [false,true]){scene.layout=opened?{...l,map:g.architectureAction(l,floor,new Set(["architecture-clue-"+floor,...p.need]),p.switch).map}:l;for(let y=0;y<13;y++)for(let x=0;x<17;x++)if(scene.layout.map[y][x]===".")for(let dir=0;dir<4;dir++){scene.player={x,y,dir};ops=0;labels=[];fullBlits=[];scene.draw();assert((rt.traceRay(159.5).dist>.50001)===(scene.relativeCell(0,1)==="."),"ray mismatch");assert(labels.some(t=>t.startsWith("PASOS: ")), "navigation indicator");views++;maxOps=Math.max(maxOps,ops)}}}
 assert(views===3196,"view count");assert(maxOps<1400,"operation limit");
 const atlas=a.makePixelArt(atlasSurface);
 assert(Object.keys(atlas.props).length===25,"prop count");
 assert(Object.keys(atlas.weapons).length===10,"weapon count");
 assert(new Set(Object.values(atlas.weapons).map(s=>s.hash)).size===10,"distinct weapons");
 assert(Object.keys(atlas.weaponMotion).length===10,'weapon motion profiles');assert(new Set(Object.values(atlas.weaponMotion).map(JSON.stringify)).size===10,'distinct weapon motion profiles');
 assert(new Set(Object.values(atlas.props).map(s=>s.hash)).size===25,'unique decoration assets');
 assert(new Set(atlas.torches.map(s=>s.hash)).size===3,"torch frames");
 for(const [id,frames] of Object.entries(atlas.animations)){assert(frames.length===7,"frames "+id);assert(new Set(frames.map(s=>s.hash)).size===7,"frame differentiation "+id);assert(frames[0].width>=(a.BOSS_ART[id]?100:76),"sprite resolution")}
 let textures=0;const variants=new Set();
 for(let floor=1;floor<=4;floor++)for(const k of ["entry","cells","crypt","market","plaza","mirror","ritual","shore","boss"])for(let shade=0;shade<3;shade++){const t=atlas.wall(floor,k,shade);assert(t.width===128&&t.height===128,"texture dimensions");assert(t===atlas.wall(floor,k,shade),"cache reuse");assert(t.pixels?.length===128*128*4,"texture image data");variants.add(t);textures++}
 assert(variants.size===108,"texture count");
 const planeHashes=new Set();for(let floor=1;floor<=4;floor++)for(const kind of ['floor','vault','ritual'])for(const lit of [false,true]){const p=atlas.plane(floor,kind,lit);assert(p.width===64&&p.height===64,'plane size');assert(p===atlas.plane(floor,kind,lit),'plane cache');planeHashes.add(p.hash)}assert(planeHashes.size>=12,'surface differentiation');
 
 let dressingCount=0,wallCount=0,floorCount=0,collisionChecks=0;
 for(let floor=1;floor<=4;floor++){
  scene.floor=floor;const l=g.generateDungeon("dressing",17,13,floor),p=g.architecturePlan(l,floor);
  for(const opened of [false,true]){
   scene.layout=opened?{...l,map:g.architectureAction(l,floor,new Set(["architecture-clue-"+floor,...p.need]),p.switch).map}:l;
   scene.player={...l.start,dir:1};scene.enemies=[];scene.loot=[];scene.questFlags=new Set();
   scene.draw();
   const d=rt.dressingPlan(),anchors=[...d.walls.values(),...d.floor];
   const reserved=[l.start,l.exit,l.sanctuary,l.npc,l.miniboss,...l.altars,...l.setpieces,p.clue,p.switch,...p.gate].filter(Boolean);
   assert(anchors.length===[0,15,17,15,17][floor],"anchor count");
   assert(new Set(anchors.map(a=>a.x+","+a.y)).size===anchors.length,"duplicate anchor");
   for(const a of anchors){
    assert(scene.layout.map[a.y]?.[a.x]==="."&&scene.layout.map[a.wy]?.[a.wx]==="#","anchor is not a solid wall face");
    assert(!reserved.some(q=>q.x===a.x&&q.y===a.y),"decor on landmark");
    assert(!p.gate.some(q=>q.x===a.wx&&q.y===a.wy),"decor on secret door");
    assert(Math.abs(a.x-a.wx)+Math.abs(a.y-a.wy)===1,"invalid face");
    assert(a.id in atlas.props,"unknown decorative asset");
    if(!opened){dressingCount++;if(d.floor.includes(a))floorCount++;else wallCount++}
   }
   for(const a of d.floor){
    const matches=items=>items.filter(i=>i.id===a.id&&Math.round(i.x)===a.x&&Math.round(i.y)===a.y);
    const items=matches(rt.environmentItems());assert(items.length===1,"floor mount missing");
    const item=items[0],dx=item.x-a.x,dy=item.y-a.y;
    assert(Math.abs(dx)+Math.abs(dy)>.30&&item.width<=.30,"furniture occupies route center");
    assert(Math.abs(dx)+Math.abs(dy)+item.width/2<=.500001,"furniture penetrates wall");
    scene.loot=[{x:a.x,y:a.y,taken:false}];assert(matches(rt.environmentItems()).length===0,"loot overlaps decor");
    scene.loot=[];scene.enemies=[{x:a.x,y:a.y,kind:"listener",defeated:false}];assert(matches(rt.environmentItems()).length===0,"enemy overlaps decor");
    scene.enemies=[];collisionChecks+=2;
   }
  }
 }
 assert(dressingCount===64,"dressing count");

 // Light field may illuminate open cells only, and must be cached per layout.
 for(let floor=1;floor<=4;floor++){
  scene.floor=floor;scene.layout=g.generateDungeon('lighting',17,13,floor);scene.draw();
  const field=rt.spatialLight();assert(field===rt.spatialLight(),'lighting cache');
  assert(field.size>0,'no light sources');
  for(const [key,energy] of field){const [x,y]=key.split(',').map(Number);assert(scene.layout.map[y]?.[x]==='.'&&energy>=1&&energy<=3,'light crosses solid wall')}
 }
 let ribs=0,ghosts=0
 for(let floor=1;floor<=4;floor++){
  scene.floor=floor;scene.layout=g.generateDungeon('vaults',17,13,floor);scene.enemies=[];scene.loot=[];scene.questFlags=new Set();scene.sanity=4;scene.steps=11
  for(let y=0;y<13;y++)for(let x=0;x<17;x++)if(scene.layout.map[y][x]==='.')for(let dir=0;dir<4;dir++){
   scene.player={x,y,dir};scene.draw()
   for(let col=0;col<320;col+=8){const wall=rt.traceRay(col+.5),rib=rt.vaultRib(col+.5,wall.dist);if(rib){assert(rib.z<wall.dist&&rib.top>=9&&rib.bottom<=73&&scene.layout.map[rib.y]?.[rib.x]==='.', 'vault occludes route');ribs++}}
   const ghost=rt.apparition();if(ghost){assert(scene.layout.map[ghost.y]?.[ghost.x]==='.'&&Math.abs(ghost.x-x)+Math.abs(ghost.y-y)===3,'invalid apparition');scene.reducedMotion=true;assert(rt.apparition()===null,'reduced motion apparition');scene.reducedMotion=false;ghosts++}
  }
 }
 assert(ribs>0&&ghosts>0,'new visual effects not exercised')
 assert(Object.keys(atlas.motion).length===14,'individual creature profiles')
 let fights=0,weaponChecks=0,clock=1000;
 scene.floor=1;scene.layout=g.generateDungeon("battle",17,13,1);scene.player={x:1,y:1,dir:1};scene.draw();
 for(const id of a.WEAPON_IDS){scene.inventory=[{defId:id,instanceId:id}];scene.equippedWeaponId=id;fullBlits=[];scene.draw();assert(fullBlits.some(p=>p[0].width===64&&p[0].height===64),"equipped weapon missing "+id);weaponChecks++}
 for(const [kind,e] of Object.entries(defs.ENEMY_DEFS)){scene.enemies=[{kind,boss:!!e.boss,x:1,y:1,hp:10,phase:1}];scene.activeEnemy=()=>scene.enemies[0];scene.draw();clock+=500;raf(clock);scene.gameFeel("attack");scene.gameFeel("hurt");fullBlits=[];const oldEmits=emits;raf(clock+80);assert(fullBlits.some(p=>p[0].width===64&&p[1]<242),"attack animation");raf(clock+200);assert(emits===oldEmits,"animation emitted snapshot");scene.defeatEnemy(scene.enemies[0]);raf(clock+280);assert(fullBlits.length>0,"death effect");fights++}
 scene.reducedMotion=true;let before=blits;raf(clock+1000);assert(before===blits,"reduced motion");scene.reducedMotion=false;doc.hidden=true;raf(clock+2000);assert(before===blits,"hidden tab redraw");assert(!invalid,"invalid render arguments");
 for(const id of Object.keys(defs.ITEM_DEFS))assert(a.itemIcon(id).includes("<rect"),"inventory icon "+id);
 const glyphs=Object.keys(defs.ITEM_DEFS).map(a.itemIcon);assert(new Set(glyphs).size===26,'unique item glyphs');
 for(const glyph of glyphs){assert(glyph.includes('viewBox="0 0 12 12"'));for(const m of glyph.matchAll(/x="(\d+)" y="(\d+)"/g))assert(+m[1]<12&&+m[2]<12,'glyph bounds')}
 const plates=Object.keys(defs.ENEMY_DEFS).map(a.enemyArt);assert(plates.every(p=>p.includes('<polygon'))&&new Set(plates).size===14,'unique bestiary plates');assert.equal(a.enemyArt('__proto__'),'');assert.equal(a.itemIcon('__proto__'),'');
 for(const id of Object.keys(defs.ARCHETYPES))assert(a.portraitArt(id).includes('<svg'),'portrait '+id);
 assert(new Set([1,2,3,4].map(i=>a.chapterArt(i))).size===4,'chapter illustrations');
 const endingTitles=["ENDING — THE LAST SURVEY","ENDING — THE TRANSLATOR","ENDING — THE OPEN MOUTH","ENDING — BEYOND THE BLACK STAR","SECRET ENDING — THE FIFTH DIRECTION"];assert(new Set(endingTitles.map(a.endingArt)).size===5,'unique ending plates');assert(endingTitles.every(t=>a.endingArt(t).includes('ending-art')),'ending plate missing');assert.equal(a.endingArt('__proto__'),'');assert.equal(a.endingArt('THE HEART WAITS'),'');assert(a.defeatArt().includes('defeat-art'),'defeat plate');
 let bossVariants=0;for(const [id,def] of Object.entries(defs.ENEMY_DEFS)){if(!def.boss)continue;for(let p=2;p<=def.phases;p++){for(let frame=0;frame<7;frame++){const s=atlas.bossSprite(id,p,frame);assert(s&&s!==atlas.animations[id][frame],'missing boss variant');assert(s===atlas.bossSprite(id,p,frame),'boss cache reuse');assert(s.width===100&&s.height===120,'boss dimensions');if(frame!==4)assert(s.hash!==atlas.animations[id][frame].hash,'phase artwork unchanged');bossVariants++}}}assert(bossVariants===42,'boss phase atlas coverage');
 for(let i=1;i<=4;i++)assert(a.guardianArt(i,2)!==a.guardianArt(i,1),'guardian phase plate '+i);
 return {views,maxOps,fights,weaponChecks,ribs,ghosts,dressingCount,wallCount,floorCount,collisionChecks,textureVariants:textures,animations:Object.values(atlas.animations).flat().length,props:Object.keys(atlas.props).length,bossVariants,endingPlates:5,planeVariants:24,distinctPlaneHashes:planeHashes.size,invalid};
}
;(async()=>{
 const base=path.resolve(__dirname,'../docs'),load=p=>import(pathToFileURL(path.join(base,p)).href)
 const g=await load('game/generator.js'),a=await load('pixel-art.js'),defs=await load('game/content.js')
 // The renderer is synchronous after its imports; install an explicit test browser.
 const source=require('node:fs').readFileSync(path.join(base,'v23-c64.js'),'utf8').replace(/^import.*\n/gm,'')
 const result=verify(g,a,defs,(win,doc)=>new Function('architecturePlan','makePixelArt','THEMES','window','document','setTimeout',source)(g.architecturePlan,a.makePixelArt,a.THEMES,win,doc,()=>{}),assert)
 console.log('Gothic art checks:',result)
})().catch(e=>{console.error(e);process.exit(1)})

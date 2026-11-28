import { makePixelArt, THEMES } from './pixel-art.js?v=2.3.0-r18'
import { architecturePlan } from './game/generator.js?v=2.3.0-r18'
const api=window.__abyssal
if(!api)throw new Error('Abyssal C64 layer could not find core runtime')
const game=api.getGame?.();if(!game?.scene||!game?.ctx)throw new Error('Abyssal C64 layer could not find canvas runtime')
const scene=game.scene,screen=game.ctx,W=320,H=200,SX=800/W,SY=500/H
const low=document.createElement('canvas');low.width=W;low.height=H;const c=low.getContext('2d',{alpha:false});c.imageSmoothingEnabled=false;screen.imageSmoothingEnabled=false
const art=makePixelArt(()=>document.createElement('canvas'))
const C={black:'#000000',white:'#ffffff',red:'#883932',cyan:'#67b6bd',purple:'#8b3f96',green:'#55a049',blue:'#40318d',yellow:'#bfce72',orange:'#8b5429',brown:'#574200',lred:'#b86962',dgrey:'#505050',grey:'#787878',lgreen:'#94e089',lblue:'#7869c4',lgrey:'#9f9f9f'}
const ACT={1:[C.black,C.brown,C.orange,C.yellow],2:[C.black,C.blue,C.cyan,C.lblue],3:[C.black,C.purple,C.lblue,C.white],4:[C.black,C.red,C.lred,C.orange]}
const DIRS=[{x:0,y:-1},{x:1,y:0},{x:0,y:1},{x:-1,y:0}],MAX=6
const frames=[{l:0,r:319,t:0,b:199},{l:24,r:295,t:19,b:181},{l:54,r:265,t:42,b:158},{l:82,r:237,t:61,b:139},{l:106,r:213,t:77,b:123},{l:125,r:194,t:89,b:111},{l:139,r:180,t:98,b:103}]
const px=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x|0,y|0,Math.max(1,w|0),Math.max(1,h|0))}
const ln=(x1,y1,x2,y2,col,w=1)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x1|0,y1|0);c.lineTo(x2|0,y2|0);c.stroke()}
function cell(side,forward){return scene.relativeCell?.(side,forward)??'#'}
// Deliberate, bilingual landmarks tied to the authored campaign plans.
// Old saves with procedural maps use topology-only rendering, never false room labels.
const ZONES={"1":[[1,1,8,2,"entry","Watch corridor","Pasillo de vigilancia"],[2,3,8,4,"cells","Prison cells","Celdas"],[2,8,5,11,"well","Dry well","Pozo seco"],[7,8,9,10,"crypt","Storage crypt","Almacén funerario"],[11,3,15,7,"guard","Guard hall","Sala de guardia"],[11,9,15,11,"boss","Salt chapel","Capilla de sal"],[9,5,10,5,"guard","Warden gate","Paso del guardián"],[1,1,15,11,"cells","Cell galleries","Galerías de celdas"]],"2":[[1,1,5,2,"entry","Buried avenue","Avenida enterrada"],[2,3,4,6,"house","Cartographer's lodge","Casa de la cartógrafa"],[6,1,10,2,"market","Market of names","Mercado de nombres"],[6,4,10,8,"plaza","Central plaza","Plaza central"],[1,8,4,11,"shrine","Western shrine","Santuario oeste"],[12,1,15,4,"shrine","Eastern shrine","Santuario este"],[6,10,10,11,"theatre","Silent theatre","Teatro silencioso"],[12,8,15,11,"boss","Choir temple","Templo del coro"],[1,1,15,11,"plaza","Buried streets","Calles enterradas"]],"3":[[1,1,5,2,"entry","Threshold of memory","Umbral del recuerdo"],[4,3,7,4,"house","Broken vestibule","Vestíbulo quebrado"],[2,7,5,10,"bedroom","Wrong bedroom","Dormitorio imposible"],[10,2,14,4,"mirror","Mirror gallery","Galería de espejos"],[8,6,10,9,"dream","Dream crossing","Cruce onírico"],[12,8,15,11,"boss","Heart chamber","Cámara del corazón"],[1,1,15,11,"dream","Fractured corridors","Corredores fracturados"]],"4":[[1,1,4,3,"entry","Last threshold","Último umbral"],[2,6,5,9,"shore","Last shore","Última orilla"],[7,2,9,4,"shrine","Central anchor","Ancla central"],[12,2,15,5,"observatory","False observatory","Falso observatorio"],[7,6,9,8,"ritual","Convergence","Convergencia"],[12,8,15,9,"ritual","Processional wing","Ala procesional"],[5,10,11,11,"boss","Void sanctuary","Santuario del vacío"],[1,1,15,11,"ritual","Ritual passage","Pasaje ritual"]]}
let lastLayout=null,lastFloor=0,authored=false,mechanismPlan=null
function campaignMap(){
 if(lastLayout!==scene.layout||lastFloor!==scene.floor){
  lastLayout=scene.layout;lastFloor=scene.floor
  mechanismPlan=architecturePlan(scene.layout,scene.floor);authored=!!mechanismPlan
 }
 return authored
}
function zoneAt(p){
 if(!campaignMap())return null
 return ZONES[scene.floor]?.find(z=>p.x>=z[0]&&p.y>=z[1]&&p.x<=z[2]&&p.y<=z[3])||null
}
function poly(points,color){
 c.fillStyle=color;c.beginPath();c.moveTo(...points[0]);for(const p of points.slice(1))c.lineTo(...p);c.closePath();c.fill()
}
// Every projected wall corresponds to a solid map cell; open tiles cannot become false walls.
function traceRay(column){
 const d=DIRS[scene.player.dir],r=DIRS[(scene.player.dir+1)%4],camera=(column+.5-W/2)/(W/2)*1.18
 const dx=d.x+r.x*camera,dy=d.y+r.y*camera,ox=scene.player.x+.5,oy=scene.player.y+.5
 let x=scene.player.x,y=scene.player.y,dist=0,axis=0
 const sx=dx<0?-1:1,sy=dy<0?-1:1,ix=dx===0?Infinity:Math.abs(1/dx),iy=dy===0?Infinity:Math.abs(1/dy)
 let tx=dx<0?(ox-x)*ix:(x+1-ox)*ix,ty=dy<0?(oy-y)*iy:(y+1-oy)*iy
 for(let n=0;n<64;n++){
  if(tx<ty){dist=tx;tx+=ix;x+=sx;axis=0}else{dist=ty;ty+=iy;y+=sy;axis=1}
  if(scene.layout.map[y]?.[x]!=='.'){const u=axis===0?oy+dy*dist:ox+dx*dist;return{x,y,dist,axis,u:u-Math.floor(u),near:{x:x-(axis===0?sx:0),y:y-(axis===1?sy:0)}}}
 }
 return{x,y,dist:32,axis:0,u:0,near:{x:scene.player.x,y:scene.player.y}}
}
const wallDepth=new Float32Array(W)
// Each entry identifies a specific permanent wall face, not an arbitrary camera-relative offset.
const DECOR={"1":[[2,1,0,"torch"],[6,1,0,"chains"],[8,1,1,"torch"],[2,4,3,"chains"],[6,3,3,"chains"],[8,4,1,"barrel"],[11,3,0,"torch"],[15,4,1,"rack"],[15,6,1,"desk"],[11,7,3,"barrel"],[2,9,3,"bones"],[2,11,2,"sarcophagus"],[9,9,1,"torch"],[12,11,2,"candle"],[14,11,2,"candle"]],"2":[[2,1,0,"torch"],[5,1,0,"torch"],[7,1,0,"tapestry"],[10,2,1,"books"],[2,3,0,"books"],[2,5,3,"desk"],[4,6,1,"alembic"],[6,6,3,"statue"],[10,6,1,"statue"],[1,9,3,"candle"],[12,1,3,"statue"],[15,1,1,"statue"],[6,10,3,"tapestry"],[12,9,3,"statue"],[15,9,1,"statue"],[12,11,2,"candle"],[15,11,2,"candle"]],"3":[[3,1,0,"web"],[4,3,0,"tapestry"],[4,4,3,"books"],[4,6,3,"root"],[2,7,0,"mirror"],[5,9,1,"desk"],[4,10,2,"bones"],[10,2,0,"mirror"],[12,2,0,"mirror"],[14,3,1,"mirror"],[14,4,1,"candle"],[9,6,0,"candle"],[15,9,1,"mirror"],[12,11,2,"candle"],[15,11,2,"candle"]],"4":[[2,1,0,"root"],[4,1,1,"candle"],[2,6,0,"root"],[2,7,3,"bones"],[5,6,1,"slab"],[7,2,0,"tapestry"],[9,2,0,"idol"],[9,4,1,"candle"],[12,2,3,"idol"],[15,3,1,"idol"],[7,6,3,"root"],[9,7,1,"candle"],[15,8,1,"idol"],[5,10,3,"statue"],[11,10,1,"statue"],[6,11,2,"candle"],[10,11,2,"candle"]]}
// width in world units, bottom elevation and height in world units.
const WALL_MOUNTS={torch:[.18,.43,.42],chains:[.22,.20,.65],web:[.48,.54,.36],mirror:[.56,.20,.65],tapestry:[.56,.12,.76],root:[.40,.02,.65]}
const FLOOR_MOUNTS={barrel:[.25,.28],rack:[.29,.67],desk:[.30,.33],bones:[.20,.09],sarcophagus:[.30,.27],books:[.29,.58],alembic:[.18,.28],statue:[.25,.65],candle:[.11,.24],idol:[.25,.55],slab:[.28,.38]}
let animationFrame=0,lastAnimation=0,visualTime=0,attackAt=-10000,hurtAt=-10000,deathAt=-10000,deathEnemy=null,enemyAttackAt=-10000
let dressingLayout=null,dressingFloor=0,dressing={walls:new Map(),floor:[],lights:[]}
function dressingPlan(){
 if(dressingLayout===scene.layout&&dressingFloor===scene.floor)return dressing
 dressingLayout=scene.layout;dressingFloor=scene.floor;dressing={walls:new Map(),floor:[],lights:[]}
 if(!campaignMap())return dressing
 const l=scene.layout
 for(const [x,y,dir,id] of DECOR[scene.floor]||[]){
  const d=DIRS[dir],wx=x+d.x,wy=y+d.y
  if(l.map[y]?.[x]!=='.'||l.map[wy]?.[wx]!=='#')continue
  const anchor={x,y,dir,id,wx,wy}
  if(WALL_MOUNTS[id])dressing.walls.set(x+','+y+':'+wx+','+wy,anchor)
  else if(FLOOR_MOUNTS[id])dressing.floor.push(anchor)
  if(id==='torch'||id==='candle')dressing.lights.push(anchor)
 }
 return dressing
}
function spriteFor(id){return id==='torch'&&!scene.reducedMotion?art.torches[animationFrame%3]:art.props[id]}
function drawWallMount(hit,x,dist,plan){
 const a=plan.walls.get(hit.near.x+','+hit.near.y+':'+hit.x+','+hit.y)
 if(!a)return
 const [width,bottom,height]=WALL_MOUNTS[a.id],left=.5-width/2,u=(hit.u-left)/width
 if(u<0||u>=1)return
 const sprite=spriteFor(a.id);if(!sprite)return
 const h=118/dist,top=Math.round(100-h*(bottom+height-.5)),sh=Math.max(1,Math.round(h*height))
 c.drawImage(sprite,Math.min(sprite.width-1,Math.floor(u*sprite.width)),0,1,sprite.height,x,top,2,sh)
}
function drawProp(item){
 const {x,y,id,width,height}=item,sprite=spriteFor(id)
 if(!sprite)return
 const d=DIRS[scene.player.dir],r=DIRS[(scene.player.dir+1)%4],dx=x-scene.player.x,dy=y-scene.player.y
 const depth=dx*d.x+dy*d.y,side=dx*r.x+dy*r.y
 if(depth<.28||depth>8)return
 const h=Math.min(108,118*height/depth),w=Math.min(h*sprite.width/sprite.height,135.6*width/depth),center=160+side/depth*135.6
 const ground=100+59/depth,top=Math.floor(ground-h),left=Math.floor(center-w/2),span=Math.max(1,Math.ceil(w)),sh=Math.max(1,Math.ceil(h))
 if(top>=191||left>=W||left+span<=0)return
 for(let sx=Math.max(0,left);sx<Math.min(W,left+span);sx+=2){
  if(wallDepth[sx]+.015<depth)continue
  const u=Math.min(sprite.width-1,Math.floor((sx-left)*sprite.width/span))
  c.drawImage(sprite,u,0,1,sprite.height,sx,top,Math.min(2,left+span-sx),sh)
 }
}
function environmentItems(){
 const l=scene.layout,items=[],occupied=new Set()
 const key=p=>p.x+','+p.y
 const reserve=p=>{if(p)occupied.add(key(p))}
 const add=(p,id,width,height)=>{if(p){reserve(p);items.push({x:p.x,y:p.y,id,width,height})}}
 // Interactables retain their actual coordinates. A small staircase marker identifies a descent,
 // rather than drawing a false doorway that fills a walkable tile.
 add(l.exit,'stair',.24,.24);add(l.sanctuary,'candle',.16,.30)
 if(l.npc)add(l.npc,'npc',.31,.78)
 for(const p of l.altars||[])add(p,'altar',.33,.45)
 if(mechanismPlan&&!scene.questFlags?.has('architecture-clue-'+scene.floor))add(mechanismPlan.clue,'scroll',.24,.11)
 if(mechanismPlan&&!scene.questFlags?.has('architecture-open-'+scene.floor))add(mechanismPlan.switch,'lever',.21,.35)
 for(const p of l.setpieces||[])add(p,'idol',.24,.39)
 for(const p of scene.loot||[])if(!p.taken&&!occupied.has(key(p)))add(p,'chest',.22,.19)
 for(const e of scene.enemies||[])if(!e.defeated)reserve(e)
 for(const a of dressingPlan().floor){
  if(occupied.has(key(a)))continue
  const d=DIRS[a.dir],[width,height]=FLOOR_MOUNTS[a.id]
  // Side niche: the object's footprint is kept away from the central route.
  const offset=.5-width/2-.025
  items.push({x:a.x+d.x*offset,y:a.y+d.y*offset,id:a.id,width,height})
 }
 return items
}
// Light travels along open tiles, not through stone. Cached per layout identity.
let lightLayout=null,lightField=new Map()
function spatialLight(){
 if(lightLayout===scene.layout)return lightField
 lightLayout=scene.layout;lightField=new Map()
 const l=scene.layout
 const sources=[...dressingPlan().lights,...(l.altars||[]),l.sanctuary].filter(Boolean)
 for(const p of sources){
  const queue=[{x:p.x,y:p.y,energy:3}],visited=new Set()
  for(let i=0;i<queue.length;i++){
   const q=queue[i],key=q.x+','+q.y
   if(visited.has(key)||l.map[q.y]?.[q.x]!=='.'||q.energy<1)continue
   visited.add(key);lightField.set(key,Math.max(lightField.get(key)||0,q.energy))
   for(const d of DIRS)queue.push({x:q.x+d.x,y:q.y+d.y,energy:q.energy-1})
  }
 }
 return lightField
}
// Project the upper cross-section of real corridor bays. Ribs occupy only headroom;
// the movement grid and the wall-depth buffer remain authoritative.
function vaultRib(column,wallDistance){
 const d=DIRS[scene.player.dir],r=DIRS[(scene.player.dir+1)%4]
 const lateral=(column+.5-W/2)/(W/2)*1.18,ox=scene.player.x+.5,oy=scene.player.y+.5
 const l=scene.layout
 for(let k=1;k<=3;k++){
  const z=k-.5
  if(z>=wallDistance)break
  const wx=ox+d.x*(z+.001)+r.x*lateral*z,wy=oy+d.y*(z+.001)+r.y*lateral*z
  const x=Math.floor(wx),y=Math.floor(wy)
  if(l.map[y]?.[x]!=='.'||l.map[y-d.y]?.[x-d.x]!=='.')continue
  if(l.map[y+r.y]?.[x+r.x]!=='#'||l.map[y-r.y]?.[x-r.x]!=='#')continue
  const u=d.x?wy-y:wx-x
  const rise=Math.sqrt(Math.max(0,1-(2*u-1)**2)),inner=.36+.13*rise
  const top=Math.round(100-59/z),bottom=Math.round(100-118*inner/z)
  if(bottom<=9||top>=73)continue
  return {x,y,z,top:Math.max(9,top),bottom:Math.min(73,bottom)}
 }
 return null
}
function drawWorld(pal){
 const theme=THEMES[scene.floor]||THEMES[1]
 px(0,9,W,91,theme.ceiling);px(0,100,W,91,theme.floor[0])
 // Perspective tiles sample world coordinates; paving follows movement and turns.
 const d=DIRS[scene.player.dir],r=DIRS[(scene.player.dir+1)%4]
 const ox=scene.player.x+.5,oy=scene.player.y+.5
 const plan=dressingPlan(),lights=spatialLight()
 for(let y=106;y<191;y+=4){
  const z=59/(y-100),step=2*z*1.18/W
  for(let x=0;x<W;){
   const camera=(x-W/2)/(W/2)*1.18
   const wx=ox+d.x*z+r.x*camera*z,wy=oy+d.y*z+r.y*camera*z
   const frac=r.x?wx-Math.floor(wx):wy-Math.floor(wy)
   const span=Math.max(1,Math.min(W-x,Math.ceil((r.x+r.y>0?1-frac:frac||1)/step)))
   const tile=(Math.floor(wx)+Math.floor(wy))&1,room=zoneAt({x:Math.floor(wx),y:Math.floor(wy)})?.[4]||'entry'
   const ornament=['shrine','ritual','boss','observatory','plaza'].includes(room)
   const fx=wx-Math.floor(wx),fy=wy-Math.floor(wy),inlay=ornament&&Math.abs(Math.abs(fx-.5)+Math.abs(fy-.5)-.31)<.075
   const wet=room==='shore'||room==='well',energy=lights.get(Math.floor(wx)+','+Math.floor(wy))||0
   const near=z<4.5&&span>=4,transverse=r.x?fx:fy,longitudinal=r.x?fy:fx,forward=r.x+r.y>0?transverse:1-transverse
   const u=Math.max(0,Math.min(63,Math.floor(forward*64))),v=Math.max(0,Math.min(63,Math.floor(longitudinal*64))),sw=Math.max(1,Math.min(64-u,Math.ceil(span*step*64)))
   if(near&&!wet)c.drawImage(art.plane(scene.floor,ornament?'ritual':'floor',energy>0),u,v,sw,1,x,y,span,4)
   else px(x,y,span,4,inlay?theme.wall[energy?3:2]:wet&&tile?theme.wall[energy?2:1]:theme.floor[energy?1+tile:tile])
   if(span>3)px(x,y,1,4,theme.floor[0])
   // Mirrored projection for masonry courses overhead. The walls occlude these strips.
   const cy=196-y,beam=Math.floor((d.x?wx:wy)*2)%4===0
   if(near)c.drawImage(art.plane(scene.floor,'vault',energy>0),u,v,sw,1,x,cy,span,3);else px(x,cy,span,3,beam?theme.wall[1]:theme.ceiling)
   if(span>6&&beam)px(x,cy,1,3,theme.wall[2])
   x+=span
  }
 }
 for(let x=0;x<W;x+=2){
  const hit=traceRay(x+.5),dist=Math.max(.12,hit.dist),h=Math.min(500,118/dist)
  wallDepth[x]=wallDepth[x+1]=dist
  const kind=zoneAt(hit.near)?.[4]||'entry'
  const front=hit.axis===(d.x!==0?0:1)
  const energy=lights.get(hit.near.x+','+hit.near.y)||0,lit=energy>=2
  const shade=Math.max(0,Math.min(2,(dist>2.7?1:0)+(dist>5.2||!front?1:0)-(lit&&dist<5?(scene.reducedMotion||animationFrame%3!==2?1:0):0)))
  const tex=art.wall(scene.floor,kind,shade)
  const top=Math.floor(100-h/2),height=Math.max(1,Math.ceil(h)),u=Math.min(tex.width-1,Math.floor(hit.u*tex.width))
  c.drawImage(tex,u,0,1,tex.height,x,top,2,height)
  // Shallow architectural pilasters on existing solid faces; never cover a passage.
  if(['boss','shrine','ritual','plaza','guard','crypt'].includes(kind)&&(hit.u<.065||hit.u>.935)){
   const col=theme.wall[shade===0?3:2]
   px(x,top,2,height,col)
   if(hit.u<.02||hit.u>.98)px(x,top,2,height,theme.wall[0])
  }
  drawWallMount(hit,x,dist,plan)
  const rib=vaultRib(x+.5,dist)
  if(rib&&rib.bottom>rib.top){const energy=lights.get(rib.x+','+rib.y)||0;px(x,rib.top,2,rib.bottom-rib.top,theme.wall[energy?2:1]);px(x,rib.bottom-1,2,1,theme.wall[energy?4:2])}
 }
}
function drawLocalAtmosphere(){
 const theme=THEMES[scene.floor]||THEMES[1],d=DIRS[scene.player.dir],r=DIRS[(scene.player.dir+1)%4],field=spatialLight()
 const frame=scene.reducedMotion?0:animationFrame,room=zoneAt(scene.player)?.[4]||'entry'
 const mist=scene.floor===3||scene.floor===4||room==='well'||room==='shore'
 c.save()
 for(let x=4;x<W-4;x+=8){
  const depth=1.8,side=(x-160)/160*1.18*depth,wx=Math.floor(scene.player.x+.5+d.x*depth+r.x*side),wy=Math.floor(scene.player.y+.5+d.y*depth+r.y*side)
  if(wallDepth[x]<=depth+.05||wallDepth[x+3]<=depth+.05||scene.layout.map[wy]?.[wx]!=='.')continue
  const energy=field.get(wx+','+wy)||0
  if(energy>=2){c.globalAlpha=.10+(scene.reducedMotion?0:(frame%4)*.012);px(x,132,4,2,theme.light);if(x%16===4)px(x,138,4,1,theme.light)}
  if(mist){c.globalAlpha=.10;const y=142+(Math.floor(x/8)+frame)%3*2;px(x,y,4,1,theme.wall[3]);if(x%16===4)px(x,y+4,3,1,theme.wall[2])}
 }
 c.restore()
}
function passageText(){
 const es=api.getLanguage?.()==='es',options=[[-1,0,es?'IZQ':'LEFT'],[0,1,es?'FRENTE':'AHEAD'],[1,0,es?'DER':'RIGHT'],[0,-1,es?'ATRAS':'BACK']]
 const open=options.filter(([s,d])=>cell(s,d)==='.').map(o=>o[2])
 return (es?'PASOS: ':'WAYS: ')+(open.join(' / ')||(es?'NINGUNO':'NONE'))
}
function same(a,b){return a&&b&&a.x===b.x&&a.y===b.y}
function landmark(depth,pal){
 const p=atDepth(depth),l=scene.layout,f=frames[depth],w=f.r-f.l,h=f.b-f.t,cx=(f.l+f.r)/2,base=f.b-2,s=Math.max(1,Math.round(w/70))
 campaignMap()
 if(mechanismPlan&&same(p,mechanismPlan.clue)&&!scene.questFlags?.has('architecture-clue-'+scene.floor)){
  px(cx-5*s,base-6*s,10*s,6*s,pal[1]);ln(cx-4*s,base-5*s,cx+4*s,base-5*s,pal[3]);ln(cx-2*s,base-3*s,cx+3*s,base-3*s,pal[3])
 }else if(mechanismPlan&&same(p,mechanismPlan.switch)&&!scene.questFlags?.has('architecture-open-'+scene.floor)){
  px(cx-5*s,base-8*s,10*s,8*s,pal[2]);ln(cx,base-8*s,cx+3*s,base-16*s,pal[3],s);px(cx+2*s,base-17*s,3*s,3*s,pal[3])
 }else if(same(p,l.exit)){
  const a=Math.max(5,w*.22),hh=h*.72
  px(cx-a,base-hh,a*2,hh,C.black);ln(cx-a,base,cx-a,base-hh,pal[3],s);ln(cx+a,base,cx+a,base-hh,pal[3],s);ln(cx-a,base-hh,cx,base-hh-s*3,pal[3],s);ln(cx,base-hh-s*3,cx+a,base-hh,pal[3],s)
  for(let i=0;i<4;i++)ln(cx-a+i*s,base-i*s,cx+a-i*s,base-i*s,pal[2])
 }else if(same(p,l.sanctuary)){
  px(cx-3*s,base-6*s,6*s,6*s,pal[2]);px(cx-s,base-14*s,2*s,8*s,pal[3]);px(cx-2*s,base-17*s,4*s,3*s,C.yellow);px(cx-s,base-18*s,2*s,3*s,C.white)
 }else if(l.altars?.some(a=>same(p,a))){
  px(cx-7*s,base-4*s,14*s,4*s,pal[2]);px(cx-4*s,base-11*s,8*s,7*s,pal[1]);ln(cx-6*s,base-11*s,cx+6*s,base-11*s,pal[3],s);const i=l.altars.findIndex(a=>same(p,a)),done=scene.questFlags?.has('altar-'+scene.floor+'-'+i);ln(cx,base-19*s,cx,base-12*s,done?C.lgreen:pal[3],s);ln(cx-3*s,base-15*s,cx+3*s,base-15*s,done?C.lgreen:pal[3],s)
 }else if(same(p,l.npc)){
  px(cx-3*s,base-15*s,6*s,15*s,C.dgrey);px(cx-2*s,base-20*s,4*s,5*s,C.lgrey);ln(cx+4*s,base-16*s,cx+4*s,base,pal[3],s)
 }else if(l.setpieces?.some(a=>same(p,a))){
  const a=6*s;ln(cx-a,base-a,cx,base-3*a,pal[3],s);ln(cx,base-3*a,cx+a,base-a,pal[3],s);ln(cx-a,base-a,cx+a,base-a,pal[3],s)
 }
}
function locationLabel(pal){
 const z=zoneAt(scene.player);if(!z)return
 px(4,11,Math.min(210,6*z[api.getLanguage?.()==='es'?6:5].length+8),10,C.black)
 c.fillStyle='#e4c17e';c.font='8px monospace';c.textBaseline='top';c.fillText(z[api.getLanguage?.()==='es'?6:5].toUpperCase(),7,12)
}
function atDepth(depth){const d=DIRS[scene.player.dir],x=scene.player.x+d.x*depth,y=scene.player.y+d.y*depth;return{x,y}}
// Sprites use the same camera transform as the walls, with per-column occlusion.
function drawCreature(enemy,active=false){
 const frame=scene.reducedMotion?0:enemy===deathEnemy&&visualTime-deathAt<360?5:active&&visualTime-attackAt<105?4:active&&visualTime-enemyAttackAt>=105&&visualTime-enemyAttackAt<175?2:active&&visualTime-enemyAttackAt>=175&&visualTime-enemyAttackAt<295?3:active&&visualTime-enemyAttackAt>=295&&visualTime-enemyAttackAt<390?6:((animationFrame+(scene.turnSerial||0)+(enemy.phase||0))%2)
 const sprite=(enemy.boss?art.bossSprite(enemy.kind,enemy.phase||1,frame):art.animations[enemy.kind]?.[frame])||art.sprites[enemy.kind];if(!sprite)return
 const d=DIRS[scene.player.dir],r=DIRS[(scene.player.dir+1)%4]
 const dx=enemy.x-scene.player.x,dy=enemy.y-scene.player.y
 const depth=active?.74:dx*d.x+dy*d.y,side=active?0:dx*r.x+dy*r.y
 if(depth<=0||depth>8)return
 const center=160+side/depth*135.6
 const motion=art.motion?.[enemy.kind]||[1,1,1]
 const h=Math.min(active?(enemy.boss?152:122):155,Math.max(3,(enemy.boss?132:92)/depth))*(frame===3?motion[0]:frame===5?.86:1)
 const w=h*sprite.width/sprite.height*(frame===3?motion[1]:1),ground=active?181+(scene.reducedMotion?0:frame%2*motion[2]):Math.min(184,100+59/depth)
 const left=Math.floor(center-w/2),top=Math.floor(ground-h),width=Math.max(1,Math.ceil(w)),height=Math.max(1,Math.ceil(h))
 if(left>=W||left+width<=0)return
 if(active){
  // Grounded shadow and a restrained injury cue; no opaque full-screen overlay.
  px(Math.max(0,left-3),Math.min(187,ground-2),Math.min(W-left,width+6),2,enemy.boss?'#21131e':'#211c23')
  c.drawImage(sprite,left,top,width,height)
  if(Number.isFinite(enemy.maxHp)&&enemy.hp>0&&enemy.hp/enemy.maxHp<.35){px(151,Math.min(184,ground-3),2,2,'#a35457');px(163,Math.min(185,ground-1),2,1,'#733b46')}
  if(enemy.boss&&!scene.reducedMotion&&(frame===2||frame===3||frame===6)){const hue=({salt_knight:'#c2a06c',choir:'#c897ba',abyss_heart:'#a9a0d1',void_saint:'#e6b582'})[enemy.kind]||C.yellow;for(let i=0;i<6;i++){const sx=130+i*12,sy=183-((i*7+animationFrame*2)%14);px(sx,sy,2,1,hue)}}
  return
 }
 for(let x=Math.max(0,left);x<Math.min(W,left+width);x+=2){
  if(wallDepth[x]+.01<depth)continue
  const u=Math.min(sprite.width-1,Math.floor((x-left)*sprite.width/width))
  c.drawImage(sprite,u,0,1,sprite.height,x,top,Math.min(2,left+width-x),height)
 }
}
function drawEntity(depth,pal){
 landmark(depth,pal);const p=atDepth(depth),loot=scene.loot?.find(x=>!x.taken&&x.x===p.x&&x.y===p.y)
 if(loot){const f=frames[Math.min(depth,MAX)],cx=(f.l+f.r)>>1;px(cx-3,f.b-7,7,5,pal[1]);px(cx-2,f.b-8,5,2,pal[3]);px(cx-1,f.b-5,3,1,C.white)}
}
function drawCreatures(){
 const active=scene.activeEnemy?.(),d=DIRS[scene.player.dir]
 const depth=e=>(e.x-scene.player.x)*d.x+(e.y-scene.player.y)*d.y
 // One depth-sorted pass for objects and creatures, with wall occlusion per strip.
 const visible=(scene.enemies||[]).filter(e=>!e.defeated&&e!==active&&depth(e)>0).map(e=>({p:e,enemy:true}))
 for(const p of environmentItems())visible.push({p,enemy:false})
 visible.sort((a,b)=>depth(b.p)-depth(a.p))
 for(const entry of visible){if(entry.enemy)drawCreature(entry.p);else drawProp(entry.p)}
 if(active)drawCreature(active,true);else if(deathEnemy&&deathEnemy.floor===scene.floor&&visualTime-deathAt<360&&!scene.reducedMotion)drawCreature(deathEnemy,true)
}
// A peripheral apparition is visual only. It never becomes an entity, blocks a route,
 // reveals an unexplored tile on the map, or consumes a gameplay random number.
function apparition(){
 if(scene.reducedMotion||scene.mode!=='playing'||scene.hp<=0||scene.activeEnemy?.())return null
 const steps=scene.steps||0,ratio=scene.sanity/Math.max(1,scene.maxSanity?.()||scene.baseMaxSanity||1)
 if(ratio>.35||steps<8||steps%11!==0)return null
 const dir=(steps+scene.floor)%4
 if(scene.player.dir!==dir)return null
 const d=DIRS[dir],l=scene.layout
 for(let z=1;z<=3;z++){const x=scene.player.x+d.x*z,y=scene.player.y+d.y*z;if(l.map[y]?.[x]!=='.')return null}
 const x=scene.player.x+d.x*3,y=scene.player.y+d.y*3
 if([l.exit,l.sanctuary,l.npc,mechanismPlan?.clue,mechanismPlan?.switch,...(l.altars||[]),...(l.setpieces||[])].some(p=>p&&p.x===x&&p.y===y))return null
 if(scene.enemies?.some(e=>!e.defeated&&e.x===x&&e.y===y)||scene.loot?.some(e=>!e.taken&&e.x===x&&e.y===y))return null
 return {kind:scene.floor===3?'mirror_stalker':'listener',x,y,phase:1}
}
function drawAtmosphere(){
 const ghost=apparition()
 if(ghost&&animationFrame%6<2){c.save();c.globalAlpha=.26;drawCreature(ghost);c.restore()}

 const theme=THEMES[scene.floor]||THEMES[1],frame=scene.reducedMotion?0:animationFrame
 // Few subtle, bounded particles; no opaque fog covering routes.
 for(let i=0;i<13;i++){
  const x=(i*97+frame*(i%3+1)*2+scene.player.x*11)%W,y=26+(i*41+frame*(i%2?1:2))%151
  if(wallDepth[x]>1.15){
   const col=i%4===0?theme.light:theme.wall[2]
   if(scene.floor===1&&i%3===0)px(x,y,1,3,col)
   else if(scene.floor===4&&i%5===0){px(x,y,3,1,col);px(x+1,y-1,1,3,col)}
   else px(x,y,1,i%5===0?2:1,col)
  }
 }
}
function drawWeapon(){
 const id=scene.inventory?.find(i=>i.instanceId===scene.equippedWeaponId)?.defId,weapon=art.weapons[id]
 if(!weapon)return
 const motion=art.weaponMotion?.[id]||[300,120,28,0,C.yellow,3]
 const elapsed=visualTime-attackAt,t=elapsed>=0&&elapsed<motion[0]&&!scene.reducedMotion?elapsed/motion[0]:0
 const progress=t?Math.sin(t*Math.PI):0,weight=motion[5]===2?Math.pow(progress,1.6):progress
 const x=Math.round(242-weight*motion[1]),y=Math.round(116-weight*motion[2]+Math.sin(t*Math.PI*2)*motion[3])
 c.drawImage(weapon,x,y,78,78)
 if(progress>.25){
  for(let i=0;i<7;i++){
   const xx=Math.round(155+progress*18+i*4),yy=Math.round(105-progress*30-i*(motion[5]===0?1:3))
   if(motion[5]===2){px(xx,yy,3,2,motion[4]);px(xx+2,yy+3,1,1,C.white)}
   else if(motion[5]===1){px(xx,yy,2,2,motion[4]);if(i%2===0)px(xx+3,yy-3,1,3,motion[4])}
   else px(xx,yy,motion[5]===0?4:3,1,i%2?C.white:motion[4])
  }
 }
 if(visualTime-hurtAt<140&&!scene.reducedMotion){px(0,22,2,168,C.red);px(318,22,2,168,C.red)}
}
function hud(pal){
 const es=api.getLanguage?.()==='es'
 const names=es?['','CELDAS OLVIDADAS','CIUDAD ENTERRADA','MUNDO ONIRICO','GRAN ABISMO']:['','FORGOTTEN CELLS','BURIED CITY','DREAMING DEPTHS','GREAT ABYSS']
 const maxSan=typeof scene.maxSanity==='function'?scene.maxSanity():scene.baseMaxSanity??0
 px(0,0,W,9,'#140e15');c.font='8px monospace';c.textBaseline='top'
 c.fillStyle='#e4c17e';c.fillText((es?'ACTO ':'ACT ')+(scene.floor||1)+'  '+(names[scene.floor]||'ABYSS'),4,1)
 c.fillStyle='#f1dbbb';c.fillText(`HP ${Math.max(0,scene.hp|0)}/${scene.maxHp|0}  SAN ${Math.max(0,scene.sanity|0)}/${maxSan}`,168,1)
 px(0,191,W,9,'#140e15');c.fillStyle='#e4c17e';c.fillText(passageText()+' · '+['N','E','S',es?'O':'W'][scene.player.dir],4,192)
}

let visualLayout=null
function render(emit=true){if(scene.mode==='title'||!scene.layout){deathEnemy=null;attackAt=hurtAt=deathAt=enemyAttackAt=-10000;visualLayout=null;if(scene.compass&&!scene.compass.visible)scene.compass.setVisible(true);scene.__c64Legacy?.();return}if(visualLayout!==scene.layout){deathEnemy=null;attackAt=hurtAt=deathAt=enemyAttackAt=-10000;visualLayout=scene.layout}const pal=ACT[scene.floor]||ACT[1];px(0,0,W,H,C.black);px(0,9,W,182,pal[0]);drawWorld(pal);drawLocalAtmosphere();drawCreatures();drawAtmosphere();drawWeapon();locationLabel(pal);hud(pal);screen.save();screen.imageSmoothingEnabled=false;screen.clearRect(0,0,800,500);screen.drawImage(low,0,0,800,500);screen.restore();scene.drawMinimap?.();if(scene.compass?.visible)scene.compass.setVisible(false);scene.drawCrosshair?.();scene.drawLocalSpecialMarker?.();scene.drawSetpieceAura?.();if(scene.hp<=0)scene.drawOverlay?.('LOST TO THE ABYSS','Load your save or begin another expedition');else if(scene.mode==='ending')scene.drawOverlay?.(scene.endingTitle,'The expedition is complete');else scene.clearOverlay?.();if(emit)scene.emit?.()}
// Read-only visual event hook; combat rules and RNG are untouched.
const previousFeel=scene.gameFeel?.bind(scene)
if(previousFeel)scene.gameFeel=function(kind){
 if(!scene.reducedMotion){
  const now=visualTime
  if(kind==='attack'||kind==='critical'){attackAt=now;const e=scene.activeEnemy?.();if(e&&e.hp<=0){deathEnemy={...e,floor:scene.floor};deathAt=now}}
  if(kind==='hurt'){hurtAt=now;enemyAttackAt=now}
 }
 return previousFeel(kind)
}
const previousDefeat=scene.defeatEnemy?.bind(scene)
if(previousDefeat)scene.defeatEnemy=function(enemy){
 if(enemy&&!scene.reducedMotion){deathEnemy={...enemy,floor:scene.floor};deathAt=visualTime}
 return previousDefeat(enemy)
}
// Rare, deterministic ambience cues after real movement, independent of gameplay RNG.
function ambientEcho(){
 const audio=scene.audio,steps=scene.steps||0,ratio=scene.sanity/Math.max(1,scene.maxSanity?.()||scene.baseMaxSanity||1)
 if(!audio?.enabled||scene.mode!=='playing'||scene.hp<=0||scene.activeEnemy?.()||steps<3)return
 const interval=ratio<.35?5:ratio<.65?9:17
 if(steps%interval!==0)return
 const ctx=audio.ensure?.();if(!ctx||!audio.ambienceMaster||ctx.state!=='running')return
 try{
  const osc=ctx.createOscillator(),gain=ctx.createGain(),pan=ctx.createStereoPanner?.(),now=ctx.currentTime
  const tones=[0,87,62,123,46],duration=[0,.34,.52,.46,.62][scene.floor]||.32
  osc.type=scene.floor===3||scene.floor===2?'triangle':'sine';osc.frequency.setValueAtTime(tones[scene.floor]||70,now)
  osc.frequency.exponentialRampToValueAtTime((tones[scene.floor]||70)*.63,now+duration)
  gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(scene.floor===4?.025:.04,now+(scene.floor===2?.10:.045));gain.gain.exponentialRampToValueAtTime(.0001,now+duration)
  osc.connect(gain);if(pan){pan.pan.value=steps%2?.68:-.68;gain.connect(pan);pan.connect(audio.ambienceMaster)}else gain.connect(audio.ambienceMaster)
  audio.trackTransient(osc,pan?[gain,pan]:[gain])
  osc.start(now);osc.stop(now+duration+.02)
 }catch{/* ambience is optional and never interrupts movement */}
}
const previousMove=scene.move?.bind(scene)
if(previousMove)scene.move=function(sign){const old=this.steps;const result=previousMove(sign);if(this.steps!==old)ambientEcho();return result}
scene.__c64Legacy=scene.draw.bind(scene);scene.draw=render;game.canvas.style.imageRendering='pixelated';game.canvas.style.background=C.black;document.body.classList.add('c64-mode');if(scene.mode!=='title'&&scene.layout)scene.draw()
function stamp(){const b=document.getElementById('badge');if(b)b.textContent='DEFINITIVE GOTHIC · v2.3.0-r18';const k=document.querySelector('.v14-kicker');if(k)k.textContent=api.getLanguage?.()==='es'?'DEFINITIVE GOTHIC · v2.3.0-r18':'DEFINITIVE GOTHIC · v2.3.0-r18'}
game.events.on('snapshot',stamp);setTimeout(stamp,0)
// Bounded redraws for atmosphere, combat and short effects; no repeated UI snapshots.
if(typeof window.requestAnimationFrame==='function'){
 const tick=now=>{
  visualTime=now
  const combat=!!scene.activeEnemy?.(),effect=now-attackAt<400||now-hurtAt<400||now-deathAt<380
  if(scene.mode==='playing'&&scene.hp>0&&!scene.reducedMotion&&!document.hidden&&!document.getElementById('expedition-map')?.open&&!document.getElementById('player-guide')?.open&&now-lastAnimation>=(effect?66:combat?160:330)){
   lastAnimation=now;animationFrame=(animationFrame+1)%120;render(false)
  }
  window.requestAnimationFrame(tick)
 }
 window.requestAnimationFrame(tick)
}
window.__abyssalV23={version:'2.3.0-r18',renderer:'gothic-advanced-pixel-art',redraw:render,internalResolution:[320,200],traceRay,passageText,dressingPlan,environmentItems,spatialLight,vaultRib,apparition}

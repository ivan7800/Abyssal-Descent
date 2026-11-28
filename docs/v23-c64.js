import { makePixelArt, THEMES } from './pixel-art.js?v=2.3.0-r10'
import { architecturePlan } from './game/generator.js?v=2.3.0-r10'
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
const DECOR={"1":[[2,1,"torch",-0.34],[6,1,"chains",0.34],[4,3,"bones",-0.32],[8,4,"barrel",0.35],[3,9,"rubble",-0.32],[4,10,"sarcophagus",0.34],[7,10,"chest",-0.32],[11,4,"torch",-0.35],[13,6,"chains",0.35],[12,10,"statue",-0.32],[14,10,"candle",0.34],[3,2,"rack",0.33],[2,4,"web",-0.33],[4,6,"root",-0.33],[5,9,"desk",-0.33],[8,9,"vessel",0.33],[12,6,"rack",-0.33],[13,9,"slab",-0.33]],"2":[[3,1,"statue",-0.32],[7,1,"barrel",0.34],[10,2,"books",0.32],[3,4,"books",-0.34],[8,5,"statue",0.33],[6,7,"rubble",-0.35],[3,9,"candle",0.33],[13,2,"idol",-0.33],[8,10,"statue",-0.34],[12,9,"candle",0.35],[15,10,"idol",0.33],[3,3,"desk",-0.33],[6,1,"vessel",0.33],[7,2,"alembic",0.33],[8,4,"tapestry",-0.33],[10,6,"vessel",-0.33],[2,10,"slab",-0.33],[14,3,"tapestry",0.33],[13,9,"vessel",-0.33]],"3":[[3,1,"mirror",-0.34],[4,3,"candle",0.33],[5,4,"books",-0.33],[3,7,"mirror",0.34],[3,10,"bones",-0.34],[9,8,"idol",0.34],[11,2,"mirror",-0.34],[13,3,"mirror",0.35],[14,4,"candle",-0.34],[12,9,"idol",0.33],[14,10,"mirror",-0.34],[4,1,"web",0.33],[5,3,"desk",-0.33],[4,7,"root",0.33],[3,8,"alembic",0.33],[8,7,"tapestry",0.33],[11,3,"slab",-0.33],[13,10,"root",0.33]],"4":[[2,2,"idol",-0.34],[4,2,"candle",0.34],[3,7,"bones",-0.33],[4,8,"idol",0.34],[8,3,"statue",0.35],[9,6,"candle",-0.34],[13,3,"idol",-0.34],[14,4,"statue",0.34],[13,8,"rubble",0.34],[7,10,"candle",-0.34],[10,10,"idol",0.34],[3,2,"root",0.33],[3,6,"slab",0.33],[7,3,"vessel",-0.33],[8,6,"root",-0.33],[12,3,"alembic",0.33],[14,8,"slab",-0.33],[6,10,"tapestry",-0.33],[9,11,"vessel",-0.33]]}
const BOSS_DECOR={"1":["statue","chains","candle"],"2":["statue","idol","candle"],"3":["mirror","idol","candle"],"4":["idol","statue","candle"]}
let animationFrame=0,lastAnimation=0,visualTime=0,attackAt=-10000,hurtAt=-10000,deathAt=-10000,deathEnemy=null,enemyAttackAt=-10000
function drawProp(sprite,x,y,size,offset=0,active=false){
 if(!sprite)return
 const d=DIRS[scene.player.dir],r=DIRS[(scene.player.dir+1)%4],dx=x-scene.player.x,dy=y-scene.player.y
 const depth=active?.8:dx*d.x+dy*d.y,side=active?offset:dx*r.x+dy*r.y+offset
 if(depth<=0||depth>8)return
 const h=Math.min(110,size/depth),w=h*sprite.width/sprite.height,center=160+side/depth/1.18*160
 const ground=active?182:Math.min(187,100+59/depth)
 const left=Math.floor(center-w/2),top=Math.floor(ground-h),width=Math.max(1,Math.ceil(w)),height=Math.max(1,Math.ceil(h))
 for(let sx=Math.max(0,left);sx<Math.min(W,left+width);sx+=2){
  if(!active&&wallDepth[sx]+.01<depth)continue
  const u=Math.min(sprite.width-1,Math.floor((sx-left)*sprite.width/width))
  c.drawImage(sprite,u,0,1,sprite.height,sx,top,Math.min(2,left+width-sx),height)
 }
}
function drawEnvironment(){
 const l=scene.layout,items=[]
 const add=(p,id,size=55,offset=0)=>{if(p)items.push({x:p.x,y:p.y,id,size,offset})}
 if(campaignMap())for(const [x,y,id,offset] of DECOR[scene.floor]||[])if(l.map[y]?.[x]==='.'){
  const walls=DIRS.filter(d=>l.map[y+d.y]?.[x+d.x]==='#')
  const edge=walls.length?walls[offset<0?0:walls.length-1]:{x:offset<0?-1:1,y:0}
  add({x:x+edge.x*Math.abs(offset),y:y+edge.y*Math.abs(offset)},id,['torch','statue','mirror','rack','root','tapestry','web'].includes(id)?72:38)
 }
 add(l.sanctuary,'torch',78,.2);add(l.exit,'stair',95)
 if(l.npc)add(l.npc,'npc',90)
 for(const p of l.altars||[])add(p,'altar',70)
 if(mechanismPlan&&!scene.questFlags?.has('architecture-clue-'+scene.floor))add(mechanismPlan.clue,'scroll',36)
 if(mechanismPlan&&!scene.questFlags?.has('architecture-open-'+scene.floor))add(mechanismPlan.switch,'lever',55)
 for(const p of l.setpieces||[])add(p,'idol',55,.12)
 for(const p of scene.loot||[])if(!p.taken)add(p,'chest',35,-.12)
 const d=DIRS[scene.player.dir],depth=p=>(p.x-scene.player.x)*d.x+(p.y-scene.player.y)*d.y
 items.sort((a,b)=>depth(b)-depth(a))
 for(const p of items)drawProp(p.id==='torch'&&!scene.reducedMotion?art.torches[animationFrame%3]:art.props[p.id],p.x,p.y,p.size,p.offset)
 const boss=scene.activeEnemy?.()
 if(boss?.boss){const a=BOSS_DECOR[scene.floor]||BOSS_DECOR[1];drawProp(art.props[a[0]],0,0,68,-.8,true);drawProp(art.props[a[1]],0,0,68,.8,true);drawProp(art.props[a[2]],0,0,35,-.45,true);drawProp(art.props[a[2]],0,0,35,.45,true)}
}

function drawWorld(pal){
 const theme=THEMES[scene.floor]||THEMES[1]
 px(0,9,W,91,theme.ceiling);px(0,100,W,91,theme.floor[0])
 // Perspective tiles sample world coordinates; paving follows movement and turns.
 const d=DIRS[scene.player.dir],r=DIRS[(scene.player.dir+1)%4]
 const ox=scene.player.x+.5,oy=scene.player.y+.5
 const lights=campaignMap()?(DECOR[scene.floor]||[]).filter(p=>p[2]==='torch'||p[2]==='candle'):[]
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
   const wet=room==='shore'||room==='well'
   px(x,y,span,4,inlay?theme.wall[3]:wet&&tile?theme.wall[1]:theme.floor[1+tile])
   if(span>3)px(x,y,1,4,theme.floor[0])
   // Mirrored projection for masonry courses overhead. The walls occlude these strips.
   const cy=196-y,beam=Math.floor((d.x?wx:wy)*2)%4===0
   px(x,cy,span,3,beam?theme.wall[1]:theme.ceiling)
   if(span>6&&beam)px(x,cy,1,3,theme.wall[2])
   x+=span
  }
 }
 for(let x=0;x<W;x+=2){
  const hit=traceRay(x+.5),dist=Math.max(.12,hit.dist),h=Math.min(500,118/dist)
  wallDepth[x]=wallDepth[x+1]=dist
  const kind=zoneAt(hit.near)?.[4]||'entry'
  const front=hit.axis===(d.x!==0?0:1)
  const lit=lights.some(p=>Math.abs(p[0]-hit.near.x)+Math.abs(p[1]-hit.near.y)<=1)
  const shade=Math.max(0,Math.min(2,(dist>2.7?1:0)+(dist>5.2||!front?1:0)-(lit&&dist<5?(scene.reducedMotion||animationFrame%3!==2?1:0):0)))
  const tex=art.wall(scene.floor,kind,shade)
  const top=Math.floor(100-h/2),height=Math.max(1,Math.ceil(h)),u=Math.min(tex.width-1,Math.floor(hit.u*tex.width))
  c.drawImage(tex,u,0,1,tex.height,x,top,2,height)
 }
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
 c.fillStyle=pal[3];c.font='8px monospace';c.textBaseline='top';c.fillText(z[api.getLanguage?.()==='es'?6:5].toUpperCase(),7,12)
}
function atDepth(depth){const d=DIRS[scene.player.dir],x=scene.player.x+d.x*depth,y=scene.player.y+d.y*depth;return{x,y}}
// Sprites use the same camera transform as the walls, with per-column occlusion.
function drawCreature(enemy,active=false){
 const frame=scene.reducedMotion?0:enemy===deathEnemy&&visualTime-deathAt<360?5:active&&visualTime-attackAt<105?4:active&&visualTime-enemyAttackAt>=105&&visualTime-enemyAttackAt<175?2:active&&visualTime-enemyAttackAt>=175&&visualTime-enemyAttackAt<295?3:((animationFrame+(scene.turnSerial||0)+(enemy.phase||0))%2)
 const sprite=art.animations[enemy.kind]?.[frame]||art.sprites[enemy.kind];if(!sprite)return
 const d=DIRS[scene.player.dir],r=DIRS[(scene.player.dir+1)%4]
 const dx=enemy.x-scene.player.x,dy=enemy.y-scene.player.y
 const depth=active?.74:dx*d.x+dy*d.y,side=active?0:dx*r.x+dy*r.y
 if(depth<=0||depth>8)return
 const center=160+(side/depth)/1.18*160
 const h=Math.min(active?(enemy.boss?152:122):155,Math.max(3,(enemy.boss?132:92)/depth))*(frame===3?1.06:frame===5?.86:1)
 const w=h*sprite.width/sprite.height,ground=active?181+(scene.reducedMotion?0:frame*2):Math.min(184,100+59/depth)
 const left=Math.floor(center-w/2),top=Math.floor(ground-h),width=Math.max(1,Math.ceil(w)),height=Math.max(1,Math.ceil(h))
 if(left>=W||left+width<=0)return
 if(active){c.drawImage(sprite,left,top,width,height);return}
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
 const visible=(scene.enemies||[]).filter(e=>!e.defeated&&e!==active&&depth(e)>0).sort((a,b)=>depth(b)-depth(a))
 for(const e of visible)drawCreature(e)
 if(active)drawCreature(active,true);else if(deathEnemy&&deathEnemy.floor===scene.floor&&visualTime-deathAt<360&&!scene.reducedMotion)drawCreature(deathEnemy,true)
}
function drawAtmosphere(){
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
 const elapsed=visualTime-attackAt,progress=elapsed>=0&&elapsed<300&&!scene.reducedMotion?Math.sin(elapsed/300*Math.PI):0
 const x=Math.round(242-progress*120),y=Math.round(116-progress*28)
 c.drawImage(weapon,x,y,78,78)
 if(progress>.25){for(let i=0;i<7;i++)px(Math.round(155+progress*18+i*4),Math.round(105-progress*30-i*3),3,2,i%2?C.white:C.yellow)}
 if(visualTime-hurtAt<140&&!scene.reducedMotion){px(0,22,2,168,C.red);px(318,22,2,168,C.red)}
}
function hud(pal){px(0,0,W,9,C.black);const name=String(scene.floorName||['','FORGOTTEN CELLS','CITY BELOW','DREAMING DEPTHS','GREAT ABYSS'][scene.floor]||'ABYSS').toUpperCase().slice(0,24);c.fillStyle=pal[3];c.font='8px monospace';c.textBaseline='top';c.fillText(`ACT ${scene.floor||1}  ${name}`,4,1);c.fillStyle=C.lgrey;c.fillText(`HP ${Math.max(0,scene.hp|0)}/${scene.maxHp|0}  SAN ${Math.max(0,scene.sanity|0)}/${scene.effectiveMaxSanity?.()??scene.baseMaxSanity??0}`,168,1);px(0,191,W,9,C.black);c.fillStyle=pal[3];c.fillText(passageText(),4,192)}
let visualLayout=null
function render(emit=true){if(scene.mode==='title'||!scene.layout){deathEnemy=null;attackAt=hurtAt=deathAt=enemyAttackAt=-10000;visualLayout=null;scene.__c64Legacy?.();return}if(visualLayout!==scene.layout){deathEnemy=null;attackAt=hurtAt=deathAt=enemyAttackAt=-10000;visualLayout=scene.layout}const pal=ACT[scene.floor]||ACT[1];px(0,0,W,H,C.black);px(0,9,W,182,pal[0]);drawWorld(pal);drawEnvironment();drawCreatures();drawAtmosphere();drawWeapon();locationLabel(pal);hud(pal);screen.save();screen.imageSmoothingEnabled=false;screen.clearRect(0,0,800,500);screen.drawImage(low,0,0,800,500);screen.restore();scene.drawMinimap?.();scene.drawCompass?.();scene.drawCrosshair?.();scene.drawLocalSpecialMarker?.();scene.drawSetpieceAura?.();if(scene.hp<=0)scene.drawOverlay?.('LOST TO THE ABYSS','Load your save or begin another expedition');else if(scene.mode==='ending')scene.drawOverlay?.(scene.endingTitle,'The expedition is complete');else scene.clearOverlay?.();if(emit)scene.emit?.()}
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
scene.__c64Legacy=scene.draw.bind(scene);scene.draw=render;game.canvas.style.imageRendering='pixelated';game.canvas.style.background=C.black;document.body.classList.add('c64-mode');if(scene.mode!=='title'&&scene.layout)scene.draw()
function stamp(){const b=document.getElementById('badge');if(b)b.textContent='GOTHIC EDITION · v2.3.0-r10';const k=document.querySelector('.v14-kicker');if(k)k.textContent=api.getLanguage?.()==='es'?'GOTHIC EDITION · v2.3.0-r10':'GOTHIC EDITION · v2.3.0-r10'}
game.events.on('snapshot',stamp);setTimeout(stamp,0)
// Bounded redraws for atmosphere, combat and short effects; no repeated UI snapshots.
if(typeof window.requestAnimationFrame==='function'){
 const tick=now=>{
  visualTime=now
  const combat=!!scene.activeEnemy?.(),effect=now-attackAt<320||now-hurtAt<320||now-deathAt<380
  if(scene.mode==='playing'&&scene.hp>0&&!scene.reducedMotion&&!document.hidden&&now-lastAnimation>=(effect?66:combat?160:330)){
   lastAnimation=now;animationFrame=(animationFrame+1)%120;render(false)
  }
  window.requestAnimationFrame(tick)
 }
 window.requestAnimationFrame(tick)
}
window.__abyssalV23={version:'2.3.0-r10',renderer:'gothic-advanced-pixel-art',redraw:render,internalResolution:[320,200],traceRay,passageText}

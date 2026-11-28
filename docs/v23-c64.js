import { architecturePlan } from './game/generator.js?v=2.3.0-r5'
const api=window.__abyssal
if(!api)throw new Error('Abyssal C64 layer could not find core runtime')
const game=api.getGame?.();if(!game?.scene||!game?.ctx)throw new Error('Abyssal C64 layer could not find canvas runtime')
const scene=game.scene,screen=game.ctx,W=320,H=200,SX=800/W,SY=500/H
const low=document.createElement('canvas');low.width=W;low.height=H;const c=low.getContext('2d',{alpha:false});c.imageSmoothingEnabled=false;screen.imageSmoothingEnabled=false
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
function sideStone(side,n,f,pal,kind){
 const a=side<0?n.l:n.r,b=side<0?f.l:f.r,pts=[[a,n.t],[b,f.t],[b,f.b],[a,n.b]]
 poly(pts,pal[1])
 for(const t of [.22,.48,.74])ln(a,n.t+(n.b-n.t)*t,b,f.t+(f.b-f.t)*t,pal[0])
 const mid=(a+b)/2,top=(n.t+f.t)/2,bot=(n.b+f.b)/2
 ln(mid,top,mid,bot,pal[0]);ln(b,f.t,b,f.b,pal[2])
 if(kind==='cells'||kind==='guard'){
  const q=(a+b)/2;ln(q,top+(bot-top)*.18,q,bot-(bot-top)*.13,pal[3]);ln(a,n.t+(n.b-n.t)*.3,b,f.t+(f.b-f.t)*.3,pal[2])
 }else if(kind==='mirror'||kind==='dream'){
  poly([[mid,top+4],[b,f.t+7],[b,f.b-7],[mid,bot-4]],C.black);ln(mid,top+4,b,f.b-7,pal[3])
 }else if(kind==='market'||kind==='house'||kind==='bedroom'){
  const y=top+(bot-top)*.35;ln(a,n.t+(n.b-n.t)*.35,b,f.t+(f.b-f.t)*.35,pal[3]);ln(mid,y,mid,bot-3,pal[2])
 }else if(['shrine','ritual','boss','observatory'].includes(kind)){
  ln(mid,top+3,b,(f.t+f.b)/2,pal[3]);ln(b,(f.t+f.b)/2,mid,bot-3,pal[3])
 }
}
function arch(f,pal,kind){
 const w=f.r-f.l,h=f.b-f.t,t=Math.max(1,Math.round(w*.045)),rise=Math.max(2,Math.round(h*.17))
 if(w<40)return
 px(f.l,f.t,t,h,pal[2]);px(f.r-t,f.t,t,h,pal[2])
 ln(f.l,f.t+rise,f.l+w*.18,f.t,pal[3],t);ln(f.l+w*.18,f.t,f.r-w*.18,f.t,pal[3],t);ln(f.r-w*.18,f.t,f.r,f.t+rise,pal[3],t)
 if(kind==='boss'||kind==='shrine'||kind==='ritual'){ln(f.l+w*.5,f.t,f.l+w*.5,f.t+rise,pal[3],t);px(f.l+w*.5-t,f.t+rise,t*2,t*2,pal[3])}
}
function drawSegment(n,f,d,pal){
 const kind=zoneAt(atDepth(d))?.[4]||'entry'
 poly([[n.l,n.t],[n.r,n.t],[f.r,f.t],[f.l,f.t]],C.black)
 poly([[n.l,n.b],[n.r,n.b],[f.r,f.b],[f.l,f.b]],kind==='shore'?C.blue:pal[0])
 // Perspective paving converges toward the vanishing point.
 for(const t of [.25,.5,.75])ln(n.l+(n.r-n.l)*t,n.b,f.l+(f.r-f.l)*t,f.b,pal[1])
 ln(n.l,n.b,n.r,n.b,pal[2]);ln(f.l,f.b,f.r,f.b,pal[2])
 if(kind==='plaza'||kind==='ritual'||kind==='boss'||kind==='shrine'){
  const mid=(n.l+n.r)/2,fmid=(f.l+f.r)/2;ln(mid-10,n.b,fmid-3,f.b,pal[3]);ln(mid+10,n.b,fmid+3,f.b,pal[3])
 }else if(kind==='shore'||kind==='dream')ln(n.l+(n.r-n.l)*.2,(n.b+f.b)/2,n.r-(n.r-n.l)*.2,(n.b+f.b)/2,pal[3])
 for(const side of [-1,1]){
  if(cell(side,d)==='#')sideStone(side,n,f,pal,kind)
  else {
   const x=side<0?n.l:n.r,fx=side<0?f.l:f.r
   // Open side of a chamber: no fake wall across walkable space.
   poly([[x,n.t],[fx,f.t],[fx,f.b],[x,n.b]],pal[0])
   ln(x,n.b,fx,f.b,pal[2]);ln(x,n.t,fx,f.t,pal[1])
   if(cell(side,d-1)==='#')ln(x,n.t,x,n.b,pal[2],2)
   if(cell(side,d+1)==='#')ln(fx,f.t,fx,f.b,pal[2],2)
  }
 }
 const previous=zoneAt(atDepth(d-1)),next=zoneAt(atDepth(d))
 // Portals are architectural frames, not new collision gates.
 if(cell(0,d)!=='#'&&previous&&next&&previous!==next)arch(n,pal,kind)
}
function frontWall(f,d,pal){
 const kind=zoneAt(atDepth(Math.max(0,d-1)))?.[4]||'entry',w=f.r-f.l,h=f.b-f.t,cx=(f.l+f.r)/2,cy=(f.t+f.b)/2
 px(f.l,f.t,w,h,pal[1])
 for(let y=0;y<4;y++){const yy=f.t+h*y/4;ln(f.l,yy,f.r,yy,pal[0]);for(let x=0;x<4;x++){const xx=f.l+w*(x+(y%2)*.5)/4;if(xx<f.r)ln(xx,yy,xx,yy+h/4,pal[0])}}
 if(w<30)return
 campaignMap();if(mechanismPlan?.gate.some(p=>same(p,atDepth(d)))){ln(cx-w*.08,cy-h*.11,cx+w*.08,cy+h*.11,pal[3]);ln(cx+w*.08,cy-h*.11,cx-w*.08,cy+h*.11,pal[3]);return}
 if(kind==='cells'||kind==='guard'){const l=cx-w*.22,r=cx+w*.22,t=f.t+h*.18,b=f.b-h*.12;px(l,t,r-l,b-t,C.black);for(let i=0;i<=4;i++)ln(l+(r-l)*i/4,t,l+(r-l)*i/4,b,pal[2]);ln(l,cy,r,cy,pal[3])}
 else if(kind==='mirror'){px(cx-w*.23,f.t+h*.12,w*.46,h*.72,C.black);ln(cx-w*.2,f.b-h*.2,cx+w*.2,f.t+h*.16,pal[3]);ln(cx-w*.12,f.b-h*.2,cx+w*.2,f.t+h*.3,pal[2])}
 else if(kind==='house'||kind==='bedroom'||kind==='market'||kind==='theatre'){px(cx-w*.3,cy-h*.17,w*.6,h*.34,C.black);ln(cx-w*.3,cy+h*.17,cx+w*.3,cy+h*.17,pal[3]);ln(cx,cy-h*.17,cx,cy+h*.17,pal[2])}
 else if(['ritual','boss','shrine','observatory'].includes(kind)){const a=w*.19,b=h*.24;ln(cx,cy-b,cx+a,cy,pal[3]);ln(cx+a,cy,cx,cy+b,pal[3]);ln(cx,cy+b,cx-a,cy,pal[3]);ln(cx-a,cy,cx,cy-b,pal[3]);ln(cx,cy-b,cx,cy+b,pal[2])}
 else {px(cx-2,cy-2,5,5,pal[3])}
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
function enemySprite(kind,boss,depth,pal){const f=frames[Math.min(depth,MAX)],cx=(f.l+f.r)>>1,ground=f.b-2,s=Math.max(1,Math.round((f.r-f.l)/42));const h=(boss?36:24)*s,w=(boss?22:14)*s,y=ground-h;const dark=C.black,body=boss?pal[3]:pal[2],hi=boss?C.white:pal[3];px(cx-w/2,y+h*.28,w,h*.72,dark);px(cx-w*.36,y+h*.08,w*.72,h*.3,body);px(cx-w*.28,y,w*.56,h*.18,dark);px(cx-w*.18,y+h*.1,w*.12,Math.max(1,s),hi);px(cx+w*.06,y+h*.1,w*.12,Math.max(1,s),hi);if(kind.includes('moth')){px(cx-w,y+h*.3,w*.45,h*.45,body);px(cx+w*.55,y+h*.3,w*.45,h*.45,body)}if(kind.includes('leech')){px(cx-w*.55,y+h*.72,w*1.1,h*.18,body)}if(kind==='choir'){for(let i=-2;i<=2;i++)px(cx+i*4*s,y+h*.12+(Math.abs(i)%2)*3*s,3*s,4*s,hi)}if(boss){ln(cx-w*.7,y+h*.36,cx-w*.95,ground,pal[3],Math.max(1,s));ln(cx+w*.7,y+h*.36,cx+w*.95,ground,pal[3],Math.max(1,s))}}
function drawEntity(depth,pal){landmark(depth,pal);const p=atDepth(depth);const e=scene.enemies?.find(x=>!x.defeated&&x.x===p.x&&x.y===p.y);if(e)enemySprite(e.kind,e.boss,depth,pal);const loot=scene.loot?.find(x=>!x.taken&&x.x===p.x&&x.y===p.y);if(loot){const f=frames[Math.min(depth,MAX)],cx=(f.l+f.r)>>1;px(cx-2,f.b-6,5,3,pal[3]);px(cx-1,f.b-7,3,1,C.white)}}
function activeEnemy(pal){const e=scene.activeEnemy?.();if(e)enemySprite(e.kind,e.boss,1,pal)}
function hud(pal){px(0,0,W,9,C.black);const name=String(scene.floorName||'ABYSS').toUpperCase().slice(0,24);c.fillStyle=pal[3];c.font='8px monospace';c.textBaseline='top';c.fillText(`ACT ${scene.floor||1}  ${name}`,4,1);c.fillStyle=C.lgrey;c.fillText(`HP ${Math.max(0,scene.hp|0)}/${scene.maxHp|0}  SAN ${Math.max(0,scene.sanity|0)}/${scene.effectiveMaxSanity?.()??scene.baseMaxSanity??0}`,168,1);px(0,191,W,9,C.black);c.fillStyle=pal[3];c.fillText('A/D TURN  W/S MOVE  E USE  F ATTACK',4,192)}
function render(){if(scene.mode==='title'||!scene.layout){scene.__c64Legacy?.();return}const pal=ACT[scene.floor]||ACT[1];px(0,0,W,H,C.black);px(0,9,W,182,pal[0]);let wall=MAX+1;for(let d=1;d<=MAX;d++){if(cell(0,d)==='#'){wall=d;break}}for(let d=Math.min(MAX,wall);d>=1;d--)drawSegment(frames[d-1],frames[d],d,pal);if(wall<=MAX)frontWall(frames[wall],wall,pal);for(let d=Math.min(MAX,wall-1);d>=1;d--)drawEntity(d,pal);activeEnemy(pal);locationLabel(pal);hud(pal);screen.save();screen.imageSmoothingEnabled=false;screen.clearRect(0,0,800,500);screen.drawImage(low,0,0,800,500);screen.restore();scene.drawMinimap?.();scene.drawCompass?.();scene.drawCrosshair?.();scene.drawLocalSpecialMarker?.();scene.drawSetpieceAura?.();if(scene.hp<=0)scene.drawOverlay?.('LOST TO THE ABYSS','Load your save or begin another expedition');else if(scene.mode==='ending')scene.drawOverlay?.(scene.endingTitle,'The expedition is complete');else scene.clearOverlay?.();scene.emit?.()}
scene.__c64Legacy=scene.draw.bind(scene);scene.draw=render;game.canvas.style.imageRendering='pixelated';game.canvas.style.background=C.black;document.body.classList.add('c64-mode');if(scene.mode!=='title'&&scene.layout)scene.draw()
function stamp(){const b=document.getElementById('badge');if(b)b.textContent='C64 ARCHITECTURE · v2.3.0-r5';const k=document.querySelector('.v14-kicker');if(k)k.textContent=api.getLanguage?.()==='es'?'ARQUITECTURA C64 · v2.3.0-r5':'C64 EDITION · v2.3.0-r5'}
game.events.on('snapshot',stamp);setTimeout(stamp,0)
window.__abyssalV23={version:'2.3.0-r5',renderer:'c64-architecture',redraw:render,internalResolution:[320,200]}

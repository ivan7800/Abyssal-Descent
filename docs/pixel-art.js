// Original indexed pixel art. '.' is transparent; o/d/s/e/h are five material shades.
// Every creature has its own hand-authored silhouette, not a shared rectangle template.
export const CREATURES={
  "listener": ".......oo........\n......oeeo.......\n.....oesseo......\n.....oesseeo.....\n.....oddddeo.....\n......odddo......\n.....odssddo.....\n....odssdsddo....\n...oddsddsdddo...\n..ododdsddoddo...\n..odoosddooedo...\n.odo.oddo..oddo..\n.odo.oddo...odo..\n.odo.odddo..odo..\n..o..odddo...o...\n.....od.od.......\n....odo.odo......\n....odo.odo......\n...oddo.oddo.....\n...oooo.oooo.....",
  "leech": ".................\n.................\n.................\n........ooo......\n.......ossso.....\n......osheeso....\n.....ossdddso....\n....osdodoeso....\n...osddoooeso....\n..osddooooeso....\n.osddoooooeso....\n.oseeoooosso.....\n.oseooooosoo.....\n..osoooosso......\n..ossddsso.......\n...osssooo.......\n....ooo..........\n.................\n.................\n.................",
  "warden": "......oooo.......\n.....osssso......\n....oseeeeso.....\n....osoddoso.....\n....osseesso.....\n.....oooooo......\n..ooosssssooo....\n.osseeesseesso...\n.osdedssdedeso...\n.ossedsedsesso...\n..odseeeesdo.....\n..odsdsdsddo.....\n..odsdsdsddo.....\n.oodssddssdoo....\n.osdsdoosdsso....\n.osddo..odsso....\n.osddo..odddo....\n.oddo....oddo....\n.osso....osso....\n.oooo....oooo....",
  "bent": "..........oo.....\n.........osso....\n........oseeo....\n.......osddso....\n......osddso.....\n.....osddso......\n....osddso.......\n...ossddso.......\n..osdddsooo......\n.osddsoodddo.....\n.oso..odsdodo....\n.oo...odsd..odo..\n......oddo...odo.\n.....oddo.....oo.\n....oddo.........\n....odo.od.......\n...odo..odo......\n..odo....odo.....\n.osoo.....odo....\n.ooo......ooo....",
  "moth": ".oo..........oo..\n.osoo......ooso..\n.oseeo....oesdo..\n.osseeo..oessdo..\n.ossdseoosedddo..\n..osdseesedddo...\n...ossoosossdo...\n..oessoddooesso..\n.osedodseoddeso..\n.ossdodhsoddsso..\n..oddoosooeddo...\n...oosoossoo.....\n....ooodooo......\n.....odddo.......\n.....odddo.......\n......odo........\n.......o.........\n.................\n.................\n.................",
  "pilgrim": "......oooo.......\n.....oddsso......\n....oddseeso.....\n....odoooodo.....\n....odoehodo.....\n.....oddddo......\n....odssdddo.....\n...oddssddddo....\n..oddsdsdddddo...\n..oddsoodsdddo...\n.odddo..odddddo..\n.odddo..odddddo..\n.oddsdooodddddo..\n.oddsddsddddddo..\n.oddsdsdddddddo..\n.odddddsddddddo..\n.oddsdddddddddo..\n.oddddddddsdddo..\n.oddssddddddddo..\n.oooooooooooooo..",
  "oracle": ".......oo........\n......osso.......\n.....osheeo......\n....oseeeeso.....\n....osddddso.....\n....osseesso.....\n.....oooooo......\n....oeddddeo.....\n...oedssdddeo....\n..oesddddsddeo...\n..oeddddooddeo...\n...oddoohoddo....\n....oddooodo.....\n....oddddddo.....\n...oddedddddo....\n...oddedddddo....\n..odddeddddddo...\n..odddeddddddo...\n.oddseedddddddo..\n.oooooooooooooo..",
  "husk": "......oooo.......\n.....odssdo......\n....odseesdo.....\n....odsddso......\n.....oddso.......\n.....oddo........\n....odsdso.......\n...odsddsdo......\n..ododssddodo....\n.odo.oddsd.odo...\n.odo.oddsd..odo..\n..o..odddo...o...\n.....odddo.......\n....od.oddo......\n....od..odo......\n...odo..odo......\n...odo...odo.....\n..odo....odo.....\n.odo......odo....\n.ooo......ooo....",
  "mirror_stalker": "......ohho.......\n.....ohsseo......\n....ohdssdeo.....\n....ohsddsso.....\n.....ohsseo......\n......ohso.......\n.....ohssdo......\n...oohsdssdoo....\n..ohssdsddsseo...\n.ohsodsddsodseo..\n.oh..ohsdo..seo..\n.oo..ohsdo...oo..\n.....ohsdo.......\n....ohsdseo......\n....ohd.sd.......\n...ohdo.sdo......\n...ohdo..sdo.....\n..ohdo...sseo....\n..ohho...seeeo...\n..oooo...ooooo...",
  "bell_devourer": ".......oo........\n......osso.......\n.....ossdso......\n....osssddso.....\n...osseeeddso....\n..ossoooooosso...\n..osodhhhhodso...\n..osodoooo.odso..\n..osodoooooodso..\n..osodddddoodso..\n..ossoooooosso...\n...osssddssso....\n..odsoooooosdo...\n.oddo......oddo..\n.odo........odo..\n.odo........odo..\n..odo......odo...\n...odoo..oodo....\n....odoooo.do....\n.....oooooo......",
  "salt_knight": ".....oooooo......\n....osheeeso.....\n...oshedddeso....\n...osheoodeso....\n...osheeedeso....\n....osdddseo.....\n.oooosssssssooo..\n.osheesdsseehso..\n.oshedsdedsedso..\n.oshedssedsedso..\n.oshedssedsedso..\n.osheesdsseodso..\n.osssoooooo.dso..\n.osdoodsso..dso..\n.osdodsdso..dso..\n.osdodsdso..dso..\n.oooosdo.so.oho..\n....osdo.oso.oo..\n...ossdo.ossdo...\n...ooooo.ooooo...",
  "choir": ".....oo..oo......\n..ooossoossooo...\n.osheesheeeshso..\n.osodosoosodoso..\n.osheesheeeshso..\n..osooooooooso...\n...osheeshso.....\n..osodoooodso....\n.osheeshheeeso...\n.osodosoosodoso..\n.osheesheeeshso..\n..osooooooooso...\n...odsddddsdo....\n..odsdhhdssddo...\n..odsdoodssddo...\n.oddsdoodssdddo..\n.oddsddddsddddo..\n.oddssddssddddo..\n.odsddddddddddo..\n.oooooooooooooo..",
  "abyss_heart": "..oo........oo...\n..osoo....ooso...\n...osso..osso....\n....ossoosso.....\n..ooosssssssooo..\n.osshhhsshhhsso..\n.osheeesseeehso..\n.osheodhhdoehso..\n.osheodhhdoehso..\n.osheodhhdoehso..\n.osheodhhdoehso..\n.osheeesseeehso..\n.osshhhsshhhsso..\n..ooosssssssooo..\n....ossoosso.....\n...osso..osso....\n..osoo....ooso...\n..oo........oo...\n.................\n.................",
  "void_saint": ".......h.........\n....h..h..h......\n.....h.h.h.......\n..hhhhhehehhhh...\n.....h.h.h.......\n....h..h..h......\n......oooo.......\n.....ohddho......\n....ohdooodho....\n....ohdooodho....\n..oohhdooodhhoo..\n.ohhddoooooodhho.\n.ohdodoooooodoho.\n.oo..doooood..oo.\n....odooooood....\n....odooooood....\n...oddoooooddo...\n...oddoooooddo...\n..odddddddddddo..\n..oooooooooooo..."
}
export const CREATURE_PALETTES={
  "listener": [
    "#15131b",
    "#493c45",
    "#887577",
    "#d5c6ac",
    "#e4dca7"
  ],
  "leech": [
    "#111a25",
    "#344557",
    "#527c83",
    "#92c2b4",
    "#d1e8d4"
  ],
  "warden": [
    "#18151a",
    "#4b413a",
    "#8a7660",
    "#c0b093",
    "#efe4ca"
  ],
  "bent": [
    "#1b151d",
    "#4a303b",
    "#86505b",
    "#b98381",
    "#e8c9ac"
  ],
  "moth": [
    "#191724",
    "#51475a",
    "#827482",
    "#c3b4a5",
    "#e9d6a2"
  ],
  "pilgrim": [
    "#101a20",
    "#263b43",
    "#46656b",
    "#819995",
    "#c3d5c4"
  ],
  "oracle": [
    "#1b1528",
    "#4c385f",
    "#85618b",
    "#bcb3ce",
    "#e9d6aa"
  ],
  "husk": [
    "#211518",
    "#543137",
    "#956557",
    "#c5a381",
    "#e9d6ac"
  ],
  "mirror_stalker": [
    "#121824",
    "#35445f",
    "#6783a3",
    "#a1d0dc",
    "#e8f8f5"
  ],
  "bell_devourer": [
    "#20151c",
    "#563832",
    "#957045",
    "#c8a562",
    "#f4d992"
  ],
  "salt_knight": [
    "#18161d",
    "#554c45",
    "#97856e",
    "#cbbda2",
    "#f3e5cd"
  ],
  "choir": [
    "#251724",
    "#63404c",
    "#9c686b",
    "#d1a398",
    "#f1d6b7"
  ],
  "abyss_heart": [
    "#1c1228",
    "#543358",
    "#95516c",
    "#d8888d",
    "#f8ccae"
  ],
  "void_saint": [
    "#14111d",
    "#3d2a4a",
    "#7a537d",
    "#b796bd",
    "#f2dfb5"
  ]
}
export const THEMES={
 1:{wall:['#1c1719','#352b26','#534339','#75624c','#a48b66'],floor:['#141318','#302723','#4b3d31'],ceiling:'#151216',light:'#d4a964'},
 2:{wall:['#142022','#27383a','#41595b','#69827d','#a2b3a1'],floor:['#10171c','#233336','#415450'],ceiling:'#121a1c',light:'#9bd0bc'},
 3:{wall:['#171522','#31283d','#51445e','#776681','#b0a0c1'],floor:['#15121e','#30273e','#4d3e60'],ceiling:'#171324',light:'#c0a9e6'},
 4:{wall:['#1e121b','#3b222c','#643843','#94535a','#c58178'],floor:['#170e18','#3b202b','#61333d'],ceiling:'#190f1b',light:'#e5ac86'}
}
export const MATERIALS=['stone','prison','crypt','market','plaza','mirror','ritual','shore','boss']
export function materialFor(kind){return ({cells:'prison',guard:'prison',crypt:'crypt',well:'crypt',market:'market',house:'market',bedroom:'market',plaza:'plaza',theatre:'plaza',mirror:'mirror',dream:'mirror',shrine:'ritual',observatory:'ritual',ritual:'ritual',shore:'shore',boss:'boss'})[kind]||'stone'}
const hash=(x,y,seed)=>{let n=Math.imul(x+31,374761393)^Math.imul(y+57,668265263)^Math.imul(seed+1,1274126177);n=Math.imul(n^(n>>>13),1274126177);return(n^(n>>>16))>>>0}
function surface(make,w,h){const canvas=make();canvas.width=w;canvas.height=h;const c=canvas.getContext('2d');c.imageSmoothingEnabled=false;return{canvas,c}}
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
function texture(make,floor,material,shade){
 const N=128,{canvas,c}=surface(make,N,N),p=THEMES[floor].wall
 const col=i=>p[Math.max(0,Math.min(4,i-shade))]
 const image=typeof c.createImageData==='function'?c.createImageData(N,N):null
 const buffer=image?.data
 const rgb=Array.from({length:5},(_,i)=>{const n=parseInt(col(i).slice(1),16);return[n>>16&255,n>>8&255,n&255,255]})
 const block=material==='plaza'?32:material==='crypt'?16:24,course=material==='plaza'?16:material==='boss'?32:16
 for(let Y=0;Y<N;Y++){
  const y=Y/2;
  const row=Math.floor(y/course),offset=row%2?Math.floor(block/2):0,yy=y%course
  for(let X=0;X<N;X++){
   const x=X/2;
   const xx=(x+offset)%block,n=hash(X,Y,floor+MATERIALS.indexOf(material)*17)%100
   let i=2
   if(yy===0||xx===0)i=0
   else if(yy===1||xx===1)i=3
   else if(yy===course-1||xx===block-1)i=1
   else if(n<8)i=1;else if(n>93)i=3
   if(material==='prison'&&x>=16&&x<48&&y>=12&&y<45){i=(x%8===0||x%8===1)?3:y===15||y===41?2:0}
   if(material==='mirror'&&x>=19&&x<=44&&y>=7&&y<=51){i=(x===19||x===44||y===7||y===51)?4:(x+y)%23<2?3:1}
   if((material==='ritual'||material==='boss')&&Math.abs(Math.abs(x-32)+Math.abs(y-30)-15)<2)i=4
   if(material==='shore'&&y>44)i=(x+y)%9<2?3:1
   if(material==='market'&&y>=29&&y<=34)i=yy===0?0:3
   // Reliefs belong to the solid walls, never masquerade as a walkable doorway.
   if(material==='boss'){
    const u=Math.abs(x-31.5),v=Math.abs(y-31.5)
    if(floor===1){if(x<5||x>58||y<5||y>58)i=(x+y)%4<2?3:1;else if(u<11&&y>12&&y<48)i=u%5<2?4:1}
    if(floor===2){const ring=Math.abs(u*u+v*v-315);if(ring<48)i=4;if(y>15&&y<48&&x%13<3)i=3}
    if(floor===3){if(Math.abs(u-v)<2||Math.abs(u+v-25)<2)i=4;if(u<8&&v<17)i=1}
    if(floor===4){if(Math.abs(u+v-23)<2||Math.abs(u+v-15)<1)i=4;if(u<3||v<3)i=3}
   }
   if(material==='stone'||material==='crypt'){
    if((hash(Math.floor(x/3),Math.floor(y/3),floor+29)%37===0)&&yy>2&&xx>2)i=1
   }
   // Material-specific carving, bevels, weathering and stone flecks.
   if(material==='stone'||material==='crypt'||material==='plaza'){
    const crack=12+Math.floor(y/4)*2+((Math.floor(y/3)%3)-1)*2
    if(Math.abs(x-crack)<.65&&y>7&&y<42)i=0
    if(xx>2&&yy>2&&hash(X>>2,Y>>2,floor+71)%31===0)i=1
    if(y>48&&hash(X>>2,Y>>2,floor+89)%8<2)i=Math.max(1,i-1)
   }
   if(material==='market'||material==='ritual'||material==='boss'){
    const edge=Math.min(x,64-x)
    if(edge<5)i=edge<1||edge>4?1:edge<2.5?4:2
    if(y<5||y>59)i=y<1||y>63?0:y<3||y>61?3:2
   }
   if(material==='prison'&&x>16&&x<48&&y>12&&y<45){
    if(x%8<1)i=4;else if(x%8<2.5)i=2;else if(y<14||y>43)i=3;else i=0
   }
   if(material==='mirror'&&x>19&&x<44&&y>7&&y<51&&Math.abs(x+y-55)<.8)i=4
   // Coherent mineral deposits and erosion clusters, restrained to solid material.
   const masonry=material==='stone'||material==='crypt'||material==='plaza'
   const wear=hash(Math.floor(X/8),Math.floor(Y/6),floor+MATERIALS.indexOf(material)*31)%100
   if(masonry&&i>0&&xx>2&&xx<block-2&&yy>2&&yy<course-2){
    if(wear<13&&((X+Y)%7<4))i=Math.max(1,i-1)
    if(floor===1&&y>35&&wear<25&&X%6<2)i=Math.max(1,i-1)
    if(floor===2&&wear>86&&Y%5<2)i=Math.min(3,i+1)
   }
   if(material==='market'&&i>0&&y>6&&y<58&&Math.abs((x%8)-1)<.6&&wear<65)i=Math.max(1,i-1)
   if(material==='crypt'&&i>1&&yy>4&&yy<course-4&&xx>4&&xx<block-4&&wear>93)i=3
   if(material==='mirror'&&i===1&&x>20&&x<43&&y>8&&y<50&&Math.abs(x+y-63)<.65)i=3
   if(material==='shore'&&y>46&&i>0&&wear>82)i=Math.min(3,i+1)
   if(material==='ritual'&&i===2&&Math.abs(Math.abs(x-32)+Math.abs(y-30)-19)<.7)i=3
   if(material==='boss'&&i===2&&floor===4&&Math.abs(x-32)>8&&wear<22&&Y%7<3)i=1
   let color=rgb[i]
   // Restrained per-pixel color variation; highlights remain readable in shadow.
   const delta=i>0?((hash(X,Y,floor+131)%9)-4):0
   color=[Math.max(0,Math.min(255,color[0]+delta)),Math.max(0,Math.min(255,color[1]+delta)),Math.max(0,Math.min(255,color[2]+delta)),255]
   if(buffer)buffer.set(color,(Y*N+X)*4);else rect(c,X,Y,1,1,'rgb('+color.slice(0,3).join(',')+')')
  }
 }
 if(buffer)c.putImageData(image,0,0)
 return canvas
}
export function makePixelArt(make){
 const sprites={},animations={},props={},walls=new Map(),weapons={},torches=[]
 for(const [id,pattern] of Object.entries(CREATURES)){
  const source=BOSS_ART[id]||pattern,palette=CREATURE_PALETTES[id]
  const frames=[0,1,2,3,4,5,6].map(frame=>paintBestiary(make,id,palette,frame))
  sprites[id]=frames[0];animations[id]=frames
 }
 for(const [id,pattern] of Object.entries(PROP_ART))props[id]=indexedSprite(make,pattern,PROP_COLORS[id],3)
 for(const id of WEAPON_IDS)weapons[id]=makeWeapon(make,id)
 for(let i=0;i<3;i++)torches.push(makeFlame(make,i))
 return{sprites,animations,props,weapons,torches,motion:CREATURE_MOTION,weaponMotion:WEAPON_MOTION,wall(floor,kind,shade){const m=materialFor(kind),k=floor+':'+m+':'+shade;if(!walls.has(k))walls.set(k,texture(make,floor,m,shade));return walls.get(k)}}
}
// Expanded original boss silhouettes and small decorative sprites.
export const BOSS_ART={
  "salt_knight": "..........oooo...........\n.........osssso..........\n........osheeeso.........\n.......osheddheso........\n.......osheodheso........\n.......osheodheso........\n........osddeso..........\n.........ooooo...........\n.....oooosssssoooo.......\n...oosheesddsseehsoo.....\n..osheesseddsseesehso....\n..osheedsheehsddeehso....\n..osheedsheehsddeehso....\n..osheesseddsseesehso....\n...ossooooossoooossso....\n..osso..osddso...osso....\n..osso..osddso...osso....\n..osso..osddso..osso.....\n.osheeo.osddso..osso.....\n.osheeo.osddso..ohho.....\n.osheeo.osddso..ohho.....\n.osheeo.ossdso..ohho.....\n..osso..osddso..ohho.....\n...oo..osdo.odo.ohho.....\n.......osdo.odo.ohho.....\n.......osdo.odo.ohho.....\n......osso...ossoho......\n......osso...ossooo......\n.....ossso...ossso.......\n.....ooooo...ooooo.......",
  "choir": ".......oo......oo........\n....oooeeo....oeeooo.....\n...osheeeesoosheeeeso....\n..osheodoeeshheodoehso...\n..osheoooeeessheooehso...\n...osheeeesoosheeeso.....\n....ooooooo..oooooo......\n.......osheeeso..........\n......osheodoehso........\n.....osheooooehso........\n.....osheeeeeehso........\n......ooooosooo..........\n...ooosssddsssoo.........\n..osheeeedddeeehsoo......\n.osheodoeedeeodoehso.....\n.osheoooeedeeoooehso.....\n..osheeeedddeeehso.......\n...ooooosddsooooo........\n.....osdsddsdsso.........\n....osdssddssddso........\n...osdssodoodsddso.......\n...osddsooodosddso.......\n..osddssodoodsddssso.....\n..osdssdsoosdssddssso....\n.osdssddsddsddssdddso....\n.osddssddsddsddsdddso....\n.osdssddsddsddssdddso....\n.osddssddsddsddsdddso....\n.osssddddddddddsssso.....\n..oooooooooooooooooo.....",
  "abyss_heart": "oo....................oo.\nosoo................ooso.\n.ossoo............oosso..\n..ossssoo......oosssso...\n...ossssoooooooosssso....\n.....oossdddddssoo.......\n...oosshhhhhhhhhssoo.....\n..osshheeeeeeeehhsso.....\n.osheeeddoooddeeehso.....\n.osheeddohhhoddeehso.....\n.osheddohhddhoddehso.....\n.osheddohdoodhoddehso....\n.osheddohdoohoddeehso....\n.osheddohdoodhoddehso....\n.osheddohhddhoddeehso....\n.osheeddohhhoddeehso.....\n.osheeeddoooddeeehso.....\n..osshheeeeeeeehhsso.....\n...oosshhhhhhhhhssoo.....\n.....oossdddddssoo.......\n...ossssoooooooosssso....\n..ossssoo......oosssso...\n.ossoo............oosso..\nosoo................ooso.\noo....................oo.\n...........oo............\n..........osso...........\n.........osddso..........\n..........osso...........\n...........oo............",
  "void_saint": "...........h.............\n......h....h....h........\n.......h...h...h.........\n....h...h..h..h...h......\n.....h...heeh...h........\n..hhhhhhhheehhhhhhhhh....\n.....h...heeh...h........\n....h...h..h..h...h......\n.......h...h...h.........\n......h....h....h........\n.........oooooo..........\n........ohddddho.........\n.......ohdooooodho.......\n.......ohdooooodho.......\n.......ohdooooodho.......\n.....oohhdooooodhhoo.....\n...oohhddoooooooodhhoo...\n..ohhddooooooooooddhho...\n.ohhddooooooooooooddhho..\n.ohdodoooooooooooododhho.\n.oho.odoooooooooodo.oho..\n..o..odoooooooooodo..o...\n.....odoooooooooodo......\n....oddooooooooooddo.....\n....oddooooooooooddo.....\n...oddsooooooooosddo.....\n...oddsooooooooosddo.....\n..oddssddddddddssddo.....\n.oddddddddddddddddddo....\n..oooooooooooooooooo....."
}
export const PROP_ART={
  "torch": "....h.....\n...heh....\n...heeh...\n..heeeh...\n..heeeh...\n...eeh....\n....s.....\n...oso....\n...oso....\n...oso....\n....o.....\n....o.....",
  "chains": "..oo......\n..os......\n..oo......\n...os.....\n...oo.....\n..os......\n..oo......\n...os.....\n...oo.....\n..os......\n..oo......\n...o......",
  "bones": "..........\n..........\n...eee....\n..esese...\n..eoeoe...\n...ese....\n...sss....\n..s...s...\n.sss.sss..\n....s...s.\n...s..sss.\n..........",
  "barrel": "..........\n..........\n..oooooo..\n.osssddso.\n.oseesdso.\n.ooooooo.o\n.osssddso.\n.oseesdso.\n.osssddso.\n.ooooooo.o\n..oooooo..\n..........",
  "statue": "....oo....\n...osse...\n...osso...\n....oo....\n...osso...\n..osssso..\n..osdoso..\n..osdoso..\n...osso...\n...osso...\n..osssso..\n.oooooooo.",
  "books": "oooooooooo\nosheesdeso\nosheesdeso\noooooooooo\nosdeesheso\nosdeesheso\noooooooooo\noshesedeso\noshesedeso\noooooooooo\nosssssssso\noooooooooo",
  "sarcophagus": "..........\n...oooo...\n..osssso..\n..oseeso..\n..osddso..\n..osddso..\n..osddso..\n..osddso..\n..oseeso..\n..osssso..\n.ossssso..\noooooooooo",
  "idol": "....hh....\n...heeh...\n...oeeo...\n..osssso..\n.osodoso..\n.osodoso..\n..osssso..\n...oddo...\n...oddo...\n..osssso..\n.ossssso..\noooooooooo",
  "candle": "....h.....\n...heh....\n....h.....\n....e.....\n....e.....\n...ese....\n...ese....\n...ese....\n...ese....\n..osssso..\n..osssso..\noooooooooo",
  "mirror": "..oooooo..\n.oseeeeso.\n.osehheso.\n.osheeeso.\n.oseeheso.\n.oseheeso.\n.oseeeeso.\n.osehheso.\n.oseeeeso.\n.osssddso.\n..oooooo..\n....oo....",
  "rubble": "..........\n..........\n..........\n..........\n..........\n..........\n....oo....\n..oossoo..\n.osssddso.\nosddssddso\nosssddssso\noooooooooo",
  "altar": "....hh....\n...heeh...\n....h.....\n....s.....\n...oso....\n..osssso..\n.osheehso.\noooooooooo\n.osssddso.\n.osddsdso.\n.osssddso.\noooooooooo",
  "lever": ".......h..\n......hs..\n.....hs...\n....hs....\n...hs.....\n..hs......\n..osoo....\n.ossssso..\n.osdddso..\n.ossssso..\noooooooooo\n..........",
  "scroll": "..........\n..........\n.ohhhhhho.\n.oeseseeo.\n.oeseeseo.\n.oeseseeo.\n.oeseeseo.\n.ohhhhhho.\n..oooooo..\n..........\n..........\n..........",
  "chest": "..........\n..........\n..........\n..oooooo..\n.osheehso.\nosssssssso\noooooooooo\nosddhdd.ds\nosddhdd.ds\nosssssssso\noooooooooo\n..........",
  "npc": "....oo....\n...osso...\n...oeeo...\n....oo....\n...oddo...\n..oddddo..\n.odsd.sd.d\n.odsd.sd.d\n.oddddd.do\n..oddddo..\n.oddddddo.\noooooooooo",
  "stair": "..........\n...oooo...\n..osssso..\n.osooooso.\n.osooooso.\n.osooooso.\n.osooooso.\n.osooooso.\n.osooooso.\n.osssssso.\n.oeeeeeeo.\noooooooooo"
}
const PROP_COLORS={
 torch:['#24191b','#69402d','#a87338','#e8a64f','#fff1b8'],chains:['#1b171d','#463d42','#78665e','#a28e73','#dcc9a2'],
 bones:['#231b20','#62534c','#95836c','#c7b697','#e5d4ad'],barrel:['#21181a','#573727','#805339','#b3834c','#ddba7e'],
 statue:['#1c1b22','#3c4141','#6a7972','#a2a79a','#d4d0b5'],books:['#231820','#5c4137','#896245','#bfa177','#dcc99b'],
 sarcophagus:['#211c23','#544750','#857777','#baad95','#e3d2af'],idol:['#1c1323','#553248','#8d5764','#c18188','#efc8ab'],
 candle:['#20191c','#6a4330','#ad8353','#dfbe83','#fff0b1'],mirror:['#201b2e','#413b5e','#777397','#aaa6cb','#ebe5f4'],
 rubble:['#211b20','#4a3f41','#76645a','#a28b71','#d9c5a4'],altar:['#221b26','#523746','#865263','#bd8f8d','#efd0a0'],
 lever:['#20191c','#5a4438','#937458','#c4a67c','#f4ddb1'],scroll:['#2c2020','#75543a','#ad8259','#d9b887','#f2dfb0'],
 chest:['#20171a','#573b2e','#90633e','#c7a36a','#f1d39c'],npc:['#1a1d25','#3d4e59','#687f86','#bdafa1','#e8d2ae'],
 stair:['#18151d','#3f343b','#75645c','#b3a081','#e5cf9d']
}
Object.assign(PROP_ART,{"rack":"oooooooooooo\nosssssssssso\nos..s..s..so\nos..s..s..so\nos..s..s..so\nos..s..s..so\nos..s..s..so\nos..s..s..so\nosssssssssso\nos..o..o..so\nos........so\noo........oo","desk":"............\n...hh.......\n...hh..sss..\n..ehhe.osso.\n..ehhe.osso.\noooooooooooo\nosssssssssso\noooooooooooo\nos........so\nos........so\nos........so\noo........oo","alembic":".....hh.....\n.....hh.....\n....heeh....\n...heooeh...\n..heoddoeh..\n..heodddeh..\n...heeeeh...\n.....hh.....\n...oohhoo...\n..osssssso..\n..osssssso..\n..oooooooo..","root":"s...........\nss..........\nos..s.......\n.ossso......\n..osssso....\n....osssso..\n......osssso\n........osso\n.........oso\n..........so\n...........s\n...........o","web":"h..........h\n.h........h.\n..h..hh..h..\n...h.h..h...\nhhhhhhhhhhhh\n...h.h..h...\n..h..hh..h..\n.h........h.\nh..........h\n............\n............\n............","slab":"............\n.....h......\n....heh.....\n....hsh.....\n....heh.....\n....hsh.....\n..oooooooo..\n.osssssssso.\nosheeeeeehso\nosssssssssso\nosddddddddso\noooooooooooo","vessel":"............\n....oooo....\n...osssso...\n....osso....\n..osssssso..\n.oseeedddso.\n.oseeedddso.\n.osdddsssso.\n.osdddsssso.\n..osssssoo..\n...osssso...\n...oooooo...","tapestry":"oooooooooooo\nosssssssssso\nosheeeehhhso\nosheddeehhso\nosheddeehhso\nosheeeehhhso\nosheehehhhso\nosheeeehhhso\nosheddeehhso\nosheeeehhhso\nosssssssssso\no.o.o.o.o.o."});
Object.assign(PROP_COLORS,{"rack":["#22181c","#533a31","#826347","#bca070","#e0c49a"],"desk":["#21191d","#624037","#8f6550","#ba9b76","#ded3b2"],"alembic":["#1d2528","#3c5550","#718a6b","#bdab70","#f0d9ac"],"root":["#24191f","#46342b","#80604d","#a58660","#c1a47b"],"web":["#27212e","#4d4358","#756a81","#a298a9","#bdb6ba"],"slab":["#21191f","#4f3944","#80616b","#b98e85","#e1c8b1"],"vessel":["#191e22","#3d4244","#6c7676","#9b9f8c","#c8bda2"],"tapestry":["#241923","#58313e","#956070","#b28c74","#d9bc91"]});
// Hand-authored replacements for prominent scenery; original aspect ratios are retained.
Object.assign(PROP_ART,{"chains":"...ooo....\n..oeseo...\n..os.so...\n...oeo....\n...oso....\n..oeseo...\n..os.so...\n...oeo....\n...oso....\n..oeseo...\n..os.so...\n...ooo....","barrel":"..........\n..oooooo..\n.oseessdo.\nosehssdsdo\nosdsdsdsdo\noheeeeesso\nosdsdsdsdo\nosdsdsdsdo\nosdsdsdsdo\noheeeeesso\n.osssddso.\n..oooooo..","statue":"....oo....\n...oheo...\n...oseo...\n....oo....\n..ooesoo..\n.oshessso.\n.osoeosdo.\n..soesdo..\n..oseodo..\n..osddso..\n.oheessdo.\noooooooooo","books":"oooooooooo\noheossoedo\noseoshosed\noooooooooo\noseohesoho\noseoseosso\noooooooooo\nohosoeosed\nososohosed\noooooooooo\nosheesddso\noooooooooo","sarcophagus":"...oooo...\n..oheeso..\n.oseheeso.\n.oshdheso.\n.osoeoeso.\n.osesdeso.\n.osesseso.\n.osheheso.\n.osesseso.\n.osheheso.\n.oheessdo.\noooooooooo","mirror":"..oooooo..\n.ohheeheeo\nohedddsheo\nohddsdsheo\nohdsesdheo\nohsesddheo\nohesdddheo\nohsddsdheo\nohddsdsheo\n.ohheehheo\n..oooooo..\n....oo....","altar":"....hh....\n...heeh...\n....h.....\n...oso....\n..oheeo...\n.oheesddo.\noheehheeso\noooooooooo\n.osheesdo.\n.osoeosdo.\n.oheessdo.\noooooooooo","chest":"..........\n..........\n..oooooo..\n.ohheeeso.\noheoseshdo\nosdosdsodo\noheehheeso\nosdohodsdo\nosdosdosdo\noheeeeesdo\n.oooooooo.\n..........","desk":"............\n..oo...oo...\n..he..osso..\n..hs..ohso..\n.ohe..osso..\noheeeeeeeeso\nosdsdsdsdsdo\noooooooooooo\noseo....osed\noso......oso\noso......oso\nooo......ooo","tapestry":"oooooooooooo\noheeeeeeeeso\nohsdsddsdsso\nohsdehedssso\nohsdehedseso\nohsdhehddsso\nohsdehedssso\nohsdehedseso\nohsdsddsdsso\noheeeeeeeeso\noshsdsdshsso\no.o.o.o.o.o.","vessel":"............\n....oooo....\n...oheeso...\n....osso....\n..ooheesoo..\n.ohesdsesdo.\n.ohesdsesdo.\n.osdsdsdsdo.\n.osheeesddo.\n..osdddsoo..\n...oheeso...\n...oooooo...","rack":"oooooooooooo\noheeeeeeeeso\nos.o..o..oso\nos.h..s..oso\nos.h..s..oso\nos.h..e..oso\nos.o..o..oso\nos.s..s..oso\noheeeeeeeeso\nos.o..o..oso\noso......oso\nooo......ooo","root":"s...........\nes..........\noes.s.......\n.oehes......\n..osess.....\n...oesess...\n....osessso.\n......oeseso\n.......osseo\n........oseo\n.........oso\n..........oo"});
const BOSS_IDS=new Set(Object.keys(BOSS_ART))
function indexedSprite(make,pattern,palette,scale=1,frame=0){
 const rows=pattern.split('\n'),w=Math.max(...rows.map(r=>r.length)),h=rows.length
 const {canvas,c}=surface(make,w*scale,h*scale)
 const at=(x,y)=>rows[y]?.[x]||'.'
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const v=at(x,y),i='odseh'.indexOf(v);if(i<0)continue
  for(let sy=0;sy<scale;sy++)for(let sx=0;sx<scale;sx++){
   let j=i
   // Refine interior edges and material highlights at the new pixel scale.
   if(scale>1&&i>0){if(sx===0&&at(x-1,y)==='.')j=Math.min(4,i+1);if(sy===scale-1&&at(x,y+1)==='.')j=Math.max(0,i-1);if(i===2&&hash(x*scale+sx,y*scale+sy,frame+11)%19===0)j=3}
   const shift=frame===1&&y<h*.55&&v!=='o'&&i>1?1:0
   const bend=frame===2?Math.round((h-y)/h*scale):frame===3?-Math.round((h-y)/h*scale*1.5):0
   const tx=x*scale+sx+bend,ty=y*scale+sy
   if(tx<0||tx>=w*scale)continue
   const tone=frame===4&&i>0?Math.min(4,i+1):Math.min(4,j+shift)
   if(frame===5&&((y<h*.42&&hash(x,y,7)%4===0)||sy===scale-1&&y<h*.2))continue
   rect(c,tx,ty,1,1,frame===4&&tone>1?'#d19b91':palette[tone])
  }
 }
 return canvas
}
// Original indexed 12×12 inventory artwork. Each definition has its own silhouette and material.
const INVENTORY_ART={"surveyor_knife":["..........dh",".........dhm","........dhm.",".......dhm..","......dhm...",".....dhm....","....dhm.....","...dmm......","..add.......",".abd........","abd.........","dd.........."],"ritual_athame":["..........h.",".........hhh","........hmhd",".......hmmhd","......hmmhd.",".....hmhdd..","....hmhdd...","..aahda.....",".aadada.....","..bbd.......",".bbd........",".ad........."],"trench_hatchet":[".dddddddd...",".dhhhhmmdd..",".dhhmmmmd...",".dmmmmmd....",".dmmmd......","..ddbd......","....bd......","...abd......","...bd.......","..abd.......","..bd........",".ad........."],"bone_sabre":["..........hh",".........hhh","........hhmd",".......hhmd.","......hhmd..","....hhmmd...","...hhmmd....","..hmmdd.....",".aadd.......","..abd.......",".bbd........",".ad........."],"coral_blade":[".........h..","........hhh.",".......hmhd.","......hmmhd.",".....hhhmd..","....hmhmd...","...hhmdh....","..hmhdd.....",".aaad.......","..bd........",".abd........",".ad........."],"cantor_needle":["...........h","..........hd",".........hd.","........hd..",".......hd...","......hd....",".....hd.....","....hd......","..aada......","...bd.......","..abd.......",".ad........."],"bell_hammer":["..dddddddd..",".dahhhhmmmd.",".dahmmmmmd..",".dahmaammd..",".dmmmmmmmd..","..ddddddd...",".....bd.....","....abd.....","....bd......","...abd......","...bd.......","..ad........"],"dream_sickle":["....hhhhh...","..hhmmmmhd..",".hhmddddhh..",".hmd....dh..","hhmd........","hhmd........",".hmdd.......","..hmdd......","...aadd.....","....abd.....",".....abd....","......ad...."],"void_lance":["...........h","..........hh",".........hmh","........hmmh",".......hmmhd","......hmmhd.",".....hmmhd..","....hmmhd...","...aadad....","..dbd.......",".abd........","ad.........."],"star_cutter":[".........h..","........hhh.",".......hmh..","......hmhha.",".....hmmhd..","....hmmhd...","...hmhhd....","..aahda.....",".aadada.....","..abd.......",".bbd........",".ad........."],"brass_compass":["....aaaa....","...adddda...","..adhhhhda..",".adhmmhmhda.",".dhmhhmmhmd.",".dhmhaamhmd.",".dhmabamhmd.",".dhmmammmhd.",".adhmmmhhda.","..adhhhdda..","...adddda...","....aaaa...."],"glass_eye":["............","............","...ddddd....","..dhhhhhd...","dhhmmmmmhhdd","dhmmaahmmhhd","dhmabbdhmhhd","dhmmaahmmhhd",".dhhmmmhhdd.","...ddddd....","............","............"],"iron_token":["....dddd....","..ddmmmmdd..",".dmhhhhmmd..",".dmhddhmmmd.",".dmhdhdmmmd.",".dmhdhmmmmd.",".dmhhhdmmmd.",".dmmmdmmmmd.",".dmmmmmmmd..","..ddmmmdd...","....dddd....","............"],"salt_charm":[".....aa.....","....add.....",".....bd.....","....dddd....","...dhhhhd...","..dhhmmhhd..",".dhhhmmhhhd.",".dhhhahhhhd.",".dhhhaaahhd.","..dhhahhhd..","...dhhhhd...","....dddd...."],"choir_mask":["..dddddddd..",".dhhhhhhhhd.",".dhhhmmhhhd.",".dhddmddhhd.",".dhddmddhhd.",".dhhhmhhhhd.","..dhhadhhd..","..dhhadhhd..","...dhddhd...","...dhddhd...","....dhhd....",".....dd....."],"mirror_shard":["........h...",".......hhd..","......hmhd..",".....hmmhd..","....hmmhdd..","...hmmhmd...","..hmmhmhd...",".hmmhmhd....",".hmmhdd.....","..hhdd......","...dd.......","............"],"saint_bone":["..dd....dd..",".dhhd..dhhd.","dhhhddddhhhd","dhhhmmmmhhhd",".ddhmmhhddd.","...dmmhd....","...dmmhd....",".ddhmmhhddd.","dhhhmmmmhhhd","dhhhddddhhhd",".dhhd..dhhd.","..dd....dd.."],"field_dressing":["............","..dddddddd..",".dhhhhhhmmd.",".dhhmmhhmmd.",".dhhhmmhmmd.",".dhhhhmmmmd.",".dhhhmhhmmd.",".dhhmhhhmmd.",".dhmhhhhmmd.",".dhhhhhhmmd.","..dddddddd..","............"],"strong_dressing":["............","..dddddddd..",".dhhhhhhmmd.",".dhhhaahmmd.",".dhhhaahmmd.",".dhaaaaammd.",".dhaaaaammd.",".dhhhaahmmd.",".dhhhaahmmd.",".dhhhhhhmmd.","..dddddddd..","............"],"lucid_tonic":["....aaaa....","....abbd....","....dhhd....","...dhmmhd...","..dhmmmhhd..",".dhmmmmmmhd.",".dhmaaammhd.",".dhmaabmmhd.",".dhmaaammhd.",".dmmmmmmmhd.","..dmmmmhhd..","...dddddd..."],"white_tincture":["...aaaaaa...","...abbbbd...","....dhhd....","....dhhd....","...dhhhhd...","..dhhhhhhd..","..dhhhmmhd..","..dhhhmmhd..","..dhhahhhd..","..dhhhhhd...","...dhhhd....","....ddd....."],"black_draught":[".....aa.....","....abbd....","....dhhd....","...dmmmmdd..","..dmmmmmmmd.",".dmmddmmmmd.",".dmdaddmmmd.",".dmdaddmmmd.",".dmmddmmmmd.","..dmmmmmd...","...dmmmdd...","....dddd...."],"salt_seal":[".....dd.....","...ddhhdd...","..dhhhhmmdd.",".dhhhmhhmmd.",".dhmhdhmmmd.",".dhhdhdhmmd.",".dhmhdhmmmd.",".dhhhmhhmmd.","..dhhhmmd...","...ddmdd....","....ddd.....","............"],"city_canticle":[".aaaaaaaaa..","adhhhhhhhhd.",".dhhhmmhhhd.",".dhhhmhhhhd.",".dhhmmhhmhd.",".dhhhmhhhhd.",".dhhhmmhhhd.",".dhhmhhmmhd.",".dhhhmhhhhd.",".dhhhhahhhd.","adhhhhahhhd.","..aaaaaaaadd"],"black_star":[".....h......","..h..h..h...","...hmhmh....","....hhh.....",".hmhdddhmh..","..hhdddhh...","hhdddddddhh.","..hhdddhh...","...hdddh....","..h..h..h...",".....h......","............"],"abyss_key":["...ddddd....","..dhhhhhd...","..dhdddhd...","..dhd.dhd...","..dhdddhd...","...dhhhd....","....dbd.....","....dbd.....","....dbddd...","....dbabd...","....dbddd...","....ddd....."]}
const INVENTORY_PALETTES={"surveyor_knife":["#30242b","#827b7a","#e1d8bc","#b69a65","#694c3a"],"ritual_athame":["#281d30","#8e6d99","#ded1e8","#d0b57e","#6d3e50"],"trench_hatchet":["#27262c","#747c80","#d0d4c9","#ae8a60","#78503c"],"bone_sabre":["#3b2e2b","#b7a17f","#f2dfb1","#ad7753","#74503e"],"coral_blade":["#492831","#a35956","#f2a284","#b89b69","#753d47"],"cantor_needle":["#30252b","#9a8651","#f6dda0","#d3af6b","#765244"],"bell_hammer":["#35231f","#916b3d","#edc383","#c7a66d","#73503a"],"dream_sickle":["#271e37","#8570a9","#e0d8f5","#a891ba","#4f465c"],"void_lance":["#192735","#567da0","#c4f2eb","#9ebdc3","#37546c"],"star_cutter":["#35203b","#a07cb0","#fff0cf","#e0b473","#684b77"],"brass_compass":["#3d2d24","#82623a","#ddbf79","#b68c50","#b54d43"],"glass_eye":["#282130","#739d9c","#d2e1c8","#b8cfaa","#292534"],"iron_token":["#22262b","#636b70","#bbc2bc","#a48459","#394048"],"salt_charm":["#463b37","#a89a80","#f4e4c0","#b38a55","#694c3d"],"choir_mask":["#2e232e","#947d81","#ded2c2","#a86b5e","#6b4e59"],"mirror_shard":["#29273d","#627f9c","#d9e7f5","#c0b5ed","#51476d"],"saint_bone":["#3c2d29","#a99374","#f3dfb6","#b88a57","#715947"],"field_dressing":["#3e302c","#a39079","#e5d4b2","#955849","#725548"],"strong_dressing":["#3e302c","#a39079","#ead9ba","#a94949","#79584b"],"lucid_tonic":["#26333a","#528887","#c9e5d5","#9acaad","#4c5b42"],"white_tincture":["#473b36","#b4b0a3","#f7f1db","#b8985e","#6e5839"],"black_draught":["#1b1724","#4c3a63","#a18dba","#be76a4","#644c74"],"salt_seal":["#50433a","#a89c83","#e7d9b8","#ba9366","#63594d"],"city_canticle":["#4b3229","#9c8059","#e5c792","#b48d55","#754e38"],"black_star":["#1c1528","#5b4577","#e0c9f2","#b288c8","#523960"],"abyss_key":["#32252a","#7e695d","#cbb58a","#c69c57","#795449"]}
export function itemIcon(defId){
 const rows=Object.hasOwn(INVENTORY_ART,defId)?INVENTORY_ART[defId]:null;if(!rows)return ''
 const colors=INVENTORY_PALETTES[defId];const tones={d:colors[0],m:colors[1],h:colors[2],a:colors[3],b:colors[4]};let pixels=''
 for(let y=0;y<rows.length;y++)for(let x=0;x<rows[y].length;x++){const fill=tones[rows[y][x]];if(fill)pixels+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+fill+'"/>'}
 return '<svg class="item-pixel-icon" aria-hidden="true" viewBox="0 0 12 12" shape-rendering="crispEdges">'+pixels+'</svg>'
}

// Original first-person weapons, assembled in indexed pixel clusters at 64×64.
// Ten item IDs select their own geometry and material; no external assets.
export const WEAPON_IDS=['surveyor_knife','ritual_athame','trench_hatchet','bone_sabre','coral_blade','cantor_needle','bell_hammer','dream_sickle','void_lance','star_cutter']
// Individual first-person weapon plates, rasterized into the existing 64×64 atlas.
const WEAPON_PLATES={"surveyor_knife":["0 15,24 24,23 44,35 43,40 35,40 22,33","1 16,25 25,25 41,35 39,37 24,32","2 16,25 24,25 37,34 25,29","0 30,39 40,32 46,36 37,44","3 32,39 40,34 43,36 36,41","2 34,38 39,35 40,36 35,40"],"ritual_athame":["0 25,2 34,12 33,22 43,36 37,42 26,29 18,20 20,11","1 25,6 31,13 30,23 39,36 36,38 27,27 21,19","2 25,7 27,15 25,19 35,34 29,28 22,19","3 29,21 32,25 30,27 27,23","0 25,40 32,31 40,32 49,35 44,42 39,38 34,40 30,46","3 28,40 33,34 40,34 46,36 44,39 39,36 34,38 30,43","2 36,34 39,34 40,36 37,38 35,36"],"trench_hatchet":["0 13,8 36,8 44,14 46,25 36,33 23,34 12,27 8,19","1 14,10 35,10 42,16 43,24 34,30 22,31 14,25 10,19","2 14,11 19,10 16,19 21,29 17,27 12,19","0 33,13 43,13 45,25 40,29 33,24","3 35,15 41,15 42,24 39,26 35,23","2 24,13 29,13 29,15 23,15","0 25,22 32,20 33,22 27,24","1 26,31 33,28 35,29 30,32"],"bone_sabre":["0 4,4 12,6 18,17 29,26 43,34 45,40 39,43 28,36 17,29 9,18","1 7,7 11,8 16,18 27,28 41,35 42,39 39,40 28,33 17,26 10,17","2 7,7 12,12 17,22 30,32 39,36 35,36 24,29 14,21","0 20,25 22,24 24,27 22,28","0 27,30 29,29 31,32 29,33","3 32,37 38,32 46,35 49,40 43,42 39,38 35,43"],"coral_blade":["0 14,3 23,7 25,13 34,10 33,19 40,22 37,28 46,35 42,43 33,40 27,31 19,33 20,23 12,17 18,14","1 17,7 21,10 23,17 29,14 29,21 36,23 33,28 43,36 40,39 34,36 28,27 22,29 23,22 16,17 21,15","2 17,7 21,12 21,18 26,22 29,29 35,34 36,37 31,34 25,26 20,22","3 24,18 28,18 27,21 24,21","2 34,24 36,24 34,27","0 29,40 37,33 44,34 49,38 45,43 40,39 35,44","3 32,40 37,36 43,36 46,38 44,40 40,37 35,42"],"cantor_needle":["0 5,3 12,6 44,35 45,40 41,42 10,10","1 9,7 12,8 43,36 42,39 40,39","2 9,7 38,33 40,37 34,32","0 31,35 36,29 42,32 47,35 50,41 47,44 44,38 39,36 35,40","3 34,35 37,32 43,35 47,39 47,41 44,38 39,35 36,37","2 38,32 41,33 40,35 37,34"],"bell_hammer":["0 7,6 35,6 40,10 46,10 46,27 40,30 35,34 7,34 4,29 4,11","1 7,10 35,10 40,14 43,13 43,25 39,27 35,31 7,31 7,28 6,26 6,13","2 8,11 34,11 36,13 8,13","2 8,28 35,28 34,30 8,30","0 12,15 29,15 31,18 31,23 28,26 12,26","3 14,17 27,17 29,20 27,24 14,24","1 18,18 22,18 24,21 22,23 18,23 16,21","2 19,19 21,19 22,21 20,22 18,21","3 39,15 42,15 42,23 39,25","0 8,17 10,17 10,25 8,25"],"dream_sickle":["0 5,22 4,13 9,5 19,1 33,3 42,9 45,19 42,31 45,37 39,43 33,34 35,23 36,15 29,10 19,9 11,13 9,23","1 6,20 6,13 11,6 19,3 32,5 40,11 42,19 39,31 42,37 39,39 36,33 38,22 38,14 30,8 19,7 10,12","2 6,19 7,11 13,6 21,4 32,6 39,11 40,15 33,9 22,6 13,9 9,14","3 35,32 38,29 42,32 44,37 39,40","2 39,33 41,33 42,36 39,36"],"void_lance":["0 3,1 20,6 26,13 23,17 43,34 45,40 40,43 19,24 13,25 7,18","1 6,4 19,8 23,13 20,17 40,35 42,39 40,40 20,21 14,22 9,17","2 6,4 17,9 18,13 14,16 18,21 10,16","3 16,13 19,13 21,15 19,18 16,17","2 23,23 36,34 39,37 36,37","0 29,39 35,32 42,33 49,38 46,44 40,39 35,44","3 33,39 36,35 42,35 46,38 44,40 40,37 36,41"],"star_cutter":["0 20,1 27,8 36,4 34,15 43,19 35,24 45,35 42,42 35,40 24,29 15,31 18,22 8,18 18,13","1 21,5 26,11 33,8 31,16 38,19 31,23 42,36 40,39 36,37 24,26 19,28 22,21 13,18 21,15","2 22,8 26,14 30,12 28,18 31,19 28,21 37,32 36,34 24,23 22,17","3 24,16 27,14 30,17 27,21 24,19","2 26,16 28,16 28,18 26,18","0 29,40 35,33 40,34 47,32 51,39 44,44 39,39 35,44","3 32,40 36,36 40,36 46,35 48,39 44,41 39,37 35,41"]}
const WEAPON_MOTION={"surveyor_knife":[240,105,22,0,"#e2d9c4",0],"ritual_athame":[280,112,32,7,"#d8b8e8",1],"trench_hatchet":[340,132,43,-6,"#d2b08a",2],"bone_sabre":[300,136,30,10,"#ead8af",3],"coral_blade":[290,125,27,4,"#e4a080",3],"cantor_needle":[210,102,9,11,"#eed69a",0],"bell_hammer":[390,132,51,-10,"#e7bd72",2],"dream_sickle":[350,143,39,12,"#d5cce5",3],"void_lance":[310,110,13,17,"#c0e5f6",0],"star_cutter":[330,135,34,9,"#f9dfbe",1]}
function weaponSpan(c,points,color){
 const v=points.map(q=>q.split(',').map(Number)),top=Math.max(0,Math.floor(Math.min(...v.map(p=>p[1])))),bottom=Math.min(63,Math.ceil(Math.max(...v.map(p=>p[1]))))
 for(let y=top;y<=bottom;y++){const hits=[];for(let i=0,j=v.length-1;i<v.length;j=i++){const a=v[j],b=v[i];if((a[1]>y+.5)!==(b[1]>y+.5))hits.push(a[0]+(y+.5-a[1])*(b[0]-a[0])/(b[1]-a[1]))}hits.sort((a,b)=>a-b);for(let i=0;i+1<hits.length;i+=2){const l=Math.max(0,Math.ceil(hits[i])),r=Math.min(63,Math.floor(hits[i+1]));if(r>=l)rect(c,l,y,r-l+1,1,color)}}
}
function makeWeapon(make,id){
 const {canvas,c}=surface(make,64,64),p=INVENTORY_PALETTES[id]
 // Leather grip, gauntlet and cuff are below the individually authored blade.
 for(let y=29;y<59;y++){const x=38+Math.floor((y-29)/8);rect(c,x,y,8,1,'#251b22');rect(c,x+1,y,6,1,y%4===0?'#a18159':'#624438');rect(c,x+1,y,1,1,'#b2946a')}
 for(let y=45;y<64;y++){const x=31+Math.floor((y-45)/4),right=56+Math.floor((y-45)/8);rect(c,x,y,right-x,1,'#241a21');rect(c,x+2,y,right-x-4,1,y%5===0?'#9a7455':'#67483b');rect(c,x+2,y,2,1,'#bd9369');if(y>54)rect(c,x+5,y,right-x-9,1,y%3===0?'#80614e':'#4b3937')}
 for(const layer of WEAPON_PLATES[id]){const [tone,...points]=layer.split(' ');weaponSpan(c,points,p[+tone])}
 return canvas
}
function makeFlame(make,frame){
 const {canvas,c}=surface(make,20,32)
 for(let y=15;y<32;y++){rect(c,8,y,4,1,y%3===0?'#96704c':'#503a2d')}
 for(let y=2;y<19;y++){const mid=10+Math.round(Math.sin((y+frame*3)*.6)*2),w=Math.max(1,Math.floor((y-1)/3));rect(c,mid-w,y,w*2+1,1,'#a3442e');rect(c,mid-Math.floor(w/2),y+1,w+1,1,'#e9a34c');if(y>7)rect(c,mid,y,1,1,'#fff1b8')}
 return canvas
}

// Bespoke bestiary drawings: independent silhouettes and overlapping material clusters.
// Unlike the legacy 17-column glyphs, these are rasterized directly at their native art size.
export const BESTIARY={"listener":["0 46,9 57,7 66,17 68,35 61,45 70,51 79,70 83,89 77,99 71,94 67,78 63,74 62,92 67,117 53,117 47,95 42,117 28,117 35,90 34,75 22,100 13,97 18,77 24,56 39,45 34,33 35,19","2 45,14 56,12 62,20 63,34 56,43 43,41 39,31 39,21","3 44,18 55,16 60,23 58,33 52,37 44,33","1 44,28 57,28 54,31 46,31","4 42,24 46,23 48,25 43,26","4 54,24 58,23 60,25 55,26","1 39,46 61,46 72,60 64,77 58,88 40,90 32,76 27,59","2 44,49 55,48 58,62 50,75 42,63","3 45,49 49,53 48,67 44,63","2 29,57 35,62 28,78 21,92 18,91 23,74","2 67,54 74,64 79,85 75,89 68,73","2 40,83 49,86 43,102 37,113 32,113","2 53,85 59,86 62,110 56,112","3 22,88 20,95 16,96 18,91","3 76,88 80,92 78,95 74,94"],"leech":["0 10,93 8,76 19,53 39,35 60,27 70,11 82,8 92,17 95,38 87,56 73,65 59,64 43,74 36,85 38,94 55,95 69,84 85,83 94,95 87,109 63,116 34,114 17,107","2 15,91 13,77 24,57 43,41 65,32 75,16 84,15 90,24 88,39 80,52 68,57 54,59 37,70 29,84 31,97 47,105 67,98 79,89 87,96 80,104 62,110 34,108 21,102","3 18,73 31,55 53,41 64,40 53,50 34,64 24,81","4 77,17 84,19 89,28 84,33 75,30","1 71,36 87,35 83,48 73,53 64,49","4 72,39 75,47 77,40 80,46 83,39 84,43 87,37","3 36,102 52,103 67,95 76,93 68,103 52,108","1 25,78 30,76 28,85 23,87","1 38,58 43,55 46,60 40,64","1 52,47 57,43 61,48 56,53"],"warden":["0 35,6 63,6 71,19 69,38 82,46 92,67 93,105 79,112 66,100 63,117 45,117 37,102 28,117 11,115 15,91 6,75 9,49 27,37 28,18","2 34,12 62,11 67,22 64,36 55,43 39,39 32,29","3 37,15 61,15 64,22 38,25","0 35,26 64,26 62,31 37,32","4 39,27 44,27 44,30 39,30","4 54,27 60,27 60,30 54,30","2 32,42 65,43 76,57 65,85 38,85 25,58","3 37,45 60,45 63,52 49,62 36,53","1 46,58 54,58 55,80 47,83","3 47,60 54,63 54,69 48,72 47,78 44,78 44,70 49,67","2 39,85 48,87 44,111 36,114 31,108","2 55,87 64,85 69,111 58,112","1 9,53 25,48 37,56 37,85 24,103 12,91 6,75","3 12,57 25,53 32,59 32,82 23,96 13,87 10,75","2 18,60 25,57 29,61 28,83 23,91 18,86","3 74,51 82,57 88,72 84,89 75,87 71,67","4 78,84 85,83 86,101 81,104 78,99"],"bent":["0 81,7 92,9 97,20 87,30 75,29 68,42 55,52 62,64 75,70 83,86 79,99 72,99 69,84 58,78 51,90 58,116 43,116 35,97 25,116 10,116 18,95 25,80 17,70 6,88 2,81 12,55 35,39 52,27 68,20","2 78,12 90,12 92,19 84,25 75,23","3 78,14 88,14 88,18 80,19","4 83,19 88,19 87,21 83,21","2 72,25 77,29 60,45 43,55 33,62 27,74 20,68 34,49 52,37","3 58,33 65,29 62,36 43,48 36,51","1 36,56 55,51 59,63 48,79 32,81 27,70","3 39,58 49,56 45,67 37,73","2 32,81 43,79 47,92 51,110 45,112 37,96 24,111 17,112 25,92","2 21,54 25,58 15,72 9,82 6,80 13,63","2 62,66 70,72 78,87 75,94 70,83 61,77","3 28,94 33,87 36,89 32,97"],"moth":["0 47,27 35,15 13,5 3,14 5,43 18,58 3,72 13,97 38,91 49,81 60,91 87,97 98,72 82,58 95,43 97,14 87,5 65,15 53,27 56,12 50,8 44,12","2 44,38 32,20 13,10 8,16 12,40 26,55 13,71 20,87 39,78 48,63","2 56,38 68,20 87,10 92,16 88,40 74,55 87,71 80,87 61,78 52,63","3 11,16 29,25 41,43 29,40 18,31","3 89,16 71,25 59,43 71,40 82,31","1 13,35 29,45 39,48 26,54","1 87,35 71,45 61,48 74,54","4 20,65 29,59 36,66 30,76 22,75","4 80,65 71,59 64,66 70,76 78,75","0 45,22 55,22 61,39 59,66 53,99 47,99 41,66 39,39","3 46,27 54,27 57,42 50,48 43,42","4 44,33 47,32 47,37 44,37","4 53,32 56,33 56,37 53,37","2 44,49 56,49 55,70 50,92 45,70","3 46,51 48,52 48,76 46,69"],"pilgrim":["0 34,8 64,8 77,28 75,41 87,60 92,117 8,117 12,78 23,52 28,41 24,28","2 35,14 62,13 70,27 63,43 38,43 30,29","1 37,21 58,18 64,31 58,38 41,38 34,31","3 43,24 48,22 47,26 42,27","3 54,22 59,24 58,27 53,26","2 34,43 65,42 75,62 82,109 16,109 25,65","3 37,44 48,45 37,66 28,98 22,104 28,70","1 56,47 65,52 73,83 77,107 68,110 59,73","3 46,50 53,49 57,86 53,108 45,108 48,82","1 22,66 30,64 41,80 47,81 42,91 29,89 18,78","2 73,60 81,72 78,83 61,87 56,78 68,75","4 45,80 55,76 60,80 55,86 48,86","3 30,97 34,101 30,111 25,110","3 62,92 65,98 64,110 60,108"],"oracle":["0 31,7 68,7 79,29 74,42 87,63 91,114 9,114 13,61 26,42 22,29","2 34,13 65,13 73,29 65,42 35,42 28,29","3 37,17 62,17 65,24 35,24","1 33,25 67,25 65,34 35,34","3 37,35 63,35 59,39 41,39","2 33,44 67,44 80,63 79,108 21,108 20,63","3 36,46 46,49 34,79 30,105 23,105 27,70","3 64,46 54,49 66,79 70,105 77,105 73,70","1 45,48 55,48 60,106 40,106","0 14,70 26,65 46,78 54,78 74,65 86,70 83,84 60,93 40,93 17,84","2 20,72 28,70 43,80 38,86 24,83","2 80,72 72,70 57,80 62,86 76,83","4 47,68 53,68 63,78 63,85 53,95 47,95 37,85 37,78","1 49,73 57,81 50,90 43,81","3 48,77 52,77 54,82 50,86 46,82"],"husk":["0 39,11 57,9 67,20 67,38 60,45 71,47 88,68 91,91 84,103 76,98 69,77 62,73 59,92 66,116 51,116 45,98 37,116 22,116 28,94 29,77 19,99 8,97 10,75 22,51 36,44 30,33 31,21","2 40,16 55,14 62,23 61,36 55,42 39,39 35,30","3 39,19 52,17 56,24 49,30 39,27","1 38,29 44,29 44,34 38,34","1 52,29 58,29 58,34 52,34","3 45,35 51,35 54,40 43,40","2 36,47 60,46 69,58 60,79 36,82 27,60","3 39,49 45,52 43,57 37,56","3 50,51 58,49 60,55 52,58","1 37,63 57,60 58,65 37,69","3 38,70 56,67 53,73 40,76","2 23,57 29,60 21,79 16,93 12,92 15,75","2 70,57 79,65 85,85 83,92 77,90 69,74","2 34,82 44,81 40,98 31,111 27,110","2 49,81 58,80 58,94 61,111 55,112"],"mirror_stalker":["0 37,7 61,7 72,20 72,39 65,47 80,53 92,88 82,104 73,97 66,78 61,91 67,117 52,117 46,99 40,117 24,117 29,90 29,77 19,102 8,100 10,83 21,53 35,46 29,38 28,21","3 36,14 48,11 48,40 38,38 32,27","2 50,11 62,15 68,27 62,39 50,42","4 36,19 47,15 46,19 36,23","1 51,24 65,24 61,29 51,29","4 37,29 46,27 46,31 37,33","3 32,50 48,46 48,83 35,80 29,63","2 50,46 65,50 73,63 61,83 50,83","4 46,49 49,49 49,83 46,83","3 22,57 29,61 19,90 14,97 12,92 17,75","2 72,55 79,62 87,88 82,98 78,95 71,75","3 35,85 47,85 40,110 32,112 30,107","2 51,85 60,85 62,108 55,113","4 33,88 36,87 33,104 30,105"],"bell_devourer":["0 38,4 61,4 70,13 77,35 85,52 83,76 70,89 84,111 76,117 61,102 54,117 43,117 36,101 23,117 12,112 26,88 15,76 13,52 23,34 29,13","2 38,10 61,10 67,19 73,41 82,55 78,69 20,69 17,55 27,41 32,19","3 39,13 60,13 62,20 37,20","3 31,24 40,19 36,44 28,54 23,54","3 66,22 69,32 74,45 78,53 70,54 62,41","4 19,53 80,53 80,59 19,59","0 22,60 77,60 72,78 58,88 41,88 27,78","1 26,63 73,63 68,73 58,79 42,79 31,73","4 28,62 36,62 33,70 31,70","4 41,62 48,62 45,73 42,71","4 54,62 61,62 58,73 55,71","4 65,62 72,62 69,70 66,70","3 46,74 54,74 56,85 50,90 44,85","2 29,83 37,88 33,100 23,112 17,111 21,100","2 63,85 70,83 75,99 80,111 75,113 63,100","2 42,92 58,92 55,111 46,112"],"salt_knight":["0 35,5 65,5 76,21 73,39 86,45 94,59 93,82 86,91 82,116 65,116 59,98 42,98 35,117 17,117 17,88 6,85 4,54 18,40 27,38 24,19","2 34,11 65,10 70,22 67,38 59,45 41,45 30,36 29,22","3 34,14 62,13 65,19 39,22 33,26","0 31,26 68,25 66,31 33,32","4 36,27 44,26 44,29 36,30","4 54,26 62,26 62,29 54,29","2 39,33 62,33 59,41 42,41","1 45,33 49,33 49,40 45,40","1 54,33 57,33 57,39 54,39","2 28,44 72,43 82,55 71,83 61,94 39,94 27,80 18,57","3 32,48 68,47 73,54 61,63 39,63 25,55","4 33,49 44,49 49,54 54,49 67,49 63,54 50,59 36,54","1 46,63 54,63 56,89 44,89","3 30,65 43,66 43,76 36,82 30,76","3 57,66 70,65 70,76 63,82 57,76","2 33,93 47,96 41,110 38,114 23,113 27,105","2 54,96 66,93 73,105 78,112 63,113 58,110","0 5,49 20,44 35,50 38,75 27,94 11,88 5,76","3 10,52 21,49 30,54 32,74 25,87 15,82 10,73","2 14,56 22,53 26,57 27,72 23,82 17,78","4 18,60 24,60 24,76 18,76","2 77,48 86,53 89,66 84,79 75,79 72,64","0 82,73 89,72 94,81 92,116 84,116 84,91 79,88","3 86,79 90,80 89,111 86,111","4 85,78 91,78 91,85 85,85"],"choir":["0 12,9 29,4 41,9 49,19 60,9 77,4 91,12 96,30 89,42 81,46 96,64 98,110 87,117 13,117 2,110 4,65 18,47 8,39 5,25","2 15,14 28,9 40,15 43,27 37,39 18,40 11,28","2 63,15 77,9 88,16 90,29 83,39 65,39 57,28","3 16,17 28,13 37,18 36,24 18,24","3 64,18 77,13 85,18 83,24 65,24","0 18,27 36,27 34,35 20,35","0 65,27 83,27 81,35 67,35","4 20,28 34,28 34,30 20,30","4 67,28 81,28 81,30 67,30","1 34,30 65,30 74,48 65,62 35,62 26,48","3 37,34 63,34 67,43 61,55 39,55 33,43","0 38,43 62,43 59,53 41,53","4 40,44 59,44 57,47 42,47","2 21,46 36,59 50,66 64,59 79,46 90,65 91,109 9,109 10,65","3 17,63 29,63 35,77 27,87 17,81","3 71,63 83,63 83,81 73,87 65,77","0 20,72 30,72 30,81 20,81","0 70,72 80,72 80,81 70,81","4 22,73 28,73 28,75 22,75","4 72,73 78,73 78,75 72,75","1 37,67 63,67 75,99 72,111 28,111 25,99","3 44,75 56,75 64,90 56,102 44,102 36,90","0 43,85 57,85 56,96 44,96","4 45,86 55,86 54,89 46,89","3 12,88 20,91 18,108 13,108","3 80,91 88,88 87,108 82,108"],"abyss_heart":["0 3,5 13,3 28,26 42,27 50,17 59,27 74,26 89,4 98,5 95,35 85,49 98,63 91,85 72,94 84,116 72,119 58,99 42,99 28,119 15,116 27,94 8,84 2,64 15,49 5,35","2 10,10 15,12 32,36 45,34 50,25 56,34 70,36 87,12 92,10 89,32 77,49 91,64 84,79 66,88 59,96 41,96 34,88 16,79 9,64 23,49 11,32","3 12,16 22,32 35,44 30,49 17,38","3 88,16 78,32 65,44 70,49 83,38","1 34,42 66,42 83,59 83,76 65,91 35,91 17,76 17,59","3 36,46 64,46 77,60 77,73 63,86 37,86 23,73 23,60","4 38,49 62,49 72,60 72,73 61,82 39,82 28,73 28,60","1 43,54 57,54 65,63 65,72 56,79 44,79 35,72 35,63","0 47,56 53,56 58,65 57,73 50,78 43,73 42,65","4 47,61 52,61 53,67 47,67","3 16,61 22,55 24,60 19,68 15,67","3 84,61 78,55 76,60 81,68 85,67","2 28,91 37,94 29,107 22,114 19,113","2 63,94 72,91 81,113 78,115 70,107","3 34,34 39,35 43,40 35,40","3 61,35 66,34 65,40 57,40"],"void_saint":["4 48,2 52,2 52,9 58,9 58,13 52,13 52,22 48,22 48,13 42,13 42,9 48,9","3 29,4 32,3 41,13 39,16","3 68,3 71,4 61,16 59,13","4 17,19 39,19 39,22 17,22","4 61,19 83,19 83,22 61,22","0 34,19 66,19 74,36 70,47 85,55 98,81 88,98 74,93 69,81 77,117 23,117 31,81 26,93 12,98 2,81 15,55 30,47 26,36","2 34,25 66,25 69,36 61,47 39,47 31,36","3 36,27 63,27 65,32 58,34 42,34 35,32","0 38,34 62,34 60,43 40,43","4 47,35 53,35 53,37 47,37","2 31,49 69,49 78,61 69,83 72,110 28,110 31,83 22,61","3 33,51 41,51 36,76 33,105 29,108 30,83 27,63","3 59,51 67,51 73,63 70,83 71,108 67,105 64,76","0 43,49 57,49 63,65 59,88 66,111 34,111 41,88 37,65","4 49,57 51,57 51,67 49,67","2 19,56 26,61 18,79 21,87 14,91 8,81","2 81,56 74,61 82,79 79,87 86,91 92,81","4 13,79 18,79 19,85 15,86","4 82,79 87,79 85,86 81,85","3 33,91 38,89 35,105 31,108","3 62,89 67,91 69,108 65,105"]}
// Individually authored anatomical and material details, in the same coordinates as the body.
const CREATURE_DETAIL={"listener":["2 35,20 40,16 43,17 40,29 36,31","3 38,20 41,19 39,25","1 60,19 65,22 65,32 62,34","3 41,32 45,33 49,37 47,40 42,37","1 49,35 53,34 57,35 55,39 51,40","4 43,23 45,22 46,24 44,25","4 55,23 57,22 58,24 56,25","1 45,46 48,48 47,57 44,60 43,56","3 51,48 54,49 55,55 52,57","1 38,58 44,61 43,65 39,64","1 55,59 60,56 60,61 56,65","3 40,68 44,68 47,71 44,73","3 54,69 57,67 59,70 55,74","1 46,75 52,74 54,83 49,86 45,82","3 26,66 29,67 24,78 22,79","3 72,64 74,68 77,78 75,77","1 38,96 41,94 40,103 37,106","3 56,95 58,97 59,105 57,104"],"leech":["1 22,65 27,59 31,56 29,64 24,69","1 32,54 38,47 41,45 40,51 35,57","1 45,44 52,40 56,39 53,45 47,48","1 59,36 65,32 69,29 67,35 61,40","3 77,21 82,19 84,23 80,25","1 82,26 86,25 87,29 83,31","4 77,23 79,23 79,25 77,25","3 28,79 31,75 34,74 32,82 29,84","1 16,86 20,83 22,91 19,96","1 24,100 30,99 33,106 30,108","3 38,101 44,103 43,106 38,105","3 50,103 55,101 58,102 55,107 50,107","1 62,101 67,98 69,103 65,108","3 79,92 83,91 86,96 83,97"],"warden":["3 37,16 40,15 38,22 35,22","1 47,15 49,14 49,23 47,24","1 57,16 59,16 62,22 59,23","3 36,34 40,35 40,39 37,37","3 56,35 60,33 60,37 56,39","1 27,47 31,46 35,51 32,56 28,54","3 29,48 31,47 33,51 30,52","1 66,47 71,49 74,55 70,57 65,53","3 67,49 70,50 72,53 68,53","3 41,55 44,56 44,59 41,58","3 55,56 58,54 60,56 56,59","1 36,65 44,67 44,69 36,68","1 55,67 64,64 63,68 55,70","3 35,74 42,76 42,79 36,77","3 56,76 63,74 62,78 55,80","1 17,61 20,60 21,73 18,78","3 22,62 25,61 25,67 22,69","1 36,98 40,96 40,100 36,103","3 57,95 61,94 62,98 58,99"],"bent":["1 82,14 87,13 90,16 85,18","3 77,20 81,20 80,24 77,24","1 68,28 71,27 67,34 63,36","1 58,38 61,36 59,42 54,45","1 47,45 51,44 48,50 43,53","3 35,52 39,49 41,50 38,55","1 28,59 31,56 30,64 26,66","3 43,60 47,58 46,62 42,65","1 38,68 42,66 44,71 40,74","3 34,78 38,77 38,81 34,83","1 43,83 46,84 46,91 43,89","3 24,95 27,94 26,100 23,102","3 48,99 50,101 51,107 48,105","1 70,74 74,77 76,84 73,83"],"moth":["1 13,23 17,24 25,33 24,37 18,31","1 87,23 83,24 75,33 76,37 82,31","3 18,43 22,45 27,50 25,52 21,49","3 82,43 78,45 73,50 75,52 79,49","1 22,72 24,69 30,65 32,69 29,74 24,76","1 78,72 76,69 70,65 68,69 71,74 76,76","4 25,69 28,67 30,69 28,71","4 75,69 72,67 70,69 72,71","3 25,81 31,77 33,79 29,83","3 75,81 69,77 67,79 71,83","1 46,55 54,55 54,58 46,58","1 46,63 54,63 54,66 46,66","1 47,71 53,71 52,74 48,74","3 48,78 52,78 51,83 49,83"],"pilgrim":["3 34,15 38,14 40,18 35,20","1 61,15 65,18 68,25 65,26","1 29,46 32,47 28,62 25,65","3 26,73 29,71 25,92 23,95","1 34,83 37,85 32,99 30,100","3 55,58 58,58 62,73 58,71","1 58,89 62,91 66,107 62,106","3 70,89 73,91 76,105 73,104","1 43,90 45,89 44,104 41,106","3 48,54 51,54 51,58 48,59","3 48,63 51,63 51,66 48,67","3 47,72 50,72 50,75 47,76","1 20,103 35,106 49,104 67,106 77,104 76,109 21,109"],"oracle":["1 39,18 42,18 42,23 39,23","1 57,18 60,18 60,23 57,23","4 48,17 51,15 53,18 51,21 48,20","3 40,26 44,26 44,28 40,28","3 56,26 60,26 60,28 56,28","1 40,37 43,37 43,39 40,39","3 46,52 49,51 49,58 46,60","3 54,52 51,51 51,58 54,60","1 29,56 32,54 31,62 28,65","1 71,56 68,54 69,62 72,65","3 22,76 28,75 32,79 28,80","3 78,76 72,75 68,79 72,80","4 47,79 50,75 53,79 50,83","3 44,96 47,96 47,104 44,105","3 53,96 56,96 56,104 53,105"],"husk":["1 40,20 44,18 46,21 43,24","1 54,20 57,22 57,25 54,25","3 39,35 42,36 42,39 39,38","3 50,36 53,35 55,37 51,39","1 39,49 43,47 45,50 42,54","1 53,48 57,47 59,51 55,54","1 39,56 44,56 47,58 46,60 40,58","1 51,56 57,54 59,56 55,59","1 39,68 44,66 47,68 46,70 40,70","1 51,66 57,64 58,67 53,69","3 44,76 48,74 51,75 49,78","1 25,63 28,63 24,70 22,72","1 75,66 78,67 80,74 77,73","3 33,88 36,86 37,89 34,94","1 52,91 55,90 56,97 53,96"],"mirror_stalker":["1 38,16 42,14 40,23 36,26","4 43,16 45,15 45,20 43,22","1 51,15 55,16 57,20 53,21","3 56,32 61,30 60,35 56,37","1 36,33 40,32 42,35 39,37","4 41,51 43,49 43,57 40,59","1 34,58 37,55 39,59 36,63","4 36,68 39,63 40,67 37,73","1 53,51 58,52 60,56 55,57","3 60,60 64,58 65,62 61,65","1 54,72 59,70 60,74 55,77","4 35,93 37,90 37,97 34,99","3 54,95 57,94 59,102 56,101","4 19,78 21,74 20,84 17,86","3 78,74 81,76 83,84 80,83"],"bell_devourer":["1 42,15 45,14 45,20 42,21","1 55,14 58,15 58,21 55,20","1 33,26 37,25 32,43 29,46","1 67,26 63,25 68,43 71,46","3 39,23 42,24 38,42 35,46","3 61,23 58,24 62,42 65,46","1 24,49 30,48 30,51 24,52","1 40,48 47,48 47,51 40,51","1 53,48 60,48 60,51 53,51","1 70,48 76,49 76,52 70,51","3 29,75 35,77 36,81 32,79","3 71,75 65,77 64,81 68,79","1 43,97 47,95 47,107 44,108","1 53,95 57,97 56,108 53,107"],"salt_knight":["1 36,17 40,16 39,23 35,24","1 61,15 65,17 66,23 62,22","3 44,18 47,17 47,23 44,24","3 53,18 56,17 57,23 54,24","1 35,36 39,34 40,39 37,40","3 48,35 52,35 52,40 48,40","1 26,49 31,48 33,53 29,55","1 69,49 74,48 77,53 73,56","3 26,58 29,58 31,62 28,63","3 70,58 73,57 73,62 70,63","1 36,66 42,64 42,67 36,70","1 58,64 64,66 64,70 58,67","4 36,73 39,71 41,74 38,76","4 61,71 64,73 62,76 59,74","3 46,74 49,73 49,80 46,81","1 33,88 43,91 43,94 34,93","1 57,91 67,88 66,93 57,94","3 28,101 32,99 32,105 29,107","3 68,99 72,101 71,107 68,105","1 14,65 18,63 18,69 14,71","3 23,72 26,70 26,75 23,77","4 87,90 89,90 89,104 87,105"],"choir":["3 23,17 26,15 26,21 23,22","3 73,17 76,15 76,21 73,22","1 13,28 16,25 17,32 15,33","1 85,25 88,28 86,33 84,32","3 43,37 46,36 46,42 43,42","3 54,36 57,37 57,42 54,42","1 39,49 43,49 43,52 39,51","1 57,49 61,49 61,51 57,52","3 34,63 37,65 34,71 31,68","3 66,65 69,63 69,68 66,71","1 14,87 18,86 20,93 17,97","1 82,86 86,87 83,97 80,93","3 38,76 41,78 38,89 35,91","3 62,76 59,78 62,89 65,91","1 45,98 48,99 47,108 44,109","1 52,99 55,98 56,109 53,108","4 47,79 50,77 53,79 50,82"],"abyss_heart":["1 13,20 17,24 21,34 18,32","1 87,20 83,24 79,34 82,32","3 25,39 29,42 32,48 28,46","3 75,39 71,42 68,48 72,46","1 38,44 42,44 44,48 40,49","1 58,44 62,44 60,49 56,48","3 30,53 34,50 34,55 31,57","3 70,53 66,50 66,55 69,57","1 30,65 34,61 35,64 32,69","1 70,65 66,61 65,64 68,69","4 46,63 48,61 50,63 48,65","3 38,77 42,79 44,84 40,83","3 62,77 58,79 56,84 60,83","1 29,91 33,92 30,100 26,103","1 71,91 67,92 70,100 74,103","3 45,88 48,90 48,95 45,94","3 52,90 55,88 55,94 52,95"],"void_saint":["3 44,26 47,25 47,32 44,33","3 53,25 56,26 56,33 53,32","1 35,29 38,28 39,33 36,34","1 62,28 65,29 64,34 61,33","3 46,39 49,39 49,42 46,42","3 51,39 54,39 54,42 51,42","4 47,50 50,48 53,50 50,53","3 32,59 35,57 35,65 32,68","3 65,57 68,59 68,68 65,65","1 40,64 43,60 44,69 41,72","1 57,60 60,64 59,72 56,69","3 45,78 48,76 48,86 45,88","3 52,76 55,78 55,88 52,86","4 48,90 50,87 52,90 50,93","1 34,92 38,89 38,100 34,104","1 62,89 66,92 66,104 62,100","3 13,80 16,78 17,84 14,85","3 84,78 87,80 86,85 83,84","4 48,100 51,100 51,105 48,105"]}
function creatureLayers(id){return [...BESTIARY[id],...CREATURE_DETAIL[id]]}
function creaturePlate(id){const palette=CREATURE_PALETTES[id];return creatureLayers(id).map(p=>{const [tone,...points]=p.split(' ');return '<polygon fill="'+palette[+tone]+'" points="'+points.join(' ')+'"/>'}).join('')}
function paintBestiary(make,id,palette,frame){
 const boss=!!BOSS_ART[id],w=boss?100:76,h=boss?120:104,{canvas,c}=surface(make,w,h)
 const paths=creatureLayers(id),sx=w/100,sy=h/120
 const layers=paths.map(p=>{const [tone,...coords]=p.split(' ');return{tone:+tone,points:coords.map(q=>q.split(',').map(Number))}})
 // Rasterize scanline spans, not antialiased canvas paths.
 for(let layer=0;layer<layers.length;layer++){
  const {tone,points}=layers[layer]
  const profile=CREATURE_MOTION[id],bend=frame===2?profile[3]:frame===3?profile[4]:frame===6?Math.round(profile[4]*.45):0
  const v=points.map(([x,y])=>{
   let dx=x+bend*(1-y/120),dy=frame===5?15+y*.86:frame===6?y+4*(1-y/120):y+(frame===1&&y<70?Math.max(1,profile[2]):0)
   if(id==='moth'&&(frame===1||frame===3)){dx=50+(dx-50)*(frame===3?1.10:.86);dy+=Math.abs(x-50)*.09}
   if(id==='abyss_heart'&&(frame===1||frame===3)){dx=50+(dx-50)*(frame===3?1.08:.94);dy=68+(dy-68)*(frame===3?1.07:.95)}
   if(id==='choir'&&frame===3&&y<60)dx+=x<50?-3:3
   if(id==='bell_devourer'&&frame===3&&y>55&&y<85)dy+=4
   return [dx*sx,dy*sy]
  })
  const top=Math.max(0,Math.floor(Math.min(...v.map(p=>p[1])))),bottom=Math.min(h-1,Math.ceil(Math.max(...v.map(p=>p[1]))))
  for(let y=top;y<=bottom;y++){
   const intersections=[]
   for(let i=0,j=v.length-1;i<v.length;j=i++){const a=v[j],b=v[i];if((a[1]>y+.5)!==(b[1]>y+.5))intersections.push(a[0]+(y+.5-a[1])*(b[0]-a[0])/(b[1]-a[1]))}
   intersections.sort((a,b)=>a-b)
   for(let i=0;i+1<intersections.length;i+=2){
    const l=Math.max(0,Math.ceil(intersections[i])),r=Math.min(w-1,Math.floor(intersections[i+1]));if(r<l)continue
    let col=frame===4&&tone>0?['#32212b','#8e5360','#b57678','#d9a89d','#fff0d8'][tone]:palette[tone]
    if(frame===1&&tone===3&&layer%3===0)col=palette[4]
    if(frame===5&&y<Math.floor(h*.42)&&hash(layer,y,19)%5===0)continue
    rect(c,l,y,r-l+1,1,col)
    if(tone===2&&r-l>5){
     if(hash(layer,y,41)%3===0)rect(c,l+1,y,1+hash(layer,y,5)%3,1,palette[3])
     if(hash(layer,y,43)%4===0)rect(c,r-2,y,2,1,palette[1])
    }
   }
  }
 }
 return canvas
}

const PORTRAIT_ART={"surveyor":"<path fill=\"#231b24\" d=\"M3 64V49L13 39 21 36 18 28 12 23 15 16 21 14 23 5 40 4 46 15 53 20 53 25 45 28 43 37 54 41 61 51V64Z\"/><path fill=\"#60493a\" d=\"M5 64V50L16 41 25 37 33 46 42 37 53 43 59 53V64Z\"/><path fill=\"#897054\" d=\"M7 52L17 43 23 42 26 48 19 50 13 58 13 64H7Z M42 40L49 43 55 49 57 58 52 57 48 48 42 46Z\"/><path fill=\"#3b2b28\" d=\"M14 46L22 43 31 52 38 64H27Z M44 47L52 49V64H40Z\"/><path fill=\"#ad8a65\" d=\"M21 25L43 24 43 35 39 41 33 45 26 41 22 35Z\"/><path fill=\"#745046\" d=\"M21 28H26V34L29 38 35 40 33 44 26 40 22 35Z M38 26H43V34L40 36V29Z\"/><path fill=\"#d5b28a\" d=\"M28 26H39V29H35V32L38 35 34 37 29 35Z\"/><path fill=\"#4a302c\" d=\"M26 29H31V31H26Z M36 28H40V30H36Z M29 38H36V40H29Z M25 35H27V38H25Z\"/><path fill=\"#efe0b5\" d=\"M28 29H29V30H28Z M37 28H38V29H37Z M32 32H34V34H32Z\"/><path fill=\"#3a2c2d\" d=\"M15 20L22 16 24 7 39 6 44 17 51 20 50 24H15Z\"/><path fill=\"#87694d\" d=\"M25 9L36 8 40 10 42 16 24 17Z M17 20L45 19 49 21 18 22Z\"/><path fill=\"#b49a6a\" d=\"M25 14H42V17H24Z M34 14H38V16H34Z M17 43L20 42 40 64H34Z\"/><path fill=\"#534036\" d=\"M18 44L20 44 38 64H36Z\"/><path fill=\"#c5a46f\" d=\"M26 53H30V58H26Z M44 51H54V61H44Z\"/><path fill=\"#4d3b34\" d=\"M46 53H52V59H46Z\"/><path fill=\"#d6bc83\" d=\"M48 53H50V59H48Z M46 55H52V57H46Z\"/><path fill=\"#d0b28a\" d=\"M11 55H13V57H11Z M16 49H18V51H16Z M51 47H53V49H51Z M55 60H57V62H55Z\"/>","occultist":"<path fill=\"#1d1829\" d=\"M3 64V53L16 42 18 37 11 27 13 17 20 7 31 2 43 8 50 17 53 29 46 38 49 42 61 53V64Z\"/><path fill=\"#493750\" d=\"M6 64V53L19 43 27 49 32 55 39 48 46 42 57 52V64Z\"/><path fill=\"#765b84\" d=\"M13 26L17 16 24 9 31 5 40 11 46 19 49 27 44 37 38 44 32 47 24 43 18 36Z\"/><path fill=\"#33233f\" d=\"M17 25L22 14 31 10 40 16 45 26 40 39 32 45 24 39Z\"/><path fill=\"#b29eaa\" d=\"M24 23L31 18 38 22 40 28 37 37 32 43 26 38 23 30Z\"/><path fill=\"#786278\" d=\"M24 26L28 25 27 32 30 36 34 39 32 42 26 37 23 31Z M37 23L40 28 37 34 36 30Z\"/><path fill=\"#dfc4ba\" d=\"M29 23L35 22 38 25 35 28 33 32 35 34 32 36 29 34Z\"/><path fill=\"#332538\" d=\"M25 28H30V30H25Z M34 28H38V30H34Z M29 37H35V39H29Z\"/><path fill=\"#e4d8b4\" d=\"M27 28H29V29H27Z M35 28H37V29H35Z M31 22H33V24H31Z\"/><path fill=\"#a587aa\" d=\"M17 20L24 11 27 10 22 17 19 26 21 34 18 32Z M44 20L46 27 43 34 41 35 43 27Z M10 54L19 46 24 49 19 53 15 64H10Z M45 46L53 52 56 64H51L47 54 41 51Z\"/><path fill=\"#ba9c6a\" d=\"M19 48L22 50 29 62H26Z M45 48L42 50 35 62H38Z M30 46H34V51H30Z\"/><path fill=\"#241b2e\" d=\"M32 49L41 56 32 64 23 56Z\"/><path fill=\"#d1b880\" d=\"M32 51L38 56 32 62 26 56Z\"/><path fill=\"#645078\" d=\"M32 53L36 56 32 60 28 56Z\"/><path fill=\"#e6d4b4\" d=\"M31 55H33V58H31Z M14 56H16V58H14Z M48 56H50V58H48Z M23 15H25V17H23Z M39 15H41V17H39Z\"/>","veteran":"<path fill=\"#1f1c23\" d=\"M1 64V51L9 42 19 38 17 31 17 22 13 19 16 10 23 5 40 4 49 10 52 20 46 23 45 34 42 40 55 43 63 51V64Z\"/><path fill=\"#4c5553\" d=\"M3 64V52L11 44 22 39 31 47 41 39 54 45 61 53V64Z\"/><path fill=\"#7a857d\" d=\"M4 53L11 46 19 44 23 49 17 51 11 57 10 64H4Z M44 42L53 46 59 53 59 61H54L52 52 45 49Z\"/><path fill=\"#303536\" d=\"M19 47L27 50 33 57 39 49 46 47 48 64H16Z\"/><path fill=\"#a38b73\" d=\"M21 22H43V35L39 41 33 45 26 42 21 36Z\"/><path fill=\"#66504a\" d=\"M21 26H26V34L30 38 35 41 32 44 26 40 21 35Z M40 26H43V35L39 39 38 35Z\"/><path fill=\"#d5b28d\" d=\"M28 23H39V27L35 29 34 33 37 35 34 38 28 35Z\"/><path fill=\"#3e3030\" d=\"M25 27H30V30H25Z M35 27H40V29H35Z M28 37H37V39H28Z M27 40H38V42H27Z\"/><path fill=\"#edd8a8\" d=\"M26 27H28V28H26Z M36 27H38V28H36Z M32 32H34V34H32Z\"/><path fill=\"#7b4944\" d=\"M37 22H39L37 26H35Z M35 30H37L34 36H32Z\"/><path fill=\"#303c3d\" d=\"M16 19L19 11 25 7 39 6 46 10 49 18 46 22H17Z\"/><path fill=\"#89928a\" d=\"M21 12L26 9 39 8 44 11 46 16 19 17Z M17 18H48V20H17Z\"/><path fill=\"#c3ac7d\" d=\"M19 45H24V64H19Z M40 45H45V64H40Z M8 49H16V52H8Z M49 49H57V52H49Z\"/><path fill=\"#6b5745\" d=\"M20 46H22V64H20Z M42 46H44V64H42Z\"/><path fill=\"#e0c79a\" d=\"M20 52H24V56H20Z M40 52H44V56H40Z\"/><path fill=\"#a39b80\" d=\"M28 52H36V55H28Z M26 57H38V60H26Z M13 58H15V60H13Z M49 58H51V60H49Z\"/>"}
const SCENE_ART={"1":"<path fill=\"#4b3631\" d=\"M0 0H320V200H0Z M73 200V76L160 20 247 76V200Z\" fill-rule=\"evenodd\"/><path fill=\"#88674d\" d=\"M40 200V71L160 5 280 71V200H258V81L160 28 62 81V200Z\"/><path fill=\"#29232b\" d=\"M97 200V98L160 57 223 98V200Z\"/><path fill=\"#6d5143\" d=\"M110 200V106L160 74 210 106V200H199V113L160 89 121 113V200Z\"/><path fill=\"#382b31\" d=\"M0 200L136 132H184L320 200Z\"/><path fill=\"#866b55\" d=\"M44 200V87H63V200Z M257 87H276V200H257Z\"/><path fill=\"#a98a63\" d=\"M12 44H15V145H12Z M19 44H22V145H19Z M26 44H29V145H26Z M288 44H291V145H288Z M295 44H298V145H295Z M302 44H305V145H302Z\"/><path fill=\"#f0b06b\" d=\"M64 101L70 82 76 99 73 110H66Z M244 101L250 82 256 99 253 110H246Z\"/><path fill=\"#a88c67\" d=\"M149 133H171V141H149Z M143 144H177V151H143Z M137 154H183V161H137Z\"/>","2":"<path fill=\"#354a47\" d=\"M0 200V50L47 35 80 50V200Z M240 200V50L273 35 320 50V200Z\"/><path fill=\"#657c6e\" d=\"M36 200V35H55V200Z M265 35H284V200H265Z M82 200V62H98V200Z M222 62H238V200H222Z\"/><path fill=\"#9aa893\" d=\"M29 34H62V42H29Z M258 34H291V42H258Z M76 61H104V69H76Z M216 61H244V69H216Z\"/><path fill=\"#3b5251\" d=\"M102 200V70L160 24 218 70V200Z\"/><path fill=\"#98a28c\" d=\"M111 200V76L160 35 209 76V200H197V82L160 52 123 82V200Z\"/><path fill=\"#202f34\" d=\"M133 200V99H187V200Z\"/><path fill=\"#465c54\" d=\"M0 200L143 127H177L320 200Z\"/><path fill=\"#a2b3a1\" d=\"M150 100H170V126H150Z M143 126H177V133H143Z\"/>","3":"<path fill=\"#3d304b\" d=\"M0 200V40L53 13 93 35V200Z M227 200V35L267 13 320 40V200Z\"/><path fill=\"#7b6595\" d=\"M18 37L53 20 76 39V139L53 158 18 139Z M244 39L267 20 302 37V139L267 158 244 139Z\"/><path fill=\"#312a46\" d=\"M23 42L53 27 70 43V135L53 150 23 135Z M250 43L267 27 297 42V135L267 150 250 135Z\"/><path fill=\"#c0b4d4\" d=\"M29 93L62 48 65 49 31 96Z M255 93L287 48 290 49 258 96Z\"/><path fill=\"#49375c\" d=\"M82 200V65L160 13 238 65V200H220V78L160 37 100 78V200Z\"/><path fill=\"#262138\" d=\"M0 200L141 120H179L320 200Z\"/><path fill=\"#a18ec3\" d=\"M160 74L179 104 160 137 141 104Z\"/><path fill=\"#31263e\" d=\"M160 85L170 104 160 124 150 104Z\"/><path fill=\"#e7d9f1\" d=\"M157 98H163V109H157Z\"/>","4":"<path fill=\"#422732\" d=\"M0 200V33L59 0 105 39V200Z M215 200V39L261 0 320 33V200Z\"/><path fill=\"#8b4f56\" d=\"M29 200V40L59 12 82 40V200H69V47L59 32 42 47V200Z M238 200V40L261 12 291 40V200H278V47L261 32 251 47V200Z\"/><path fill=\"#593444\" d=\"M91 200V70L160 9 229 70V200H211V79L160 32 109 79V200Z\"/><path fill=\"#201522\" d=\"M119 200V89L160 53 201 89V200Z\"/><path fill=\"#51303c\" d=\"M0 200L143 132H177L320 200Z\"/><path fill=\"#d5977e\" d=\"M160 44L165 76 193 85 165 93 160 125 155 93 127 85 155 76Z\"/><path fill=\"#190f1c\" d=\"M160 65L174 85 160 105 146 85Z\"/><path fill=\"#a65764\" d=\"M146 134H174V142H146Z M134 146H186V154H134Z M122 158H198V169H122Z\"/>"}
export function portraitArt(id){const body=Object.hasOwn(PORTRAIT_ART,id)?PORTRAIT_ART[id]:null;return body?'<svg class="gothic-portrait" aria-hidden="true" viewBox="0 0 64 64" shape-rendering="crispEdges"><rect width="64" height="64" fill="#18151e"/>'+body+'</svg>':''}
export function chapterArt(floor){const body=SCENE_ART[floor];return body?'<svg class="gothic-chapter-art" aria-hidden="true" viewBox="0 0 320 200" shape-rendering="crispEdges"><rect width="320" height="200" fill="#16121d"/>'+body+'</svg>':''}

export function guardianArt(floor){const id=['','salt_knight','choir','abyss_heart','void_saint'][floor],paths=BESTIARY[id],palette=CREATURE_PALETTES[id];if(!paths||!palette)return chapterArt(floor);const body=creaturePlate(id);return '<svg class="gothic-chapter-art guardian-art" aria-hidden="true" viewBox="0 0 160 120" shape-rendering="crispEdges"><rect width="160" height="120" fill="#1c141f"/><path d="M8 120V37L80 3 152 37V120H142V42L80 15 18 42V120Z" fill="#96714b"/><g transform="translate(30 0)">'+body+'</g></svg>'}

export const CREATURE_MOTION={"listener":[1.08,0.9,2,5,-7],"leech":[0.78,1.25,1,8,-12],"warden":[1,1.05,0,2,-3],"bent":[1.16,0.86,2,7,-9],"moth":[0.9,1.3,4,1,-2],"pilgrim":[1.04,1.03,1,2,-5],"oracle":[0.96,1.12,0,3,-2],"husk":[1.14,1,3,8,-10],"mirror_stalker":[1.06,0.98,2,-5,7],"bell_devourer":[0.91,1.14,1,1,-2],"salt_knight":[1.04,1.08,0,3,-4],"choir":[0.96,1.14,1,2,-2],"abyss_heart":[0.86,1.22,0,1,-1],"void_saint":[1.11,0.92,3,4,-5]}

// Codex plates use the same authored silhouette and material palette as combat.
export function enemyArt(id){
 if(!Object.hasOwn(BESTIARY,id)||!Object.hasOwn(CREATURE_PALETTES,id))return ''
 const body=creaturePlate(id)
 return '<svg class="codex-creature-art" aria-hidden="true" viewBox="0 0 132 140" shape-rendering="crispEdges"><rect width="132" height="140" fill="#17111b"/><path d="M6 134V46L66 8 126 46V134H122V49L66 13 10 49V134Z" fill="#634d3e"/><path d="M14 130H118V132H14Z" fill="#9c8055"/><g transform="translate(16 8)">'+body+'</g></svg>'
}

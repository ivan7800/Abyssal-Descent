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
  const scale=BOSS_ART[id]?4:3
  const frames=[0,1,2,3,4,5].map(frame=>indexedSprite(make,source,palette,scale,frame))
  sprites[id]=frames[0];animations[id]=frames
 }
 for(const [id,pattern] of Object.entries(PROP_ART))props[id]=indexedSprite(make,pattern,PROP_COLORS[id],2)
 for(const id of WEAPON_IDS)weapons[id]=makeWeapon(make,id)
 for(let i=0;i<3;i++)torches.push(makeFlame(make,i))
 return{sprites,animations,props,weapons,torches,wall(floor,kind,shade){const m=materialFor(kind),k=floor+':'+m+':'+shade;if(!walls.has(k))walls.set(k,texture(make,floor,m,shade));return walls.get(k)}}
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
export function itemIcon(defId){
 const ids={surveyor_knife:'blade',ritual_athame:'blade',trench_hatchet:'axe',bone_sabre:'blade',coral_blade:'blade',cantor_needle:'blade',bell_hammer:'hammer',dream_sickle:'sickle',void_lance:'blade',star_cutter:'blade',brass_compass:'compass',glass_eye:'eye',iron_token:'seal',salt_charm:'seal',choir_mask:'mask',mirror_shard:'mirror',saint_bone:'bone',field_dressing:'bandage',strong_dressing:'bandage',lucid_tonic:'tonic',white_tincture:'tonic',black_draught:'tonic',salt_seal:'seal',city_canticle:'scroll',black_star:'star',abyss_key:'key'}
 const glyphs={blade:'..h...../...h..../....h.../.....h../....he../...he.../..he..../.o......',axe:'..hhhh../..heeh../..hhhh../....s.../....s.../...s..../...s..../..s.....',hammer:'.hhhhhh./.heeeeh./.hhhhhh./...s..../...s..../...s..../...s..../...s....',sickle:'..hhhh../.h....h./.h....../..h...../...h..../....s.../.....s../......s.',compass:'.hhhhhh./hs....sh/h..h...h/h.hhh..h/h..h...h/h......h/hs....sh/.hhhhhh.',eye:'..hhhh../.hssss h./hs.ee.sh/hs.hh.sh/hs.ee.sh/.hssssh./..hhhh../........',seal:'..hhhh../.hssss h./hs..h.sh/hs.h..sh/hs..h.sh/.hssssh./..hhhh../........',mask:'..hhhh../.heeeeh./he.ee.eh/heoeeoeh/heehee h/.heeeeh./..heeh../...hh...',mirror:'...h..../..heh.../.heeh.../heeh..../heh...../h......./......../........',bone:'.hh...hh/heeh.heh/.heeheh./..heeh../...ee.../..heeh../.he..eh./.hh..hh.',bandage:'.hhhhhh./heeeeeeh/hehheeeh/heehheeh/heeehheh/heeeeeeh/.hhhhhh./........',tonic:'...hh.../...hh.../..heeh../.hssss h./.hssssh./.hssssh./.heeeeh./..hhhh..',scroll:'.hhhhhh./heeeeeeh/hehheeeh/heeeheeh/hehheeeh/heeeeeeh/.hhhhhh./........',star:'...h..../.h.h.h../..hhh.../hhhhhhh./..hhh.../.h.h.h../...h..../........',key:'..hhhh../.h....h./.h....h./..hhhh../....h.../....hhh./....h.../....hhh.'}
 const pattern=(glyphs[ids[defId]]||glyphs.seal).split('/')
 const palette={h:'#e8cda0',e:'#9d8066',s:'#586d78',o:'#28232b'}
 let paths=''
 for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=pattern[y]?.[x];if(palette[v])paths+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="'+palette[v]+'"/>'}
 return '<svg class="item-pixel-icon" aria-hidden="true" viewBox="0 0 8 8" shape-rendering="crispEdges">'+paths+'</svg>'
}

// Original first-person weapons, assembled in indexed pixel clusters at 64×64.
// Ten item IDs select their own geometry and material; no external assets.
export const WEAPON_IDS=['surveyor_knife','ritual_athame','trench_hatchet','bone_sabre','coral_blade','cantor_needle','bell_hammer','dream_sickle','void_lance','star_cutter']
function makeWeapon(make,id){
 const {canvas,c}=surface(make,64,64)
 const metal=({coral_blade:['#4b282b','#9c5d56','#e4a080'],bone_sabre:['#4d443c','#b9a789','#e8d7b5'],ritual_athame:['#33253d','#84658f','#d7bdd9'],cantor_needle:['#3b312a','#a28a52','#eed69a'],void_lance:['#1f2638','#4d7193','#c0e5f6'],star_cutter:['#342238','#8a6d9d','#f9dfbe'],bell_hammer:['#3b2a21','#9a7542','#e7bd72'],dream_sickle:['#2e2641','#7d6c9b','#d5cce5']})[id]||['#302c36','#777480','#cfcebc']
 const put=(x,y,w,h,col)=>rect(c,x,y,w,h,col)
 // Gloved fingers and wrapped hilt.
 for(let y=47;y<64;y++){const left=29+Math.floor((y-47)/4);put(left,y,24,1,'#20191e');put(left+2,y,19,1,y%4===0?'#8c6850':'#5c423a')}
 for(let y=29;y<56;y++){put(38,y,8,1,'#2b2024');put(39,y,5,1,y%4<2?'#a27d57':'#624536')}
 if(id==='bell_hammer'||id==='trench_hatchet'){
  for(let y=8;y<27;y++){const a=id==='bell_hammer'?18:18+Math.floor((y-8)/3);put(a,y,34-(a-18),1,metal[0]);put(a+2,y,30-(a-18),1,metal[1]);put(a+2,y,2,1,metal[2])}put(38,26,8,6,metal[0])
 }else if(id==='dream_sickle'){
  for(let y=3;y<31;y++){const x=11+Math.floor((y-8)*(y-8)/29);put(x,y,8,1,metal[0]);put(x+1,y,6,1,metal[1]);put(x+1,y,1,1,metal[2])}
  put(23,28,23,4,metal[1])
 }else{
  const length=id==='surveyor_knife'?20:id==='ritual_athame'?25:id==='void_lance'?35:32,tip=29-length
  for(let y=Math.max(0,tip);y<=31;y++){const center=42-Math.floor((31-y)*.43),half=Math.max(1,Math.min(id==='cantor_needle'?2:id==='void_lance'?4:id==='star_cutter'?5:7,Math.floor((y-tip)/3)));put(center-half,y,half*2+1,1,metal[0]);put(center-half+1,y,Math.max(1,half*2-1),1,metal[1]);put(center-half+1,y,1,1,metal[2]);if(id==='coral_blade'&&y%4===0)put(center+half,y,3,1,metal[2])}
  put(31,31,20,3,'#a88958');put(34,34,14,2,'#4d352b')
 }
 return canvas
}
function makeFlame(make,frame){
 const {canvas,c}=surface(make,20,32)
 for(let y=15;y<32;y++){rect(c,8,y,4,1,y%3===0?'#96704c':'#503a2d')}
 for(let y=2;y<19;y++){const mid=10+Math.round(Math.sin((y+frame*3)*.6)*2),w=Math.max(1,Math.floor((y-1)/3));rect(c,mid-w,y,w*2+1,1,'#a3442e');rect(c,mid-Math.floor(w/2),y+1,w+1,1,'#e9a34c');if(y>7)rect(c,mid,y,1,1,'#fff1b8')}
 return canvas
}

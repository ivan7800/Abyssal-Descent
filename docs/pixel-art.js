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
 const {canvas,c}=surface(make,64,64),p=THEMES[floor].wall
 const col=i=>p[Math.max(0,Math.min(4,i-shade))]
 const image=typeof c.createImageData==='function'?c.createImageData(64,64):null
 const buffer=image?.data
 const rgb=Array.from({length:5},(_,i)=>{const n=parseInt(col(i).slice(1),16);return[n>>16&255,n>>8&255,n&255,255]})
 const block=material==='plaza'?32:material==='crypt'?16:24,course=material==='plaza'?16:material==='boss'?32:16
 for(let y=0;y<64;y++){
  const row=Math.floor(y/course),offset=row%2?Math.floor(block/2):0,yy=y%course
  for(let x=0;x<64;x++){
   const xx=(x+offset)%block,n=hash(x,y,floor+MATERIALS.indexOf(material)*17)%100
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
   if(buffer)buffer.set(rgb[i],(y*64+x)*4);else rect(c,x,y,1,1,col(i))
  }
 }
 if(buffer)c.putImageData(image,0,0)
 return canvas
}
export function makePixelArt(make){
 const sprites={},walls=new Map()
 for(const [id,pattern] of Object.entries(CREATURES)){
  const rows=pattern.split('\n'),{canvas,c}=surface(make,17,20),p=CREATURE_PALETTES[id]
  rows.forEach((row,y)=>[...row].forEach((v,x)=>{const i='odseh'.indexOf(v);if(i>=0)rect(c,x,y,1,1,p[i])}))
  sprites[id]=canvas
 }
 return{sprites,wall(floor,kind,shade){const m=materialFor(kind),k=floor+':'+m+':'+shade;if(!walls.has(k))walls.set(k,texture(make,floor,m,shade));return walls.get(k)}}
}

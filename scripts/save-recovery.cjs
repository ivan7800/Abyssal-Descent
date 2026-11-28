const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{const root=path.resolve(__dirname,'../docs'),load=p=>import(pathToFileURL(path.join(root,p)).href)
 const {DungeonScene}=await load('game/DungeonScene.js'),{validSaveEnvelope}=await load('meta.js')
 const store=new Map(),key='abyssal-descent-save-v5';global.window={};global.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}
 const s=new DungeonScene();s.draw=()=>{};s.emit=()=>{};s.onAction('start:surveyor:SAVE-QA');const raw=store.get(key),good=JSON.parse(raw);assert(validSaveEnvelope(good))
 const mutations=[v=>{v.player.x=0;v.player.y=0},v=>{v.inventory[0].kind='charm'},v=>{v.enemies[0].hp=-1},v=>{v.loot[0].x=0;v.loot[0].y=0},v=>{v.sanity=9999},v=>{v.inventory.push({...v.inventory[0]})}]
 for(const mutate of mutations){const v=JSON.parse(raw);mutate(v);assert(!validSaveEnvelope(v));const bytes=JSON.stringify(v);store.set(key,bytes);s.loadGame();assert.equal(store.get(key),bytes);assert(s.logLines.at(-1).includes('preserved'))}
 store.set(key,'{broken');s.loadGame();assert.equal(store.get(key),'{broken')
 store.set(key,raw);s.draw=()=>{throw Error('injected renderer failure')};s.loadGame();assert.equal(store.get(key),raw);assert(s.logLines.at(-1).includes('preserved'))
 console.log('Save recovery: 6 semantic failures, malformed JSON and renderer failure preserved')
})().catch(e=>{console.error(e);process.exit(1)})

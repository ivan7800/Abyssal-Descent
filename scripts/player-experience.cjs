const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
;(async()=>{const root=path.resolve(__dirname,'../docs'),load=p=>import(pathToFileURL(path.join(root,p)).href)
 const {DungeonScene}=await load('game/DungeonScene.js'),{padIntent}=await load('controller.js'),{validSaveEnvelope}=await load('meta.js')
 const store=new Map(),key='abyssal-descent-save-v5';global.window={};global.localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,String(v)),removeItem:k=>store.delete(k)}
 const s=new DungeonScene();s.draw=()=>{};s.emit=()=>{};s.onAction('start:surveyor:DIFF-QA:hard');assert.equal(s.difficulty,'hard');s.onAction('save');s.difficulty='story';s.onAction('load');assert.equal(s.difficulty,'hard');const old=JSON.parse(store.get(key));delete old.difficulty;assert(validSaveEnvelope(old));store.set(key,JSON.stringify(old));s.onAction('load');assert.equal(s.difficulty,'normal');s.onAction('start:surveyor:ABYSS-DAILY-2026-11-28:hard');assert.equal(s.difficulty,'normal')
 const mk=(pressed=[],axes=[0,0])=>({buttons:Array.from({length:17},(_,i)=>({pressed:pressed.includes(i)})),axes})
 for(const [button,action] of [[12,'forward'],[13,'back'],[14,'left'],[15,'right'],[0,'interact'],[1,'back'],[5,'map'],[9,'toggle-menu']]){const first=padIntent(mk([button]),null,false,false);assert.equal(first.action,action);assert.equal(padIntent(mk([button]),first.state,false,false).action,null)}
 for(const [button,action] of [[0,'attack'],[1,'flee'],[2,'focus'],[3,'ability'],[4,'guard']])assert.equal(padIntent(mk([button]),null,true,false).action,action)
 assert.equal(padIntent(mk([],[-.8,0]),null,false,false).action,'left');assert.equal(padIntent(mk([0]),null,false,true).action,'confirm');assert.equal(padIntent(mk([1]),null,false,true).action,'close')
 console.log('Difficulty persistence, daily fairness, legacy v5 and controller input mapping: OK')
})().catch(e=>{console.error(e);process.exit(1)})

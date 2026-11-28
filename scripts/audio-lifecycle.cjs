const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
function verifyAudio(AbyssAudio,assert){
 const nodes=[],param=()=>({value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}})
 class Node{constructor(){this.gain=param();this.frequency=param();this.disconnected=false;this.stopped=false;nodes.push(this)}connect(){}disconnect(){this.disconnected=true}start(){}stop(){this.stopped=true}}
 class Context{state='running';currentTime=0;destination={};createGain(){return new Node()}createOscillator(){return new Node()}close(){this.state='closed';return Promise.resolve()}}
 const audio=new AbyssAudio();const ctx=audio.ensure();assert(ctx,'missing audio context')
 audio.startDrone(1);assert(audio.ambientVoices.length===3,'drone');audio.cue('attack');audio.cue('hurt')
 assert(audio.transientVoices.size===2,'transients');const first=[...audio.transientVoices][0];first.osc.onended();assert(first.osc.disconnected&&first.nodes.every(n=>n.disconnected)&&audio.transientVoices.size===1,'ended cleanup')
 const remaining=[...audio.transientVoices][0],drones=[...audio.ambientVoices];audio.setEnabled(false)
 assert(audio.master.gain.value===0&&audio.transientVoices.size===0&&audio.ambientVoices.length===0,'mute');assert(remaining.osc.stopped&&remaining.osc.disconnected&&drones.every(x=>x.osc.stopped&&x.gain.disconnected),'mute cleanup')
 audio.setEnabled(true);audio.startDrone(3);audio.cue('secret');assert(audio.master.gain.value===.17,'restore gain');audio.dispose();assert(ctx.state==='closed'&&audio.transientVoices.size===0&&audio.ambientVoices.length===0&&!audio.ctx,'shutdown')
 return {muting:true,ended:true,shutdown:true,createdNodes:nodes.length}
}
;(async()=>{const root=path.resolve(__dirname,'../docs');const {AbyssAudio}=await import(pathToFileURL(path.join(root,'game/audio.js')).href)
 const param=()=>({value:0,setValueAtTime(){},exponentialRampToValueAtTime(){}})
 class Node{constructor(){this.gain=param();this.frequency=param()}connect(){}disconnect(){this.disconnected=true}start(){}stop(){this.stopped=true}}
 class Context{state='running';currentTime=0;destination={};createGain(){return new Node()}createOscillator(){return new Node()}close(){this.state='closed';return Promise.resolve()}}
 global.window={AudioContext:Context}
 console.log('Audio lifecycle:',verifyAudio(AbyssAudio,assert))
 const {default:Phaser}=await import(pathToFileURL(path.join(root,'phaser-lite.js')).href)
 let redraws=0;const game={texts:[],renderTexts(){redraws++}},t=new Phaser.GameObjects.Text(game,0,0,'test')
 t.setText('test').setVisible(true).setDepth(0).setOrigin(0);assert.equal(redraws,1)
 t.setText('changed').setVisible(false).setDepth(2).setOrigin(.5);assert.equal(redraws,5)
 console.log('Text layer: four no-op redraws avoided')
})().catch(e=>{console.error(e);process.exit(1)})

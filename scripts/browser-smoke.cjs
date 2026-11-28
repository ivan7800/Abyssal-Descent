const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{const browser=await chromium.launch({headless:true});try{
 const page=await browser.newPage({viewport:{width:1440,height:900},locale:'es-ES'}),errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
 await page.addInitScript(()=>{window.__qaPad={index:0,connected:true,mapping:'standard',buttons:Array.from({length:17},()=>({pressed:false})),axes:[0,0]};Object.defineProperty(navigator,'getGamepads',{configurable:true,value:()=>[window.__qaPad]});window.__qaRuntimeErrors=[];window.addEventListener('abyssal-runtime-error',e=>window.__qaRuntimeErrors.push(String(e.detail?.message||e.detail)))})
 await page.goto('http://127.0.0.1:5173/');await page.waitForFunction(()=>window.__abyssalRelease==='2.3.0-r18')
 await page.locator('[data-v14="guide"]').click();assert(await page.locator('#player-guide').evaluate(e=>e.open));await page.locator('[data-guide-close]').click();await page.locator('[data-v14="credits"]').click();assert(await page.locator('#player-guide').evaluate(e=>e.open));await page.locator('[data-guide-close]').click();
 await page.locator('[data-v14="new"]').click();await page.locator('[data-archetype="surveyor"]').click();await page.locator('#seed-input').fill('BROWSER-QA');await page.locator('[data-difficulty="story"]').click();await page.locator('[data-start]').click()
 await page.waitForFunction(()=>window.__abyssal.getState().mode==='playing')
 await page.locator('#v14-stage').waitFor({state:'hidden'});assert.equal(await page.evaluate(()=>window.__abyssal.getState().difficulty),'story')
 const before=await page.evaluate(()=>window.__abyssal.getGame().scene.player.x)
 await page.evaluate(()=>window.__qaPad.buttons[12].pressed=true);await page.waitForFunction(x=>window.__abyssal.getGame().scene.player.x===x+1,before);await page.evaluate(()=>window.__qaPad.buttons[12].pressed=false)
 assert.equal(await page.evaluate(()=>window.__abyssal.getGame().scene.player.x),before+1)
 await page.locator('[data-open-map]').click();assert(await page.locator('#expedition-map').evaluate(e=>e.open))
 const pos=await page.evaluate(()=>JSON.stringify(window.__abyssal.getGame().scene.player))
 await page.keyboard.press('ArrowUp');await page.evaluate(()=>window.__abyssal.send('forward'))
 assert.equal(await page.evaluate(()=>JSON.stringify(window.__abyssal.getGame().scene.player)),pos)
 await page.locator('[data-close-map]').click();await page.locator('[data-guide="manual"]').click();await page.keyboard.press('ArrowUp');await page.evaluate(()=>window.__abyssal.send('forward'));assert.equal(await page.evaluate(()=>JSON.stringify(window.__abyssal.getGame().scene.player)),pos);await page.locator('[data-guide-close]').click();
 const lifecycle=await page.evaluate(()=>{const a=window.__abyssal.getGame().scene.audio;a.setEnabled(true);a.startDrone(1);a.cue('attack');a.setEnabled(false);return {muted:a.master?.gain.value===0,drones:a.ambientVoices.length,transients:a.transientVoices.size}});assert(lifecycle.muted&&lifecycle.drones===0&&lifecycle.transients===0,'audio mute cleanup');
 await page.locator('[data-action="save"]').click();await page.reload()
 await page.waitForFunction(()=>window.__abyssalRelease==='2.3.0-r18')
 await page.locator('[data-v14="resume"]').click();await page.waitForFunction(()=>window.__abyssal.getState().mode==='playing')
 assert.equal(await page.evaluate(()=>JSON.stringify(window.__abyssal.getGame().scene.player)),pos)
 await page.locator('#v14-stage').waitFor({state:'hidden'});await page.locator('[data-lang="en"]').click();await page.locator('[data-lang="es"]').click();await page.waitForFunction(()=>document.getElementById('badge').textContent==='DEFINITIVE GOTHIC · v2.3.0-r18');assert.deepEqual(await page.evaluate(()=>window.__qaRuntimeErrors),[]);await page.screenshot({path:'browser-desktop.png'});await page.setViewportSize({width:390,height:844});await page.screenshot({path:'browser-mobile.png',fullPage:true})
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'mobile horizontal overflow');
 await page.waitForFunction(()=>!!navigator.serviceWorker.controller,{},{timeout:20000});
 await page.context().setOffline(true);await page.reload();await page.waitForFunction(()=>window.__abyssalRelease==='2.3.0-r18');
 await page.locator('[data-v14="resume"]').click();await page.waitForFunction(()=>window.__abyssal.getState().mode==='playing');
 assert.equal(await page.evaluate(()=>JSON.stringify(window.__abyssal.getGame().scene.player)),pos,'offline resume');assert.equal(await page.evaluate(()=>window.__abyssal.getState().difficulty),'story');await page.locator('#v14-stage').waitFor({state:'hidden'});assert.equal(await page.locator('#badge').textContent(),'DEFINITIVE GOTHIC · v2.3.0-r18');
 await page.context().setOffline(false);
 const artPage=await page.context().newPage();await artPage.goto('http://127.0.0.1:5173/');await artPage.waitForFunction(()=>window.__abyssalRelease==='2.3.0-r18');
 await artPage.evaluate(async()=>{const art=await import('./pixel-art.js?v=2.3.0-r18'),meta=await import('./meta.js?v=2.3.0-r18');const section=document.createElement('section');section.id='qa-ending-plates';section.style.cssText='position:fixed;inset:0;z-index:2147483647;overflow:auto;background:#19131d;color:#e4c394;padding:16px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-content:start';for(const title of meta.ENDING_TITLES){const card=document.createElement('article'),h=document.createElement('h3');h.textContent=title;card.innerHTML=art.endingArt(title);card.prepend(h);section.append(card)}document.body.append(section)});
 assert.equal(await artPage.locator('#qa-ending-plates svg.ending-art').count(),5);await artPage.locator('#qa-ending-plates').screenshot({path:'browser-ending-plates.png'});await artPage.close();
 assert.deepEqual(await page.evaluate(()=>window.__qaRuntimeErrors),[]);assert.equal(errors.length,0,errors.join('\n'));console.log('Chromium smoke: start, move, map isolation, save, reload, resume, two viewport sizes, offline resume')
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)})

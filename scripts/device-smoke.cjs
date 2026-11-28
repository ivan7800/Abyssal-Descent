const {chromium,webkit,devices}=require('playwright'),assert=require('node:assert/strict')
const base='http://127.0.0.1:5174/'
const cases=[
 ['iphone-15-pro',webkit,{...devices['iPhone 15 Pro'],viewport:{width:393,height:852}}],
 ['iphone-landscape',webkit,{...devices['iPhone 15 Pro'],viewport:{width:852,height:393}}],
 ['ipad-portrait',webkit,{...devices['iPad (gen 9)'],viewport:{width:820,height:1180}}],
 ['ipad-landscape',webkit,{...devices['iPad (gen 9)'],viewport:{width:1180,height:820}}],
 ['android',chromium,{...devices['Pixel 7'],viewport:{width:412,height:915}}],
 ['steam-deck',chromium,{viewport:{width:1280,height:800},hasTouch:true}],
 ['small-phone',chromium,{viewport:{width:320,height:568},isMobile:true,hasTouch:true}]
]
;(async()=>{for(const [name,engine,options] of cases){
 const browser=await engine.launch({headless:true});try{
 const context=await browser.newContext({...options,hasTouch:true,locale:'es-ES'}),page=await context.newPage(),errors=[]
 page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto(base);await page.waitForFunction(()=>window.__abyssalRelease==='2.3.0-r18')
 await page.locator('[data-v14="new"]').click();await page.locator('[data-archetype="surveyor"]').click()
 await page.locator('#seed-input').fill('DEVICE-QA');await page.locator('[data-difficulty="story"]').click();await page.locator('[data-start]').click()
 await page.waitForFunction(()=>window.__abyssal.getState().mode==='playing')
 await page.locator('#v14-stage').waitFor({state:'hidden'})
 const toggle=page.locator('#compact-tools-toggle');assert(await toggle.isVisible(),name+' compact controls');assert.equal(await toggle.getAttribute('aria-expanded'),'false')
 await toggle.click();assert(await page.locator('#runbar').isVisible());await toggle.click();assert(!(await page.locator('#runbar').isVisible()))
 const measure=()=>page.evaluate(()=>{const canvas=document.querySelector('#game .abyssal-canvas'),b=canvas.getBoundingClientRect(),controls=[...document.querySelectorAll('#controls button')].filter(x=>x.getClientRects().length);return {viewport:innerWidth,scroll:document.documentElement.scrollWidth,aspect:b.width/b.height,minTouch:Math.min(...controls.map(x=>x.getBoundingClientRect().height)),canvasTop:b.top,canvasBottom:b.bottom,viewportHeight:innerHeight}})
 const dims=await measure();assert(dims.scroll<=dims.viewport+2,name+' horizontal overflow');assert(Math.abs(dims.aspect-1.6)<.02,name+' aspect');assert(dims.minTouch>=43,name+' touch target')
 const before=await page.evaluate(()=>window.__abyssal.getGame().scene.player.dir)
 await page.locator('#controls [data-action="right"]').tap()
 assert.equal(await page.evaluate(()=>window.__abyssal.getGame().scene.player.dir),(before+1)%4,name+' touch turn')
 await page.locator('[data-touch-panel="map"]').tap();assert(await page.locator('#expedition-map').evaluate(e=>e.open));await page.locator('[data-close-map]').tap()
 await page.locator('[data-touch-panel="inventory"]').tap();assert(await page.locator('.collection-panel').isVisible())
 await page.locator('[data-touch-panel="journal"]').tap();assert(await page.locator('.journal').isVisible())
 await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:'browser-device-'+name+'.png',fullPage:true})
 await page.evaluate(()=>{const s=window.__abyssal.getGame().scene;const e=s.makeEnemy('qa-mobile-boss','salt_knight',s.player.x,s.player.y,true);s.enemies.push(e);s.activeEnemyId=e.id;s.draw()})
 await page.locator('#v14-stage').waitFor({state:'hidden'})
 assert(await page.locator('[data-touch-action="attack"]').isVisible());assert(await page.locator('[data-touch-action="flee"]').isDisabled())
 const hp=await page.evaluate(()=>window.__abyssal.getState().enemy.hp)
 await page.locator('[data-touch-action="attack"]').tap();assert(await page.evaluate(h=>!window.__abyssal.getState().enemy||window.__abyssal.getState().enemy.hp<h,hp),name+' touch attack')
 await page.screenshot({path:'browser-device-'+name+'-combat.png',fullPage:true})
 assert.equal(errors.length,0,name+' '+errors.join('\n'));console.log(name,JSON.stringify(dims))
 await context.close()
 }finally{await browser.close()}
}})().catch(e=>{console.error(e);process.exit(1)})

const VERSION='abyssal-descent-2.3.0-r18-art6'
const CORE=["./","./index.html","./bootstrap.js?v=2.3.0-r18","./main.js?v=2.3.0-r18","./controller.js?v=2.3.0-r18","./expedition-view.js?v=2.3.0-r18","./v12.js?v=2.3.0-r18","./v13.js?v=2.3.0-r18","./v14.js?v=2.3.0-r18","./v23-c64.js?v=2.3.0-r18","./pixel-art.js?v=2.3.0-r18","./assets/gothic-title.svg?v=2.3.0-r18","./v13-meta.js?v=2.3.0-r18","./phaser-lite.js?v=2.3.0-r18","./game/DungeonScene.js?v=2.3.0-r18","./game/audio.js?v=2.3.0-r18","./game/content.js?v=2.3.0-r18","./game/generator.js?v=2.3.0-r18","./game/types.js?v=2.3.0-r18","./i18n.js?v=2.3.0-r18","./meta.js?v=2.3.0-r18","./i18n/ui.js?v=2.3.0-r18","./i18n/actors.js?v=2.3.0-r18","./i18n/items.js?v=2.3.0-r18","./i18n/world.js?v=2.3.0-r18","./i18n/fixed-a.js?v=2.3.0-r18","./i18n/fixed-b.js?v=2.3.0-r18","./styles.css?v=2.3.0-r18","./v12.css?v=2.3.0-r18","./v13.css?v=2.3.0-r18","./v14.css?v=2.3.0-r18","./v23.css?v=2.3.0-r18","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png"]
const SCOPE=self.registration.scope
const CORE_URLS=new Set(CORE.map(p=>new URL(p,SCOPE).href))
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(VERSION)
 await cache.addAll(CORE.map(p=>new Request(new URL(p,SCOPE),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith('abyssal-descent-')&&k!==VERSION).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url)
 if(url.origin!==new URL(SCOPE).origin||!url.href.startsWith(SCOPE))return
 const navigation=e.request.mode==='navigate'
 if(!navigation&&!CORE_URLS.has(url.href))return
 e.respondWith((async()=>{
  const cache=await caches.open(VERSION)
  try{
   const res=await fetch(e.request,{cache:'no-cache'})
   if(res.ok){
    if(CORE_URLS.has(url.href))await cache.put(e.request,res.clone()).catch(()=>{})
    return res
   }
   const cached=await cache.match(e.request)
   if(cached)return cached
   if(navigation){const shell=await cache.match(new URL('./index.html',SCOPE).href);if(shell)return shell}
   return res
  }catch(error){
   const cached=await cache.match(e.request)
   if(cached)return cached
   if(navigation){const shell=await cache.match(new URL('./index.html',SCOPE).href);if(shell)return shell}
   return new Response('Abyssal Descent resource unavailable offline',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})
  }
 })())
})

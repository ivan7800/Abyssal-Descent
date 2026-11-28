const RELEASE='2.3.0-r18'
const RELEASE_KEY='abyssal-descent-release-session-art6'
const RECOVERY_KEY='abyssal-descent-recovery-'+RELEASE
const SCOPE=new URL('./',import.meta.url).href
async function resetOwnWorker(){
 if(!('serviceWorker' in navigator))return
 const registrations=await navigator.serviceWorker.getRegistrations()
 await Promise.all(registrations.filter(r=>r.scope===SCOPE).map(r=>r.unregister()))
 if('caches' in window){
  const keys=await caches.keys()
  await Promise.all(keys.filter(k=>k.startsWith('abyssal-descent-')).map(k=>caches.delete(k)))
 }
}
async function clearStaleWorker(){
 if(!('serviceWorker' in navigator)||!navigator.serviceWorker.controller||navigator.onLine===false)return false
 try{
  if(sessionStorage.getItem(RELEASE_KEY)===RELEASE)return false
  sessionStorage.setItem(RELEASE_KEY,RELEASE)
  await resetOwnWorker();location.reload();return true
 }catch{return false}
}
function fatal(error){
 const root=document.getElementById('root')||document.body
 const section=document.createElement('section');section.className='boot-error'
 const title=document.createElement('h1');title.textContent='Runtime bootstrap error'
 const message=document.createElement('p');message.textContent='No se pudo cargar el juego. Comprueba la conexión y vuelve a intentarlo. Tus partidas no se han borrado.'
 const code=document.createElement('code');code.textContent=String(error?.stack||error?.message||error)
 const retry=document.createElement('button');retry.textContent='Reparar caché y reiniciar / Repair cache and reload'
 retry.addEventListener('click',async()=>{retry.disabled=true;try{await resetOwnWorker()}catch{}location.reload()})
 section.append(title,message,code,retry);root.replaceChildren(section)
}
async function recover(error){
 console.error('[Abyssal bootstrap]',error)
 try{
  if(navigator.onLine!==false&&/module|import|fetch|export/i.test(String(error?.message||error))&&!sessionStorage.getItem(RECOVERY_KEY)){
   sessionStorage.setItem(RECOVERY_KEY,'1');await resetOwnWorker();location.reload();return
  }
 }catch{}
 fatal(error)
}
try{
 if(!(await clearStaleWorker())){
  const core=await import('./game/generator.js?v=2.3.0-r18')
  if(typeof core.architecturePlan!=='function'||typeof core.architectureAction!=='function')throw new Error('Incompatible generator module: missing architectural exports')
  await import('./main.js?v=2.3.0-r18');if(!window.__abyssal)throw new Error('Core runtime did not initialize')
  await import('./v12.js?v=2.3.0-r18');if(!window.__abyssalV12)throw new Error('PWA/Codex layer did not initialize')
  await import('./v13.js?v=2.3.0-r18');if(!window.__abyssalV13)throw new Error('Daily/Options layer did not initialize')
  await import('./v14.js?v=2.3.0-r18');if(!window.__abyssalV14)throw new Error('Presentation layer did not initialize')
  await import('./v23-c64.js?v=2.3.0-r18');if(!window.__abyssalV23)throw new Error('C64 renderer did not initialize')
  window.__abyssalRelease=RELEASE
  try{sessionStorage.removeItem(RECOVERY_KEY);sessionStorage.setItem(RELEASE_KEY,RELEASE)}catch{}
  if('serviceWorker' in navigator&&navigator.onLine!==false)navigator.serviceWorker.register('./sw.js?v=2.3.0-r18',{updateViaCache:'none'}).catch(e=>console.warn('[Abyssal offline]',e))
 }
}catch(error){await recover(error)}

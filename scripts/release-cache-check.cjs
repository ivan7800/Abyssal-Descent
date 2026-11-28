const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'..'),release='2.3.0-r11'
for(const dir of ['docs','dist']){
 const base=path.join(root,dir),read=p=>fs.readFileSync(path.join(base,p),'utf8')
 const html=read('index.html'),boot=read('bootstrap.js'),sw=read('sw.js')
 assert(html.includes('bootstrap.js?v='+release))
 assert(boot.includes('generator.js?v='+release))
 assert(boot.includes('architecturePlan')&&boot.includes('architectureAction'))
 assert(!boot.includes('localStorage.clear'))
 const core=JSON.parse(sw.match(/^const CORE=(.*)$/m)[1])
 for(const resource of core){
  const file=resource.split('?')[0]
  assert(fs.existsSync(path.join(base,file)),dir+' missing '+resource)
  if(!file.endsWith('.js'))continue
  for(const m of read(file).matchAll(/(?:\bfrom\s*|\bimport\(\s*)['"](\.\.?\/[^'"]+\.js(?:\?v=[^'"]+)?)['"]/g)){
   const [target,q]=m[1].split('?')
   assert.equal(q,'v='+release,dir+' stale import '+m[1])
   const resolved=path.posix.normalize(path.posix.join(path.posix.dirname(file),target))
   assert(core.includes('./'+resolved+'?'+q),dir+' uncached import '+m[1])
  }
 }
 assert(sw.includes("k.startsWith('abyssal-descent-')"))
 assert(!sw.includes("r||caches.match('./index.html')"))
}
console.log('Versioned browser module graph and offline manifest: OK')

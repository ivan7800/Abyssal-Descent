// Standard Gamepad API: edge-triggered actions, no hidden repeat or gameplay while a dialog is open.
export function padIntent(pad,previous,combat,menu){
 const down=i=>!!pad.buttons?.[i]?.pressed,old=i=>!!previous?.buttons?.[i],axis=i=>Number(pad.axes?.[i])||0
 const directions=[down(12)||axis(1)<-.65,down(13)||axis(1)>.65,down(14)||axis(0)<-.65,down(15)||axis(0)>.65]
 const buttons=Array.from({length:17},(_,i)=>down(i))
 const edge=i=>buttons[i]&&!old(i)
 const dir=directions.findIndex((x,i)=>x&&!previous?.directions?.[i])
 let action=null
 if(edge(9))action='toggle-menu';else if(menu){if(edge(1))action='close';else if(edge(0))action='confirm';else if(dir>=0)action=['prev','next','prev','next'][dir]}
 else if(edge(5))action='map'
 else if(combat){if(edge(0))action='attack';else if(edge(1))action='flee';else if(edge(2))action='focus';else if(edge(3))action='ability';else if(edge(4))action='guard'}
 else if(edge(0))action='interact';else if(edge(1))action='back';else if(dir>=0)action=['forward','back','left','right'][dir]
 return {action,state:{buttons,directions}}
}
export function installController(api,win=window,doc=document){
 let previous=null,connected=-1,focusIndex=0,frame,navigation=false
 const visible=e=>!e.disabled&&e.getClientRects().length>0&&!e.closest('[hidden]')
 const scope=()=>doc.querySelector('dialog[open]')||doc.querySelector('.v13-modal,.codex-modal')||null
 const menuButtons=modal=>Array.from((modal||doc.querySelector('.v14-home:not([hidden])')||doc).querySelectorAll('button')).filter(visible)
 function menuAction(action,modal){
  if(action==='close'){if(modal?.tagName==='DIALOG')modal.close();else if(modal)modal.querySelector('[data-v13="close"],[data-v12="close-codex"]')?.click();else if(api.getGame()?.scene?.mode==='title')doc.querySelector('#v14-back')?.click();else{navigation=false;doc.activeElement?.blur?.()}return}
  const buttons=menuButtons(modal);if(!buttons.length)return
  const current=buttons.indexOf(doc.activeElement);if(current>=0)focusIndex=current;else focusIndex=Math.min(focusIndex,buttons.length-1)
  if(action==='prev'||action==='next'){focusIndex=(focusIndex+(action==='prev'?-1:1)+buttons.length)%buttons.length;buttons[focusIndex].focus()}
  if(action==='confirm'){buttons[focusIndex].click()}
 }
 function tick(){
  frame=win.requestAnimationFrame(tick)
  let pads;try{pads=Array.from(win.navigator.getGamepads?.()||[])}catch{return}const pad=pads.find(p=>p?.connected&&p.mapping==='standard')
  if(!pad){previous=null;connected=-1;navigation=false;return}
  const s=api.getGame()?.scene;if(!s)return;const modal=scope(),menu=!!modal||s.mode!=='playing'||s.hp<=0||navigation
  const next=padIntent(pad,previous,!!s.activeEnemy?.(),menu)
  if(connected!==pad.index||doc.hidden||doc.querySelector('#v14-stage:not([hidden])')){previous=next.state;connected=pad.index;return}
  previous=next.state
  if(!next.action)return
  if(next.action==='toggle-menu'){if(!modal&&s.mode==='playing'&&s.hp>0){navigation=!navigation;focusIndex=0;if(navigation)menuButtons(null)[0]?.focus();else doc.activeElement?.blur?.()}return}
  if(menu)menuAction(next.action,modal)
  else if(next.action==='map')api.openMap()
  else api.send(next.action)
 }
 frame=win.requestAnimationFrame(tick)
 return ()=>win.cancelAnimationFrame(frame)
}

import {scenes,type Scene,type Reply,type Event} from './strategies.ts'
import {start,move,record,type State} from './controller.ts'
import {fallback} from './reply.ts'
import {danger} from './safety.ts'

declare function stage(name:string):void
declare function esc(text:string):string
const panel=document.querySelector<HTMLElement>('#flowPanel')!
let state:State|undefined, reply:Reply|undefined, pending:AbortController|undefined
let draft='', mode=''
const button=(id:string,label:string,style='scene-option')=>
  '<button type="button" class="'+style+'" data-id="'+id+'">'+esc(label)+'</button>'
function reset(){
  pending?.abort()
  pending=state=reply=undefined
  draft=mode=''
}
function update(s:State,r:Reply){
  state=s;reply=r;pending=undefined
  if(r.action_payload?.tomorrow_note)draft=r.action_payload.tomorrow_note
  if(['close','safety_escalation'].includes(s.stage))draft=''
  render()
}
async function run(s:State){
  pending?.abort()
  if(['action','phone_transition','quiet_companionship','close','safety_escalation'].includes(s.stage)){
    update(s,fallback(s));return
  }
  const controller=new AbortController()
  pending=controller;state=s;reply=undefined
  render()
  let r=fallback(s)
  mode='本地演示'
  const timer=setTimeout(()=>controller.abort(),18000)
  try{
    const res=await fetch('/api/dialogue',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(s),signal:controller.signal})
    if(!res.ok)throw Error()
    const data=await res.json()
    if(controller!==pending)return
    if(data.risk){void run({...start(s.scene),stage:'safety_escalation'});return}
    if(data.reply?.response&&Array.isArray(data.reply.options)){
      r=data.reply
      mode=data.mode==='live'?data.provider+' 回应':data.mode==='mock'?'本地演示':'离线回应'
    }
  }catch{mode='离线回应'}finally{clearTimeout(timer)}
  if(controller!==pending)return
  update(record(s,r),r)
}
function dispatch(event:Event){
  if(!state)return
  const next=move(state,event)
  if(next!==state)void run(next)
}
export function render(){
  const s=state,r=reply
  let html=''
  const end=button('end','结束今天','plain')
  const quiet=button('quiet','安静一会儿','plain')
  const back=button('back','换个话题','plain')
  const form=(note=false)=>'<form id="nightForm"><textarea maxlength="'+(note?180:600)+'" class="flow-textarea" rows="'+(note?3:2)+'" aria-label="'+(note?'明日便签':'想说的话')+'" placeholder="想说什么都可以…">'+(note?esc(draft):'')+'</textarea><button class="'+(note?'primary':'mini')+'">'+(note?'确认便签，结束今天':'发送')+'</button></form>'
  if(!s){
    html='<h2>今晚，想从哪儿说起？</h2><div class="scene-options">'+Object.entries(scenes).map(([id,v])=>button(id,v.label)).join('')+'</div>'+button('home','返回今晚','plain')
  }else{
    const risk=s.stage==='safety_escalation'
    const closed=s.stage==='close'
    html='<div class="flow-tag">'+(risk?'先照顾眼前的安全':closed?'今天就到这里':s.stage==='quiet_companionship'?'安静一会儿':scenes[s.scene].label)+'</div>'
    if(!risk&&!closed&&s.input&&!s.choice&&s.stage!=='quiet_companionship')html+='<div class="night-user">'+esc(s.input)+'</div>'
    html+='<div class="night-message" role="'+(risk?'alert':'status')+'">'+esc(r?.response||'正在听…')+'</div>'
    if(risk)html+=button('home','退出','secondary')
    else if(closed){
      if(s.note)html+='<div class="guidance-copy"><strong>明日便签</strong><br>'+esc(s.note)+'</div>'
      html+=button('plant','去种一朵花','secondary')+button('home','返回今晚','plain')
    }else{
      if(r?.question)html+='<h3>'+esc(r.question)+'</h3>'
      if(r?.options.length)html+='<div class="scene-options">'+r.options.map(o=>button(o.id,o.label)).join('')+'</div>'
      const silent=s.stage==='quiet_companionship'
      const off=s.stage==='phone_transition'||(s.stage==='action'&&s.scene==='scrolling')
      if(off&&s.stage==='phone_transition')html+='<p>准备好时，把手机放到充电的地方。</p>'
      if(r&&!silent&&!off){
        if(s.stage==='action')html+='<label class="field">明日便签 · 可改写或补充</label>'+form(true)
        else html+=form()+'<small class="tiny">'+mode+'</small>'
      }
      html+='<div class="night-controls">'+(!silent&&!off&&!r?.options.some(o=>o.id==='quiet')?quiet:'')+end+(!off?back:'')+'</div>'
    }
  }
  panel.innerHTML='<div class="night">'+html+'</div>'
  panel.querySelectorAll<HTMLButtonElement>('[data-id]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.id!
    if(Object.hasOwn(scenes,id)){void run(start(id as Scene));return}
    if(['home','back','plant'].includes(id)){reset();stage(id==='plant'?'ready':id==='back'?'scenes':'home');return}
    dispatch({choice:id})
  })
  const f=panel.querySelector('form')
  if(f)f.onsubmit=e=>{
    e.preventDefault()
    const text=f.querySelector('textarea')!.value.trim()
    if(!text)return
    if(danger(text)&&s){void run({...start(s.scene),stage:'safety_escalation'});return}
    dispatch({text})
  }
}
export const ids=Object.keys(scenes)


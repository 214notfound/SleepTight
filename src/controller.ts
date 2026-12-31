import {scenes,type Scene,type Stage,type Event,type Reply,type Turn} from './strategies.ts'
import {danger} from './safety.ts'

export const branches = ['many','fear','avoid','enjoy','tired','auto'] as const
export type Branch = typeof branches[number]
export type State = {
  scene:Scene, stage:Stage, branch?:Branch, count:number, history:Turn[], input:string,
  choice?:string, note?:string
}
export const start=(scene:Scene):State=>({scene,stage:'reflect',count:0,history:[],input:''})
export const normalize=(s:string)=>s.replace(/[\s\p{P}]/gu,'')
export function infer(scene:Scene,t:string):Branch|undefined{
  if(scene==='tomorrow_anxiety'){
    if(/做不好|考不好|失败|怕|担心|不及格|考砸/.test(t))return 'fear'
    if(/一堆|太多|好多|怎么开始|从哪/.test(t))return 'many'
    if(/不想面对|逃避/.test(t))return 'avoid'
  }
  if(scene==='scrolling'){
    if(/累|困|疲惫/.test(t))return 'tired'
    if(/不知道|无意识|机械|没意思/.test(t))return 'auto'
    if(/想继续|还想|想再|好看|好玩/.test(t))return 'enjoy'
  }
}
export function options(s:State):Record<string,string>{
  switch(s.stage){
    case 'clarify':if(s.input&&!s.choice)return s.scene==='scrolling'?{stop:'现在放下手机',last:'再看完这一条'}:{avoid:'想留到明天再处理',many:'帮我找个开头'}
    case 'reflect':case 'offer_support':return scenes[s.scene].choices
    case 'bridge':return s.scene==='scrolling'?
      s.branch==='enjoy'?{save:'先收藏，明天接着看',last:'看完这一条就停',stop:'现在放下手机'}:
      {stop:'现在把手机放去充电',last:'看完这一条就停'}:
      {edit:'留一张明日便签',park:'明天再想吧'}
    case 'check_in':return {talk:'还想再说一会儿',better:'好多了，想休息',done:'还难受，先聊到这儿'}
    case 'phone_transition':return {ready:'我准备好了'}
    case 'quiet_companionship':return {resume:'我想继续'}
    default:return {}
  }
}
export function move(s:State,event:Event):State{
  const id='choice' in event?event.choice:undefined
  const input='text' in event?event.text.trim():options(s)[event.choice]||''
  const t=normalize(input)
  const next=(stage:Stage,extra:Partial<State>={}):State=>({...s,stage,input,choice:id,...extra})
  if(danger(input))return {...start(s.scene),stage:'safety_escalation'}
  if(s.stage==='safety_escalation'||s.stage==='close')return s
  if(id==='end'||id==='done'||id==='better'||id==='park')return next('close',{history:[],input:''})
  if(id==='quiet')return next('quiet_companionship')
  if(id&&!Object.hasOwn(options(s),id))return s
  if(!id){
    if(!t)return s
    if(s.stage==='action'&&s.scene==='tomorrow_anxiety')return next('close',{note:input,history:[],input:''})
    if(/不想再想|不想继续了|不用再说|别再问|先不说了|我想结束|我想睡觉了|不想(?:再|继续)?(?:聊|谈|讨论)|别问|不聊了|准备睡|我要睡|想睡了|够了$|到这里|到这儿|结束今天|自己待一会|明天再(?:处理|说|想)|知道接下来该怎么办|晚安$/.test(t)||
      (/好多了|好些了/.test(t)&&!/还想|想继续/.test(t)))return next('close',{history:[],input:''})
    if(/不想(?:再)?(?:说|分析)|想静静|安静一会/.test(t))return next('quiet_companionship')
  }
  if(id==='resume')return next(s.scene==='low_mood'||s.count>0?'emotional_listening':s.branch?'bridge':'clarify',{count:0})
  if(id==='edit')return next('action')
  if(id==='ready')return next('action')
  if(id==='last'||id==='stop'||id==='save')return next('phone_transition')

  const listening=/只想(说|聊|吐槽)|听我说|先听|别给建议|不要建议|不想(听建议|想办法|做计划|写便签)|不用帮我/.test(t)
  if(s.scene==='low_mood'||listening||(s.stage==='emotional_listening'&&!/怎么办|帮我|有建议|想试试|想写|怎么停/.test(t))){
    if(id==='talk')return next('emotional_listening',{count:0})
    const count=s.stage==='check_in'?1:s.count+1
    const repeat=s.count>0&&normalize(s.history.at(-1)?.user||'')===t
    return next(count>=3||repeat?'check_in':'emotional_listening',{count})
  }
  const accepted=s.stage==='clarify'&&s.input&&/^(好|好的|可以|嗯|想|行|好啊)$/.test(t)
  const branch=(accepted?(s.scene==='scrolling'?'auto':'avoid'):id as Branch|undefined)??infer(s.scene,t)??s.branch
  return next(branch?'bridge':'clarify',{branch})
}
export function record(s:State,r:Reply):State{
  const stage=s.stage==='reflect'?(s.scene==='low_mood'?'offer_support':'clarify'):s.stage
  return {...s,stage,history:[...s.history,{user:s.input,assistant:[r.response,r.question].filter(Boolean).join(" ")}].slice(-6)}
}


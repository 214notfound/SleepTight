export const scenes = {
  tomorrow_anxiety: {
    label: '一想到明天，就不想面对',
    strategy: '用反映式倾听接住压力。事情多时只找一个开始动作，担心表现时允许粗稿，回避时留到明天。只在用户愿意时用“明天…时，先…”写一步。禁止日程、清单或保证结果。',
    choices: {many:'事情太多，不知道从哪开始', fear:'我怕自己做不好', avoid:'知道要做什么，还是不想面对'},
    actions: ['capture_first_step','park_for_tomorrow','emotional_comfort','close_conversation']
  },
  scrolling: {
    label:'手机刷得停不下来',
    strategy:'尊重娱乐。分清享受、疲惫和惯性，先反映矛盾，再邀请用户选一个自然停点。禁止成瘾标签、催促或扩展话题。',
    choices:{enjoy:'还想再玩一会儿', tired:'已经困了，手还停不下', auto:'也不知道自己在刷什么'},
    actions:['save_for_tomorrow','natural_stop','phone_transition','emotional_comfort','close_conversation']
  },
  low_mood:{
    label:'心情不好，不想结束今天',
    strategy:'接纳委屈、失落或说不清的感受。用用户讲过的细节回应，不分析动机，不做建议，不推洗漱或睡眠。状态确认时允许继续、停下或沉默。',
    choices:{talk:'想说说今天发生的事', quiet:'不想分析，想安静一会儿'},
    actions:['listen','quiet_companionship','emotional_comfort','park_for_tomorrow','close_conversation']
  }
} as const
export type Scene = keyof typeof scenes
export type Stage = 'scene_select'|'reflect'|'clarify'|'offer_support'|'bridge'|'action'|'phone_transition'|'emotional_listening'|'quiet_companionship'|'check_in'|'close'|'safety_escalation'
export type Action = typeof scenes[Scene]['actions'][number]
export type Reply = {
  response:string
  question:string|null
  options:{id:string,label:string}[]
  action_type:Action|null
  action_payload:{title?:string,description?:string,tomorrow_note?:string}|null
}
export type Event = {choice:string}|{text:string}
export type Turn = {user:string,assistant:string}


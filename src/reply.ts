import {options,type State} from './controller.ts'
import type {Reply} from './strategies.ts'
import {emergency} from './safety.ts'

const openingQuestions = {
  tomorrow_anxiety: '一想到明天，你现在是什么感觉？',
  scrolling: '想到要放下手机，你这会儿是什么感觉？',
  low_mood: '你现在是什么心情？'
}
export function fallback(s:State):Reply{
  const t=s.input
  const r:Reply={response:'',question:null,options:Object.entries(options(s)).map(([id,label])=>({id,label})),action_type:null,action_payload:null}
  if(s.stage==='reflect'){
    r.response='可以慢慢说。'
    r.question=openingQuestions[s.scene]
    return r
  }
  switch(s.stage){
    case 'safety_escalation':r.response=emergency;return r
    case 'close':r.response='今天就到这里。还有些事没想明白，也可以先歇一歇。';r.action_type='close_conversation';return r
    case 'quiet_companionship':r.response='那就安静待一会儿。什么都不用说。';r.action_type=s.scene==='low_mood'?'quiet_companionship':'emotional_comfort';return r
    case 'phone_transition':
      r.response=s.choice==='save'?'把想看的那条收藏好，留给明天。':s.choice==='last'?'这一条结束时，让手指停在这里就好。':'现在可以把屏幕扣下了。'
      r.action_type=s.choice==='save'?'save_for_tomorrow':'phone_transition';return r
    case 'action':
      if(s.scene==='scrolling'){r.response='把手机放到充电的地方，起身去洗把脸吧。';r.action_type='phone_transition';return r}
      r.response='只留下你愿意带到明天的那一句。';return r
  }
  r.action_type='emotional_comfort'
  if(s.scene==='tomorrow_anxiety'&&s.stage!=='emotional_listening'&&s.stage!=='check_in'){
    const exam=/考试|考不好|考砸/.test(t+s.history.map(h=>h.user).join(''))
    if(!s.branch){
      r.response='嗯，我们慢慢说。'
      r.question='明天哪件事最让你放不下？'
    }else{
      const avoid=s.branch==='avoid'
      r.response=avoid?'一想到要面对它就累的话，今晚可以先放一放。':s.branch==='many'?'事情一多，光是想从哪儿开始就挺累的。':exam?'担心明天考不好。这样的事搁在心里，确实很难放松。':'怕自己做不好，光想着这件事就会紧张吧。'
      r.action_type=avoid?'park_for_tomorrow':'capture_first_step'
      r.action_payload={title:exam?'明天的考试':'明天的事',tomorrow_note:avoid?'明天有余力时，再决定从哪里开始。':exam?'明天拿起笔记时，先看一道熟悉的例题。':s.branch==='many'?'明天坐下时，先在纸上写下一件最想处理的事。':'明天打开文档时，先写一句不用修改的草稿。'}
    }
  }else if(s.scene==='scrolling'&&s.stage!=='emotional_listening'&&s.stage!=='check_in'){
    if(!s.branch){
      r.response='可以先看看自己现在想要什么。'
      r.question='你还想再玩一会儿，还是其实已经有点累了？'
    }else{
      r.response=s.branch==='enjoy'?'难得有一会儿能玩得开心，当然会舍不得停。':s.branch==='tired'?'眼睛都困了，手还想再划一下。要是想停，趁这一条看完，把手机搁去充电就行。':'刷了这么久，回想起来却说不上看了什么。可以先让这一条播完，看看还想不想往下滑。'
      r.action_type='natural_stop'
    }
  }else{
    r.response=/只想|别给建议|听我说|先听/.test(t)?'好，先不想办法。你接着说。':/委屈/.test(t)?'受了委屈，到了晚上还得自己消化，挺难熬的。':
      /没人懂|没有人理解|没人理解/.test(t)?'想找个能听懂你的人，却觉得一个也找不到。那一刻很孤单吧。':
      /朋友/.test(t)?'和朋友之间的事，到了晚上还搁在心里，确实不好受。':
      /还有很多|想讲|想说说/.test(t)?'嗯，慢慢说。我在听。':
      !t?'今天过得不太好，就先别急着翻篇。':
      ['不必急着给今天下结论。你可以按自己的节奏讲。','有些感受很难一下说清楚。说到哪儿都可以。','这件事可以先没有答案。'][s.count%3]
    if(s.stage==='emotional_listening'&&s.scene==='low_mood')r.action_type='listen'
    if(s.stage==='check_in'){
      if(s.history.at(-1)?.user===t)r.response='这份感受还在，我们可以停一停，也可以换个方式。'
      r.question='还有话想说吗？'
    }
  }
  return r
}


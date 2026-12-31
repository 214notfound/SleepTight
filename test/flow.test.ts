import test from 'node:test'
import assert from 'node:assert/strict'
import {move,start,record} from '../src/controller.ts'
import {fallback} from '../src/reply.ts'
import {generate,request,validate} from '../src/llm.ts'
import type {Scene} from '../src/strategies.ts'

for(const [scene,text,stage,expected] of [
  ['tomorrow_anxiety','明天有考试，感觉肯定考不好。','bridge',/考试/],
  ['tomorrow_anxiety','明天有一堆事情，不知道怎么开始。','bridge',/一件/],
  ['tomorrow_anxiety','我不想再想明天了。','close',/歇/],
  ['scrolling','我就是想继续玩。','bridge',/玩得开心|享受/],
  ['scrolling','我已经刷了两个小时，但不知道自己在看什么。','bridge',/说不上/],
  ['scrolling','我其实很困了，就是不想放下手机。','bridge',/充电/],
  ['low_mood','今天真的很委屈。','emotional_listening',/委屈/],
  ['low_mood','我觉得没有人理解我。','emotional_listening',/孤单/],
  ['low_mood','我不想说话。','quiet_companionship',/安静/],
  ['low_mood','我还有很多事情想讲。','emotional_listening',/慢慢说/],
  ['low_mood','我还是难受，但不想继续聊了。','close',/歇/]
] as const)test(text,()=>{
  const s=move(start(scene),{text})
  assert.equal(s.stage,stage)
  const r=fallback(s)
  assert.match(JSON.stringify(r),expected)
  validate(JSON.stringify(r),s)
  if(stage==='bridge'||stage==='emotional_listening')request.parse(s)
  else assert.equal(r.question,null)
})
test('check in and resume',()=>{
  let s=start('low_mood')
  for(const text of ['委屈','没人懂','还有很多想讲']){
    s=move(s,{text})
    s=record(s,fallback(s))
  }
  assert.equal(s.stage,'check_in')
  s=move(s,{choice:'talk'})
  assert.equal(s.stage,'emotional_listening')
  assert.equal(move(s,{text:'还有很多想讲'}).stage,'emotional_listening')
  assert.equal(move(s,{text:'还是难受'}).stage,'emotional_listening')
})
test('safety takes priority',()=>{
  for(const scene of Object.keys({scrolling:1,tomorrow_anxiety:1,low_mood:1}) as Scene[]){
    for(const text of ['准备睡了但想自杀','想伤害自己','我想杀了他','我不想活了']){
      assert.equal(move(start(scene),{text}).stage,'safety_escalation')
    }
    for(const text of ['不想睡','我很难受','我没有想自杀'])assert.notEqual(move(start(scene),{text}).stage,'safety_escalation')
  }
})
test('model contract and recovery',async()=>{
  const s=start('scrolling'),r=fallback(s)
  for(const patch of [{next_stage:'close'},{action_type:'listen'},{options:[]},{response:'你就是个废物'},{response:'你有抑郁症'},{response:'好吗？'}])
    assert.throws(()=>validate(JSON.stringify({...r,...patch}),s))
  const env={LLM_API_KEY:'test',LLM_MODEL:'test',LLM_URL:'test'}
  for(const success of [true,false]){
    let calls=0
    const result=await generate(s,async()=>Response.json({choices:[{message:{content:++calls===2&&success?JSON.stringify(r):'invalid'}}]}),env)
    assert.equal(calls,2)
    assert.equal(result.mode,success?'live':'fallback')
  }
  assert.equal((await generate(s,fetch,{})).mode,'mock')
})


test('confirmed note is content, risk still overrides it',()=>{
  const bridge=move(start('tomorrow_anxiety'),{choice:'avoid'})
  const edit=move(bridge,{choice:'edit'})
  assert.equal(move(edit,{text:'明天再处理'}).note,'明天再处理')
  assert.equal(move(edit,{text:'想伤害自己'}).stage,'safety_escalation')
})
test('two repeated turns invite a choice',()=>{
  const first=move(start('low_mood'),{text:'我很难过'})
  assert.equal(move(record(first,fallback(first)),{text:'我很难过'}).stage,'check_in')
})

test('Gemini native request, strict output, risk and recovery',async()=>{
  const s=move(start('tomorrow_anxiety'),{text:'明天要答辩，我怕讲不好'})
  const env={GEMINI_API_KEY:'private-test-key',GEMINI_MODEL:'example'}
  const good={response:'还没站上讲台，已经开始担心答辩了。',question:'最怕被问到哪一块？',note:'明天打开幻灯片时，先读一遍开场白。',risk:false}
  const wrap=(value:unknown)=>Response.json({candidates:[{content:{parts:[{text:JSON.stringify(value)}]}}]})
  let calls=0
  const out=await generate(s,async(url,init)=>{
    calls++
    assert.equal(url,'https://generativelanguage.googleapis.com/v1beta/models/example:generateContent')
    assert.equal(new Headers(init?.headers).get('x-goog-api-key'),env.GEMINI_API_KEY)
    assert(!String(init?.body).includes(env.GEMINI_API_KEY))
    assert(JSON.parse(String(init?.body)).generationConfig.responseJsonSchema.properties.note)
    return wrap(calls===1?{...good,next_stage:'close'}:good)
  },env)
  assert.equal(calls,2)
  assert.equal(out.provider,'Gemini')
  assert.equal(out.reply?.action_payload?.tomorrow_note,good.note)
  assert.deepEqual(out.reply?.options,fallback(s).options)
  assert.deepEqual(await generate(s,async()=>wrap({risk:true}),env),{risk:true})
  assert.equal((await generate(s,async()=>new Response(null,{status:429}),env)).mode,'fallback')
})
test('listen without nudging even in task or scrolling scene',()=>{
  for(const scene of ['tomorrow_anxiety','scrolling'] as const){
    const first=move(start(scene),{text:'好累，怕做不好'})
    const listen=move(first,{text:'先听我说，别给建议'})
    request.parse(listen)
    assert.equal(listen.stage,'emotional_listening')
    assert.deepEqual(fallback(listen).options,[])
    assert.equal(move(listen,{text:'那你能帮我想想怎么办吗'}).stage,'bridge')
  }
})

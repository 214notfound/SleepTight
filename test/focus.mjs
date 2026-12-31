import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome',headless:true})
const base=process.argv[2]||'http://127.0.0.1:4173'
async function trial(width){
  const p=await browser.newPage({viewport:{width,height:width===320?640:844},colorScheme:width===320?'dark':'light',reducedMotion:'reduce'})
  p.setDefaultNavigationTimeout(90000)
  p.setDefaultTimeout(10000)
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  const q=s=>p.locator(s)
  const enter=async()=>{await p.click('#desktopApp');await q('#phoneDesktop').waitFor({state:'hidden'})}
  const act=async(...actions)=>{for(const id of actions)await q('[data-do="'+id+'"]:visible').first().click()}
  const step=async s=>q('body[data-step="'+s+'"]').waitFor()
  const shot=async name=>{
    assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
    if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+'-'+width+'.jpg',quality:90})
  }
  // Exercise the optional timer in isolation without enabling it for visitors.
  await p.route('**/app.js',async route=>{
    const response=await route.fetch()
    await route.fulfill({response,body:(await response.text()).replace('const allowFocusBeforeNotes = false','const allowFocusBeforeNotes = true')})
  })
  await p.goto(base+'/app.html')
  await enter()
  await act('scenes','scene:0')
  await step('workChoice')
  await shot('choice')
  await act('writeTomorrow')
  await step('work')
  await act('back','focus')
  assert.equal(await q('#guide h1').textContent(),'再做多久？')
  assert.equal(await q('#guide input:not(#customMinutes),#guide textarea').count(),0)
  await shot('setup')
  await p.fill('#customMinutes','0')
  assert(await q('[data-do=startFocus]').isDisabled())
  await p.fill('#customMinutes','7')
  await act('startFocus')
  await step('wait')
  const first=await q('#remaining').innerText()
  assert.match(first,/0[67] : \d\d/)
  await shot('timer')
  if(width===390){
    await p.waitForFunction(value=>document.getElementById('remaining').textContent!==value,first)
    const deadline=await p.evaluate(()=>window.SleepTightFlow.getState().until)
    await p.reload()
    await enter()
    assert.equal(await p.evaluate(()=>window.SleepTightFlow.getState().until),deadline)
  }
  await act('stopNow')
  await step('asleep')
  await act('exit','wake','restart','scenes','scene:0','focus','minutes:5')
  await act('startFocus')
  assert.match(await q('#remaining').innerText(),/0[45] : \d\d/)
  // Exercise normal expiry without waiting five real minutes.
  await p.evaluate(()=>{const real=Date.now;Date.now=()=>real()+301000})
  await step('focusDone')
  await shot('done')
  await act('saveRest')
  assert.equal(await q('#writing').inputValue(),'')
  await p.fill('#writing','回复邮件')
  await act('parseTasks','light','sleep','exit','wake')
  assert.deepEqual(await q('.memoRow span').allTextContents(),['回复邮件'])
  await act('restart','reset','scenes','scene:0','focus')
  await p.fill('#customMinutes','60')
  await act('startFocus')
  assert.equal(await p.evaluate(()=>window.SleepTightFlow.getState().until),23*60)
  await act('fast')
  await step('focusDone')
  assert.match(await q('#guide h1').innerText(),/到睡觉时间/)
  await act('sleep')
  await step('asleep')
  await act('exit','wake','restart','demo','target','scenes','scene:0')
  await step('stop')
  assert.equal(await q('[data-do=focus]').count(),0)
  assert.deepEqual(errors,[])
  console.log(width,'focus OK')
  await p.close()
}
try{
  for(const width of [390,320,1280])await trial(width)
}finally{await browser.close()}

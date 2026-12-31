import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'

const base=process.argv[2]||'http://127.0.0.1:4173'
const browser=await chromium.launch({channel:'chrome',headless:true})
async function trial(width,items){
  const page=await browser.newPage({viewport:{width,height:844},colorScheme:width===320?'dark':'light',reducedMotion:'reduce'})
  page.setDefaultTimeout(12000)
  page.setDefaultNavigationTimeout(90000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error' && /Content Security Policy/i.test(m.text()))errors.push(m.text())})
  await page.goto(base+'/')
  const frame=page.frameLocator('iframe')
  const q=selector=>frame.locator(selector)
  const enter=async()=>{
    await q('#desktopApp').click()
    await q('#phoneDesktop').waitFor({state:'hidden'})
  }
  const act=async(...actions)=>{
    for(const a of actions)await q('[data-do="'+a+'"]:visible').first().click()
  }
  if(width>700)await page.click('#switch')
  await enter()
  await act('scenes','scene:0')
  assert.equal(await q('#guide h1').textContent(),'未竟之事，化成星星，暂时挂起')
  await q('.nav[data-page=garden]').click()
  assert.equal(await q('.skyTag').count(),0)
  await q('.nav[data-page=tonight]').click()
  if(items===null){
    await act('taskSample')
    assert.equal(await q('.starNote').count(),3)
    await q('.starNote').first().click()
    await q('#extra').fill('改方案')
    await act('keep:0')
    await q('.starNote').nth(1).click()
    await act('remove:1','addNote')
    await q('#extra').fill('回邮件')
    await act('keep:-1')
    items=['改方案',await q('.starNote span').nth(1).textContent(),'回邮件']
    await page.reload()
    await enter()
    assert.deepEqual(await q('.starNote span').allTextContents(),items)
  }else if(items.length){
    await q('#writing').fill(items.join('、'))
    await act('parseTasks')
  }
  if(items.length){
    assert.deepEqual(await q('.starNote span').allTextContents(),items)
    assert.equal(await q('#guide [data-do=sleep]').innerText(),'🌙安心入睡')
  }
  await act('sleep','exit','wake')
  const morning=()=>q('.bloom .memoRow span').allTextContents()
  assert.deepEqual(await morning(),items)
  for(const row of await q('.bloom .memoRow').all()){
    const {x,width:w}=await row.boundingBox(), a=await row.locator('svg').boundingBox(), b=await row.locator('span').boundingBox()
    assert.ok(Math.abs(a.x+b.x+b.width-2*x-w)<2,'morning centering')
  }
  await act('garden')
  const labels=()=>q('.skyText').allTextContents()
  assert.deepEqual(await labels(),items)
  assert.ok(await q('#gardenTasks').evaluate(el=>el.scrollWidth<=el.clientWidth+1))
  if(items.length){
    const i=Math.floor(items.length/2),remaining=items.filter((_,j)=>i!==j)
    await q('.skyCheck').nth(i).click()
    assert.deepEqual(await labels(),remaining)
    await q('#toast button').click()
    assert.deepEqual(await labels(),items)
    await q('.skyText').nth(i).click()
    assert.equal(await q('dialog .sheet').innerText(),items[i])
    await q('dialog .btn').click()
    await page.reload()
    await enter()
    assert.deepEqual(await morning(),items)
    await act('garden')
    assert.deepEqual(await labels(),remaining)
    while(await q('.skyCheck').count())await q('.skyCheck').first().click()
    assert.ok(await q('#gardenTasks').isHidden())
  }
  assert.deepEqual(errors,[])
  console.log(width,items.length,'stars OK')
  await page.close()
}
try{
  await trial(390,null)
  await trial(320,['确认火车票','完成一件需要点开才能看清全部内容的事项','回邮件','约体检','改方案','交房租','修车','看书'])
  await trial(375,[])
  await trial(1280,['回邮件','取快递','改方案'])
}finally{await browser.close()}

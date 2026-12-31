
// All times belong to the same simulated night. Anchor at noon, so midnight never resets the stop.
const B=edition==='B', defaults={start:'23:00',end:'23:30',lead:15,sop:B?['洗澡','护肤','放下手机']:['洗澡','刷牙','护肤','把手机放到一边']};
const fresh=()=>({stage:'home',notes:[],pending:[],completedNotes:[],steps:[],trail:[],origin:Date.now(),offset:0,stopped:false,scene:'',draft:'',feedback:'',idx:0});
const N=state.night??=fresh(), G=state.goal??=structuredClone(defaults);
N.pending??=[];
N.completedNotes??=[];
if(N.stage==='block')N.stage='work';
N.trail=N.trail.filter(v=>!['block','prepare'].includes(v));
if(N.stage==='prepare')N.stage='scenes';
// Set to true to restore the optional focus timer before task capture.
const allowFocusBeforeNotes = false;
if (!allowFocusBeforeNotes) {
  const focusStages = ['workChoice','focus','wait','focusDone'];
  N.trail = N.trail.filter(step => !focusStages.includes(step));
  if (focusStages.includes(N.stage)) {
    N.stage = N.stopped ? 'stop' : 'work';
    N.trail = ['home','scenes'];
    N.until = null;
  }
}
// Migrate only untouched defaults. Never change a routine already in progress.
if(B&&!state.shortRoutine){
 for(const goal of [G,state.nextGoal]){
  if(JSON.stringify(goal?.sop)===JSON.stringify(['洗澡','刷牙','护肤','把手机放到一边']))goal.sop=defaults.sop.slice()
 }
 state.shortRoutine=true; persist()
}
const minutes=t=>{let [h,m]=t.split(':').map(Number);return (h<12?h+24:h)*60+m};
const start=()=>minutes(G.start), end=()=>minutes(G.end), remind=()=>start()-G.lead;
const now=()=>N.frozen??(remind()+N.offset+(Date.now()-N.origin)/60000);
const clock=m=>[Math.floor(m/60)%24,Math.floor(m)%60].map(i=>String(i).padStart(2,'0')).join(':');
const title=B?'星光来信':'月下小径', direct='我困了，直接睡觉', get=id=>document.getElementById(id);
const modalClose=()=>{if($('#modal').open)$('#modal').close()};
const button=(act,label,cls='btn',ic='')=>`<button class="${cls}" data-do="${act}">${ic?glyph(ic):''}${label}</button>`;
const alt=(act,s,ic='')=>button(act,s,'link',ic);
const jump=(act,s)=>button(act,s+glyph('right'),'jump');
const choice=(act,ic,main,sub,prime=false)=>button(act,`<span class="medal">${glyph(ic)}</span><span><strong>${main}</strong><small>${sub}</small></span>${glyph('arrow')}`,'choice'+(prime?' major':''));
const tag=(s,ic='star')=>B&&!['asleep','morning'].includes(N.stage)?'':`<div class="tag">${glyph(ic)}${s}</div>`;
const heading=(h,d='')=>`<h1 tabindex="-1">${h}</h1>${d?`<p class="desc">${d}</p>`:''}`;
const hint=s=>`<p class="caption">${s}</p>`;
const memo=(label,placeholder='',value='',rows=2,id='writing')=>`<div class="texttop"><label for="${id}">${label}</label>${button('mic:'+id,'说一句','link','mic')}</div><textarea rows="${rows}" id="${id}" maxlength="480" class="${B?'notePaper':''}" placeholder="${esc(placeholder)}">${esc(value)}</textarea>`;
const guide=$('#guide');
const noteRows=(edit=false)=>N.notes.map((t,i)=>`<div class="memoRow">${glyph('star')}<span>${esc(t)}</span>${edit?`<button aria-label="编辑第${i+1}条" data-do="edit:${i}">${glyph('pen')}</button><button aria-label="删除第${i+1}条" data-do="remove:${i}">${glyph('close')}</button>`:''}</div>`).join('');
const sleep=()=>button('sleep',direct,'btn','moon');
const artwork=(f='洋甘菊',slot=1,growth=1)=>`<div class="homeFlower">${icon({name:f,slot},'data-growth="'+growth+'"')}</div>`;
$('#prefs').innerHTML=glyph('tune');
let seed=73;
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
for(let i=0;i<118;i++){
 const star=i<88;
 $(star?'#sky':'#shine').insertAdjacentHTML('beforeend',`<i style="left:${rand()*98}%;top:${(star?2:47)+rand()*42}%;--sz:${.9+rand()*(star?1.9:3)}px;animation-delay:-${rand()*6}s"></i>`)
}
if(B)$('#bed').innerHTML=['风铃','洋甘菊','雏菊','铃兰','蓝星花','波斯菊','薰衣草','小苍兰','矢车菊','洋甘菊','蓝星花','雏菊'].map((name,i)=>icon({name,slot:2},`style="--size:${11+rand()*7}vw;--x:${i*9.3-8}%;--angle:${(rand()-.5)*35}deg;animation-delay:-${rand()*6}s"`)).join('');
function backdrop(){
 const morning=N.stage==='morning';
 $('#pocket').innerHTML=glyph('star')+(morning?'昨夜星笺':B?'我的星笺':'留给明天')+' · '+N.notes.length;
 $('#season').textContent=morning?'清晨花园  ·  07:30':N.stage==='asleep'?'晚安  ·  种子已入土':N.notes.length?'一颗星，一件明早再想的事':'晚安花园   /   '+title;
 $('.motto').innerHTML=morning?'早安，<br>花开了。':N.stage==='asleep'?'今晚，<br>到这里就好。':N.notes.length?'明天的事，<br>星星记得。':'我们睡觉，<br>世界开花。';
 const spots=B? (innerWidth<731?[[52,34],[76,22],[36,17],[88,38],[64,12],[9,43],[26,45],[43,49]]:[[14,38],[32,21],[7,25],[34,39],[9,14],[39,31],[27,48],[28,14]]):[[19,31],[52,23],[73,35],[28,46],[82,51],[43,37],[12,58],[64,55]];
 $('#stars').innerHTML=morning||N.stage==='asleep'?'':N.notes.slice(0,8).map((t,i)=>`<button class="saved" aria-label="查看第${i+1}颗星" title="${esc(t)}" data-do="edit:${i}" style="left:${spots[i][0]}%;top:${spots[i][1]}%">${glyph('star')}</button>`).join('')
}
const sceneIds=['unfinished','unproductive','tomorrow_anxiety','low_mood'];
const scenes=['事情没做完，还想继续','今天在瞎忙，过得没有意义','明天的事太难，不想面对','心情不好，不想睡'];
const reasons=[
 ['总有临时的事打断我','我今天到底忙了些什么？','你本来想推进自己的事，时间却被一件件临时的事分走了。','今天被打断了很多次。我依然知道自己想把时间用在哪里。','明天开始忙之前，先留十分钟做我最想做的事。'],
 ['没给自己留一点时间','今天还没有一点时间属于我。','现在去睡，今天就真没剩下属于你的时间了。难怪你舍不得。','我想有一点自己的时间。这个需要值得认真对待。','明天晚饭后，给自己留十五分钟，想怎么过都行。'],
 ['计划太满，怎么都做不完','连计划都没完成，我是不是太差了？','你原本期待自己做得更多，看到还剩这么多，心里有落差。','计划里有些事没做完。我可以调整安排，也可以肯定自己的努力。','明天列计划时，只选一件最重要的事先做。'],
 ['反复修改，花了太多时间','忙了这么久，怎么还不够好？','你在意结果，反复修改却挤掉了其他事的时间。','我在意质量。允许自己先做出一版，也是在认真做事。','明天动手前，先写一句“做到什么程度就可以停”。'],
 ['拖着没开始，心里很自责','我又把一天浪费了。','没能开始已经让你很懊恼了，现在还想靠熬夜补回来。','今天有件事我没开始。能看见自己卡住了，明天就有机会换个开头。','明天坐下后，把那件事的开头做五分钟。'],
 ['我也说不清','心里空落落的，说不上来。','今天和你期待的有些距离。暂时找不到原因也可以。','我注意到了自己的失落。今晚可以先照顾好自己。','明天吃过早饭，想想今天最想留给自己的十分钟。']
];
// Optional, text-only adapter. It cannot change the clock, write notes or trigger navigation.
let turn=0;
async function reflect(){
 const target=$('#reflection'), serial=++turn;
 if(!target || typeof window.SleepTightGuidance!=='function')return;
 try{
 const r=await window.SleepTightGuidance({scene_id:N.scene,context:N.feedback||'',transcript:reasons[N.reason][B?1:0],goal:{start:G.start,end:G.end},allowed:['reflect','affirm','suggest']});
 if(serial!==turn||!target.isConnected||typeof r?.message!=='string'||!r.message.trim()||r.message.length>85)return;
 target.textContent=r.message;
 for(const [key,id] of [['affirmation','affirmation'],['next_step','writing']]){
  const el=get(id);if(el&&!el.matches(':focus')&&el.dataset.untouched==='yes'&&typeof r[key]==='string'&&r[key].trim()&&r[key].length<=80)el.value=r[key]
 }
 }catch{}
}
function personalFocus(){
 const m=N.feedback?.match(/(?:想(?:要)?|没空|没时间|没顾上|打算|本来要|没来得及|没能|原计划|准备)([^。！？，、,;；\n]{2,15})/);
 const focus=m?.[1].split(/但|却|后来|结果|因为|可惜|一直/)[0].trim().replace(/(了|一下)$/,'');
 return focus&&/^(?:去|学|做|读|看|画|写|练|拍|整理|完成|听|散步|晒|运动|休息|跑步|剪|弹|陪|打球|遛|发呆|睡|放松)/.test(focus)?focus:''
}
function nextAction(){
 const f=personalFocus();
 if(!f)return reasons[N.reason][4];
 if(N.reason===1)return '明天晚饭后，留十五分钟给自己。我想'+f+'。';
 return '明天坐下时，先给「'+f+'」留五分钟，做到哪儿都可以。'
}
function routineView(){
 const plan=G.sop.map(t=>'<li>'+esc(t)+'</li>').join('');
 return heading('今晚还是和平时一样吗？')+
  '<section class="ritualBox familiar" aria-label="平时的睡前仪式"><ol>'+plan+'</ol>'+
  button('usual','和平时一样','ritualAction')+'</section>'+
  '<section class="ritualBox different"><h2>今晚有点不同</h2>'+
  '<p>比如，今晚先洗澡，再看两页书，最后放下手机。</p>'+
  button('planVoice','语音说一句','ritualAction','mic')+
  '<div id="voiceStatus" role="status"></div>'+
  '<button class="typeToggle" data-do="typePlan" aria-controls="typedPlan" aria-expanded="false">'+glyph('pen')+'用文字写下安排</button>'+
  '<form id="typedPlan" hidden><textarea id="writing" rows="2" aria-label="今晚的安排" maxlength="480" placeholder="洗澡、看两页书、放下手机">'+esc(N.routine||'')+'</textarea>'+
  '<button class="link" type="submit">确认安排'+glyph('arrow')+'</button></form></section>'
}
// Tomorrow's notes have their own draft, independent of the bedtime checklist.
const sample = '明天先改完方案的最后一页，再给小林回邮件，最后预约周五的体检';
const isCapture = () => ['work', 'stop'].includes(N.stage);
function splitTomorrow(raw) {
  // Keep times, English names and quoted titles intact. Do not remove negatives.
  const protectedParts = [];
  const input = raw.replace(/《[^》]+》|“[^”]+”|「[^」]+」|（[^）]+）|\([^)]*\)|\d+(?:,\d{3})+/g,
    part => '\uE000' + (protectedParts.push(part)-1) + '\uE001');
  const action = '(?:把|给|发|回|写|改|补|约|预订|预约|看|去|整理|准备|完成|检查|联系|处理|确认|买|订|交|提交|做|打|跟进|收拾|取|拿|寄|打印|打扫|更新|安排|剪辑|剪完|拍|录|找|读|付|核对|通知|问|开会|复盘|洗|接|带|还书|休息|提醒|查|办|修|下载|上传|报销|设计|制定|送|和.+?确认)';
  const breaks = new RegExp('(?:再去|再|以及|并且|还有|和|并|还得|还要|还需要|(?<=[一-龥]) +)(?=' + action + ')','g');
  const list = input
    .replace(/第[一二三四五六七八九十1-9](?:件事|项|个)(?:就是|是)[：:]?/g, '，')
    .replace(/^(?:我)?(?:今天|今晚|明天)?(?:我)?(?:还有|还剩|有)?[一二三四五六七八九十两几0-9]+件事(?:情)?(?:还没做完|没做完|要做|没做|要记|要处理)?[：:，,。 ]*/, '')
    .replace(/(?:还有就是|还有一件事是|另外一件事是|还有一个是|以及还要|除此之外还要)/g,'，')
    .replace(/(?:然后再|然后|接下来|接着|而后|之后再|最后再|最后还要|最后要|另外还要|另外还得|除此之外|除此以外)/g,'，')
    .replace(/(?:(?:^|[，、。；\n ])第[一二三四五六七八九十1-9](?:件事|件|项|个(?:就是|是|(?=[：:])))(?:就是|是)?[：:]?|(?:^|[，、。；\n ])\d{1,2}[.、)）](?!\d))/g,'，')
    .replace(breaks,'，')
    .replace(new RegExp('最后(?='+action+')','g'),'，')
    .split(/[，、,。;；\n！？!?]+/)
    .map(part => part.trim().replace(/^(?:嗯+|呃+|对了|我(?=明天|还有|还得|还要|还需要)|明天(?=还有)|最后(?=把|写|给|做|发|改|去|一个是)|另外|还有|接着|然后|再(?=把|写|给|做|发|改|去|看)|我还要|我还得|我还需要|我还想|我要|我得|我需要|我打算|记得|别忘了|记一下|明天的事有|明天需要做的事有|明天要做的事情有|明天要做的事有|明天我还要|明天我要|明天我得|明天我需要|明天还要|明天还得|明天要|明天得|明天需要|明天先|明天再|明天(?=.{2})|先(?=把|写|给|做|发|改|去)|还得|还要|还需要|还剩|再去)+[：:\s]*/,'')
      .replace(/\uE000(\d+)\uE001/g,(all,i)=>protectedParts[i]??all).trim())
    .filter(t=>t&&!/^(?:就这些|就这几件|就这样|就行了|没有了|谢谢|嗯|明天|今天|我|还没做完的事)$/.test(t));
  return [...new Set(list)];
}
function taskEntry() {
  return heading('未竟之事，化成星星，暂时挂起','明天的事情交给明天，今天先安稳入睡。') +
    '<div class="taskBox"><textarea id="writing" rows="3" maxlength="1200" aria-label="留给明天的事" placeholder="比如改方案、回邮件、约体检。">'+esc(N.draft)+'</textarea>' +
    '<div class="taskTools">'+button('taskVoice','说说没做完的事','talk','mic')+
    button('taskSample','试试示例','sample','play')+'</div></div>'+
    '<div id="voiceStatus" role="status"></div>'+
    '<div class="taskHint">'+glyph('star')+'<span>一件事，一颗星。明早醒来，再接着做。</span></div>'+
    '<button class="btn" data-do="parseTasks" '+(!N.draft.trim()?'hidden':'')+'>看看明天的清单'+glyph('arrow')+'</button>'+
    (N.stopped ? '<p class="cutoff">已经到 '+G.start+' 了。事情重要，身体也重要，今晚就先停在这里。</p>' : '');
}
function reviewTasks(raw) {
  const list = splitTomorrow(raw);
  if (!list.length) {
    $('#voiceStatus').textContent='还没听到具体的事，可以再说一次，或直接写下来。';
    return;
  }
  N.draft = raw;
  N.pending = list.map(text => ({text}));
  jumpTo('tasks');
}
function taskReview() {
  return heading('明天就这几件事，对吗？','可以改一改，或删掉不想带到明天的事。')+
    '<div id="taskList">'+editRows(N.pending,true)+'</div>'+
    alt('addTask','再加一件','plus')+
    button('light',N.pending.length ? (N.pending.length===1?'把它变成星星':'把它们变成星星') : '今晚就到这里','btn',N.pending.length?'star':'moon')+
    (N.stopped?'<p class="cutoff">到睡觉时间了。记好这几件事，就先休息吧。</p>':'');
}
function commitTasks() {
  // The review page is the full list, not a delta against earlier nights.
  const list=N.pending.map(item=>item.text.trim()).filter(Boolean);
  if (!list.length && N.pending.length) return false;
  N.notes=[...new Set(list)];
  N.completedNotes=[];
  N.pending=[];
  N.starBatch=N.notes.length>0;
  return true;
}
function nightSky() {
  const n=N.notes.length;
  const coords=N.notes.map((_,i)=>[50+(i-(n-1)/2)*Math.min(22,84/Math.max(1,n-1)),[52,25,57,32,65,42,68,30][i%8]]);
  return '<div class="skyWindow"><div class="constellation" style="min-width:'+(n*41)+'px" aria-label="留给明天的星星"><svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="'+coords.map(xy=>xy.join(',')).join(' ')+'"/></svg>'+
  coords.map(([x,y],i)=>'<button type="button" style="left:'+x+'%;top:'+y+'%;--i:'+i+'" data-do="edit:'+i+'" title="'+esc(N.notes[i])+'" aria-label="第'+(i+1)+'颗星，'+esc(N.notes[i])+'">'+glyph('star')+'</button>').join('')+'</div></div>';
}
function starLanding() {
  return nightSky()+heading(N.notes.length+' 颗星，替你记好了。','明早醒来，这些事会和花一起出现。')+
    '<div class="starNotes">'+N.notes.map((t,i)=>button('edit:'+i,glyph('star')+'<span>'+esc(t)+'</span>'+glyph('pen'),'starNote')).join('')+'</div>'+
    button('sleep','🌙安心入睡')+alt('routine','进入我的睡前仪式','leaf');
}

// Only a simulated wake-up turns the previous night's notes into garden tasks.
// Their completion status stays separate from the original morning list.
function renderGardenTasks() {
  const sky = $('#gardenTasks');
  const tags = N.collected ? N.notes.map((text, i) => {
    if (N.completedNotes[i]) return '';
    const label = esc(text);
    return `<div class="skyTag">
      <i aria-hidden="true">${glyph('star')}</i>
      <button class="skyText" data-do="showTask:${i}" title="${label}">${label}</button>
      <button class="skyCheck" data-do="finishTask:${i}" aria-label="完成${label}" title="标记完成">${glyph('check')}</button>
    </div>`;
  }).join('') : '';
  sky.hidden = !tags;
  sky.innerHTML = tags;
}
function finishGardenTask(i) {
  if (!N.collected || !N.notes[i] || N.completedNotes[i]) return;
  modalClose();
  const done = N.completedNotes;
  done[i] = true;
  persist();
  renderGardenTasks();
  notify('已完成，标签已收起', () => {
    if (N.completedNotes !== done) return;
    done[i] = false;
    persist();
    renderGardenTasks();
  });
}

function editRows(rows,tomorrow=false) {
  return rows.map((s,i)=>
    `<div class="editLine"><span>${i+1}</span><input maxlength="${tomorrow?1200:80}" aria-label="${tomorrow?'明日事项':'准备事项'} ${i+1}" data-row="${i}" value="${esc(s.text)}"><button data-do="${tomorrow?'dropTask':'drop'}:${i}" aria-label="移除第${i+1}项">${glyph('close')}</button></div>`
  ).join('');
}
function current(){
 const steps=N.steps, n=N.idx, r=reasons[N.reason];
 const sceneIntro=B?'哪句话最像此刻的你？':'今天，时间花在哪里了？';
 const edit=editRows(steps);
 switch(N.stage){
 case 'home':return `<div class="homeTitle">${B?'<div class="tag">Good night</div>':artwork('洋甘菊')}${heading(B?'我们睡觉，世界开花。':'今晚，准备好了吗？')}${button('settings','睡眠目标 <b>'+G.start+' – '+G.end+'</b>'+glyph('pen'),'goal','clock')}</div><div class="choices">${choice('scenes','leaf','还不想睡','看看有什么让你放不下',true)}${choice('sleep','moon','呼呼大睡','种下今晚的花，开始休息')}</div>`;
 case 'routine':if(B)return routineView();
 return tag('今晚的准备','leaf')+heading('今晚还是和平时一样吗？')+`<div class="pad">${G.sop.map(esc).join('　→　')}</div>`+button('usual','和平时一样')+memo('今晚有点不同','比如，今天不洗澡了，只刷牙、护肤',N.routine||'')+jump('parse','整理我说的步骤');
 case 'confirm':return tag('确认顺序','note')+heading('今晚就这几件事，对吗？','可以改掉或删去任何一步。')+edit+(steps.length<10?alt('append','再加一步','plus'):'')+button('begin','按这个顺序开始');
 case 'walk':return tag('睡前准备　'+(n+1)+' / '+steps.length,'leaf')+`<div class="nodes">${steps.map((s,i)=>(i?'<i></i>':'')+button('node:'+i,s.done?glyph('check'):B?glyph('star'):i+1,'node '+(i===n?'active':s.done?'complete':''))).join('')}</div>`+heading(esc(steps[n].text),n+1<steps.length?'接下来，'+esc(steps[n+1].text):'这是今晚最后一步。')+button('done','做好了','btn','check')+alt('skip','这一步先跳过')+alt('change','调整准备事项','pen');
 case 'ready':return tag('准备好了','sprout')+heading('今晚就到这里。','剩下的时间，留给休息。')+button('sleep','种下花种，直接睡觉','btn','moon');
 case 'dialogue':return '<div id="flowPanel"></div>';
 case 'scenes':{
  return heading('是什么让你还不想睡？','选最接近的一项就好。')+scenes.map((s,i)=>
   button('scene:'+i,'<span>'+s+'</span>'+glyph('right'),'jump mood')).join('')
 }
 case 'workChoice':
      return heading('这件事，今晚怎么收尾？')+
        choice('focus','clock','我再做一会儿','只做眼前这一件，到点就停')+
        choice('writeTomorrow','star','记下来，明天再做','把没做完的事变成星星');
    case 'focus':return focusSetup();
    case 'focusDone':return focusFinished();
    case 'work':
 case 'stop':return taskEntry();
 case 'tasks':return taskReview();
 case 'wait':return focusCountdown();
    case 'why':return tag('今天在瞎忙','heart')+heading(sceneIntro,B?'挑一句就好，不用解释。':'没做完想做的事，或者没顾上自己，都可以在这里说。')+reasons.map((t,i)=>jump('reason:'+i,t[B?1:0])).join('');
 case 'reframe':
 if(B&&!N.longForm)return tag('给自己的回信','heart')+'<p class="caption">“'+esc(r[1])+'”</p><h1 tabindex="-1" id="reflection">'+r[2]+'</h1><div class="sheet"><small>我想对自己说</small><br>'+esc(r[3])+'</div>'+button('short','选一句留给明早','btn','star')+alt('long','我还想聊聊今天')+alt('landing','今晚就到这里');
 return tag(B?'换一句说给自己听':'回望今天','heart')+`<h1 tabindex="-1" id="reflection">${r[2]}</h1>`+(B?`<div class="sheet">“${r[1]}”</div>`:'')+memo('想想实际发生了什么（可跳过）',N.reason===1?'今天最想留给自己的一刻是…':'原本想做什么，后来发生了什么？',N.feedback)+button('affirm',B?'试着换个说法':'对自己说句公道话')+alt('landing','今晚不想再想了');
 case 'affirm':return tag('对自己说','heart')+heading(B?'这句话，你愿意送给自己吗？':'这样看今天，贴切吗？')+(N.feedback?`<p class="caption">你说 “${esc(N.feedback)}”</p>`:'')+`<p class="desc" id="reflection">${B?'不用勉强自己乐观，改成你认同的话就好。':'一件事没如愿，不用给一整天打分。'}</p><textarea id="affirmation" aria-label="给自己的话" data-untouched="yes" maxlength="200" rows="3">${esc(N.kind||r[3])}</textarea>`+button('suggest','这句可以，看看明天能怎么做')+alt('landing','说到这里就够了')+alt('why','不太对，换个原因');
 case 'suggest':return tag(B?'明早拆开的信':'明天，只试一步','sprout')+heading(B?'想给明天留哪一句？':'有哪一步，你愿意试试？')+`<p id="reflection" class="desc">${N.kind?esc(N.kind):'只留一个自己愿意尝试的小动作。'}</p>`+memo('给明天的小建议，可以改','明天，我想…',N.draft||nextAction(),3).replace('id="writing" maxlength','id="writing" data-untouched="yes" maxlength')+button('save',B?'把信挂到星空':'把这一步存成星星','btn','star')+alt('landing','明天再决定');
 case 'post':return tag('星光来信','star')+heading('点亮它，明早见。')+button('post',glyph('star')+'<span>'+esc(N.draft)+'</span><small>点亮星星</small>','sendstar')+alt('revise','改一改','pen');
 case 'land':if(N.starBatch&&N.notes.length)return starLanding();return tag(N.notes.length?'星星已经亮了':'今晚到这里','star')+heading(N.notes.length?(B?'信封好了，明早见。':'已经替你记下了。'):'今天不必圆满。',N.notes.length?'早上恢复使用时，会和新开的花一起出现。':'今晚不用再给自己安排任何事。')+(N.notes.length?`<div class="sheet">${noteRows()}</div>`+alt('notes','查看或修改星星','pen'):'')+sleep()+alt('routine',B?'进入我的睡前仪式':'我还需要睡前准备')+(N.notes.length?alt('addNote','再留一件事','plus'):'');
 case 'asleep':return `<div class="nightend">
   <div class="sleepWish"><div class="inscription" lang="en"><i></i>Sleep tight<i></i></div>
   <h1>晚安，花种已入土。</h1><p>现在可以放下手机了。</p></div>
   <div class="seedScene">${plantedIllustration()}</div>
   ${button('exit','临时恢复使用'+glyph('right'),'restorePhone')}
   </div>`;
 case 'morning':return `<div class="bloom">${artwork(N.flower.name,N.flower.slot)}${tag('清晨的花园'+(N.flower.rare?' · 珍稀花种':''),'sun')}${heading('早安，'+esc(N.flower.name)+'开了。')}${N.notes.length?'<p class="desc">昨晚留给今天的事</p>'+noteRows():'<p class="desc">昨晚没有留下事项。慢慢开始新的一天吧。</p>'}${button('garden','去心田看花','btn','leaf')}${button('wallpaper','设为手机壁纸','btn wallpaper','phoneWall')}${alt('restart','演示 · 再试一晚')}</div>`;
 }
}
// The timer shares the night's absolute clock, including midnight and time spent away.
function focusSetup() {
  const duration=N.focusMinutes ?? 10;
  return heading('再做多久？')+
    '<div class="focusTimes" role="group" aria-label="专注时长">'+
    [5,10,15].map(m=>'<button data-do="minutes:'+m+'" aria-pressed="'+(duration===m)+'">'+m+' 分钟</button>').join('')+
    '<label><input type="text" inputmode="numeric" maxlength="2" id="customMinutes" aria-label="自定义分钟数" placeholder="自定义" value="'+([5,10,15].includes(duration)?'':duration||'')+'"><span>分</span></label></div>'+
    '<p id="focusInfo" role="status"></p>'+button('startFocus','开始专注','btn','clock');
}
function updateFocusInfo() {
  const m=N.focusMinutes ?? 10;
  const valid=Number.isInteger(m)&&m>=1&&m<=60;
  const until=now()+m;
  const info=!valid?'请输入 1 到 60 之间的整数分钟。':
    until>=start()?'离睡觉时间不远了，最晚到 '+G.start+' 就停。':
    '预计 '+clock(until)+' 收尾，最晚不超过 '+G.start+'。';
  if ($('#focusInfo').textContent!==info) $('#focusInfo').textContent=info;
  $('[data-do="startFocus"]').disabled=!valid;
}
function focusCountdown() {
  return heading('做到这里，就停下来。','给自己留到 '+clock(N.until)+'。到点就休息，没做完的可以留到明天。')+
    '<div class="bigclock" role="timer" aria-label="剩余时间" id="remaining"></div>'+
    button('stopNow','现在就收尾')+
    alt('fast','演示 · 快进到 '+clock(N.until),'play')+
    (N.until<start()?alt('target','演示 · 到目标时间 '+G.start):'');
}
function focusFinished() {
  return heading(N.stopped?'到睡觉时间了。':'时间到了，今晚就到这里。',N.stopped?
    '事情重要，身体也重要。先好好睡一觉，明天再继续。':'现在可以安心睡了。还有没做完的，也可以先记下来。')+
    button('sleep','安心入睡','btn','moon')+alt('saveRest','记下没做完的事，明天再做','star');
}

function renderFlow() {
  if (page !== 'tonight') return;
  document.body.dataset.step = N.stage;
  document.body.classList.toggle('litSky', Boolean(N.stage==='land' && N.starBatch && N.notes.length));
  const hide = ['dialogue', 'home', 'morning', 'asleep', 'wait', 'focusDone', 'land', 'ready'].includes(N.stage);
  const bar = hide
    ? ''
    : `<div class="toolbar">${button('back', '返回', 'flat', 'back')}${button('sleep', direct, 'flat', 'moon')}</div>`;
  guide.innerHTML = '<div class="inside">' + bar + current() + '</div>';
  if (isCapture()) $('[data-do="taskSample"]').hidden=Boolean(N.draft.trim());
  if(N.stage==='dialogue')Night.render();
  backdrop();
  drawIcons();
  updateClock();
  reflect();
  $$('.node').forEach((el, i) => {
    el.title = N.steps[i].text;
    el.setAttribute('aria-label', '第' + (i + 1) + '步 ' + el.title);
  });
}
function stage(target){
 Night.reset()
 N.trail=['home']
 if(target==='ready')return plant()
 jumpTo(target,true)
}
function jumpTo(v, back = false) {
  if(N.stage==='dialogue'&&v!=='dialogue')Night.reset();
  stopVoice();
  modalClose();
  if (!back && N.stage !== v && !['wait', 'stop', 'asleep', 'morning', 'land'].includes(N.stage))
    N.trail.push(N.stage);
  if (['home', 'land', 'asleep', 'morning'].includes(v)) N.trail = [];
  if (v==='focusDone') N.trail=[];
  if (v==='stop') N.trail=['home','scenes'];
  N.stage = v;
  persist();
  go('tonight');
}
function updateClock() {
  $('#mock').innerHTML =
    glyph('play') + '<span>演示 · ' + (N.stage === 'morning' ? '07:30' : clock(now())) + '</span>';
  if (N.stage==='focus' && $('#focusInfo')) updateFocusInfo();
  if (N.stage === 'wait' && $('#remaining')) {
    const sec = Math.max(0, Math.ceil((N.until - now()) * 60));
    $('#remaining').textContent =
      String(Math.floor(sec / 60)).padStart(2, '0') + ' : ' + String(sec % 60).padStart(2, '0');
  }
}
function checkTime() {
  updateClock();
  if (N.stage === 'asleep' || N.stage === 'morning') return false;
  if (N.scene === 'unfinished' && !N.stopped && now() >= start()) {
    if (['wait','focus','workChoice','focusDone'].includes(N.stage)) {
      N.stopped=true;
      N.until=null;
      jumpTo('focusDone');
      return true;
    }
    if (N.stage === 'work' && $('#writing')) N.draft = $('#writing').value;
    N.stopped = true;
    N.until = null;
    persist();
    if (N.stage==='tasks') {
      modalClose();
      renderFlow();
      return true;
    }
    if (voice && N.stage==='work') {
      const captured=voice;
      $('#voiceStatus').textContent='到休息时间了，先把刚才说的记下来。';
      captured.stop();
      return true;
    }
    jumpTo('stop');
    return true;
  }
  if (N.stage === 'wait' && now() >= N.until) {
    N.until = null;
    jumpTo('focusDone');
    return true;
  }
  return false;
}
function forward(when) {
  N.offset += Math.max(0, when - now()) + 0.001;
  persist();
  if (!checkTime()) {
    modalClose();
    if (page === 'tonight') renderFlow();
    notify('当前演示时间 ' + clock(now()));
  }
}
function demo(){
 modal(tag('SleepTight · '+edition+' 版')+heading(title+' · V1.2','演示从睡前提醒开始，时间随后正常走动。')+
 `<div class="pad">提醒 ${clock(remind())}　 ·　停止续时 ${G.start}<br>目标时段 ${G.start} – ${G.end}</div>`+
 (N.stage!=='morning'?jump('target','模拟到目标时间 '+G.start)+jump('late','模拟已经晚了'):'')+jump('restart','重新体验今晚')+
 hint('仅在「事情没做完」中到点停止续时。模拟锁屏和次日醒来，所有引导为本地示例。语音由浏览器提供，可能使用系统的在线识别服务。')+hint('每晚都能种花。按时休息、主动收尾可增加珍稀花种的机会。花园和星笺保存在当前浏览器。'))
}
function settings(){
 modal(heading('睡眠设置')+`<div class="time-fields"><label>目标起点<input class="time-input" type="time" id="start" value="${G.start}"></label><label>目标终点<input class="time-input" type="time" id="end" value="${G.end}"></label></div><label class="field" for="lead">提前多久提醒</label><select id="lead" class="select">${[5,10,15,20,30,45,60].map(m=>`<option value="${m}" ${G.lead===m?'selected':''}>${m} 分钟</option>`).join('')}</select><label class="field" for="usual">平时的睡前准备 · 每行一项</label><textarea id="usual" rows="4" maxlength="800">${esc(G.sop.join('\n'))}</textarea><p class="caption">夜间目标可跨零点。目标起点到了，就结束工作续时。设置在下一轮生效，首页修改会同步重设演示时间。</p><p id="problem" role="alert"></p>`+button('prefsSave','保存设置'))
}
function savePrefs(){
 const a=$('#start').value,z=$('#end').value,sop=$('#usual').value.split('\n').map(s=>s.trim()).filter(Boolean);
 const error=s=>$('#problem').textContent=s;
 if(!a||!z||minutes(a)<1200||minutes(a)>=1740||minutes(z)>1740||minutes(z)<=minutes(a))return error('请在 20:00 至次日 05:00 之间设置，终点需晚于起点。');
 if(!sop.length||sop.length>10||sop.some(t=>t.length>80))return error('请保留 1 至 10 个步骤，每步最多 80 字。');
 const goal={start:a,end:z,sop,lead:+$('#lead').value};
 if(N.stage==='home'&&!N.stopped){Object.assign(G,goal);N.origin=Date.now();N.offset=0;delete state.nextGoal}
 else state.nextGoal=goal;
 persist();modalClose();render();notify(state.nextGoal?'已保存，下次体验时启用。':'保存好了，演示从 '+clock(remind())+' 开始。')
}
function splitActions(s){
 if(B){
  s=s.trim().replace(/^(今晚|今天|我|睡前|准备|要|想|打算|打算先|需要|计划|先|打算去)+/,'')
   .replace(/再(?=看|读|听|泡|敷|喝|关|放|拉伸|散步|收拾|洗|护|刷|做|去)/g,'，')
   .replace(/(?:和|并且|然后再|之后再|接着再)(?=洗|护|刷|放|看|读|泡|敷|去|收拾|把)/g,'，')
   .replace(/(?:^|[，、,。\s])再(?=[^，、,。\s])/g,'，')
   .replace(/(洗澡|护肤|刷牙|洗脸|看书|放下手机)[ \t]*(?=洗澡|护肤|刷牙|洗脸|看书|放下手机)/g,'$1，')
   .replace(/[ \t]+/g,'，');
  if(/^(跟|和)?平时一样[。！]?$/.test(s))return G.sop
 }
 const list=s.replace(/(然后|而后|接下来|之后|最后|接着|再去|再(?=[刷洗涂护去把换收准备]))/g,'，').split(/[，、。,;；\n！]+/).map(a=>a.trim().replace(/^(今晚|今天|我|只需要|只想|只|想|打算|要|先|准备去|去)+/,'').replace(/(就可以睡觉了|就准备睡觉了|然后睡觉|就睡了|就睡觉|一下|了)$/,'').trim()).filter(Boolean);
 const neg=list.filter(a=>/^(不用|不想|不需要|不|跳过|取消)/.test(a));
 let positives=list.filter(a=>!neg.includes(a)&&!/^(睡觉|休息|和平时一样|跟平时一样|就这些)$/.test(a));
 if(!positives.length&&neg.length)positives=G.sop.filter(x=>!neg.some(a=>a.includes(x)));
 return [...new Set(positives)]
}
function steps(list){
 if(!list.length)return notify('没有识别到步骤，试试输入“刷牙、洗脸”。');
 if(list.length>10||list.some(t=>t.length>80))return notify('请把准备事项分成 1 至 10 步，每步不超过 80 字。');
 N.steps=list.map(text=>({text,done:false}));N.idx=0;jumpTo('confirm')
}
function plant(){
 N.until=null;delete N.focusMinutes;
 if(!N.flower){
 const m=now(), slot=Math.max(0,timeSlot(clock(Math.max(1200,Math.min(m,1739)))));
 const onTime=m<end()+1, chance=.12+(onTime?.22:0)+((N.notes.length||N.reflected) ? .12 : 0);

 const rare=Math.random()<chance,group=available(slot).filter(f=>f.rare===rare);
 const f=group[Math.floor(Math.random()*group.length)];
 N.flower={name:f.name,slot:f.slot,rare:f.rare,time:clock(m),date:today(),demo:true};N.frozen=m;
 }
 N.scene='';N.draft='';N.feedback='';N.kind='';N.routine='';N.steps=[];N.pending=[];jumpTo('asleep')
}
function wake(){
 if(N.stage!=='asleep'||!N.flower)return;
 if(!N.collected){
  state.flowers.push({...N.flower});
  if(N.flower.rare){const g=state.gifts.find(g=>g.name===N.flower.name&&g.slot===N.flower.slot);if(g)g.qty++;else state.gifts.push({name:N.flower.name,slot:N.flower.slot,qty:1})}
  N.collected=true
 }
 jumpTo('morning')
}
function beginFreshNight(){
 if(state.nextGoal){Object.assign(G,state.nextGoal);delete state.nextGoal}
 Object.keys(N).forEach(k=>delete N[k]);
 Object.assign(N,fresh());
}
function resetNight(){
 beginFreshNight();
 jumpTo('home')
}
function notesDialog(){
 modal(heading(N.stage==='morning'?'昨晚的星星':'留给明天')+(N.notes.length?noteRows(true):hint('还没有留下事项。把想记住的一句话存在星星里，明早再看。'))+
 (N.notes.length<8&&N.stage!=='morning'?alt('addNote','留一件事','plus'):'')+button('close','知道了'))
}
function editor(i=-1){
 modal(heading(i<0?'留给明天':'一颗星，一件事')+memo('明早会看到这句话','明天从这里开始…',N.notes[i]||'',3,'extra')+button('keep:'+i,'保存星星')+alt('notes','返回'))
}
function storeNote(text, i = -1) {
  const t = text.trim();
  if (!t) {
    notify('可以先写一句，或直接休息。');
    return false;
  }
  if (i >= 0) {
    if (t !== N.notes[i]) N.completedNotes[i] = false;
    N.notes[i] = t;
  }
  else if (!N.notes.includes(t)) {
    if (N.notes.length >= 8) {
      notesDialog();
      return false;
    }
    N.notes.push(t);
  }
  persist();
  return true;
}
function landing(){
 N.scene='';N.draft='';N.feedback='';N.kind='';N.routine='';N.until=null;jumpTo('land')
}
function typePlan(message=''){
 const form=$('#typedPlan'),toggle=$('.typeToggle');if(!form)return;
 const show=message||form.hidden;
 form.hidden=!show;toggle.setAttribute('aria-expanded',String(Boolean(show)));
 toggle.innerHTML=glyph('pen')+(show?'收起文字输入':'用文字写下安排');
 $('#voiceStatus').textContent=message;
 if(show)$('#writing').focus()
}
function planResult(text){
 N.routine=text;persist();
 const plan=splitActions(text);
 if(!plan.length||plan.length>10||plan.some(t=>t.length>80)){
  $('#writing').value=text;typePlan('试试用顿号分开，每项最多 80 字，最多 10 项。');return
 }
 steps(plan)
}
document.addEventListener('submit',e=>{
 if(e.target.id!=='typedPlan')return;
 e.preventDefault();stopVoice();planResult($('#writing').value.trim())
});
function planVoice(trigger, tomorrow = false) {
  const stage = N.stage;
  const showError = message => {
    if (!tomorrow) return typePlan(message);
    $('#voiceStatus').textContent = message.replace('下面打字','框里打字');
    $('#writing').focus();
  };
  if (voice) {
    try {voice.stop();} catch {}
    return;
  }
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fallback = () => showError('没听清，可以再说一次，或在下面打字。');
  if (!Speech) {
    showError('当前浏览器不支持语音，可以在下面打字。');
    return;
  }
  const old = trigger.innerHTML,
    status = $('#voiceStatus');
  let rec;
  const active = () =>
    voice === rec && trigger.isConnected && page === 'tonight' && N.stage === stage;
  function release() {
    if(tomorrow) {
      clearTimeout(timer);
      $('#writing').readOnly=false;
      $('[data-do="parseTasks"]').hidden=!$('#writing').value.trim();
      $('[data-do="taskSample"]').hidden=Boolean($('#writing').value.trim());
    }
    if (voice === rec) { voice = null; eveningAudio.speech(false); }
    trigger.innerHTML = old;
    trigger.removeAttribute('aria-pressed');
    status.textContent = '';
  }
  let phrase='', timer;
  const existing = tomorrow ? $('#writing').value.trim() : '';
  function finishTasks() {
    if (!active()) return;
    const raw = [existing,phrase].filter(Boolean).join('，');
    release();
    if (!phrase) return fallback();
    N.draft=raw;
    persist();
    reviewTasks(raw);
  }
  try {
    rec = voice = new Speech();
    rec.lang = 'zh-CN';
    rec.interimResults = tomorrow;
    rec.continuous = tomorrow;
    if (tomorrow) {
      $('#writing').readOnly=true;
      $('[data-do="taskSample"]').hidden=true;
      $('[data-do="parseTasks"]').hidden=true;
    }
    trigger.innerHTML = glyph('mic') + '正在听，点一下结束';
    trigger.setAttribute('aria-pressed', 'true');
    status.textContent = tomorrow ? '可以一次说几件事，停下来就会自动整理。' : '说说今晚睡前想做的事';
    rec.onresult = (e) => {
      if (!active()) return;
      const spoken = Array.from(e.results, (r) => r[0].transcript)
        .join('，')
        .trim();
      if (tomorrow) {
        phrase=spoken;
        const field=$('#writing');
        field.value=[existing,phrase].filter(Boolean).join('，');
        field.scrollTop=field.scrollHeight;
        N.draft=field.value;
        persist();
        clearTimeout(timer);
        timer=setTimeout(()=>{
          if(!active()) return;
          try { rec.stop(); } catch {}
          if(active()) timer=setTimeout(finishTasks,500);
        },1600);
        return;
      }
      release();
      if (!spoken) return fallback();
      planResult(spoken);
    };
    rec.onerror = (e) => {
      if (!active()) return;
      if (tomorrow && phrase) return finishTasks();
      release();
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed')
        showError('没有获得语音权限，可以在下面打字。');
      else fallback();
    };
    rec.onend = () => {
      if (active()) {
        if (tomorrow) return finishTasks();
        release();
        fallback();
      }
    };
    eveningAudio.speech(true);
    rec.addEventListener('end',()=>{ if(!voice || voice===rec) eveningAudio.speech(false); },{once:true});
    rec.start();
  } catch {
    release();
    fallback();
  }
}
let voice = null;
function stopVoice() {
  if (!voice) return;
  eveningAudio.speech(false);
  const last = voice;
  voice = null;
  try {
    last.abort();
  } catch {}
  const trigger = $('[data-do="planVoice"],[data-do="taskVoice"]');
  if (trigger) {
    if (isCapture()) {
      $('#writing').readOnly=false;
      $('#writing').dispatchEvent(new Event('input',{bubbles:true}));
    }
    trigger.innerHTML = glyph('mic') + (isCapture()?'说说没做完的事':'语音说一句');
    trigger.removeAttribute('aria-pressed');
    $('#voiceStatus').textContent = '';
  }
}
if (B)
  document.addEventListener(
    'click',
    (e) => {
      if (voice && !e.target.closest('#eveningToggle') && e.target.closest('header, [data-do="notes"], [data-do^="edit:"]')) stopVoice();
    },
    true,
  );
function listen(id, trigger) {
  if (voice) {
    voice.stop();
    return;
  }
  const target = get(id),
    Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fail = () => {
    target.placeholder = '语音暂不可用，可以在这里打字。';
    target.focus();
    notify('语音暂不可用，请直接打字。');
  };
  if (!Speech) return fail();
  try {
    const rec = (voice = new Speech());
    rec.lang = 'zh-CN';
    rec.interimResults = false;
    const previous = trigger.innerHTML;
    trigger.textContent = '正在听 · 停止';
    rec.onresult = (e) => {
      if (voice !== rec || !target.isConnected) return;
      target.value = (target.value + e.results[0][0].transcript).slice(0, 480);
      target.dispatchEvent(new Event('input', { bubbles: true }));
    };
    rec.onerror = () => {
      if (voice === rec) fail();
    };
    rec.onend = () => {
      if (voice === rec) { voice = null; eveningAudio.speech(false); }
      trigger.innerHTML = previous;
    };
    eveningAudio.speech(true);
    rec.addEventListener('end',()=>{ if(!voice || voice===rec) eveningAudio.speech(false); },{once:true});
    rec.start();
  } catch {
    voice = null; eveningAudio.speech(false);
    trigger.textContent = '说一句';
    fail();
  }
}
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.id==='customMinutes') {
    N.focusMinutes=/^[0-9]{1,2}$/.test(el.value)?Number(el.value):0;
    $$('.focusTimes button').forEach(b=>b.setAttribute('aria-pressed','false'));
    updateFocusInfo();
  }
  if (el.hasAttribute('data-row')) {
    if (N.stage==='tasks') N.pending[+el.dataset.row].text=el.value;
    else N.steps[+el.dataset.row].text=el.value;
  }
  if (el.dataset.untouched) el.dataset.untouched = 'no';
  if (el.id === 'writing') {
    if (isCapture()) {
      const hasText=Boolean(el.value.trim());
      $('[data-do="parseTasks"]').hidden=!hasText;
      $('[data-do="taskSample"]').hidden=hasText;
      if(!voice) $('#voiceStatus').textContent='';
    }
    if (N.stage === 'routine') N.routine = el.value;
    else if (N.stage === 'reframe') N.feedback = el.value;
    else N.draft = el.value;
  }
  if (el.id === 'affirmation') N.kind = el.value;
  if (guide.contains(el)) persist();
});
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-do],[data-target]');
  if (!btn) return;
  if (btn.dataset.target) return go(btn.dataset.target);
  const [a, k] = btn.dataset.do.split(':'),
    i = Number(k),
    value = () => $('#writing')?.value.trim() || '';
  if (a !== 'sleep' && a !== 'stopNow' && checkTime()) return;
  switch (a) {
    case 'demo':
      return demo();
    case 'settings':
      return settings();
    case 'prefsSave':
      return savePrefs();
    case 'close':
      return modalClose();
    case 'typePlan':
      stopVoice();
      return typePlan();
    case 'taskVoice':
      return planVoice(btn,true);
    case 'taskSample':
      if (!value()) return reviewTasks(sample);
      return;
    case 'parseTasks':
      return reviewTasks(value());
    case 'addTask':
      N.pending.push({text:''});
      persist();
      renderFlow();
      return $$('[data-row]').at(-1).focus();
    case 'dropTask':
      N.pending.splice(i,1);
      persist();
      return renderFlow();
    case 'light':
      if(!commitTasks()) {
        notify('留下一件事，或直接去睡觉。');
        return $('[data-row]').focus();
      }
      return landing();
    case 'planVoice':
      return planVoice(btn);
    case 'mic':
      return listen(k, btn);
    case 'restart':
      return N.notes.length
        ? modal(
            heading('重新体验一晚？', '这会清空本轮星笺。已收获的花和睡眠设置会保留。') +
              button('reset', '清空星笺，重新开始') +
              alt('close', '取消'),
          )
        : resetNight();
    case 'reset':
      return resetNight();
    case 'back': {
      let v = N.trail.pop() || 'home';
      if (N.stage==='tasks') {
        N.draft=N.pending.map(x=>x.text.trim()).filter(Boolean).join('，');
        N.pending=[];
        v=N.stopped?'stop':'work';
      } else if (['work','wait','stop'].includes(v) && N.stopped) v='scenes';
      if (['home', 'scenes'].includes(v)) {
        N.scene = '';
        N.until = null;
        N.draft = '';
      }
      return jumpTo(v, true);
    }
    case 'sleep':
      if (N.stage==='tasks') commitTasks();
      else if (isCapture() && value()) {
        N.pending=splitTomorrow(value()).map(text=>({text}));
        commitTasks();
      }
      return plant();
    case 'wake':
      return wake();
    case 'wallpaper':
      return notify('设置成功');
    case 'garden':
      return go('garden');
    case 'showTask':
      return modal(heading('昨晚留给今天的事') +
        '<div class="sheet">' + esc(N.notes[i]) + '</div>' +
        button('finishTask:' + i, '标记完成', 'btn', 'check') + alt('close', '先留着'));
    case 'finishTask':
      return finishGardenTask(i);
    case 'exit':
      return modal(
        heading('需要暂时用手机吗？', '种子会留在这里。处理好事情后，随时可以继续休息。') +
          button('close', '继续休息') +
          alt('wake', '已经起床，恢复使用'),
      );
    case 'routine':
    case 'scenes':
    case 'why':
      return jumpTo(a);
    case 'usual':
      return steps(G.sop);
    case 'parse':
      return steps(splitActions(value()));
    case 'drop':
      N.steps.splice(i, 1);
      persist();
      return renderFlow();
    case 'append':
      N.steps.push({ text: '', done: false });
      persist();
      renderFlow();
      return $$('[data-row]').at(-1).focus();
    case 'begin':
      N.steps = N.steps.filter((s) => s.text.trim());
      N.idx = 0;
      return jumpTo(N.steps.length ? 'walk' : 'ready');
    case 'node':
      N.idx = i;
      persist();
      return renderFlow();
    case 'change':
      return jumpTo('confirm');
    case 'skip':
    case 'done':
      N.steps[N.idx].done = a === 'done';
      N.idx++;
      if (N.idx >= N.steps.length) {
        N.idx = N.steps.length - 1;
        return jumpTo('ready');
      }
      persist();
      return renderFlow();
    case 'scene':
      if(i>=2){jumpTo('dialogue');Night.enter(sceneIds[i]);return}
      N.scene = i === 0 ? 'unfinished' : 'unproductive';
      N.draft = '';
      N.pending = [];
      N.feedback = '';
      N.kind = '';
      if (!i) {
        if (N.stopped || now() >= start()) {
          N.stopped = true;
          return jumpTo('stop');
        }
        return jumpTo(allowFocusBeforeNotes ? 'workChoice' : 'work');
      }
      return jumpTo('why');
    case 'target':
      return forward(start());
    case 'late':
      return forward(end() + 15);
    case 'writeTomorrow':
      return jumpTo('work');
    case 'focus':
      return jumpTo('focus');
    case 'minutes':
      N.focusMinutes=i;
      $('#customMinutes').value='';
      $$('.focusTimes button').forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
      persist();
      return updateFocusInfo();
    case 'startFocus': {
      const duration=N.focusMinutes ?? 10;
      if (!Number.isInteger(duration)||duration<1||duration>60) return;
      N.until=Math.min(now()+duration,start());
      return jumpTo('wait');
    }
    case 'fast':
      return forward(N.until);
    case 'stopNow':
      return plant();
    case 'saveRest':
      return jumpTo(N.stopped?'stop':'work');
    case 'short':
      N.kind = reasons[N.reason][3];
      N.reflected = true;
      N.draft = nextAction();
      return jumpTo('post');
    case 'long':
      N.longForm = true;
      renderFlow();
      return;
    case 'reason':
      N.longForm = false;
      N.reason = i;
      N.feedback = '';
      N.kind = '';
      N.draft = '';
      return jumpTo('reframe');
    case 'affirm':
      N.feedback = value();
      return jumpTo('affirm');
    case 'suggest':
      N.kind = $('#affirmation').value.trim();
      N.reflected = true;
      return jumpTo('suggest');
    case 'landing':
      return landing();
    case 'save':
      if (!value()) return notify('先留一句话，或者选择直接休息。');
      if (B) {
        N.draft = value();
        return jumpTo('post');
      }
      if (storeNote(value())) landing();
      return;
    case 'revise':
      N.trail.pop();
      return jumpTo('suggest', true);
    case 'post':
      if (storeNote(N.draft)) landing();
      return;
    case 'notes':
      return notesDialog();
    case 'addNote':
      return editor();
    case 'edit':
      return editor(i);
    case 'remove':
      N.notes.splice(i, 1);
      N.completedNotes.splice(i, 1);
      persist();
      backdrop();
      if (['land', 'morning'].includes(N.stage)) renderFlow();
      return notesDialog();
    case 'keep':
      if (!get('extra').value.trim()) {
        get('extra').placeholder = '写下一句话再保存';
        return get('extra').focus();
      }
      if (storeNote(get('extra').value, i)) {
        modalClose();
        backdrop();
        if (['land', 'morning'].includes(N.stage)) renderFlow();
        notify('星星已保存。');
      }
      return;
  }
});
window.SleepTightFlow={getState:()=>structuredClone(N),sceneIds:sceneIds.slice()};
if(N.stage==='dialogue'){N.stage='scenes';N.trail=['home']}
go('tonight');checkTime();setInterval(checkTime,500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkTime()});
window.addEventListener('pageshow',checkTime);window.addEventListener('resize',backdrop);


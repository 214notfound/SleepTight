const FLOW_COPY={
 home:{title:'今晚，什么时候休息？',subtitle:'设定自己的节奏，不和任何人比较。'},
 setup:{title:'设置睡眠目标',subtitle:'睡眠时间和睡前准备都可以随时修改。'},
 prompt:{title:'准备结束今天',subtitle:'可以告诉我们接下来准备做哪些事，也可以不说。'},
 checklist:{title:'睡前准备',subtitle:'按自己的顺序完成即可，不必每一项都做完。'},
 scenes:{title:'夜间陪伴',subtitle:'说多少都可以，随时可以停下。'},
 delay:{title:'给自己一点时间',subtitle:'稍微晚一点也没关系。'},
 ready:{title:'今天就到这里',subtitle:'准备好了，就去种下一颗种子。'}
};
const initialFlow={stage:'home',goal:{start:'23:00',end:'23:30',reminder:15,sop:['洗漱','准备明天的东西','把手机放到一边']},tasks:[],transcript:'',scene:null,delayUntil:null,response:null,demoTime:'21:08'};
if(!state.flow)state.flow=JSON.parse(JSON.stringify(initialFlow));
const F=state.flow;
delete F.context;delete F.response;delete F.scene;if(['guidance','scenes'].includes(F.stage))F.stage='home';persist();
const flowTime=()=>{let d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
function stage(v){F.stage=v;persist();renderFlow();window.scrollTo(0,0)}
function flowButtons(primary,label,secondary=null,secondaryLabel='返回'){
 return '<button class="primary" id="flowPrimary">'+esc(label)+'</button>'+(secondary?'<button class="secondary" id="flowSecondary">'+esc(secondaryLabel)+'</button>':'');
}
function bindPrimary(fn,back){let b=$('#flowPrimary');if(b)b.onclick=fn;let a=$('#flowSecondary');if(a)a.onclick=back}
function setTasks(list){F.tasks=list.map(t=>({text:t,done:false}));persist()}
function renderFlow(){
 if(page!=='tonight')return;let panel=$('#flowPanel'),v=F.stage;$('#tonight').classList.toggle('talking',v==='scenes');if(!FLOW_COPY[v])v=F.stage='home';
 $('#flowDate').textContent=new Date().toLocaleDateString('zh-CN',{month:'long',day:'numeric'});$('#flowTitle').textContent=FLOW_COPY[v].title;$('#flowSubtitle').textContent=FLOW_COPY[v].subtitle;
 if(v==='home'){
  const end=F.delayUntil?Math.max(0,F.delayUntil-Date.now()):0;
  panel.innerHTML='<div class="flow-tag">今晚的睡眠目标</div><div class="goal-time">'+esc(F.goal.start)+' <span>–</span> '+esc(F.goal.end)+'</div><div class="muted">提前 '+esc(F.goal.reminder)+' 分钟提醒 · '+F.goal.sop.length+' 项睡前准备</div><button id="editGoal" class="mini flow-margin">修改目标</button><div class="flow-rule"></div><h2>'+(state.session?'小花正在长大':'准备结束今天了吗？')+'</h2><p>'+(state.session?'可以回到心田看看你的种子。':end?'你已选择晚一点开始，准备好时随时回来。':'还不想睡的话，可以先聊一会儿。')+'</p>'+'<button class="primary" id="reminderDemo">还不想睡，聊一会儿</button><button class="secondary" id="flowPrimary">'+(state.session?'回到心田':'开始睡前准备')+'</button>';
  $('#editGoal').onclick=()=>stage('setup');bindPrimary(()=>state.session?go('garden'):stage('prompt'));$('#reminderDemo').onclick=()=>stage('scenes');return
 }
 if(v==='setup'){
  panel.innerHTML='<h2>睡眠时间段</h2><div class="time-fields"><label>起始时间<input type="time" class="time-input" id="goalStart" value="'+esc(F.goal.start)+'"></label><label>结束时间<input type="time" class="time-input" id="goalEnd" value="'+esc(F.goal.end)+'"></label></div><label class="field" for="remind">提前提醒</label><select id="remind" class="select">'+[5,10,15,20,30,45,60].map(n=>'<option value="'+n+'" '+(F.goal.reminder===n?'selected':'')+'>'+n+' 分钟</option>').join('')+'</select><label class="field" for="sop">睡前 SOP · 每行一项</label><textarea id="sop" class="flow-textarea" rows="5">'+esc(F.goal.sop.join('\n'))+'</textarea>'+flowButtons('','保存睡眠目标',true,'返回');
  bindPrimary(()=>{let start=$('#goalStart').value,end=$('#goalEnd').value;if(!start||!end||start===end){notify('请设置不同的开始与结束时间。');return}F.goal={start,end,reminder:+$('#remind').value,sop:$('#sop').value.split('\n').map(s=>s.trim()).filter(Boolean).slice(0,12)};stage('home');notify('睡眠目标已保存。')},()=>stage('home'));return
 }
 if(v==='prompt'){
  panel.innerHTML='<h2>接下来准备做什么？</h2><p>语音输入预留模块，也可以直接输入文字。随后可将行动拆成清单。</p><textarea id="transcript" class="flow-textarea" rows="4" placeholder="例如：去刷牙、洗脸、给明天准备衣服">'+esc(F.transcript||'')+'</textarea><button id="voice" class="secondary">语音输入（演示接口）</button>'+flowButtons('','生成睡前清单',true,'我现在很累，不想告诉你')+'<button class="plain" id="already">我已经准备好了</button><button class="plain" id="promptBack">返回</button>';
  $('#voice').onclick=()=>{let Speech=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Speech){notify('此浏览器暂不支持语音识别，请直接输入。');return}try{let rec=new Speech();rec.lang='zh-CN';rec.onresult=e=>{$('#transcript').value=e.results[0][0].transcript};rec.onerror=()=>notify('语音识别暂不可用，请直接输入。');rec.start();notify('请说出睡前准备事项。')}catch(e){notify('语音识别暂不可用，请直接输入。')}};
  bindPrimary(()=>{F.transcript=$('#transcript').value.trim();let parsed=F.transcript.split(/[、，,。；;\n]+/).map(x=>x.trim()).filter(Boolean);setTasks(parsed.length?parsed:F.goal.sop);stage('checklist')},()=>stage('scenes'));$('#already').onclick=()=>stage('ready');$('#promptBack').onclick=()=>stage('home');return
 }
 if(v==='checklist'){
  if(!F.tasks.length)setTasks(F.goal.sop);
  panel.innerHTML='<h2>我的准备清单</h2><p>'+F.tasks.filter(t=>t.done).length+' / '+F.tasks.length+' 项已完成</p><div id="taskList">'+F.tasks.map((t,i)=>'<label class="task-row"><input type="checkbox" data-task="'+i+'" '+(t.done?'checked':'')+'><span>'+esc(t.text)+'</span></label>').join('')+'</div><div class="task-add"><input class="text-input" id="newTask" placeholder="添加一项准备"><button class="mini" id="addTask">添加</button></div>'+flowButtons('','准备好了，去种花',true,'我需要晚一点')+'<button class="plain" id="listBack">返回</button>';
  $$('[data-task]').forEach(i=>i.onchange=()=>{F.tasks[+i.dataset.task].done=i.checked;persist();renderFlow()});$('#addTask').onclick=()=>{let t=$('#newTask').value.trim();if(t){F.tasks.push({text:t,done:false});persist();renderFlow()}};bindPrimary(()=>stage('ready'),()=>stage('delay'));$('#listBack').onclick=()=>stage('prompt');return
 }
 if(v==='scenes'){Night.render();return}
 if(v==='delay'){
  panel.innerHTML='<h2>稍后再提醒</h2><p>选择你想留给自己的时间。</p><div class="delay-options">'+[5,10,15,30,60].map(n=>'<button class="slot '+(n===(F.delayMinutes||15)?'selected':'')+'" data-delay="'+n+'">'+n+' 分钟</button>').join('')+'</div><label class="field" for="delayReason">还需要做什么？（选填）</label><textarea id="delayReason" class="flow-textarea" rows="3" placeholder="可以留空">'+esc(F.delayReason||'')+'</textarea>'+flowButtons('','暂时结束 · 稍后回来',true,'我现在就可以睡了');$$('[data-delay]').forEach(b=>b.onclick=()=>{F.delayReason=$('#delayReason').value;F.delayMinutes=+b.dataset.delay;persist();renderFlow()});bindPrimary(()=>{F.delayReason=$('#delayReason').value;F.delayUntil=Date.now()+(F.delayMinutes||15)*60000;stage('home');notify('已记录延迟时间；演示不会发送系统通知。')},()=>stage('ready'));return
 }
 if(v==='ready'){
  let real=flowTime(),valid=timeSlot(real)>=0;panel.innerHTML='<h2>放下手机，种下一颗种子</h2><p>真实时间 '+esc(real)+' · '+(valid?'所在时段 '+SLOTS[timeSlot(real)][0]:'当前不在 20:00 至次日05:00 的种植范围')+'</p><button id="realPlant" class="primary" '+(!valid?'disabled':'')+'>进入心田 · 按实际时间</button><div class="flow-rule"></div><label class="field" for="demoTime">黑客松演示时间</label><input id="demoTime" type="time" class="time-input" value="'+esc(F.demoTime)+'"><button id="demoPlant" class="secondary">进入心田 · 模拟入睡</button><p class="tiny">网页不能锁定系统或验证睡眠，仅模拟休息流程。</p><button class="plain" id="readyBack">返回</button>';
  function prepare(time,sim){let sl=timeSlot(time);if(sl<0){notify('请选择20:00至次日05:00之间的时间。');return}F.demoTime=sim?time:F.demoTime;F.stage='home';F.delayUntil=null;state.selected=time;state.entryMode=sim?'demo':'actual';persist();go('garden');notify('选择花种，然后种下今晚的种子。')}
  $('#realPlant').onclick=()=>prepare(real,false);$('#demoPlant').onclick=()=>prepare($('#demoTime').value,true);$('#readyBack').onclick=()=>stage('prompt');return
 }
}
window.SleepTightFlow={getState:()=>JSON.parse(JSON.stringify(F)),start:()=>{F.stage='prompt';go('tonight')},sceneIds:Night.ids};
if(!state.session)go('tonight');
setInterval(()=>{if(F.delayUntil&&Date.now()>=F.delayUntil){F.delayUntil=null;persist();if(page==='tonight'&&F.stage==='home')stage('prompt');notify('你给自己留出的时间到了，准备好再开始。')}},15000);

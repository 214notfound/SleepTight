// A short simulated delay keeps the opening reproducible during a live demo.
(()=>{
 const desktop=get('phoneDesktop'), banner=get('bedtimeNotification'), shell=$('.shell'), replay=get('replayOpening');
 let timer, opening=false, replaying=false;
 const mark=glyph('moon');
 $$('.sleeptight-icon').forEach(el=>el.innerHTML=mark);
 function showDesktop(){
  clearTimeout(timer);stopVoice();modalClose();
  opening=false;desktop.hidden=false;desktop.inert=false;desktop.classList.remove('is-opening');
  shell.inert=true;shell.classList.remove('app-arriving');replay.hidden=true;
  banner.hidden=true;
  const time=clock(remind());
  get('desktopTime').textContent=time;$('.desktop-clock').textContent=time;
  get('desktopGoal').textContent='今晚，'+G.start+' 开始休息';
  get('notificationMessage').textContent='你预定在 '+G.start+' 开始休息。给今天一个温柔的收尾吧，你想准备睡觉，还是直接休息？';
  $('.desktop-bottom p').textContent='手机桌面模拟 · 睡前提醒即将送达';
  desktop.focus({preventScroll:true});
  timer=setTimeout(()=>{
   banner.hidden=false;
   $('.desktop-bottom p').textContent='手机桌面模拟 · 轻点通知，进入晚安花园';
  },2000);
 }
 function openApp(){
  if(opening)return;
  opening=true;clearTimeout(timer);
  // Return to the two entry choices without deleting notes, flowers or preferences.
  Night.reset();stopVoice();modalClose();
  // A normal refresh keeps drafts and last night's garden. Replay returns home.
  if(replaying || !['workChoice','focus','focusDone','work','tasks','wait','stop','land','morning'].includes(N.stage)){
   Object.assign(N,{stage:'home',trail:[],origin:Date.now(),offset:0,stopped:false,scene:'',until:null});
   delete N.frozen;
  }
  replaying=false;
  persist();go('tonight');checkTime();
  shell.inert=false;desktop.inert=true;desktop.classList.add('is-opening');shell.classList.add('app-arriving');
  timer=setTimeout(()=>{
   desktop.hidden=true;replay.hidden=false;
   $('#guide h1')?.focus({preventScroll:true});
  },matchMedia('(prefers-reduced-motion: reduce)').matches?0:650);
 }
 banner.onclick=openApp;get('desktopApp').onclick=openApp;replay.onclick=()=>{replaying=true;showDesktop()};
 showDesktop();
})();

// One player for the entire evening. Entering scenes comes from the home tap.
const eveningAudio = (() => {
  const track = document.getElementById('eveningTrack');
  const key = document.getElementById('eveningToggle');
  let active = false, muted = false, listening = false, stoppedByBrowser = false;
  let ctx, gain, source, timer, turn = 0;
  const level = .22;
  function paint(){
    key.hidden = !active; document.body.toggleAttribute('data-music',active);
    const on = active && !muted && !stoppedByBrowser;
    const label = on ? '关闭背景音乐' : '播放背景音乐';
    key.setAttribute('aria-pressed', String(on));
    key.title = label;
    key.setAttribute('aria-label', label);
  }
  function prepare(){
    if (source) {
      if (ctx.state !== 'running') ctx.resume().catch(()=>{});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ctx = new AC();
      gain = ctx.createGain();
      gain.gain.value = 0;
      source = ctx.createMediaElementSource(track);
      source.connect(gain).connect(ctx.destination);
      if (ctx.state !== 'running') ctx.resume().catch(()=>{});
    } catch {
      gain = null;
      track.volume = 0;
    }
  }
  function fade(value, seconds){
    clearInterval(timer);
    if (gain) {
      const param = gain.gain, time = ctx.currentTime;
      const start = param.value;
      param.cancelScheduledValues(time);
      param.setValueAtTime(start,time);
      param.linearRampToValueAtTime(value,time+seconds);
    } else {
      const start = track.volume, time = performance.now();
      timer = setInterval(()=>{
        const t = Math.min(1,(performance.now()-time)/(seconds*1000));
        track.volume = start*(1-t) + value*t;
        if(t===1) clearInterval(timer);
      },40);
    }
  }
  function mix(){
    const id = ++turn;
    paint();
    if (!active || muted || listening) {
      const duration = !active && N.stage==='asleep' ? 2.8 : .14;
      if(!track.paused) fade(0,duration);
      setTimeout(()=>{
        if(id !== turn) return;
        track.pause();
        if(!active && track.readyState) track.currentTime = 0;
      },duration*1000+25);
      return;
    }
    prepare();
    stoppedByBrowser = false;
    paint();
    const play = track.play();
    fade(level,1.8);
    if(play) play.catch(()=>{
      if(id!==turn) return;
      stoppedByBrowser = true;
      paint();
      notify('点一下右上角的音符，就能播放音乐。');
    });
  }
  key.onclick = () => {
    muted = !muted && !stoppedByBrowser;
    mix();
  };
  function sync(){
    const next = page==='tonight' && !['home','asleep','morning'].includes(N.stage) && !document.querySelector('.shell').inert;
    if(active===next) return;
    active=next;
    mix();
  }
  function speech(on){
    if(listening===on) return;
    listening=on;
    if(active) mix();
  }
  window.addEventListener('pagehide',()=>{++turn; track.pause()});
  window.addEventListener('pageshow',e=>{if(e.persisted && active) mix()});
  return {sync,speech};
})();

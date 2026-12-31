const fit=()=>document.documentElement.style.setProperty('--fit',Math.min((innerHeight-32)/864,(innerWidth-40)/410))
fit()
window.addEventListener('resize',fit)
document.querySelector('#switch').onclick=e=>{
  e.target.textContent=document.body.classList.toggle('wide')?'手机版':'网页版'
}
const full=document.querySelector('#full')
full.hidden=!document.fullscreenEnabled
full.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
document.onfullscreenchange=()=>full.textContent=document.fullscreenElement?'退出全屏':'全屏'


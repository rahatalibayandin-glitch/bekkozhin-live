// made in rakhatali
const scene = document.querySelector('#poet');
const video = document.querySelector('#portraitVideo');
const status = document.querySelector('#status');
const progress = document.querySelector('#progress');
const clock = document.querySelector('#clock');
let attempted = false, version = 0;
const format = t => `${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
function updateTime(){ const duration = Number.isFinite(video.duration) ? video.duration : 20; progress.value = video.currentTime/duration; clock.textContent = `${format(video.currentTime)} / ${format(duration)}`; }
async function play(){
  attempted = true;
  if(!video.paused && !video.ended) return;
  const id = ++version;
  if(video.ended) video.currentTime = 0;
  try { await video.play(); } catch(e){ if(id===version) status.textContent = 'Бейнені бастау үшін «Тыңдау» батырмасын басыңыз.'; }
}
function stop(){ version++; attempted = true; video.pause(); video.currentTime=0; updateTime(); status.textContent=''; }
video.addEventListener('playing',()=>{scene.classList.add('speaking');status.textContent='Үндеу оқылуда…';});
video.addEventListener('pause',()=>scene.classList.remove('speaking'));
video.addEventListener('ended',()=>{scene.classList.remove('speaking');status.textContent='Үндеу аяқталды. Қайта тыңдай аласыз.';});
video.addEventListener('error',()=>{scene.classList.remove('speaking');status.textContent='Бейне жүктелмеді. Қайта көріңіз.';});
video.addEventListener('timeupdate',updateTime);video.addEventListener('loadedmetadata',updateTime);
document.querySelector('#play').onclick=play;document.querySelector('#stop').onclick=stop;
document.querySelector('#enter').onclick=play;
if('IntersectionObserver' in window){new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){scene.classList.add('visible');if(!attempted)play();}}},{threshold:0,rootMargin:'0px 0px -35% 0px'}).observe(scene);}
else scene.classList.add('visible');

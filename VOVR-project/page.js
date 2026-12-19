const motion = document.querySelector('#motion');
const full = document.querySelector('#full');
const previews = Array.from(document.querySelectorAll('.compare'), panel => {
  const video = panel.querySelector('video');
  const range = panel.querySelector('input');
  const canvas = panel.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const draw = frame => ctx.drawImage(frame,624,0,624,464,0,0,624,464);
  const poster = new Image();
  poster.onload = () => { if (video.readyState < 2) draw(poster); };
  poster.src = video.poster;
  range.oninput = () => {
    panel.style.setProperty('--pos', range.value+'%');
    range.setAttribute('aria-valuetext', range.value+'% input, '+(100-range.value)+'% VOVR');
  };
  range.oninput();
  video.onloadeddata = () => draw(video);
  if (video.requestVideoFrameCallback) {
    const paint = () => {
      draw(video);
      video.requestVideoFrameCallback(paint);
    };
    video.requestVideoFrameCallback(paint);
  } else {
    video.onplaying = function paint() {
      if (!video.paused) {draw(video); requestAnimationFrame(paint);}
    };
  }
  return video;
});
let enabled = !matchMedia('(prefers-reduced-motion: reduce)').matches;
let visible = false;
function sync() {
  const run = enabled && visible && !document.hidden && full.paused;
  motion.textContent = enabled ? 'Ⅱ  Pause previews' : '▶  Play previews';
  for (const v of previews) {
    if (run) v.play().catch(e => {
      if (e.name === 'NotAllowedError' && enabled) {enabled=false; sync();}
    });
    else v.pause();
  }
}
motion.onclick = () => { enabled=!enabled; if(enabled) full.pause(); sync(); };
document.addEventListener('visibilitychange',sync);
full.onplay=sync;
full.onpause=sync;
new IntersectionObserver(([e])=>{ visible=e.isIntersecting; sync(); }).observe(document.querySelector('#results'));
document.querySelector('.primary').onclick = () => full.play().catch(()=>{});
document.querySelector('#copy').onclick = async function() {
  const bib=document.querySelector('#bib');
  try {
    await navigator.clipboard.writeText(bib.textContent);
    this.textContent='Copied!';
  } catch {
    const r=document.createRange();
    r.selectNodeContents(bib);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    this.textContent='Text selected';
  }
  setTimeout(()=>this.textContent='Copy BibTeX',1800);
};
new IntersectionObserver(([e]) => {
  if (!e.isIntersecting && !full.paused) full.pause();
}).observe(full);

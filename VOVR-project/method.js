// The two conditioning paths meet at the DiT. Times below are in seconds.
(() => {
const $ = id => document.getElementById(id);
const chapters = [
  [0, 'Encode the input', 'The bidirectional autoencoder (AE) reads a low-quality video in chunks.'],
  [3.4, 'Look both ways', 'A causal AE sees the past and present. Our AE also sees the next chunk to recover structure.'],
  [9, 'Extract visual cues', 'Two branches describe how objects move and what they look like.'],
  [13.6, 'Combine tokens', 'Optical flow tracks motion from the anchor frame. DINOv2 encodes its content. We join both token sequences.'],
  [19.6, 'Predict velocity', 'The restoration DiT uses the structural latent and visual tokens to predict a velocity in latent space.'],
  [25, 'Train with guidance', 'For classifier-free guidance (CFG), we weaken the input latent instead of dropping the visual conditions.']
];
const end=32;
const colors={flow:'#cb514a',sem:'#c07112',ae:'#378761',blue:'#2873af',cfg:'#b48617',hint:'#788b9b',ink:'#334c60'};
const defs=Object.entries(colors).map(([k,c])=>`<marker id="arr-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5 0 10 2.5 5Z" fill="${c}"/></marker>`).join('');
const layers=[];
function add(t,html,d=.5,type='show'){
  layers.push({t,d,type,html});
}
function rect(x,y,w,h,fill,stroke,rx=10){
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" stroke="${stroke}" stroke-width="2" fill="${fill}"/>`;
}
function txt(x,y,s,cls='',color='currentColor',align='middle'){
 return `<text class="${cls}" x="${x}" y="${y}" text-anchor="${align}" fill="${color}">${s}</text>`;
}
function box(x,y,w,h,s,fill,c){
 return rect(x,y,w,h,fill,colors[c])+s.split('|').map((line,j)=>txt(x+w/2,y+h/2+7+(j-(s.split('|').length-1)/2)*26,line,'label')).join('');
}
function line(t,path,c='ae',d=.7,arrow=true){
 add(t,`<path d="${path}" stroke="${colors[c]}" stroke-width="${c==='hint'?2.3:3.4}" fill="none" stroke-linejoin="round" stroke-linecap="round" pathLength="1"${arrow?' marker-end="url(#arr-'+c+')"':''}/>`,d,'line');
}
function pic(name,x,y,w,h=w){
 return `<image href="media/${name}.png" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
}
const sub=s=>`<tspan dy="6" font-size="17">${s}</tspan>`;
const z='z<tspan dy="-11" font-size="17">LQ</tspan>';
const token=(x,y,c)=>rect(x,y,19,19,c==='flow'?'#fad6d1':'#ffe2ae',colors[c],3);
function row(x,y,c){return token(x,y,c)+token(x+24,y,c)+txt(x+58,y+15,'…','sub')+token(x+74,y,c)}
// (a) All three input frames feed the same autoencoder.
add(0,txt(19,34,'(a)  Overall pipeline','label',colors.ae,'start'));
for(let k=2;k>=0;k--){
 const x=18+k*13,y=225-k*14;
 add(.12+(2-k)*.16,rect(x-1,y-1,164,132,'white','#405568',2)+pic('input'+(k||''),x,y,162,130));
}
add(.55,txt(100,385,'LQ video','label'));
line(.88,'M208 276H272');
add(1.54,box(275,220,184,112,'Bidirectional|AE','#e4f4ea','ae'));
// (b) Current chunk receives evidence from N-1, N and N+1 only on the left.
line(3.4,'M303 332L94 420','hint',.8,false);
line(3.4,'M428 332L502 420','hint',.8,false);
add(4.15,rect(12,420,525,249,'#f9fbfc','#cdd9e2',13)+txt(31,451,'(b)  AE comparison','label',colors.ink,'start')+
 txt(143,487,'Bidirectional','label',colors.ae)+txt(405,487,'Causal','label',colors.blue)+
 '<path d="M274 467V653" stroke="#cdd9e2" stroke-width="2" stroke-dasharray="5 5"/>');
for (let b=0;b<2;b++){
 const x=30+b*262;
 const color=b?'blue':'ae';
 for(let j=0;j<3;j++){
   const active=!(b&&j===2), y=502+51*j;
   add(4.6+j*.16,rect(x,y,108,38,active?'white':'#f0f2f5',active?'#b6c7d0':'#e2e7ec',6)+txt(x+54,y+25,['Chunk N−1','Chunk N','Chunk N+1'][j],'sub',active?'#253e53':'#84929d'));
   if(active) line(5.16+j*.12,`M${x+108} ${y+19}L${x+139} ${558+14*j}`,color,.44);
 }
 add(5.92,rect(x+141,549,89,46,b?'#deebfc':'#d8f4e4',colors[color],7)+txt(x+185,578,'Chunk N','sub'));
}
line(6.7,'M459 276H535');
add(7.35,'<path d="M538 223l20-20h107v106l-20 21" fill="#ea995d" stroke="#bb6c39" stroke-width="2"/>'+pic('latent',538,223,107)+txt(592,366,z,'math'));
// Motion and semantic features are extracted in parallel.
line(9,'M127 197V107H229','flow',.75,false);
line(9.72,'M229 107V59H257','flow',.42);
line(9.72,'M229 107V151H257','sem',.42);
add(10.12,box(260,31,221,56,'Motion extractor','#ffe8e5','flow')+
 box(260,123,221,56,'Semantic extractor','#fff1d7','sem'));
line(10.68,'M481 59H519','flow',.35);
line(10.68,'M481 151H519','sem',.35);
for(const [y,c,label] of [[49,'flow','mot'],[141,'sem','sem']]){
 add(11.03,row(528,y,c)+txt(575,y+43,'c'+sub(label),'math',colors[c]),1.94,'bob');
}
// (c) Token construction, then concatenation.
line(13.6,'M624 59L807 31','hint',.65);
line(13.6,'M624 151L807 193','hint',.65);
add(14.2,rect(810,10,300,345,'#fffaf5','#e9c6af',12)+txt(960,42,'(c)  Token extractor details','label','#9e4232')+
 box(898,59,124,40,'Chunk N','#ffffff','hint'));
line(14.64,'M930 99V111H885V133','ink',.42);
line(14.64,'M991 99V111H1033V133','ink',.42);
add(15,rect(822,135,126,39,'white','#d5c7b7')+txt(885,161,'Anchor frame','sub')+
 rect(968,135,130,39,'white','#d5c7b7')+txt(1033,161,'Other frames','sub'));
line(15.35,'M885 174V216','sem',.4);
line(15.35,'M920 174V195H1007V216','flow',.46);
line(15.35,'M1052 174V216','flow',.4);
add(15.78,txt(885,239,'DINOv2','label',colors.sem)+txt(1033,239,'Optical flow','label',colors.flow));
line(16.12,'M885 246V265','sem',.32);
line(16.12,'M1033 246V265','flow',.32);
add(16.43,row(839,270,'sem')+row(987,270,'flow')+txt(885,327,'c'+sub('sem'),'math',colors.sem)+txt(1033,327,'c'+sub('mot'),'math',colors.flow));
line(16.98,'M625 59H645V105H690','flow',.56);
line(16.98,'M625 151H645V105H690','sem',.56);
add(17.5,txt(719,38,'Concat','sub')+token(701,56,'flow')+token(701,81,'flow')+token(701,106,'sem')+token(701,131,'sem'),1.75,'bob');
// Simultaneous structural and token inputs.
line(19.6,'M665 275H695V442H738','ae',1.1);
line(19.6,'M722 105H766V383','ae',1.1);
add(20.67,box(740,386,180,112,'Restoration|DiT','#e4f4ea','ae'));
line(21.65,'M920 442H962','ae',.78);
add(22.4,box(965,394,144,96,'Predicted|velocity','#eef8f1','ae'));
// CFG is a training branch. The visual tokens stay in place.
add(25,rect(743,548,364,111,'#fffaf0','#e5cb89')+txt(925,579,'CFG training','label','#735610')+
 '<path d="M768 606h37" stroke="#378761" stroke-width="4"/><path d="M768 636h37" stroke="#b48617" stroke-width="4"/>'+
 txt(820,612,'Fully conditioned','','#254938','start')+txt(820,642,'Partially conditioned','','#755711','start'));
line(26.1,'M592 377V438','cfg',.62);
add(26.69,txt(592,465,'×','math',colors.cfg)+txt(618,465,'α ∈ (0, 1)','sub','#755711','start'));
line(27.13,'M592 476V531','cfg',.58);
add(27.68,pic('weak',538,518,125)+txt(596,659,z+'<tspan dx="-23" dy="20" font-size="17">weak</tspan>','math'));
line(28.55,'M648 579H712V472H738','cfg',1.03);

$('drawing').innerHTML = `<svg viewBox="0 0 1120 680" role="img" aria-label="VOVR method. Input frames supply structure, motion and semantics to a restoration transformer. A weakened latent provides partial conditioning during training."><defs>${defs}</defs>${layers.map(o=>'<g>'+o.html+'</g>').join('')}</svg>`;
const groups=$('drawing').querySelectorAll('svg > g');
layers.forEach((o,i)=>o.g=groups[i]);
const buttons=chapters.map(([start,title,detail],i)=>{
 const button=document.createElement('button');
 button.className='step';
 button.innerHTML=`<span class="num">${i+1}</span><span><strong>${title}</strong><small>${detail}</small></span>`;
 button.onclick=()=>{overview=false;playing=false;jump((chapters[i+1]?.[0]??end)-.05)};
 $('steps').append(button);
 return button;
});
$('zoom').onclick=()=>{
 const expanded=$('drawing').classList.toggle('zoomed');
 $('zoom').textContent=expanded?'Fit figure':'Zoom in';
 $('zoom').setAttribute('aria-pressed',expanded);
};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let overview=reduce,playing=!reduce,visible=false,position=0,previous=0,frame=0,current=-2;
const clamp=x=>Math.max(0,Math.min(1,x));
function render() {
 const now=overview?end:position;
 const index=overview?-1:chapters.reduce((i,[start],j)=>now>=start?j:i,0);
 if(index!==current){
   current=index;
   buttons.forEach((b,i)=>b.setAttribute('aria-current',i===index?'step':'false'));
 }
 for(const layer of layers){
   const {g,t,d,type}=layer;
   const p=clamp((now-t)/d);
   const amount=type==='bob'?clamp(p*5):p;
   const callout=t===13.6;
   const key=callout ? now : p;
   if(layer.last===key)continue;
   layer.last=key;
   g.style.opacity=callout?Math.min(amount,1-clamp((now-16.8)*2)):amount;
   if(type==='line'){
     const path=g.firstElementChild;
     path.style.strokeDasharray='1';
     path.style.strokeDashoffset=1-p;
     path.style.markerEnd=p<.97?'none':'';
   } else if(type==='bob'){
     g.setAttribute('transform','translate(0 '+(-9*Math.sin(p*Math.PI*3)*Math.sin(p*Math.PI))+')');
   }
 }
 $('time').value=now;
 $('time').setAttribute('aria-valuetext',overview?'Full figure':chapters[index][1]);
}
function tick(stamp){
 if(previous) position+=Math.min(100,stamp-previous)/1000;
 previous=stamp;
 if(position>=end)position=0;
 render();
 frame=requestAnimationFrame(tick);
}
function syncPlayer(){
 cancelAnimationFrame(frame);
 previous=0;
 $('overview').setAttribute('aria-pressed',overview);
 $('overview').textContent=overview?'Step view':'Full figure';
 $('play').textContent=playing&&!overview?'Pause':'Play';
 render();
 if(visible&&playing&&!overview&&!document.hidden)frame=requestAnimationFrame(tick);
}
function jump(value){position=value;syncPlayer()}
$('restart').onclick=()=>{overview=false;playing=true;jump(0)};
$('overview').onclick=()=>{overview=!overview;syncPlayer()};
$('play').onclick=()=>{
 playing=overview||!playing;
 overview=false;
 if(position>=end-.1)position=0;
 syncPlayer();
};
$('time').oninput=e=>{playing=false;overview=false;jump(Number(e.target.value))};
document.addEventListener('visibilitychange',syncPlayer);
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting;
 syncPlayer();
},{threshold:0.25}).observe($('drawing'));
syncPlayer();
})();

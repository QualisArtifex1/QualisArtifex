'use strict';
// Classical Mythology lecture player. Progress lives in localStorage on this device.
const UNITS=[
 ['Understanding Myth',[1,2,3]],
 ['Creation and the Olympians',[4,5,6]],
 ['Demeter and the Mysteries',[7,8]],
 ['The Olympian Gods',[9,10,11,12]],
 ['Heroes',[13,14,15,16]],
 ['Troy and the House of Atreus',[17,18,19]],
 ['Tragedy and Monsters',[20,21]],
 ['Rome and Beyond',[22,23,24]]
];
const LECTURES=[
 ['Introduction','01-introduction',1926],
 ['What Is Myth?','02-what-is-myth',1836],
 ['Why Is Myth?','03-why-is-myth',1808],
 ['First Was Chaos','04-first-was-chaos',1880],
 ['The Reign of the Olympians','05-the-reign-of-the-olympians',1866],
 ['Immortals and Mortals','06-immortals-and-mortals',1870],
 ['Demeter, Persephone, and the Conquest of Death','07-demeter-persephone-and-the-conquest-of-death',1842],
 ['The Eleusinian Mysteries and the Afterlife','08-the-eleusinian-mysteries-and-the-afterlife',1851],
 ['Apollo and Artemis','09-apollo-and-artemis',1803],
 ['Hermes and Dionysos','10-hermes-and-dionysos',1891],
 ['Laughter-Loving Aphrodite','11-laughter-loving-aphrodite',1882],
 ['Culture, Prehistory, and the “Great Goddess”','12-culture-prehistory-and-the-great-goddess',1928],
 ['Humans, Heroes, and Half-Gods','13-humans-heroes-and-half-gods',1909],
 ['Theseus and the “Test-and-Quest” Myth','14-theseus-and-the-test-and-quest-myth',1885],
 ['From Myth to History and Back Again','15-from-myth-to-history-and-back-again',1787],
 ['The Greatest Hero of All','16-the-greatest-hero-of-all',1903],
 ['The Trojan War','17-the-trojan-war',1861],
 ['The Terrible House of Atreus','18-the-terrible-house-of-atreus',1871],
 ['Blood Vengeance, Justice, and the Furies','19-blood-vengeance-justice-and-the-furies',1922],
 ['The Tragedies of King Oedipus','20-the-tragedies-of-king-oedipus',1860],
 ['Monstrous Females and Female Monsters','21-monstrous-females-and-female-monsters',1914],
 ['Roman Founders, Roman Fables','22-roman-founders-roman-fables',1831],
 ['“Gods Are Useful”','23-gods-are-useful',1850],
 ['From Ovid to the Stars','24-from-ovid-to-the-stars',1770]
].map(([title,slug,dur],i)=>({n:i+1,title,dur,src:'audio/'+slug+'.m4a',thumb:'thumbs/'+String(i+1).padStart(2,'0')+'.jpg',
 unit:UNITS.find(u=>u[1].includes(i+1))[0]}));
const TOTAL=LECTURES.length,FINISH_MARGIN=20,KEY='qa-mythology-lectures-v1';
const $=id=>document.getElementById(id);
const audio=$('audio');

let store;
try{store=JSON.parse(localStorage.getItem(KEY))||{}}catch{store={}}
store.p=store.p||{};store.rate=store.rate||1;
const rec=n=>store.p[n]||(store.p[n]={pos:0,done:false});
function save(){try{localStorage.setItem(KEY,JSON.stringify(store))}catch{}}

const fmt=s=>{s=Math.max(0,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=String(s%60).padStart(2,'0');return h?h+':'+String(m).padStart(2,'0')+':'+x:m+':'+x};
const mins=s=>Math.max(1,Math.round(s/60))+' min';
const lec=n=>LECTURES[n-1];
const posOf=n=>n===current&&audio.readyState>0?audio.currentTime:rec(n).pos;
const durOf=n=>n===current&&isFinite(audio.duration)&&audio.duration>0?audio.duration:lec(n).dur;

let current=0,dragging=false,lastSave=0,lastPosState=0;

// ---------- Build list ----------
const rows={};
for(const [name,ids] of UNITS){
 const sec=document.createElement('section');sec.className='unit';
 const h=document.createElement('h2'),label=document.createElement('span'),count=document.createElement('small');
 label.textContent=name;h.append(label,count);sec.append(h);
 const ol=document.createElement('ol');
 for(const n of ids){
  const L=lec(n),li=document.createElement('li');li.className='lecture';
  const open=document.createElement('button');open.type='button';open.className='open';
  open.innerHTML='<span class="thumb"><img alt="" loading="lazy" width="64" height="64"></span><span class="info"><span class="title"><b></b><span></span></span><span class="meta"></span><span class="bar"><span></span></span></span>';
  open.querySelector('img').src=L.thumb;
  open.querySelector('.title b').textContent=n+'.';
  open.querySelector('.title span').textContent=L.title;
  open.onclick=()=>{if(n===current)toggle();else load(n,true)};
  const lab=document.createElement('label');lab.className='done';
  const box=document.createElement('input');box.type='checkbox';
  box.setAttribute('aria-label','Mark lecture '+n+', '+L.title+', as completed');
  box.onchange=()=>{rec(n).done=box.checked;if(box.checked&&n!==current)rec(n).pos=0;save();refresh()};
  const sr=document.createElement('span');sr.className='sr';sr.textContent='Completed';
  lab.append(box,sr);li.append(open,lab);ol.append(li);
  rows[n]={li,open,box,meta:open.querySelector('.meta'),fill:open.querySelector('.bar span'),unitCount:count,ids};
 }
 sec.append(ol);$('units').append(sec);
}

function rowState(n){
 const r=rec(n),d=durOf(n),pos=posOf(n);
 if(r.done)return{pct:100,text:'Completed · '+mins(d)};
 if(pos>1)return{pct:Math.min(100,pos/d*100),text:mins(d-pos)+' left of '+mins(d)};
 return{pct:0,text:mins(d)};
}
function paintRow(n){
 const R=rows[n],s=rowState(n);
 R.fill.style.width=s.pct+'%';R.meta.textContent=s.text;
 R.box.checked=rec(n).done;R.li.classList.toggle('is-done',rec(n).done);
 R.li.classList.toggle('current',n===current);
 R.li.classList.toggle('playing',n===current&&!audio.paused);
 R.open.setAttribute('aria-label',(n===current&&!audio.paused?'Pause':'Play')+' lecture '+n+', '+lec(n).title+'. '+s.text);
}
function refresh(){
 LECTURES.forEach(L=>paintRow(L.n));
 for(const [,ids] of UNITS){const d=ids.filter(n=>rec(n).done).length;rows[ids[0]].unitCount.textContent=d+' / '+ids.length}
 const done=LECTURES.filter(L=>rec(L.n).done).length;
 $('done-count').textContent=done;$('overall-fill').style.width=done/TOTAL*100+'%';$('overall-meter').setAttribute('aria-valuenow',done);
 paintContinue();
}

// ---------- Continue listening ----------
function suggestion(){
 const last=store.last;
 if(last&&!rec(last).done)return last;
 const started=LECTURES.filter(L=>!rec(L.n).done&&rec(L.n).pos>1).sort((a,b)=>(rec(b.n).at||0)-(rec(a.n).at||0))[0];
 if(started)return started.n;
 const next=LECTURES.find(L=>!rec(L.n).done&&(!last||L.n>last))||LECTURES.find(L=>!rec(L.n).done);
 return next&&next.n;
}
function paintContinue(){
 const n=suggestion(),box=$('continue');
 if(!n||(n===current&&!audio.paused)){box.hidden=true;return}
 const L=lec(n),pos=posOf(n),started=pos>1;
 box.hidden=false;
 $('continue-kicker').textContent=started?'Continue listening':LECTURES.some(x=>rec(x.n).done)?'Up next':'Start here';
 $('continue-thumb').src=L.thumb;
 $('continue-title').textContent=n+'. '+L.title;
 $('continue-meta').textContent=started?'Resume at '+fmt(pos)+' · '+mins(durOf(n)-pos)+' left':L.unit+' · '+mins(L.dur);
 $('continue-play').firstChild.textContent=started?'Resume ':'Play ';
 $('continue-play').onclick=()=>{if(n===current)audio.play();else load(n,true)};
}

// ---------- Playback ----------
function load(n,autoplay){
 if(current&&current!==n)persist(true);
 const L=lec(n),r=rec(n);
 current=n;store.last=n;save();
 const start=r.done||r.pos>=L.dur-FINISH_MARGIN?0:r.pos;
 audio.src=L.src;
 audio.addEventListener('loadedmetadata',()=>{
  if(start>0)audio.currentTime=start;
  audio.playbackRate=store.rate;
  refresh();
 },{once:true});
 audio.playbackRate=store.rate;audio.defaultPlaybackRate=store.rate;
 $('player').hidden=false;sizePlayer();
 $('now-thumb').src=L.thumb;$('now-title').textContent=n+'. '+L.title;$('now-unit').textContent=L.unit;
 $('seek').max=Math.round(L.dur);setSeek(start,L.dur);
 $('prev').disabled=n===1;$('next').disabled=n===TOTAL;
 mediaMeta(L);
 if(autoplay)audio.play().catch(()=>{});
 refresh();
}
function toggle(){if(!current)return;audio.paused?audio.play().catch(()=>{}):audio.pause()}
function skip(sec){if(!current)return;const d=durOf(current);audio.currentTime=Math.min(Math.max(0,audio.currentTime+sec),d-.5);persist(true)}
function persist(force){
 if(!current)return;const now=Date.now();
 if(!force&&now-lastSave<5000)return;lastSave=now;
 const r=rec(current),t=audio.currentTime;
 if(!(t>=0))return;
 r.pos=t;r.at=now;
 if(!r.done&&t>=durOf(current)-FINISH_MARGIN&&t>60)r.done=true;
 save();
}
function setSeek(t,d){
 const s=$('seek');if(!dragging)s.value=t;
 s.style.setProperty('--fill',(d?Math.min(100,(dragging?+s.value:t)/d*100):0)+'%');
 $('elapsed').textContent=fmt(dragging?+s.value:t);
 $('remaining').textContent='-'+fmt(d-(dragging?+s.value:t));
}
audio.addEventListener('timeupdate',()=>{
 if(!current)return;
 const d=durOf(current);setSeek(audio.currentTime,d);
 const wasDone=rec(current).done;persist(false);
 paintRow(current);
 if(rec(current).done!==wasDone)refresh();
 const now=Date.now();if(now-lastPosState>4000){lastPosState=now;positionState()}
});
audio.addEventListener('durationchange',()=>{if(current&&isFinite(audio.duration))$('seek').max=Math.round(audio.duration)});
audio.addEventListener('play',playState);
audio.addEventListener('pause',()=>{persist(true);playState()});
audio.addEventListener('ratechange',positionState);
audio.addEventListener('ended',()=>{
 const r=rec(current);r.done=true;r.pos=0;r.at=Date.now();save();
 const n=current;current=0; // finished: don't let load() re-save its end position
 if(n<TOTAL)load(n+1,false);else{current=n;refresh()}
});
function playState(){
 const playing=!audio.paused;
 $('play-icon').setAttribute('d',playing?'M6 5h4v14H6zM14 5h4v14h-4z':'M8 5v14l11-7z');
 $('play').setAttribute('aria-label',playing?'Pause':'Play');
 if('mediaSession' in navigator)navigator.mediaSession.playbackState=playing?'playing':'paused';
 positionState();refresh();
}

// ---------- Controls ----------
$('play').onclick=toggle;
$('back15').onclick=()=>skip(-15);
$('fwd15').onclick=()=>skip(15);
$('prev').onclick=()=>{if(current>1)load(current-1,!audio.paused)};
$('next').onclick=()=>{if(current<TOTAL)load(current+1,!audio.paused)};
const seek=$('seek');
seek.addEventListener('input',()=>{dragging=true;setSeek(+seek.value,durOf(current))});
seek.addEventListener('change',()=>{audio.currentTime=+seek.value;dragging=false;persist(true);setSeek(+seek.value,durOf(current))});
const speed=$('speed');
speed.value=String(store.rate);
speed.onchange=()=>{store.rate=+speed.value;audio.playbackRate=store.rate;audio.defaultPlaybackRate=store.rate;save()};

// ---------- Lock screen / background playback ----------
function mediaMeta(L){
 if(!('mediaSession' in navigator))return;
 const art=new URL(L.thumb,location.href).href;
 navigator.mediaSession.metadata=new MediaMetadata({title:L.n+'. '+L.title,artist:'Classical Mythology',album:L.unit,artwork:[{src:art,sizes:'248x248',type:'image/jpeg'}]});
}
function positionState(){
 if(!('mediaSession' in navigator)||!navigator.mediaSession.setPositionState||!current)return;
 const d=durOf(current);
 try{navigator.mediaSession.setPositionState({duration:d,playbackRate:audio.playbackRate||1,position:Math.min(audio.currentTime||0,d)})}catch{}
}
if('mediaSession' in navigator){
 const set=(a,f)=>{try{navigator.mediaSession.setActionHandler(a,f)}catch{}};
 set('play',()=>audio.play());
 set('pause',()=>audio.pause());
 set('seekbackward',e=>skip(-(e.seekOffset||15)));
 set('seekforward',e=>skip(e.seekOffset||15));
 set('seekto',e=>{audio.currentTime=e.seekTime;persist(true);positionState()});
 set('previoustrack',()=>{if(current>1)load(current-1,true)});
 set('nexttrack',()=>{if(current<TOTAL)load(current+1,true)});
}

// ---------- Layout and saving on exit ----------
function sizePlayer(){document.body.style.setProperty('--player-h',$('player').hidden?'0px':$('player').offsetHeight+'px')}
window.addEventListener('resize',sizePlayer);
window.addEventListener('pagehide',()=>persist(true));
document.addEventListener('visibilitychange',()=>{if(document.hidden)persist(true)});

// Cue the last lecture (paused) so the player is ready to resume.
refresh();
if(store.last&&!rec(store.last).done)load(store.last,false);

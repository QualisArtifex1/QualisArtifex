let chosen=0;
const pages=new URL('assets/linked-pages/',location.href).href;
// Our own pages open in this tab; other sites open in a new one.
const ours=url=>url.origin===location.origin||url.origin==='https://qualisartifex.com'||(url.protocol==='https:'&&url.hostname.endsWith('.qualisartifex.com'));
const volumes=[
 ['Annotate Text','cicero','Cicero denounces Catiline'],
 ['Textbook','02','The School of Athens',[...Array.from({length:20},(_,j)=>['Chapter '+(j+1),'textbook/chapter-'+(j+1)+'.html']),['Vocabulary Scenes','textbook/scenes/index.html'],['Textbook Flashcards','latin-flash-cards.html']]],
 ['Practice','03','Pollice Verso',[['Frog Game','frog-game.html'],['Declension Chart','declension-architect.html'],['Declension Racer','declension-chart-game.html'],['Verb ID','verb-id-hard-mode.html'],['Case ID','noun-id-game.html'],['Conjugation ID','https://verbs.qualisartifex.com/'],['Declension Dash','https://declension-dash-latin-arcade.qualisartifex.chatgpt.site/'],['Latin Quick Reference','latin-quick-reference.html'],['Ordo','ordo.html']]],
 ['Cornology','04','The Oath of the Horatii',[['Game of Life','conways-game-of-life.html'],['Double Pendulum','double-pendulum.html'],['Plinko','plinko.html'],['Wheel of the Fates','wheel-of-the-fates.html'],['Daily Stoic','https://stoicism.qualisartifex.com/'],['Radix Daily','https://radix.qualisartifex.com/'],['Mono No Aware','https://mono.qualisartifex.com/']]],
 ['Teams / Clubs','05','The Course of Empire · Destruction',[['Quiz Bowl · Tournament scoring','https://quizbowl.qualisartifex.com/'],['Quiz Bowl · Practice scoring','https://practiceQB.qualisartifex.com/'],['Quiz Bowl · Practice notes','https://StudyQB.qualisartifex.com/'],['Finance Club · Portfolio','https://finance.qualisartifex.com/']]],
 ['Tools / Resources','08','The Pantheon in Rome',[['Roman Army Atlas','https://atlas.qualisartifex.com/'],['Maps · Roman Roads (ORBIS)','https://orbis.stanford.edu/'],['AP Reading · Commentary','https://drive.google.com/file/d/1sBjjhkNOiDnHnQ6Oy4hqgf_Z2fVS7Bv3/view?usp=sharing'],['AP Reading · Word List','ap-vocabulary-papyrus-tabs.html'],['Latin Dictionary','latin-dictionary/index.html'],['Flash Cards','https://flashcards.qualisartifex.com/'],['Latin Quick Reference','latin-quick-reference.html'],['Maps · Ancient Campaigns Map','https://maps.qualisartifex.com/']]],
 ['Mythology','07','Saturn Devouring His Son',[['Lectures · Listen to all 24 lectures','mythology-lectures/index.html'],['Art · Art slideshows by unit','mythology-art/index.html'],['Explainer Videos · Watch explainer videos','mythology-videos/index.html'],['Game · Play Minotaur','minotaur/index.html']]]
];
const template=$('spine').outerHTML;
const spines=volumes.map(([title,file,alt],i)=>{
 let b=$('spine');
 if(i){
 const lines=title.split(' / '),labels=lines.map((l,k)=>'<text x="70" y="'+(lines.length===1?81:k?101:64)+'" textLength="'+Math.min(124,17*l.length)+'" lengthAdjust="spacingAndGlyphs">'+l.toUpperCase()+'</text>').join('')+(lines.length===2?'<text x="70" y="81" style="font-size:17px">/</text>':'');
 let html=template.replace(/<g id="letters">.*?<\/g>/,'').replace(/<text .*?<\/text><text .*?<\/text>/g,labels);
 for(const key of ['spine','leaf','type','spark','rule','grain'])html=html.replaceAll('id="'+key+'"','id="'+key+i+'"').replaceAll('#'+key,'#'+key+i);
 $('stage').insertAdjacentHTML('beforeend',html);b=$('spine'+i);
 b.style.left=[0,33.13,40.45,47.78,55.1,62.45,69.8][i]+'%';
 b.querySelectorAll('text').forEach(el=>el.style.fill='url(#leaf'+i+')');
 }
 b.querySelector('[id^=spark]').classList.add('shine');
 b.setAttribute('aria-label','Open '+title);
 b.onpointerenter=b.onfocus=b.onpointerdown=()=>{if(typeof warm==='function')warm(i)};
 b.onclick=()=>{if(mode!=='home')return;chosen=i;$('scene').src=file+'.webp';$('scene').alt=alt;play(true)};
 return b
});
const cue=$('cue');
let pinned=false,quoteTimer;
function quoteFor(day){
 const key=[day.getMonth()+1,day.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
 return dailyQuotes[key];
}
function quote(en){
 const [latin,english,source]=quoteFor(new Date());
 const text=document.createElement('span'),credit=document.createElement('small');
 text.lang=en?'en':'la';text.textContent=en?english:latin;
 credit.textContent=source;cue.replaceChildren(text,credit);
 cue.title=en?'Show Latin':'Translate into English';cue.setAttribute('aria-pressed',String(en))
}
function refreshQuote(){
 clearTimeout(quoteTimer);
 const now=new Date(),next=new Date(now);
 next.setHours(24,0,0,0);
 quote(pinned);
 quoteTimer=setTimeout(refreshQuote,next-now+100);
}
cue.onpointerenter=e=>{if(e.pointerType==='mouse')quote(true)};
cue.onpointerleave=()=>quote(pinned);
cue.onclick=()=>quote(pinned=!pinned);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshQuote()});
window.addEventListener('pageshow',refreshQuote);
refreshQuote();
const indexPanel=$('links'),list=$('list'),reveal=$('menu');
const numerals=['I','II','III','IV','V','VI','VII'];
const sections={
 2:[['Games',[0,2,6]],['Grammar',[7,1,3,4,8,5]]],
 3:[['Simulations',[0,1,2,3]],['Daily reading & puzzles',[4,5,6]]],
 4:[['Quiz Bowl',[0,1,2]],['Finance Club',[3]]],
 5:[['Study tools',[5,3,4,6]],['AP Reading',[2]],['Maps',[7,0,1]]],
 6:[['Lectures',[0]],['Art',[1]],['Explainer Videos',[2]],['Game',[3]]]
};
function linkTo(a,label,path,book){
 const url=new URL(path,pages),own=ours(url),name=label.split(' · ').pop();
 a.href=url;a.setAttribute('aria-label',own?label:label+' (opens in a new tab)');
 if(!own){a.target='_blank';a.rel='noopener';a.classList.add('outside');return}
 a.addEventListener('click',e=>{
  writePref('last',JSON.stringify({url:url.href,label:name}));
  // Remember the open book, so the browser's Back button returns to it.
  if(book!=null&&!(e.metaKey||e.ctrlKey||e.shiftKey))history.replaceState({book},'')
 })
}
function addEntry(parent,i){
 const entry=volumes[chosen][3][i];
 if(!entry)return; // A number left over from a removed link must not break the menu.
 const [label,url]=entry,a=document.createElement('a');
 const chapter=chosen===1 && label.startsWith('Chapter ');
 a.textContent=chapter?label.slice(8):label.split(' · ').pop();
 if(chosen===1&&!chapter)a.className='flashcards';
 linkTo(a,label,url,chosen);
 parent.append(a);
}
function buildIndex(){
 $('topic').textContent=volumes[chosen][0];
 $('folio').textContent=numerals[chosen];
 $('exitLabel').textContent='Hide links';
 reveal.textContent=chosen===1?'Chapters & resources':chosen===6?'Mythology links':volumes[chosen][0]+' links';
 indexPanel.dataset.volume=chosen;
 list.replaceChildren();list.className='';
 if(chosen===1){
  list.className='chapters';
  const h=document.createElement('h3');h.textContent='Choose a chapter';list.append(h);
  volumes[chosen][3].forEach((_,i)=>addEntry(list,i));
 }else for(const [title,ids] of sections[chosen]){
  const group=document.createElement('section'),h=document.createElement('h3');
  h.textContent=title;group.append(h);ids.forEach(i=>addEntry(group,i));list.append(group)
 }
}
function displayIndex(visible){
 document.body.classList.toggle('indexed',visible);
 indexPanel.hidden=!visible;
 reveal.hidden=visible||mode!=='book'||chosen===0;
 reveal.setAttribute('aria-expanded',String(visible));
 if(visible)list.scrollTop=0;
 placeEpigraph()
}
// The Lewis passage under the open Mythology book. In the tall layout it starts where the links end.
function placeEpigraph(){
 const quote=$('epigraph'),on=!indexPanel.hidden&&chosen===6;
 document.body.classList.toggle('quoted',on);quote.hidden=!on;
 if(!on){document.querySelector('main').scrollTop=0;return}
 quote.style.setProperty('--under',indexPanel.offsetTop+indexPanel.offsetHeight+'px');
 quote.classList.toggle('more',quote.scrollTop+quote.clientHeight<quote.scrollHeight-4)
}
new ResizeObserver(placeEpigraph).observe(indexPanel);
addEventListener('resize',placeEpigraph);
$('epigraph').addEventListener('scroll',placeEpigraph,{passive:true});
function tuckIndex(){
 displayIndex(false);reveal.focus({preventScroll:true})
}
$('exit').onclick=tuckIndex;
reveal.onclick=()=>{displayIndex(true);$('topic').focus({preventScroll:true})};
const f=$('fx').getContext('2d'),sin=Math.sin;
f.scale(3,3);
function glow(x,y,r,alpha,color='255,201,99'){
 const g=f.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+color+','+alpha+')');g.addColorStop(1,'rgba('+color+',0)');f.fillStyle=g;f.fillRect(x-r,y-r,2*r,2*r)
}
// Practice fabric in source pixels, inset beyond the wave's 5.4px reach.
// Keep the hand, wall, gold fringe and binding stationary.
const practiceCloth=new Path2D('M1368 466 L1493 437 L1493 453 L1517 453 L1523 537 L1507 544 L1482 563 L1479 592 L1434 624 L1394 602 L1380 562 L1362 553 Z');
function glint(x,y,r,strength){
 f.save();f.translate(x,y);f.rotate(-.22);
 f.globalAlpha=strength;
 glow(0,0,r*1.8,.85,'255,205,91');
 f.fillStyle='#fffce0';
 f.beginPath();
 for(let k=0;k<8;k++){
 const a=k*Math.PI/4,d=k%2?r*.13:r;
 f.lineTo(Math.cos(a)*d,Math.sin(a)*d)
 }
 f.closePath();f.fill();f.restore()
}
function academy(t){
 // A reflection follows the brass band, fading at each end.
 const phase=t*.79,x=160+11*sin(phase);
 f.save();
 f.translate(120,115);f.scale(.25,.25);
 const center=(x-120)*4;
 const shine=f.createLinearGradient(center-21,0,center+21,0);
 for(const [offset,alpha] of [[0,0],[.32,.34],[.5,.94],[.68,.34],[1,0]]){
  shine.addColorStop(offset,'rgba(255,248,199,'+alpha+')')
 }
 f.globalAlpha=.85-.36*sin(phase)**2;
 f.strokeStyle=shine;f.lineWidth=4;
 f.beginPath();f.moveTo(114,199);
 f.bezierCurveTo(137,206,193,205,210,191);
 f.stroke();f.restore()
}
const blades=new Path2D('M233 98 L240.5 98 L240 128 L238.5 135 L237 128 L236 138 L233 130 L229 134 Z');
function oath(t){
 for(let i=0;i<3;i++){
 const p=(t*.46+1-i*.12)%1;
 const a=sin(Math.PI*p)**2;
 glint([232.5,240.5,247][i],[68.5,67,70.5][i],8,a**3);
 const y=99+p*37,x=[233,236,240][i]-[4,3,1][i]*p;
 f.save();f.clip(blades);
 const sheen=f.createLinearGradient(x-1,y-5,x+1,y+5);
 for(const [v,c] of [[0,'transparent'],[.25,'#67432c88'],[.5,'#ffffff'],[.72,'#ffeab498'],[1,'transparent']])sheen.addColorStop(v,c);
 f.fillStyle=sheen;f.fillRect(x-1.5,y-7,3,14);f.restore();
 glint(x,y,6,a**2)
 }
}
function effects(t){
 f.clearRect(0,0,480,270);if(reduced.matches||mode!=='book'||!chosen)return;
 f.globalCompositeOperation='source-over';
 if(chosen===1){
 academy(t)
 }else if(chosen===2){
 if(!$('scene').naturalWidth)return;
 f.save();
 f.scale(.25,.25);
 f.clip(practiceCloth);
 for(let y=437;y<624;y+=4){
 const dy=y-437;
 const shift=5.4*sin(t*2.5-dy*.035)*sin(dy*Math.PI/187);
 f.drawImage($('scene'),1354,y,176,4,1354+shift,y,176,4)
 }
 f.restore();
 }else if(chosen===3){
 oath(t)
 }else if(chosen===4){
 for(const [x,y] of [[140,206],[330,93],[391,88],[362,78],[426,195]]){glow(x,y,15,.26+.13*sin(11*t+x)+.08*sin(t*6+y),'255,99,13')}
 for(let i=0;i<26;i++){let v=(t*.17+i/26)%1;glow(140-v*42+sin(v*9+t)*4,207-v*55,4+v*10,.12*(1-v),'44,36,31')}
 glow(175,66,119,.22*Math.pow(Math.max(0,sin(.5*t)),150),'220,234,255')
 }else if(chosen===5){
 for(let i=0;i<26;i++)glow(211+36*sin(i*32),201+sin(i*3.4)*2,1.8,.88*Math.max(0,sin(3*t+i*12.3))**7,'255,253,201')
 }else{glow(307+sin(t*.44)*44,117,92,.62,'6,2,1');glow(167+sin(t*.38)*18,103,69,.12,'184,108,50')}
}

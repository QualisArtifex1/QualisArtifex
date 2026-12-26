(()=>{
'use strict';
const Q=window.Ordo,$=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const NAMES={nom:'Nominative',gen:'Genitive',dat:'Dative',acc:'Accusative',abl:'Ablative'};
const DN={1:'1st','2':'2nd','2N':'2nd neuter',3:'3rd','3N':'3rd neuter',4:'4th',5:'5th'};
const EXTRAS={
 passive:['Passive and deponent verbs','Puella a rege laudatur: The girl is praised by the king']
};
const calm=matchMedia('(prefers-reduced-motion:reduce)');
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- settings, kept in the address so a teacher can share them ---------- */
const COUNT=10;
let set={cases:['nom','acc'],decls:['1','2'],passive:false};
(function read(){
 const q=new URLSearchParams(location.search);
 if(q.has('cases'))set.cases=Q.CASES.filter(c=>c==='nom'||q.get('cases').split('-').includes(c));
 if(q.has('decl'))set.decls=Q.DECLS.filter(d=>q.get('decl').split('-').includes(d));
 const x=(q.get('extras')||'').split('-');for(const k in EXTRAS)set[k]=x.includes(k);
})();
function link(){
 const u=new URL(location.pathname,location.href),x=Object.keys(EXTRAS).filter(k=>set[k]);
 u.search='?cases='+set.cases.join('-')+'&decl='+set.decls.join('-')+(x.length?'&extras='+x.join('-'):'');
 return u.href;
}
function chip(parent,value,label,on,role,locked){
 const l=el('label','chip'+(role?' role-'+role:'')),i=el('input');i.type='checkbox';i.checked=on;i.value=value;i.disabled=!!locked;
 l.append(i,el('span','',label));parent.append(l);i.onchange=readSetup;
}
Q.CASES.forEach(c=>chip($('cases'),c,NAMES[c],set.cases.includes(c),c,c==='nom'));
Q.DECLS.forEach(d=>chip($('decls'),d,DN[d],set.decls.includes(d)));
for(const k in EXTRAS){
 const l=el('label'),i=el('input'),t=el('span','',EXTRAS[k][0]);i.type='checkbox';i.value=k;i.checked=set[k];i.onchange=readSetup;
 t.append(el('small','',EXTRAS[k][1]));l.append(i,t);$('extras').append(l);
}
function readSetup(){
 const on=id=>[...$(id).querySelectorAll('input:checked')].map(i=>i.value);
 set.cases=on('cases');set.decls=on('decls');
 $('extras').querySelectorAll('input').forEach(i=>set[i.value]=i.checked);
 const ok=set.decls.some(d=>'123'.includes(d));
 $('start').disabled=$('copy').disabled=!ok;
 $('setupNote').textContent=ok?'':'Add the 1st, 2nd or 3rd declension, so the sentences have people in them.';
}
readSetup();
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(link());$('setupNote').textContent='Link copied. It opens with these boxes already checked.'}
 catch{$('setupNote').textContent=link()}
};

/* ---------- a round ---------- */
let list,at,s,marks,truth,right,sel,locked,tries,busy,phase,run=0,results,missed,began,asking,focus={};
function show(id){
 for(const x of ['setup','game','finish'])$(x).hidden=x!==id;
 $('spread').classList.toggle('playing',id==='game');scrollTo(0,0);
}
function start(f={}){
 focus=f;list=Q.round({...set,deponent:set.passive},COUNT,Math.random,focus);
 if(!list.length){$('setupNote').textContent='Those boxes make no sentences. Add another case or declension.';show('setup');return}
 at=-1;results=[];missed={};opened=0;began=Date.now();show('game');next();
}
$('start').onclick=()=>start();
$('quit').onclick=$('change').onclick=()=>{run++;show('setup')};
$('again').onclick=()=>start(focus);
let skip=()=>{},skipped,cut=false;
$('go').onclick=()=>{if(phase==='fly')return skip();if(busy)return;phase==='mark'?check():next()};
addEventListener('keydown',e=>{
 if(e.key!=='Enter'||$('game').hidden||e.target===$('quit')||e.target===$('go'))return;
 if($('charts').open)return;
 if(phase==='done'||phase==='fly'||(phase==='mark'&&ready())){e.preventDefault();if(!e.repeat)$('go').click()}
});
function next(){
 run++;at++;if(at>=list.length)return finish();
 s=list[at];
 // Every grammatical reading the student can mark counts as right.
 const can=palette();right=Q.answers(s).filter((a,i)=>!i||a.every(m=>!m||m.k==='verb'||can.includes(m.k)));truth=right[0];marks=s.words.map(()=>null);locked=s.words.map(w=>w.t==='prep');
 tries=0;busy=false;phase='mark';asking=false;sel=s.words.findIndex(w=>w.t!=='prep');
 $('stage').classList.remove('flying','done');$('chart').hidden=true;$('threads').replaceChildren();
 drawDots();drawLatin(true);drawPalette();drawFrame();foot();
}
function drawDots(){
 $('count').textContent=(at+1)+' of '+list.length;
 $('dots').replaceChildren(...list.map((_,i)=>el('i',i===at&&!results[i]?'now':results[i]?(results[i].first?'good':'fixed'):'')));
 $('dots').setAttribute('aria-label','Sentence '+(at+1)+' of '+list.length+', '+results.filter(r=>r.first).length+' right the first time');
}
const tag=m=>!m?'':m.k==='verb'?(m.pron!=null?'Subject: '+Q.PRON[m.pron][0]:'Verb'):NAMES[m.k]+(m.n==='s'?' singular':' plural');
const short=m=>!m?'':m.k==='verb'?tag(m):m.k+(m.n==='s'?'. sg.':'. pl.');
const endOf=Q.ending;
// Prepositions can take the accusative in any round, so its color is always offered.
const palette=()=>Q.CASES.filter(c=>c==='acc'||set.cases.includes(c));
function drawLatin(fresh){
 $('latin').replaceChildren(...s.words.map((w,i)=>{
  if(w.t==='prep'){const d=el('span','word prep');d.append(el('span','la',cap(w.text,i)));return d}
  const m=marks[i],b=el('button','word');b.type='button';
  const la=el('span','la'),inside=m&&m.pron!=null,text=cap(w.text,i);
  if(inside){const e=endOf(w);la.append(text.slice(0,-e.length),el('span','end',e))}else la.textContent=text;
  b.append(la,el('div','tag',short(m)));
  // Only sense can separate dative from ablative here, so the meaning is given.
  if(w.t==='noun'&&Q.dative_or_ablative(w))b.append(el('small','sense',Q.nouns[w.id].en));
  b.append(el('small','entry',w.t==='verb'?short_parts(w):Q.entry(Q.nouns[w.id])));
  b.onpointerenter=b.onfocus=()=>place(b);
  if(m)b.classList.add('role-'+m.k,...(m.k==='verb'?['asverb']:[]));
  if(m)requestAnimationFrame(()=>b.classList.add('marked'));
  b.classList.toggle('sel',i===sel&&phase==='mark');b.classList.toggle('locked',locked[i]);
  b.setAttribute('aria-pressed',String(i===sel));b.setAttribute('aria-label',w.text+(m?', marked '+tag(m):', not marked'));
  b.onclick=()=>{open(b);if(busy||phase!=='mark'||locked[i])return;sel=i;asking=false;refreshLatin();drawPalette()};
  return b;
 }));
}
/* Changes only what moved, so highlights sweep on instead of flashing. */
function refreshLatin(changed=-1){
 const old=[...$('latin').children];
 if(changed>=0){
  const keep=old.map(o=>o);drawLatin();const now=[...$('latin').children];
  now.forEach((n,i)=>{if(i!==changed)n.replaceWith(keep[i])});
 }
 [...$('latin').children].forEach((b,i)=>{b.classList.toggle('sel',i===sel&&phase==='mark');if(b.tagName==='BUTTON')b.setAttribute('aria-pressed',String(i===sel))});
}
/* The dictionary entry: hover with a mouse, tap on a touch screen. */
function place(b){
 const e=b.querySelector('.entry');e.style.setProperty('--dx','0px');
 const a=e.getBoundingClientRect(),box=$('stage').getBoundingClientRect(),dx=a.left<box.left+4?box.left+4-a.left:a.right>box.right-4?box.right-4-a.right:0;
 e.style.setProperty('--dx',dx+'px');
}
function open(b){
 $('latin').querySelectorAll('.open').forEach(x=>x!==b&&x.classList.remove('open'));
 if(matchMedia('(hover:none)').matches){b.classList.toggle('open');place(b)}
}
function short_parts(w){return Q.verb(w.id).parts.split(', ').slice(0,2).join(', ')}
const cap=(t,i)=>i?t:t[0].toUpperCase()+t.slice(1);
function drawPalette(){
 const p=$('palette');p.replaceChildren();
 const verbs=el('div','verbs');
 if(asking){
  verbs.append(el('p','','Which pronoun is inside '+s.words[sel].text+'?'));
  Q.PRON.forEach((x,i)=>{const b=el('button','pron',x[0]);b.type='button';b.onclick=()=>mark({k:'verb',pron:i});verbs.append(b)});
  const back=el('button','','← Back');back.type='button';back.onclick=()=>{asking=false;drawPalette()};verbs.append(back);
  p.append(verbs);return;
 }
 const row=el('div','swatches');const cs=palette();row.style.setProperty('--n',cs.length);
 for(const c of cs){
  const col=el('div','swatch role-'+c),name=el('b','',innerWidth<621&&cs.length>3?NAMES[c].slice(0,3)+'.':NAMES[c]);col.append(name);
  for(const n of ['s','p']){
   const b=el('button','',n==='s'?'singular':'plural');b.type='button';b.setAttribute('aria-label',NAMES[c]+' '+b.textContent);
   b.onclick=()=>mark({k:c,n});col.append(b);
  }
  row.append(col);
 }
 const v=el('button');v.type='button';v.append(el('u','','Verb'));v.onclick=()=>mark({k:'verb',pron:null});verbs.append(v);
 const b=el('button');b.type='button';b.append(el('u','','Verb'),' with its subject inside');b.onclick=()=>{asking=true;drawPalette()};verbs.append(b);
 p.append(row,verbs);
}
const ready=()=>s.words.every((w,i)=>w.t==='prep'||marks[i]);
function mark(m){
 if(busy||phase!=='mark'||sel<0)return;
 marks[sel]=m;asking=false;const was=sel;
 const n=s.words.length;let to=-1;
 for(let k=1;k<=n;k++){const j=(sel+k)%n;if(!locked[j]&&!marks[j]){to=j;break}}
 if(to>=0)sel=to;
 refreshLatin(was);drawPalette();foot();
}
/* The empty English sentence. It shows roles, never which Latin word fills them. */
function drawFrame(){
 const e=$('english'),v=Q.verb(s.verb),g=[['nom','Subject'],['verb','Verb']];
 // The object is always offered as a maybe, so the frame never says whether the verb takes one.
 g.push(v.link?['nom','Predicate nominative']:['acc','Object, if any']);
 e.replaceChildren(...g.map(([r,l])=>chunk({role:r,label:l,gap:true,helper:'',art:''})));
 s.words.filter(w=>w.t==='prep').forEach(w=>e.append(chunk({role:'prep',label:'After '+w.text,gap:true,art:'',helper:w.text==='in'?'in / into':Q.PREPS[w.k].en})));
}
/* Each slot holds two layers: the Latin word in English order, then its English. */
function chunk(c){
 const d=el('span','chunk role-'+c.role+(c.gap?' gap':'')),k=el('span','stack'),lat=el('span','lat'),t=el('span','t'),W=s.words;lat.lang='la';
 if(c.prep!=null)lat.append(el('span','lp',W[c.prep].text),' ');
 if(c.i>=0)lat.append(el('span','lw'+(c.role==='verb'?' under':''),c.pron?'-'+endOf(W[c.i]):W[c.i].text));
 if(c.helper)t.append(el('span','h',c.helper+' '));if(c.art)t.append(el('span','ar',c.art+' '));
 t.append(el('span','w'+(c.role==='verb'?' under':''),c.gap?'':c.text));
 if(c.gap)t.setAttribute('aria-label','empty');
 k.append(lat,t);d.append(k,el('span','src',lat.textContent.trim()),el('span','label',c.label));return d;
}
function foot(html){
 const left=s.words.filter((w,i)=>w.t!=='prep'&&!marks[i]).length,go=$('go');
 if(phase==='done'){go.disabled=false;go.textContent=at+1<list.length?'Next →':'See results →'}
 else if(phase==='fly'){go.disabled=false;go.textContent='Skip animation'}
 else{go.disabled=busy||left>0;go.textContent='Check'}
 if(html)$('hint').replaceChildren(...html);
 else if(phase==='mark'&&!tries)$('hint').textContent=left?(left===s.words.filter(w=>w.t!=='prep').length?'Choose a case and number for the outlined word, or mark it as the verb. '+(matchMedia('(hover:none)').matches?'Tap':'Hover over')+' a word for its dictionary entry.':left+(left===1?' word':' words')+' left to mark.'):'Ready. Tap a word if you want to change it.';
}

/* ---------- check, and the flight from Latin to English ---------- */
const same=Q.same,misses=a=>a.filter((m,i)=>m&&!same(m,marks[i])).length;
async function check(){
 if(busy||!ready())return;
 const id=++run;busy=true;asking=false;tries++;
 // Judge the marks against the valid reading they come closest to.
 truth=right.reduce((a,b)=>misses(b)<misses(a)?b:a);
 const wrong=s.words.map((w,i)=>w.t!=='prep'&&!same(marks[i],truth[i]));
 const bad=wrong.some(Boolean);
 if(tries===1){
  results[at]={s,first:!bad,read:truth};
  wrong.forEach((x,i)=>{if(x){const k=s.words[i].t==='verb'?'verb':truth[i].k;missed[k]=(missed[k]||0)+1}});
 }
 phase='fly';cut=false;skipped=new Promise(r=>skip=()=>{cut=true;r()});foot();$('chart').hidden=true;
 refreshLatin();$('stage').classList.add('flying');$('hint').textContent='';
 const parts=Q.english(s,marks);capital(parts);
 await fly(parts,id);if(id!==run)return;
 $('chart').hidden=false;
 if(!bad){
  phase='done';busy=false;results[at].read=truth;$('stage').classList.add('done');drawDots();
  foot([el('div','',tries===1?'Right.':'Right. Every word is in its place now.'),el('div','',moved()),...other()]);$('go').focus({preventScroll:true});return;
 }
 const nodes=[...$('english').children],latin=[...$('latin').children];
 const odd=clash();
 parts.forEach((c,k)=>{
  if(odd&&(c.i===odd.noun||c.i===odd.verb)){
   nodes[k].classList.add('clash');nodes[k].querySelector('.label').textContent=(c.i===odd.noun)===odd.many?'plural '+(c.i===odd.noun?'subject':'verb'):'singular '+(c.i===odd.noun?'subject':'verb');
  }else if(c.i>=0&&wrong[c.i])nodes[k].classList.add('bad');
 });
 latin.forEach((b,i)=>{if(wrong[i])b.classList.add('wrong')});
 const empty=parts.filter(c=>c.gap).map(c=>c.role==='prep'?'a noun after '+c.label.slice(6):(/^[AEIOU]/.test(c.label)?'an ':'a ')+c.label.toLowerCase());
 const lines=[el('div','',empty.length?'Your marks leave the sentence without '+list_of(empty)+'.':'Your marks say: “'+Q.sentence(Q.english(s,marks))+'”')];
 if(odd)lines.push(odd.say);
 $('hint').replaceChildren(...lines);phase='pause';$('go').disabled=true;
 await wait(odd?2600:2000);if(id!==run)return;
 // Lock only what every valid reading shares, so a student can still move to the other reading.
 s.words.forEach((w,i)=>{if(w.t!=='prep')locked[i]=!wrong[i]&&right.every(a=>same(a[i],marks[i]))});
 parts.forEach((c,k)=>{if(c.i>=0&&wrong[c.i]){if(!nodes[k].classList.contains('clash'))nodes[k].classList.add('lift')}});
 // hints use the wrong marks, so build them before clearing
 s.words.forEach((w,i)=>{if(wrong[i]&&!(odd&&tries===1&&i===odd.real))lines.push(hint(w,i,marks[i]))});
 marks=marks.map((m,i)=>wrong[i]?null:m);sel=wrong.indexOf(true);
 $('stage').classList.remove('flying');$('threads').replaceChildren();
 phase='mark';busy=false;drawLatin();drawPalette();foot(lines);
}
/* The student's subject and the Latin verb disagree in number: keep the bad English and explain it. */
function clash(){
 const v=s.words.findIndex(w=>w.t==='verb'),V=s.words[v],m=marks[v];
 if(m.k!=='verb'||m.pron!=null||(V.per!==2&&V.per!==5))return null;
 const noms=s.words.map((w,i)=>i).filter(i=>marks[i]&&marks[i].k==='nom'&&!s.words[i].prep),noun=noms[0];
 if(noun==null||(noms.length>1&&!Q.verb(s.verb).link))return null;
 const many=marks[noun].n==='p';if(many===(V.per===5))return null;
 const subj=a=>a.findIndex((t,i)=>t&&t.k==='nom'&&!s.words[i].pred),real=[truth,...right].map(subj).find(i=>i>=0)??-1,d=el('div','clashnote'),it=x=>{const e=el('em','',x);e.lang='la';return e};
 d.append('You selected a '+(many?'plural':'singular')+' subject, but ',it(V.text),' requires a '+(many?'singular':'plural')+' subject. ',
  ...(real<0?['No noun here agrees with it, so look inside the verb.']:real===noun?['Check the number of ',it(s.words[noun].text),'.']:['Which noun could agree with it?']));
 return {noun,verb:v,many,real,say:d};
}
function capital(parts){
 const c=parts[0],k=c.helper?'helper':c.art?'art':'text';if(c[k])c[k]=c[k][0].toUpperCase()+c[k].slice(1);
}
/* Tells the student when the endings allow a second reading. */
function other(){
 const o=right.find(a=>a!==truth);if(!o)return [];
 return [el('div','','The endings also allow: “'+Q.sentence(Q.english(s,o))+'”')];
}
/* A closing remark that points at order when Latin and English differ. */
function moved(){
 if(right.length>1)return '';
 const first=s.words.find(w=>w.t!=='prep'),i=s.words.indexOf(first),k=truth[i].k;
 if(first.t==='noun'&&k!=='nom'&&s.words[0]===first)return 'The '+NAMES[k].toLowerCase()+' '+first.text+' came first in Latin, but its ending sent it to a different place in English.';
 if(truth.some(m=>m&&m.k==='verb'&&m.pron!=null))return 'The ending -'+endOf(s.words.find(w=>w.t==='verb'))+' supplied the subject.';
 if(first.t==='verb')return 'The verb came first in Latin. English puts the subject before it.';
 return '';
}
/* Three stages: the Latin as written, the same Latin in English order, then the English. */
const soon=ms=>Promise.race([wait(ms),skipped]);
async function fly(parts,id){
 const box=$('english'),stage=$('stage'),svg=$('threads');svg.replaceChildren();
 box.replaceChildren(...parts.map(chunk));const nodes=[...box.children],has=c=>c.i>=0||c.prep!=null;
 nodes.forEach((n,k)=>n.classList.add(has(parts[k])?'latin':'en'));
 if(!calm.matches){
  const base=stage.getBoundingClientRect(),latin=[...$('latin').children],jobs=[],flies=[];let order=0;
  const send=(src,dst,role,delay,thread)=>{
   dst.classList.add('wait');
   const a=src.getBoundingClientRect(),b=dst.getBoundingClientRect();
   const A={x:a.left+a.width/2-base.left,y:a.top+a.height/2-base.top},B={x:b.left+b.width/2-base.left,y:b.top+b.height/2-base.top};
   // Threads start under the word's caption, so they never cross it.
   const y0=src.closest('.word').getBoundingClientRect().bottom-base.top+2,y1=B.y-b.height*.5,mid=(y0+y1)/2;
   const path=document.createElementNS('http://www.w3.org/2000/svg','path');
   path.setAttribute('d',`M${A.x} ${y0}C${A.x} ${mid+30} ${B.x} ${mid-30} ${B.x} ${y1}`);path.style.stroke=thread?`var(--${role}-l)`:'none';svg.append(path);
   const len=path.getTotalLength();path.style.strokeDasharray=len;path.style.strokeDashoffset=len;
   const f=el('div','fly role-'+role);f.append(el('span','from',dst.textContent.startsWith('-')?dst.textContent:src.textContent));
   const s0=parseFloat(getComputedStyle(src).fontSize)/40,s1=parseFloat(getComputedStyle(dst).fontSize)/40;
   const place=(x,y,z)=>`translate(${x}px,${y}px) translate(-50%,-50%) scale(${z})`;
   f.style.transform=place(A.x,A.y,s0);f.style.opacity=0;stage.append(f);flies.push(f);
   const steps=[{transform:place(A.x,A.y,s0),opacity:1,offset:0},{transform:place(A.x,A.y-9,s0*1.06),opacity:1,offset:.14}],N=26;
   for(let i=1;i<=N;i++){
    const t=i/N,e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,p=path.getPointAtLength(len*e);
    // Leave the word's center and arrive at the slot's center, following the thread between.
    const y=p.y+(A.y-9-y0)*(1-e)+(B.y-y1)*e;
    steps.push({transform:place(p.x,y,s0*1.06+(s1-s0*1.06)*e),opacity:1,offset:.14+.86*t});
   }
   const o={duration:1750,delay,fill:'forwards'},go=f.animate(steps,o);
   path.animate([{strokeDashoffset:len,offset:0},{strokeDashoffset:len,offset:.14},{strokeDashoffset:0,offset:1}],{...o,easing:'ease-in-out'});
   if(thread)follow(f,role,delay,o.duration);
   // The timer covers browsers that pause animations in a hidden tab.
   jobs.push(Promise.race([go.finished.catch(()=>{}),wait(delay+2300)]).then(()=>{f.remove();if(id===run&&!cut){dst.classList.remove('wait');dst.classList.add('landed');if(thread)burst(B.x,B.y,role)}}));
  };
  parts.forEach((c,k)=>{
   if(!has(c))return;const delay=order++*560;
   if(c.prep!=null)send(latin[c.prep].querySelector('.la'),nodes[k].querySelector('.lp'),'prep',delay,false);
   if(c.i>=0)send(latin[c.i].querySelector(c.pron?'.end':'.la'),nodes[k].querySelector('.lw'),c.role,delay,true);
  });
  await Promise.race([Promise.all(jobs),skipped]);if(id!==run)return;
  if(cut){flies.forEach(f=>f.remove());svg.querySelectorAll('path').forEach(p=>p.getAnimations&&p.getAnimations().forEach(a=>a.finish()))}
  box.querySelectorAll('.wait').forEach(x=>x.classList.remove('wait'));
 }
 $('hint').textContent='The same Latin words, now in English order.';
 await soon(1700);if(id!==run)return;
 for(const n of nodes){if(!n.classList.contains('latin'))continue;n.classList.replace('latin','en');if(!cut)await soon(420);if(id!==run)return}
 await soon(900);
}
addEventListener('resize',()=>{$('threads').replaceChildren();if(phase==='mark'&&!$('game').hidden)drawPalette()});

/* ---------- gold dust behind each word, and a small burst where it lands ---------- */
const HUE={nom:'255,150,120',gen:'175,230,140',dat:'255,190,95',acc:'150,195,255',abl:'255,165,215',verb:'255,235,185'};
const dust=[],trails=[];let looping=false;
function follow(node,role,delay,length){trails.push({node,role,from:performance.now()+delay+length*.14,to:performance.now()+delay+length});loop()}
function burst(x,y,role){
 for(let i=0;i<16;i++){const a=Math.random()*6.28,v=.4+Math.random()*1.5;dust.push({x:x+(Math.random()-.5)*50,y:y+(Math.random()-.5)*14,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7-.3,life:1,fade:.018+Math.random()*.014,r:.8+Math.random()*1.7,c:Math.random()<.6?'214,150,50':HUE[role],dark:true})}
 loop();
}
function loop(){if(!looping&&!calm.matches){looping=true;requestAnimationFrame(frame)}}
function frame(now){
 const c=$('dust'),box=$('stage').getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1),w=Math.round(box.width*d),h=Math.round(box.height*d);
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,box.width,box.height);
 for(let i=trails.length-1;i>=0;i--){
  const t=trails[i];if(now>t.to||!t.node.isConnected){trails.splice(i,1);continue}
  if(now<t.from)continue;
  const b=t.node.getBoundingClientRect();
  for(let k=0;k<3;k++)dust.push({x:b.left-box.left+Math.random()*b.width,y:b.top-box.top+b.height*(.2+Math.random()*.5),vx:(Math.random()-.5)*.35,vy:-.1-Math.random()*.35,life:1,fade:.013+Math.random()*.012,r:.6+Math.random()*1.7,c:Math.random()<.55?'255,214,120':HUE[t.role]});
 }
 for(let i=dust.length-1;i>=0;i--){
  const p=dust[i];p.x+=p.vx;p.y+=p.vy;p.vx*=.985;p.vy=p.vy*.985+.008;p.life-=p.fade;if(p.life<=0){dust.splice(i,1);continue}
  g.fillStyle=`rgba(${p.c},${p.life*.22})`;g.beginPath();g.arc(p.x,p.y,p.r*3,0,6.3);g.fill();
  g.fillStyle=`rgba(${p.c},${p.life})`;g.beginPath();g.arc(p.x,p.y,p.r,0,6.3);g.fill();
 }
 if(dust.length||trails.length)requestAnimationFrame(frame);else{looping=false;g.clearRect(0,0,box.width,box.height)}
}

/* ---------- ending charts, open only after Check ---------- */
let opened=0,tab='nouns';
const MODEL={1:'puella',2:'servus','2N':'donum',3:'rex','3N':'flumen',4:'exercitus',5:'res'};
function table(head,rows){
 const t=el('table'),h=el('tr');head.forEach(x=>h.append(el('th','',x)));t.append(h);
 for(const [name,role,...cells] of rows){const r=el('tr',role?'role-'+role:''),th=el('th','',name);th.scope='row';r.append(th,...cells.map(x=>el('td','',x)));t.append(r)}
 return t;
}
function drawChart(){
 const b=$('chartBody');b.replaceChildren();
 for(const x of ['nouns','verbs'])$('tab-'+x).setAttribute('aria-selected',String(x===tab));
 if(tab==='nouns'){
  for(const [n,title] of [['s','Singular'],['p','Plural']]){
   b.append(el('h3','',title),table(['',...set.decls.map(d=>DN[d])],palette().map(c=>[innerWidth<=620?NAMES[c].slice(0,3)+'.':NAMES[c],c,...set.decls.map(d=>{
    const e=Q.nouns[MODEL[d]].forms[c+n].end;
    return d==='2'&&c+n==='noms'?'-us, -er':d==='3'&&c+n==='genp'?'-um, -ium':e?'-'+e:'varies';
   })])));
  }
 }else{
  const a=['-o, -m','-s','-t','-mus','-tis','-nt'],p=['-r','-ris','-tur','-mur','-mini','-ntur'];
  b.append(table(['Subject',set.passive?'Active':'Ending',...(set.passive?['Passive and deponent']:[])],Q.PRON.map((x,i)=>[x[0],'nom',a[i],...(set.passive?[p[i]]:[])])));
 }
}
$('chart').onclick=()=>{opened++;drawChart();$('charts').showModal()};
$('closeChart').onclick=()=>$('charts').close();
$('charts').onclick=e=>{if(e.target===$('charts'))$('charts').close()};
for(const x of ['nouns','verbs'])$('tab-'+x).onclick=()=>{tab=x;drawChart()};

/* ---------- hints ---------- */
const list_of=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' or '+a[a.length-1];
function hint(w,i,m){
 const d=el('div'),t=truth[i],say=(...x)=>{d.append(...x);return d},it=x=>{const e=el('em','',x);e.lang='la';return e};
 if(w.t==='verb'){
  if(m.k!=='verb')return say(it(w.text),' is the action, so mark it as the verb.');
  const inside=t.pron!=null;
  if(!inside){const n=s.words.find((x,j)=>x.t==='noun'&&truth[j].k==='nom');return say('This sentence states its subject. '+(tries>1?'It is ':'Look for a nominative'),tries>1?it(n.text):'',tries>1?', so mark ':' that matches ',it(w.text),tries>1?' as a plain verb.':'.')}
  const e=endOf(w);
  if(m.pron==null)return say('No noun here can be the subject. Look inside ',it(w.text),': the ending ',it('-'+e),' tells you who.');
  return say(it(w.text),' ends in ',it('-'+e),tries>1?', which means “'+Q.PRON[t.pron][0]+'.”':'. Which pronoun goes with that ending?');
 }
 const n=Q.nouns[w.id],f=n.forms[t.k+t.n],end=f.end?'-'+f.end:null;
 if(m.k==='verb')return say(it(w.text),' is a noun: ',it(Q.entry(n)),' It needs a case.');
 const all=Q.readings(n,w.text).filter(r=>palette().includes(r.c)&&(!w.prep||['acc','abl'].includes(r.c)));
 const names=all.map(r=>NAMES[r.c].toLowerCase()+(r.n==='s'?' singular':' plural')),answer=NAMES[t.k].toLowerCase()+(t.n==='s'?' singular':' plural');
 say(it(w.text));
 if(tries>1){return say(' is '+answer+'. ',reason(w,i,t))}
 if(m.k===t.k)return say(': the case is right. Now check the number. Is it one, or more than one?');
 if(w.prep){return say(' follows ',it(s.words[i-1].text),'. ',end?'It ends in ':'',end?it(end):'',end?'. Which case is that?':'Which case can follow it?')}
 if(all.length===1)return end?say(' ends in ',it(end),'. In the '+DN[n.decl]+' declension, which case is that?'):say(' is the dictionary form. Which case does the dictionary give first?');
 return say(' could be '+list_of(names)+'. ',nudge(t));
}
function nudge(t){
 const v=s.words.find(w=>w.t==='verb');
 return {nom:'Is there another word that could be the subject of '+v.text+'?',acc:'Does '+v.text+' already have a subject?',gen:'Does it belong with the noun beside it?',dat:'Would this person receive something, or be used for something?',abl:'Would this receive something, or be used for something?'}[t.k];
}
function reason(w,i,t){
 const v=s.words.find(x=>x.t==='verb');
 if(w.prep)return 'After '+s.words[i-1].text+' here, it means “'+w.en+'.”';
 if(w.pred)return 'A linking verb joins two nominatives.';
 return {nom:'It is the subject, and it matches '+v.text+', which is '+(v.per>2?'plural.':'singular.'),
  acc:'It receives the action, so it is the object.',gen:'It goes with the noun beside it: “of.”',
  dat:'The dative means “to” or “for.”',abl:'With no preposition in Latin, English adds one, such as “with,” “from” or “in.”'}[t.k];
}

/* ---------- results ---------- */
function finish(){
 show('finish');const right=results.filter(r=>r.first).length,sec=Math.round((Date.now()-began)/1000);
 const stat=(b,t)=>{const d=el('div');d.append(el('b','',b),t);return d};
 $('stats').replaceChildren(stat(right+' / '+list.length,'right the first time'),stat(Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'),'time'),stat(new Date().toLocaleDateString(undefined,{month:'short',day:'numeric'}),new Date().toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})));
 const w=Object.entries(missed).sort((a,b)=>b[1]-a[1])[0],name=w&&(w[0]==='verb'?'verb':NAMES[w[0]].toLowerCase());
 $('worst').textContent=w?'Most missed: '+name+' ('+w[1]+(w[1]===1?' time).':' times).'):'You missed nothing. Try adding a case or a declension.';
 $('used').textContent='Cases: '+set.cases.map(c=>NAMES[c].toLowerCase()).join(', ')+'. Declensions: '+set.decls.map(d=>DN[d]).join(', ')+'.'+Object.keys(EXTRAS).filter(k=>set[k]).map(k=>' '+EXTRAS[k][0]+'.').join('')+' Charts opened: '+opened+'.';
 const weak=w&&w[0]!=='verb'&&w[0]!=='nom';$('weak').hidden=!weak;
 if(weak){$('weak').textContent='Practice the '+name;$('weak').onclick=()=>start({[w[0]]:4,['c'+w[0]]:4})}
 const miss=results.filter(r=>!r.first);$('review').replaceChildren();
 if(miss.length){$('review').append(el('h3','','Sentences to look at again'));
  for(const r of miss){const d=el('div'),l=el('span','',r.s.words.map((x,i)=>cap(x.text,i)).join(' ')+'.');l.lang='la';d.append(l,el('i','',Q.sentence(Q.english(r.s,r.read))));$('review').append(d)}}
 focus={};$('name').focus({preventScroll:true});
}
})();

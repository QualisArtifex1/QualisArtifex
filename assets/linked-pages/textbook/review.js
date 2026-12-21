'use strict';
// Latin Textbook reviews: the four fixed reviews (review-1…4.html) and the
// "Build a Review" page (build-review.html). Questions come from review-bank.js:
// TEXTBOOK_BANK items are {ch, src:'review'|'chapter', topic, q, opts, a, why};
// TEXTBOOK_TOPICS maps a chapter to its [section id, title] pairs.
(()=>{
const $=id=>document.getElementById(id);
const BANK=window.TEXTBOOK_BANK||[],TOPICS=window.TEXTBOOK_TOPICS||{};
const ROMAN=['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX'];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- Quiz ----------
// Question text, options and explanations are authored in review-bank.js (trusted, same site).
function mountQuiz(host,items,key,heads){
 let html='',last=0;
 items.forEach((it,i)=>{
  if(heads&&it.ch!==last){last=it.ch;html+='<h3 class="review-part">Chapter '+it.ch+(TOPICS[it.ch]?' <small>'+esc(TOPICS[it.ch].map(t=>t[1]).join(' · '))+'</small>':'')+'</h3>'}
  html+='<div class="q" data-ch="'+it.ch+'"><fieldset><legend><b>'+(i+1)+'.</b>'+it.q+'</legend><div class="opts">'+
   it.opts.map((o,j)=>'<label class="opt"'+(j===it.a?' data-right':'')+'><input type="radio" name="rq'+i+'"><span>'+o+'</span></label>').join('')+
   '</div><p class="feedback" aria-live="polite"></p><p class="why-print">'+it.why+'</p><p class="from-ch">Chapter '+it.ch+' · <a href="chapter-'+it.ch+'.html'+(it.topic&&it.topic!=='vocabulary'&&TOPICS[it.ch]&&TOPICS[it.ch].some(t=>t[0]===it.topic)?'#'+it.topic:'')+'">review this in the chapter</a></p></fieldset></div>';
 });
 html+='<div class="score"><p class="score-text" aria-live="polite"></p><button type="button" class="retry">Try again</button></div>';
 host.innerHTML=html;
 const boxes=[...host.querySelectorAll('.q')],scoreText=host.querySelector('.score-text');
 let answered=0,correct=0;
 const best=()=>{try{return +localStorage.getItem(key)||0}catch{return 0}};
 function reset(){
  answered=0;correct=0;
  boxes.forEach(box=>{box.classList.remove('done');
   box.querySelectorAll('.opt').forEach(l=>{l.classList.remove('right','wrong');const i=l.querySelector('input');i.checked=false;i.disabled=false});
   const fb=box.querySelector('.feedback');fb.className='feedback';fb.textContent=''});
  const b=key?best():0;
  scoreText.textContent=(b?'Your best score so far: '+b+' of '+boxes.length+'. ':'')+'Answer every question to see your score.';
 }
 boxes.forEach((box,i)=>{
  const opts=[...box.querySelectorAll('.opt')],right=opts.find(l=>l.hasAttribute('data-right')),fb=box.querySelector('.feedback');
  opts.forEach(lab=>lab.querySelector('input').addEventListener('change',()=>{
   if(box.classList.contains('done'))return;
   const ok=lab===right;box.classList.add('done');answered++;if(ok)correct++;
   opts.forEach(l=>l.querySelector('input').disabled=true);
   lab.classList.add(ok?'right':'wrong');right.classList.add('right');
   fb.className='feedback '+(ok?'ok':'no');
   fb.innerHTML='<b>'+(ok?'Correct.':'Not quite.')+'</b>'+items[i].why;
   if(answered===boxes.length)finish();
  }));
 });
 function finish(){
  if(key)try{localStorage.setItem(key,Math.max(correct,best()))}catch{}
  // Which chapters to go back to
  const miss={};boxes.forEach(b=>{if(b.querySelector('.opt.wrong'))miss[b.dataset.ch]=(miss[b.dataset.ch]||0)+1});
  const list=Object.keys(miss).sort((a,b)=>a-b).map(c=>'<a href="chapter-'+c+'.html">Ch '+c+'</a> ('+miss[c]+')').join(', ');
  scoreText.innerHTML='You scored <b>'+correct+' of '+boxes.length+'</b>.'+(correct===boxes.length?' Optime! A perfect score.':' Missed questions by chapter: '+list+'.');
 }
 host.querySelector('.retry').onclick=()=>{reset();boxes[0].scrollIntoView({block:'start'});boxes[0].querySelector('input').focus({preventScroll:true})};
 reset();
}

// ---------- Printing (questions only, or with the answer key) ----------
function printWith(answers){
 document.body.classList.toggle('print-key',answers);
 const done=()=>{document.body.classList.remove('print-key');removeEventListener('afterprint',done)};
 addEventListener('afterprint',done);window.print();
}
document.querySelectorAll('[data-print]').forEach(b=>b.onclick=()=>printWith(b.dataset.print==='key'));

// ---------- A fixed review ----------
const fixed=$('review-quiz');
if(fixed){
 const from=+document.body.dataset.from,to=+document.body.dataset.to;
 const items=BANK.filter(q=>q.src==='review'&&q.ch>=from&&q.ch<=to).sort((a,b)=>a.ch-b.ch);
 mountQuiz(fixed,items,'qa-textbook-review-'+document.body.dataset.review,true);
 return;
}

// ---------- Build a Review ----------
const form=$('builder');
if(!form)return;
const grid=$('ch-grid'),countSel=$('q-count'),useCh=$('use-chapter-quizzes'),avail=$('q-available');
grid.innerHTML=Array.from({length:20},(_,i)=>i+1).map(n=>'<label class="ch-pick"><input type="checkbox" value="'+n+'"><span>'+n+'</span></label>').join('');
const boxes=()=>[...grid.querySelectorAll('input')];
const chosen=()=>boxes().filter(b=>b.checked).map(b=>+b.value);
function setRange(a,b){boxes().forEach(x=>x.checked=+x.value>=a&&+x.value<=b);update()}
document.querySelectorAll('[data-range]').forEach(b=>b.onclick=()=>{const [a,z]=b.dataset.range.split('-').map(Number);setRange(a,z)});
const pool=()=>{const c=chosen();return BANK.filter(q=>c.includes(q.ch)&&(q.src==='review'||useCh.checked))};
function update(){
 const n=pool().length;
 avail.textContent=chosen().length?n+' questions available from '+describe(chosen())+'.':'Choose at least one chapter.';
 $('make').disabled=!n;
}
grid.onchange=update;useCh.onchange=update;

function describe(c){ // [1,2,3,5] → "Chapters 1–3, 5"
 const parts=[];for(let i=0;i<c.length;i++){let j=i;while(j+1<c.length&&c[j+1]===c[j]+1)j++;parts.push(j>i?c[i]+'–'+c[j]:''+c[i]);i=j}
 return (c.length===1?'Chapter ':'Chapters ')+parts.join(', ');
}
const enc=c=>describe(c).replace(/^Chapters? /,'').replace(/–/g,'-').replace(/ /g,'');
function dec(s){const out=new Set();(s||'').split(',').forEach(p=>{const [a,b]=p.split('-').map(Number);if(a>=1&&a<=20)for(let n=a;n<=(b>=a&&b<=20?b:a);n++)out.add(n)});return [...out].sort((a,b)=>a-b)}

// Same link, same questions: a small seeded shuffle.
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

let vocab=null;
async function loadVocab(){
 if(vocab)return vocab;
 try{
  const s=await (await fetch('../latin-flash-cards.html')).text();
  const i=s.indexOf('const chapters = ');const j=s.indexOf('\n};',i);
  let t=s.slice(i+17,j+2).replace(/^\s*(\d+):/gm,'"$1":').replace(/\b(latin|english)\s*:/g,'"$1":').replace(/,\s*([\]}])/g,'$1');
  vocab=JSON.parse(t);
 }catch{vocab={}}
 return vocab;
}

async function build(seed){
 const c=chosen();if(!c.length)return;
 const n=countSel.value==='all'?Infinity:+countSel.value;
 seed=seed||Math.floor(Math.random()*1e9);
 const items=shuffle(pool(),rng(seed)).slice(0,n).sort((a,b)=>a.ch-b.ch);
 const qs=new URLSearchParams({ch:enc(c),n:countSel.value,s:seed});if(!useCh.checked)qs.set('own','1');
 history.replaceState(null,'','?'+qs);
 $('out-title').textContent='Review of '+describe(c);
 $('print-title').textContent='Latin Review · '+describe(c);
 // Review sheet: topics and vocabulary
 const v=await loadVocab();
 $('sheet-body').innerHTML=c.map(ch=>{
  const t=(TOPICS[ch]||[]).map(([id,title])=>'<li><a href="chapter-'+ch+'.html#'+id+'">'+esc(title)+'</a></li>').join('');
  const words=(v[ch]||[]).map(w=>'<tr><td lang="la">'+esc(w.latin)+'</td><td>'+esc(w.english)+'</td></tr>').join('');
  return '<section class="sheet-ch"><h3>Chapter '+ch+' <small>Caput '+ROMAN[ch]+'</small></h3>'+
   '<div class="sheet-cols"><div><p class="sheet-label">Topics</p><ul class="sheet-topics">'+t+'</ul></div>'+
   (words?'<div><p class="sheet-label">Vocabulary</p><table class="sheet-vocab">'+words+'</table></div>':'')+'</div></section>';
 }).join('');
 $('out-count').textContent=items.length+' questions';
 mountQuiz($('custom-quiz'),items,'',false);
 $('output').hidden=false;
 $('output').scrollIntoView({block:'start'});
}
form.onsubmit=e=>{e.preventDefault();build()};
$('reshuffle').onclick=()=>build();
$('copy-link').onclick=async()=>{
 const b=$('copy-link');
 try{await navigator.clipboard.writeText(location.href);b.textContent='Link copied ✓'}catch{b.textContent='Copy the address bar'}
 setTimeout(()=>b.textContent='Copy link for students',2500);
};

// Open a shared link (?ch=1-9&n=30&s=…) straight to its review
const p=new URLSearchParams(location.search);
const pre=dec(p.get('ch'));
if(pre.length){
 boxes().forEach(b=>b.checked=pre.includes(+b.value));
 if([...countSel.options].some(o=>o.value===p.get('n')))countSel.value=p.get('n');
 useCh.checked=p.get('own')!=='1';
 update();build(+p.get('s')||0);
}else update();
})();

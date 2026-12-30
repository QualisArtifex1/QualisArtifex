'use strict';
// Latin Textbook chapter pages: chapter menu, contents drawer, section highlighting,
// reading progress, and the end-of-chapter comprehension quiz.
(()=>{
const $=id=>document.getElementById(id);
const body=document.body,current=+body.dataset.chapter||0,count=+body.dataset.chapters||20;

// ---------- Chapter menu ----------
const menu=$('chapter-menu');
if(menu)for(let n=1;n<=count;n++){
 const li=document.createElement('li'),a=document.createElement('a');
 a.href='chapter-'+n+'.html';a.textContent=n;a.setAttribute('aria-label','Chapter '+n);
 if(n===current)a.setAttribute('aria-current','page');
 li.append(a);menu.append(li);
}
// Textbook resources follow the chapter numbers.
if(menu){
 const here=location.pathname.split('/').pop();
 [['scenes/index.html','Vocabulary Scenes'],['topics.html','Index of Topics'],['review-1.html','Review I · Ch 1–5'],['review-2.html','Review II · Ch 6–10'],['review-3.html','Review III · Ch 11–15'],['review-4.html','Review IV · Ch 16–20'],['build-review.html','Build a Review']].forEach(([h,t],i)=>{
  const li=document.createElement('li'),a=document.createElement('a');
  li.className='menu-extra'+(i===0?' first':'');a.href=h;a.textContent=t;
  if(h===here)a.setAttribute('aria-current','page');
  li.append(a);menu.append(li);
 });
}
const chapters=document.querySelector('.chapters');
document.addEventListener('click',e=>{if(chapters&&chapters.open&&!chapters.contains(e.target))chapters.open=false});

// ---------- Contents drawer (narrow screens) ----------
const toc=$('toc')||document.createElement('nav'),btn=$('contents-btn');let scrim=null;
function drawer(open){
 toc.classList.toggle('open',open);btn.setAttribute('aria-expanded',String(open));
 if(open){scrim=document.createElement('div');scrim.className='toc-scrim';scrim.onclick=()=>drawer(false);toc.before(scrim);toc.querySelector('a').focus()}
 else if(scrim){scrim.remove();scrim=null}
}
if(btn)btn.onclick=()=>drawer(!toc.classList.contains('open'));
toc.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]')&&toc.classList.contains('open'))drawer(false)});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 if(toc.classList.contains('open')){drawer(false);btn.focus()}
 if(chapters&&chapters.open){chapters.open=false;chapters.querySelector('summary').focus()}
});

// ---------- Highlight the section being read ----------
const links=[...toc.querySelectorAll('ol a[href^="#"]')];
const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
function spy(){
 if(!sections.length)return;
 const y=window.scrollY+window.innerHeight*.3;let active=sections[0];
 for(const s of sections)if(!s.hidden&&s.offsetTop<=y)active=s;
 links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+active.id));
 const max=document.documentElement.scrollHeight-window.innerHeight;
 $('read-progress').style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';
}
let ticking=false;
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(()=>{spy();ticking=false})}},{passive:true});
window.addEventListener('resize',spy);spy();

// ---------- Comprehension quiz ----------
// The questions are written in the page; each correct option carries data-right
// and each feedback line carries its explanation in data-why.
const host=$('quiz');
if(!host)return;
const boxes=[...host.querySelectorAll('.q')];
const KEY=body.dataset.quizKey||'qa-textbook-quiz-ch'+current;
let answered=0,correct=0;
const best=()=>{try{return +localStorage.getItem(KEY)||0}catch{return 0}};
function reset(){
 answered=0;correct=0;
 boxes.forEach(box=>{
  box.classList.remove('done');
  box.querySelectorAll('.opt').forEach(l=>{l.classList.remove('right','wrong');const i=l.querySelector('input');i.checked=false;i.disabled=false});
  const fb=box.querySelector('.feedback');fb.className='feedback';fb.textContent='';
 });
 const b=best();
 $('score-text').textContent=(b?'Your best score so far: '+b+' of '+boxes.length+'. ':'')+'Answer every question to see your score.';
}
boxes.forEach(box=>{
 const opts=[...box.querySelectorAll('.opt')],right=opts.find(l=>l.hasAttribute('data-right')),fb=box.querySelector('.feedback');
 opts.forEach(lab=>lab.querySelector('input').addEventListener('change',()=>{
  if(box.classList.contains('done'))return;
  const ok=lab===right;
  box.classList.add('done');answered++;if(ok)correct++;
  opts.forEach(l=>l.querySelector('input').disabled=true);
  lab.classList.add(ok?'right':'wrong');right.classList.add('right');
  fb.className='feedback '+(ok?'ok':'no');
  fb.innerHTML='<b>'+(ok?'Correct.':'Not quite.')+'</b>'+fb.dataset.why; // authored in this page
  if(answered===boxes.length)finish();
 }));
});
function finish(){
 try{localStorage.setItem(KEY,Math.max(correct,best()))}catch{}
 $('score-text').innerHTML='You scored <b>'+correct+' of '+boxes.length+'</b>.'+(correct===boxes.length?' Optime! A perfect score.':' Review the explanations above, then try again.');
}
$('retry').onclick=()=>{reset();boxes[0].scrollIntoView({block:'start'});boxes[0].querySelector('input').focus({preventScroll:true})};
reset();
})();

// Keep citations in LatinNotes' notes field, separate from the words students mark up.
(()=>{
const list=document.querySelector('ol.sententiae');
if(!list || !window.CompressionStream)return;
const sentences=[...list.children].map(li=>({
 ref:li.querySelector('.ref').textContent.trim(),
 latin:li.querySelector('[lang="la"]').textContent.replace(/\s+/g,' ').trim(),
 source:li.querySelector('cite').dataset.source
}));
const app='https://notes.qualisartifex.com/#snapshot=';
const id=()=>crypto.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2);
async function snapshot(selection){
 const words=selection.map(s=>(s.ref+' '+s.latin).split(/(\s+)/).filter(Boolean).map(text=>({id:id(),text})));
 const notes=selection.map(s=>s.ref+' · '+s.source).join('\n');
 const session={words,lines:[],translation:'',notes,fontSize:innerWidth<640?28:48,lineSpacing:32};
 const data={format:'latin-notes-snapshot',version:1,session};
 const stream=new Blob([JSON.stringify(data)]).stream().pipeThrough(new CompressionStream('gzip'));
 const bytes=new Uint8Array(await new Response(stream).arrayBuffer());
 let bin='';for(const b of bytes)bin+=String.fromCharCode(b);
 return app+btoa(bin).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
}
const trigger=document.createElement('button');
trigger.type='button';
trigger.className='annotate-btn';
trigger.setAttribute('aria-haspopup','dialog');
trigger.innerHTML='<span aria-hidden="true">✎</span> Annotate sentences';
list.after(trigger);
const picker=document.createElement('dialog');
picker.className='sentence-picker';
picker.setAttribute('aria-labelledby','picker-title');
picker.innerHTML=`
 <header><button type="button" aria-label="Close" autofocus>×</button>
 <h2 id="picker-title">Choose a sentence</h2>
 <p>Click a sentence to open it in LatinNotes. Check boxes to open several together.</p></header>
 <div class="picker-list"></div>
 <footer><label><input type="checkbox"> Select all</label>
 <a target="_blank" rel="noopener" aria-disabled="true">Open selected</a></footer>
 <div role="status"></div>`;
document.body.append(picker);
const rows=picker.querySelector('.picker-list');
const links=[];
const all=picker.querySelector('footer input');
const open=picker.querySelector('footer a');
const status=picker.querySelector('[role=status]');
const error=()=>{status.textContent='Could not prepare the passage. Close and reopen the picker to retry.'};
const boxes=sentences.map(s=>{
 const row=document.createElement('div');
 row.innerHTML='<input type="checkbox"><a target="_blank" rel="noopener"><b></b><span lang="la"></span></a>';
 const box=row.querySelector('input'),link=row.querySelector('a');
 box.setAttribute('aria-label','Select sentence '+s.ref);
 link.querySelector('b').textContent=s.ref;
 link.querySelector('span').textContent=s.latin;
 link.title='Open '+s.ref+' in a new tab';
 links.push(link);
 rows.append(row);
 return box;
});
let revision=0;
async function update(){
 const current=++revision;
 const selected=sentences.filter((s,i)=>boxes[i].checked);
 all.checked=selected.length===boxes.length;
 all.indeterminate=selected.length>0 && !all.checked;
 open.removeAttribute('href');
 open.setAttribute('aria-disabled','true');
 open.textContent=selected.length?'Open selected ('+selected.length+')':'Open selected';
 if(!selected.length)return;
 try{
  const url=await snapshot(selected);
  if(current!==revision)return;
  open.href=url;
  open.removeAttribute('aria-disabled');
 }catch{if(current===revision)error()}
}
rows.onchange=update;
all.onchange=()=>{boxes.forEach(box=>box.checked=all.checked);update()};
picker.querySelector('button').onclick=()=>picker.close();
picker.addEventListener('click',event=>{
 if(event.target.closest('a[href]'))picker.close();
});
trigger.onclick=()=>{
 status.textContent='';
 links.forEach((link,i)=>{
  if(!link.href)snapshot([sentences[i]]).then(url=>link.href=url).catch(error);
 });
 boxes.forEach(box=>box.checked=false);
 update();
 picker.showModal();
 rows.scrollTop=0;
};
})();

// Point out charts that are wider than the screen.
(()=>{const wide=()=>document.querySelectorAll('.chart-wrap').forEach(w=>w.classList.toggle('scrolls',w.scrollWidth>w.clientWidth+8));
wide();addEventListener('resize',wide);})();

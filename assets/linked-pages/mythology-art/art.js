'use strict';
// Mythology art slideshows: gallery of decks (from decks.js) and a full-screen slide viewer.
const $=id=>document.getElementById(id);
const DECKS=ART_UNITS.flatMap(u=>u.decks.map(d=>({...d,unit:u.unit})));
const byId=Object.fromEntries(DECKS.map(d=>[d.id,d]));
const total=DECKS.reduce((n,d)=>n+d.slides.length,0);
$('summary').textContent=DECKS.length+' slideshows · '+total+' slides. Choose one to view it full screen.';

// ---------- Gallery ----------
for(const u of ART_UNITS){
 const sec=document.createElement('section');sec.className='unit';
 const h=document.createElement('h2'),name=document.createElement('span'),n=document.createElement('small');
 name.textContent=u.unit;n.textContent=u.decks.length+(u.decks.length===1?' slideshow':' slideshows');h.append(name,n);
 const grid=document.createElement('div');grid.className='decks';
 for(const d of u.decks){
  const b=document.createElement('button');b.type='button';b.className='deck';
  b.innerHTML='<span class="frame"><img alt="" loading="lazy"></span><strong></strong><small></small>';
  b.querySelector('img').src=d.thumb;
  b.querySelector('strong').textContent=d.title;
  b.querySelector('small').textContent=d.slides.length+' slides';
  b.setAttribute('aria-label',d.title+', '+d.slides.length+' slides');
  b.onclick=()=>open(d.id,0);
  grid.append(b);
 }
 sec.append(h,grid);$('units').append(sec);
}

// ---------- Viewer ----------
let deck=null,index=0,opener=null;
const stage=$('stage');
function img(src,alt,maxH){
 const m=document.createElement('div');m.className='mat';
 const i=document.createElement('img');i.src=src.src;i.width=src.w;i.height=src.h;i.alt=alt;i.decoding='async';
 if(maxH)i.style.setProperty('--h',maxH);
 m.append(i);return m;
}
function render(){
 const s=deck.slides[index],n=deck.slides.length,alt=deck.title+', slide '+(index+1)+' of '+n;
 const wrap=document.createElement('div');wrap.className='slide';
 if(index===n){ // end card
  wrap.className='slide end';
  const next=DECKS[DECKS.indexOf(deck)+1];
  wrap.innerHTML='<h2></h2><p></p><div class="row"></div>';
  wrap.querySelector('h2').textContent=deck.title;
  wrap.querySelector('p').textContent='End of slideshow';
  const row=wrap.querySelector('.row');
  const again=document.createElement('button');again.className='vbtn';again.type='button';again.textContent='↺ Start over';again.onclick=()=>go(0);
  row.append(again);
  if(next){const b=document.createElement('button');b.className='vbtn';b.type='button';b.textContent='Next: '+next.title+' →';b.onclick=()=>open(next.id,0,true);row.append(b)}
  const all=document.createElement('button');all.className='vbtn';all.type='button';all.textContent='All slideshows';all.onclick=close;row.append(all);
 }else if(s.title){ // text slide on parchment
  const card=document.createElement('article');card.className='card'+(s.images?'':' only');
  const txt=document.createElement('div');
  const h=document.createElement('h2');h.textContent=s.title;
  const rule=document.createElement('span');rule.className='rule';rule.setAttribute('aria-hidden','true');
  txt.append(h,rule);
  for(const block of s.text||[]){
   const ul=document.createElement('ul');
   for(const line of block){const li=document.createElement('li');li.textContent=line;if(/[\u0370-\u03ff\u1f00-\u1fff]/.test(line))li.lang='grc';ul.append(li)}
   txt.append(ul);
  }
  card.append(txt);
  if(s.images){const pics=document.createElement('div');pics.className='pics';s.images.forEach((im,k)=>pics.append(img(im,alt+(s.images.length>1?', image '+(k+1):''))));card.append(pics)}
  wrap.append(card);
 }else{ // artwork slide
  const art=document.createElement('div');art.className='art';
  const many=s.images.length>1;
  s.images.forEach((im,k)=>{const m=img(im,alt+(many?', image '+(k+1):''),many?'60vh':null);if(many)m.firstChild.style.setProperty('--w','calc((100vw - 260px) / '+s.images.length+')');art.append(m)});
  wrap.append(art);
  if(s.text){const p=document.createElement('p');p.className='plaque';p.textContent=s.text.flat().join(' · ');wrap.append(p)}
 }
 stage.replaceChildren(wrap);
 $('count').textContent=index<n?(index+1)+' / '+n:'End';
 $('progress').style.width=Math.min(100,(index+1)/n*100)+'%';
 $('prev').disabled=index===0;
 $('next').disabled=index===n;
 preload(index+1);preload(index-1);
}
function preload(i){const s=deck&&deck.slides[i];if(s&&s.images)s.images.forEach(im=>{new Image().src=im.src})}
function go(i){
 if(!deck)return;
 index=Math.max(0,Math.min(deck.slides.length,i));
 render();
 history.replaceState(null,'','#'+deck.id+'/'+(index+1));
}
function open(id,i,keepOpener){
 deck=byId[id];if(!deck)return;
 if(!keepOpener)opener=document.activeElement;
 $('deck-title').textContent=deck.title;$('deck-unit').textContent=deck.unit;
 $('viewer').hidden=false;document.body.classList.add('viewing');
 go(i||0);$('next').focus({preventScroll:true});
}
function close(){
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 deck=null;$('viewer').hidden=true;document.body.classList.remove('viewing');stage.replaceChildren();
 history.replaceState(null,'',location.pathname+location.search);
 if(opener&&opener.focus)opener.focus({preventScroll:false});
}
$('close').onclick=close;
$('prev').onclick=()=>go(index-1);
$('next').onclick=()=>go(index+1);
const full=$('full');
if(!document.fullscreenEnabled)full.hidden=true;
full.onclick=()=>document.fullscreenElement?document.exitFullscreen():$('viewer').requestFullscreen().catch(()=>{});
document.addEventListener('fullscreenchange',()=>full.setAttribute('aria-label',document.fullscreenElement?'Exit full screen':'Full screen'));
document.addEventListener('keydown',e=>{
 if(!deck||e.altKey||e.ctrlKey||e.metaKey)return;
 const k=e.key;
 if(k==='ArrowRight'||k==='PageDown'||(k===' '&&e.target===document.body)){e.preventDefault();go(index+1)}
 else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();go(index-1)}
 else if(k==='Home'){e.preventDefault();go(0)}
 else if(k==='End'){e.preventDefault();go(deck.slides.length-1)}
 else if(k==='Escape'&&!document.fullscreenElement)close();
});
// Swipe
let sx=null,sy=0;
stage.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'){sx=e.clientX;sy=e.clientY}});
stage.addEventListener('pointerup',e=>{
 if(sx===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;
 if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.3)go(index+(dx<0?1:-1));
});
stage.addEventListener('pointercancel',()=>{sx=null});

// Deep links: #deck-id/slide
function fromHash(){
 const m=location.hash.slice(1).match(/^([a-z0-9-]+)(?:\/(\d+))?$/);
 if(m&&byId[m[1]])open(m[1],(+m[2]||1)-1);
}
window.addEventListener('hashchange',()=>{if(location.hash.length>1)fromHash();else if(deck)close()});
fromHash();

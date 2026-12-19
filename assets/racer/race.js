'use strict'
const $=id=>document.getElementById(id)
const modeTime={study:0,classic:50,magister:30}
const missCost={classic:6,magister:4,study:0}
let selected=[0],mode='classic',session,phase='menu',last=0,paused=false,sound=false,audio,hoof=0
let reduced=matchMedia('(prefers-reduced-motion: reduce)')
function tone(freq,duration=.12,volume=.045,delay=0,type='sine'){
 if(!sound||!audio)return
 const t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain()
 o.type=type;o.frequency.value=freq;g.gain.setValueAtTime(volume,t);g.gain.exponentialRampToValueAtTime(.0001,t+duration)
 o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+duration)
}
$('audio').onclick=()=>{
 try{audio??=new AudioContext();audio.resume()}catch{return}
 sound=!sound;$('audio').setAttribute('aria-pressed',sound);$('audio').textContent=sound?'Sound on':'Sound off';tone(550)
}
function storage(key,v){
 try{if(v!=null)localStorage.setItem(key,v);return Number(localStorage.getItem(key))||0}catch{return 0}
}
charts.forEach((c,i)=>{
 const label=document.createElement('label')
 label.innerHTML='<input type="checkbox" value="'+i+'" '+(i===0?'checked':'')+'><span>'+c.name.replace(' neuter',' <small>neuter</small>')+'</span>'
 $('levels').append(label)
})
function configure(){
 mode=document.querySelector('[name=mode]:checked').value
 selected=Array.from(document.querySelectorAll('#levels :checked'),b=>Number(b.value))
 const n=selected.length
 $('all').textContent=n===8?'Clear all':'Select all'
 $('count').textContent=n?n+' lap'+(n===1?'':'s')+' · '+(10*n)+' endings':'Choose a declension'
 $('explain').textContent=mode==='study'?'No clock. Take your time and correct each miss before moving on.':'Beat Blue to the finish. A miss costs '+missCost[mode]+' seconds. Three correct in a row earn a 2-second boost.'
 $('start').disabled=!n
 const best=storage(key())
 $('best').textContent=n?(best?'Personal best · '+best.toLocaleString():'Keys 1–5 or tap'):''
}
function key(){return 'qa.racer.1.'+mode+'.'+selected.join('-')+'.'+$('shuffle').checked}
$('setup').onchange=configure
$('all').onclick=()=>{const set=selected.length<8;document.querySelectorAll('#levels input').forEach(b=>b.checked=set);configure()}
configure()
function screen(id){
 for(let name of ['setup','game','results'])$(name).hidden=id!==name
 window.scrollTo(0,0)
}
function begin(retry=null){
 const list=retry||deck(selected,$('shuffle').checked)
 const budget=retry?0:list.length*modeTime[mode]/10
 session={list,budget,retry:!!retry,elapsed:0,mistakes:[],score:0,streak:0,i:0,done:0,hit:false,wait:0,boost:0,slow:0,penalty:0,bonus:0}
 screen('game');paused=false;last=performance.now();circus.reset();showQuestion()
}
$('start').onclick=()=>begin()
function showQuestion(){
 const s=session,q=s.list[s.i],c=charts[q.level]
 phase='question';s.missed=false
 const turn=s.retry?s.i:s.i%10
 $('lap').textContent=s.retry?'Review':(1+Math.floor(s.i/10))+' / '+s.list.length/10
 $('round').textContent=c.name+' declension · '+(turn+1)+' of '+(s.retry?s.list.length:10)
 $('prompt').textContent=q.label
 $('model').textContent=c.nom+', '+c.gen+'  ·  '+c.stem+'–'
 $('answers').replaceChildren()
 options(q).forEach((e,i)=>{
   const btn=document.createElement('button')
   btn.innerHTML='<small>'+(i+1)+'</small>'+ending(e)
   btn.dataset.value=e
   btn.setAttribute('aria-label',(i+1)+'. '+(e==='*'?'Use nominative form':ending(e)))
   btn.onclick=()=>answer(btn)
   $('answers').append(btn)
 })
 $('feedback').className=''
 $('feedback').textContent=c.ends.includes('*')?'* = use the nominative singular form':s.i===0?'Tap an ending or press 1–5.':'Choose the matching ending.'
 updateStats()
}
function updateStats(){
 const s=session
 $('points').textContent=s.score;$('streak').textContent=s.streak
 $('clockTitle').textContent=s.budget?'Time left':'Correct'
 $('steps').replaceChildren()
 const start=Math.floor(s.i/10)*10
 for(let i=start;i<Math.min(s.list.length,start+10);i++){
   const el=document.createElement('i')
   el.className=s.mistakes.includes(s.list[i])?'bad':i<s.done?'good':i===s.i?'current':''
   $('steps').append(el)
 }
}
function answer(btn){
 const s=session
 if(paused||!['question','correcting'].includes(phase)||btn.disabled)return
 const q=s.list[s.i],right=btn.dataset.value===q.end
 const detail=ending(q.end)+' → '+q.form
 if(!right){
   s.missed=true;q.chosen=btn.dataset.value;s.mistakes.push(q);s.streak=0;s.slow=.9
   if(s.budget)s.penalty+=missCost[mode]
   phase='correcting';btn.className='bad'
   for(const b of $('answers').children){b.disabled=b.dataset.value!==q.end;if(!b.disabled)b.className='good'}
   $('feedback').className='miss'
   $('feedback').textContent=(s.budget?'−'+missCost[mode]+' s. ':'')+'Choose '+ending(q.end)+' for '+q.form+' to continue.'
   tone(155,.25);tone(103,.32,.04,.1)
 }else{
   s.done=s.i+1
   for(const b of $('answers').children)b.disabled=true
   btn.className='good'
   let reward=''
   if(!s.missed){
     s.streak++
     const points=100+Math.min(s.streak-1,5)*10
     s.score+=points;reward='  ·  +'+points
     if(s.streak%3===0&&s.budget&&timeLeft()>0){s.bonus+=2;reward+='  ·  Boost +2 s';tone(988,.26,.04,.18)}
   }
   s.boost=s.missed ? .3 : 1
   $('feedback').className='hit'
   $('feedback').textContent=(s.missed?'Corrected':'Recte!')+'  '+detail+reward
   phase='feedback';s.wait=s.done===s.list.length?1.5:.92
   tone(523);tone(784,.2,.04,.08)
 }
 updateStats()
}
function timeLeft(){return session.budget-session.elapsed-session.penalty+session.bonus}
function finish(){
 const s=session,won=!s.budget||timeLeft()>0
 phase='results';screen('results')
 $('finishmode').textContent=s.retry?'Correction lap':mode+' · '+(s.list.length/10)+' lap'+(s.list.length>10?'s':'')
 $('outcome').textContent=s.retry?'Review complete':!s.budget?'Ride complete':won?'Victory!':'Blue wins'
 $('stats').innerHTML='<div><strong>'+s.score+'</strong>Points</div><div><strong>'+(s.done-s.mistakes.length)+' / '+s.done+'</strong>First try</div><div><strong>'+s.elapsed.toFixed(1)+' s</strong>Answer time</div>'
 const best=storage(key()),record=!s.retry&&s.score>best
 if(record)storage(key(),s.score)
 $('record').textContent=(record?'New personal best! ':'')+(s.budget?(won?'You finished with '+timeLeft().toFixed(1)+' seconds to spare.':'Blue finished '+(-timeLeft()).toFixed(1)+' seconds ahead.')+' Boosts +'+s.bonus+' s · Penalties −'+s.penalty+' s.':'')
 $('review').innerHTML=s.mistakes.length?'<table><thead><tr><th>Decl.</th><th>Case</th><th>Yours</th><th>Correct</th></tr></thead><tbody>'+s.mistakes.map(q=>'<tr><td>'+charts[q.level].name+'</td><td>'+q.label+'</td><td>'+ending(q.chosen)+'</td><td>'+ending(q.end)+' · '+q.form+'</td></tr>').join('')+'</tbody></table>':'<h2>Optime!</h2><p>Every ending correct on the first try.</p>'
 $('retry').hidden=!s.mistakes.length
 $('again').textContent=s.retry?'Full race':'Race again'
 if(won)[392,523,659,784].forEach((n,i)=>tone(n,.42,.06,i*.12))
}
function pause(){
 if(paused||$('game').hidden)return
 paused=true;$('break').showModal()
}
function unpause(){paused=false;$('break').close();last=performance.now()}
function menu(){unpause();phase='menu';screen('setup');configure()}
$('pause').onclick=pause;$('resume').onclick=unpause
$('break').oncancel=e=>{e.preventDefault();unpause()}
$('exit').onclick=$('menu').onclick=menu
$('restart').onclick=()=>{unpause();begin(session.retry?session.list:null)}
$('again').onclick=()=>begin()
$('retry').onclick=()=>begin(session.mistakes.slice())
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
document.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||$('game').hidden)return
 if(e.key.toLowerCase()==='p'||e.key==='Escape'){e.preventDefault();paused?unpause():pause();return}
 if(!paused&&/^[1-5]$/.test(e.key))$('answers').children[+e.key-1].click()
})
function tick(now){
 requestAnimationFrame(tick)
 if(paused||$('game').hidden)return
 const s=session,dt=Math.max(0,(now-last)/1000);last=now
 if(dt>1.5){pause();return}
 if(phase==='question')s.elapsed+=dt
 if(phase==='feedback'&&(s.wait-=dt)<=0){
   if(s.done===s.list.length){finish();return}
   s.i++;showQuestion()
 }
 const left=timeLeft(),a=s.done/s.list.length,b=s.budget?Math.min(1,Math.max(0,1-left/s.budget)):0
 $('clock').textContent=s.budget?Math.max(0,left).toFixed(1)+'s':s.done-s.mistakes.length+(phase==='correcting'?1:0)
 $('position').textContent=phase==='correcting'?'Correction · Clock stopped':s.done===s.list.length?(s.budget?(left>0?'Red wins!':'Blue wins!'):'Ride complete'):s.boost>.35&&s.streak&&s.streak%3===0&&s.budget&&left>0?'Speed boost!':!s.budget?'Study ride':left<=0?'Blue finished · Keep going':Math.abs(a-b)<.005?'Neck and neck':a>b?'Red leads':'Blue leads'
 $('blue').style.transform='scaleX('+b+')';$('red').style.transform='scaleX('+a+')'
 s.boost=Math.max(0,s.boost-dt);s.slow=Math.max(0,s.slow-dt)
 circus.frame(dt,a,b,!!s.budget,s.boost,s.slow,reduced.matches,s.list.length)
 if(sound&&(hoof-=dt)<=0){tone(85,.075,.027,0,'triangle');tone(115,.07,.018,.068,'triangle');hoof=.24-.05*s.boost}
}
requestAnimationFrame(tick)

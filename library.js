const saved={};
function readPref(k){
 try{return localStorage.getItem('qa.'+k)??saved[k]}catch{return saved[k]}
}
function writePref(k,v){
 saved[k]=String(v);
 try{localStorage.setItem('qa.'+k,v)}catch{}
}
$('instant').checked=readPref('instant')==='true';
$('instant').onchange=()=>writePref('instant',$('instant').checked);
const drawer=$('drawer'),choices=$('choices'),searchLinks=$('searchLinks');
function displayDrawer(title,isDirectory=false){
 $('drawerHeading').textContent=title;
 $('directory').hidden=!isDirectory;
 $('reading').hidden=isDirectory;
 if(!drawer.open)drawer.showModal();
 drawer.scrollTop=0;$('shut').focus({preventScroll:true})
}
$('shut').onclick=()=>drawer.close();
drawer.onclick=e=>{if(e.target===drawer){const r=drawer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)drawer.close()}};
function group(title){
 const box=document.createElement('section'),h=document.createElement('h3');
 h.textContent=title;box.append(h);choices.append(box);return box
}
function command(box,label,fn){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn;box.append(b);return b
}
volumes.forEach(([name,,,entries],i)=>{
 const box=group(name);
 if(i===1)box.className='numbers';
 (entries||[['Annotate Text',$('banner').href]]).forEach(([label,path],n)=>{
  const a=document.createElement('a');linkTo(a,label,path);a.textContent=label;
  if(i===1&&label.startsWith('Chapter '))a.textContent=n+1;
  else a.className='wide';
  box.append(a)
 })
});
const extras=group('In the library');
command(extras,'Latin word of the day',wordToday);
command(extras,'Stoic wisdom',wisdom);
const lampChoice=command(extras,'',()=>{drawer.close();toggleLamp()});
const empty=document.createElement('p');empty.textContent='No matches. Try a grammar topic, a chapter number or a shorter word.';choices.append(empty);

// Grammar topics come from the textbook's own Index of Topics, so the search always matches it.
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const topicBox=group('Textbook topics');topicBox.className='topics';topicBox.hidden=true;choices.prepend(topicBox);
const allTopics=document.createElement('a');allTopics.className='allTopics';
linkTo(allTopics,'Index of Topics','textbook/topics.html');allTopics.textContent='See the full Index of Topics';topicBox.append(allTopics);
let topics,topicsAsked=false;
async function loadTopics(){
 if(topicsAsked)return;topicsAsked=true;
 try{
  const index=new URL('textbook/topics.html',pages),reply=await fetch(index);
  if(!reply.ok)throw Error(reply.status);
  const page=new DOMParser().parseFromString(await reply.text(),'text/html');
  topics=[...page.querySelectorAll('#topic-list a')].map(link=>{
   const term=link.closest('.topics>li').querySelector('.term').textContent,item=link.closest('.sub>li');
   const use=item?item.firstChild.textContent.replace(/:\s*$/,'').trim():'';
   const chapter=link.querySelector('.ch').textContent,title=link.lastChild.textContent;
   const a=document.createElement('a'),small=document.createElement('small'),name=term+(use?': '+use:'');
   linkTo(a,name+' · Chapter '+chapter,new URL(link.getAttribute('href'),index).href);
   small.textContent='Chapter '+chapter+' · '+title;a.append(name,small);
   return{a,name:plain(name),key:plain(name+' '+title)}
  });
  filterLinks()
 }catch{topicsAsked=false}
}
function filterTopics(){
 const words=plain(searchLinks.value),found=[];
 // A bare number means a chapter, not a topic.
 if(topics&&/[a-z]{2}/.test(words)&&!/^ch(apter)?( \d*)?$/.test(words)){
  const list=words.split(' ');
  for(const topic of topics){
   if(!list.every(w=>(' '+topic.key).includes(' '+w)))continue;
   topic.rank=topic.name===words?0:topic.name.startsWith(words)?1:list.every(w=>(' '+topic.name).includes(' '+w))?2:3;
   found.push(topic)
  }
  found.sort((x,y)=>x.rank-y.rank)
 }
 topicBox.querySelectorAll('a:not(.allTopics)').forEach(a=>a.remove());
 allTopics.before(...found.map(t=>t.a));
 topicBox.hidden=!found.length;
 return found.length
}
function filterLinks(){
 const q=searchLinks.value.trim().toLowerCase().replace(/\s/g,'');
 let matches=filterTopics();
 for(const section of choices.querySelectorAll('section:not(.topics)')){
  let count=0;
  for(const el of section.querySelectorAll('button,a')){
   const key=section.firstChild.textContent+' '+(el.getAttribute('aria-label')||el.textContent);
   el.hidden=!key.toLowerCase().replace(/\s/g,'').includes(q);
   if(!el.hidden)count++
  }
  section.hidden=!count;matches+=count
 }
 empty.hidden=!!matches;choices.scrollTop=0
}
searchLinks.oninput=filterLinks;
searchLinks.onkeydown=e=>{
 if(e.key!=='Enter'||!searchLinks.value.trim())return;
 e.preventDefault();
 [...choices.querySelectorAll('section:not([hidden]) :is(a,button):not([hidden])')][0]?.click()
};
$('quick').onclick=()=>{loadTopics();searchLinks.value='';filterLinks();displayDrawer('Quick Access',true);choices.scrollTop=0};
function setNight(on){
 document.documentElement.classList.toggle('night',on);
 const title=on?'Relight lamp':'Extinguish lamp';
 lampChoice.textContent=title;$('lamp').title=title;$('lamp').setAttribute('aria-label',title)
}
function toggleLamp(){setNight(!document.documentElement.classList.contains('night'))}
setNight(false);$('lamp').onclick=toggleLamp;
const thoughts=Object.values(dailyQuotes).filter(row=>row[2].includes('Seneca'));
let thoughtIndex=Math.floor(Math.random()*thoughts.length);
const meditation=$('meditation'),verse=meditation.querySelector('figure');
function newThought(){
 const [latin,en,source]=thoughts[thoughtIndex++%thoughts.length];
 $('maxim').textContent=latin;
 $('gloss').textContent=en;
 $('citation').textContent=source
}
function wisdom(){
 if(drawer.open)drawer.close();
 newThought();
 meditation.classList.toggle('still',quietMode());
 meditation.show();
 meditation.scrollTop=0
}
function quietMode(){return reduced.matches||$('instant').checked}
let turning=false,leaving=false;
$('nextWisdom').onclick=async()=>{
 if(turning||leaving)return;
 if(quietMode())return newThought();
 turning=true;
 await verse.animate([{opacity:1},{opacity:0}],250).finished;
 if(!leaving&&meditation.open){
  newThought();
  await verse.animate([{opacity:0},{opacity:1}],{duration:530,easing:'ease-out'}).finished
 }
 turning=false
};
async function leaveWisdom(){
 if(leaving)return;
 leaving=true;
 if(!quietMode())await meditation.animate([{opacity:1},{opacity:0}],{duration:280,easing:'ease-in-out'}).finished;
 meditation.close();leaving=false
}
$('bust').onclick=()=>meditation.open?leaveWisdom():wisdom();
$('leaveWisdom').onclick=leaveWisdom;
meditation.oncancel=e=>{e.preventDefault();leaveWisdom()};
document.addEventListener('click',e=>{
 if(meditation.open&&!meditation.contains(e.target)&&!$('bust').contains(e.target)&&!drawer.contains(e.target))leaveWisdom()
},true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&meditation.open)leaveWisdom()
});
const vocabulary=`liber, librī, m.|book|Librum legō.|I am reading a book.
lūx, lūcis, f.|light|Lūx per fenestram intrat.|Light comes through the window.
vēritās, vēritātis, f.|truth|Vēritātem quaerimus.|We seek the truth.
tempus, temporis, n.|time|Tempus fugit.|Time flies.
animus, animī, m.|mind, spirit|Animus meus tranquillus est.|My mind is calm.
amīcitia, amīcitiae, f.|friendship|Amīcitia vītam ōrnat.|Friendship enriches life.
urbs, urbis, f.|city|Ad urbem ambulāmus.|We walk toward the city.
virtūs, virtūtis, f.|courage, excellence|Mīlitēs virtūtem ostendunt.|The soldiers show courage.
cōnsilium, cōnsiliī, n.|plan, advice|Cōnsilium tuum laudō.|I praise your plan.
vēlum, vēlī, n.|sail|Ventus vēla implet.|The wind fills the sails.
nox, noctis, f.|night|Nocte stēllās vidēmus.|At night we see the stars.
dōnum, dōnī, n.|gift|Puer dōnum accipit.|The boy receives a gift.
iter, itineris, n.|journey, route|Iter longum est.|The journey is long.
pāx, pācis, f.|peace|Pācem petimus.|We seek peace.
mare, maris, n.|sea|Nāvēs per mare nāvigant.|The ships sail across the sea.
perseverantia, perseverantiae, f.|perseverance|Perseverantia difficultātēs vincit.|Perseverance overcomes difficulties.
sapientia, sapientiae, f.|wisdom|Sapientiam discendō petimus.|We seek wisdom by learning.
ignis, ignis, m.|fire|Ignis in ārā ārdet.|A fire burns on the altar.
spēs, speī, f.|hope|Spem nōn āmittō.|I do not lose hope.
fātum, fātī, n.|fate|Aenēās fāta sequitur.|Aeneas follows the decrees of fate.
rēx, rēgis, m.|king|Rēx cīvēs audit.|The king listens to the citizens.
manus, manūs, f.|hand|Manum tollō.|I raise my hand.
via, viae, f.|road, way|Via ad forum dūcit.|The road leads to the forum.
aqua, aquae, f.|water|Aquam bibimus.|We drink water.
vōx, vōcis, f.|voice|Vōcem magistrī audiō.|I hear the teacher’s voice.
bellum, bellī, n.|war|Bellum finem habet.|The war comes to an end.
terra, terrae, f.|earth, land|Nautae terram vident.|The sailors see land.
ars, artis, f.|art, skill|Ars exercitātiōne crēscit.|Skill grows with practice.
cīvis, cīvis, m. or f.|citizen|Cīvēs in forō conveniunt.|The citizens gather in the forum.
poēta, poētae, m.|poet|Poēta carmen scrībit.|The poet writes a poem.
mēns, mentis, f.|mind|Mēns mea multa quaerit.|My mind asks many questions.
memoria, memoriae, f.|memory|Memoria exercitātiōne valet.|Memory thrives on practice.`.split('\n').map(row=>row.split('|'));
function wordToday(){
 const d=new Date(),day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
 const row=vocabulary[day%vocabulary.length];
 ['lemma','meaning','example','translation'].forEach((key,i)=>$(key).textContent=row[i]);
 displayDrawer('Latin word of the day')
}
$('daily').onclick=wordToday;

// The Continue button: the last of our pages opened in this browser.
function refreshResume(){
 let last;try{last=JSON.parse(readPref('last'))}catch{}
 let ok=false;
 try{
  const url=new URL(last.url);
  // Migrate shortcuts stored before the library moved to its own domains.
  if(url.hostname==='qualisartifex1.github.io'){
   const [,project,...rest]=url.pathname.split('/');
   const domains=new Map([
    ['qualisartifex',''],['latinnotes','notes.'],['conjugationid','verbs.'],
    ['flashcardsallsubjects','flashcards.'],['financeclubholdings','finance.'],
    ['naqt','quizbowl.'],['qbpractice','practiceqb.'],['qbstudy','studyqb.'],
    ['daily-stoic-website','stoicism.'],['stoicism','stoicism.'],
    ['radix','radix.'],['mononoaware','mono.']
   ]);
   const prefix=domains.get(project.toLowerCase());
   if(prefix!==undefined){
    const target=new URL('https://'+prefix+'qualisartifex.com/');
    target.pathname='/'+rest.join('/');
    target.search=url.search;
    target.hash=url.hash;
    last.url=target.href;
    if(project.toLowerCase()==='stoicism')last.label='Daily Stoic';
    writePref('last',JSON.stringify(last));
    url.href=target.href;
   }
  }
  ok=!!last.label&&ours(url)
 }catch{}
 $('resume').hidden=!ok;
 if(ok){$('resume').href=last.url;$('resumeName').textContent=last.label;$('resume').title='Continue: '+last.label}
}
refreshResume();
addEventListener('pageshow',refreshResume);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshResume()});
linkTo($('banner'),'Annotate Text',$('banner').href,0);
// Coming back with the browser's Back button: reopen the book the page was chosen from.
if(volumes[history.state?.book]&&performance.getEntriesByType('navigation')[0]?.type==='back_forward'){
 chosen=history.state.book;$('scene').src=volumes[chosen][1]+'.webp';$('scene').alt=volumes[chosen][2];show(true)
}

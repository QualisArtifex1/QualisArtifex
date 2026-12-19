// Local calendar. Preview keys last only until toggled off or the page reloads.
function pugioSeason(date){
 const day=(date.getMonth()+1)*100+date.getDate();
 return day===315?'ides':day>=215&&day<315?'pugio':'';
}
(()=>{
 const dagger=document.getElementById('pugio');
 let preview='',typed='',timer,lastKey=0;
 function update(){
  const now=new Date(),midnight=new Date(now);
  const state=preview||pugioSeason(now);
  if(state)dagger.dataset.state=state;
  else delete dagger.dataset.state;
  midnight.setHours(24,0,0,0);
  clearTimeout(timer);
  timer=setTimeout(update,midnight-now+50)
 }
 document.addEventListener('keydown',e=>{
  if(e.key==='Shift')return;
  if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.repeat||
     e.target.isContentEditable||e.target.closest?.('input,textarea,select,[role="textbox"],dialog')||
     document.querySelector('dialog[open]')||!/^[a-z]$/i.test(e.key)){
   typed='';return
  }
  if(e.timeStamp-lastKey>2500)typed='';
  lastKey=e.timeStamp;
  typed=(typed+e.key.toLowerCase()).slice(-5);
  const command=['pugio','ides'].find(word=>typed.endsWith(word));
  if(command){
   preview=preview===command?'':command;
   typed='';update()
  }
 });
 window.addEventListener('pageshow',update);
 document.addEventListener('visibilitychange',()=>{typed='';if(!document.hidden)update()});
 update()
})();

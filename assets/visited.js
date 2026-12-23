// Remembers the last page a student opened, for the Continue button on the home page.
// Saved only in this browser, as {url, label} under "qa.last".
(()=>{
 const key='qa.last',keepQuery=/latin-flash-cards|build-review/.test(location.pathname);
 function label(){
  const cards=keepQuery&&location.pathname.includes('flash-cards')&&new URLSearchParams(location.search).get('chapter');
  if(cards)return 'Chapter '+cards+' Flash Cards';
  const ch=location.pathname.match(/chapter-(\d+)(?:-(exercises|narrative|practice-sentences))?\.html$/);
  if(ch)return 'Chapter '+ch[1]+({exercises:' Exercises',narrative:' Narrative','practice-sentences':' Practice Sentences'}[ch[2]]||'');
  return document.title.split(/ [·|—] /)[0].trim()
 }
 function save(){
  try{
   const url=location.origin+location.pathname+(keepQuery?location.search:'');
   const old=JSON.parse(localStorage.getItem(key)||'null');
   // Keep the name used on the home page when it is the same page.
   const same=old&&old.url===url;
   localStorage.setItem(key,JSON.stringify({url,label:same?old.label:label()}))
  }catch{}
 }
 save();
 addEventListener('pageshow',e=>{if(e.persisted)save()});
 // These two pages put the student's choices in the address, so save it again on leaving.
 if(keepQuery)addEventListener('pagehide',save)
})();

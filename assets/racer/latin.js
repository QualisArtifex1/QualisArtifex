// Classroom paradigms, without macrons. A star means use the dictionary nominative.
const cases=['Nominative','Genitive','Dative','Accusative','Ablative'];
const charts=[
 ['1st','puella','puellae','puell','a ae ae am a ae arum is as is'],
 ['2nd','servus','servi','serv','us i o um o i orum is os is'],
 ['2nd neuter','bellum','belli','bell','um i o um o a orum is a is'],
 ['3rd','rex','regis','reg','* is i em e es um ibus es ibus'],
 ['3rd neuter','corpus','corporis','corpor','* is i * e a um ibus a ibus'],
 ['4th','fructus','fructus','fruct','us us ui um u us uum ibus us ibus'],
 ['4th neuter','cornu','cornus','corn','u us u u u ua uum ibus ua ibus'],
 ['5th','res','rei','r','es ei ei em e es erum ebus es ebus']
].map(([name,nom,gen,stem,forms])=>({name,nom,gen,stem,ends:forms.split(' ')}))
function shuffle(a){
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function question(level,index){
 const c=charts[level],end=c.ends[index]
 return {level,index,end,form:end==='*'?c.nom:c.stem+end,label:cases[index%5]+(index<5?' singular':' plural')}
}
function options(q){
 const distractors=shuffle([...new Set(charts[q.level].ends)].filter(e=>e!==q.end))
 return shuffle([q.end,...distractors.slice(0,4)])
}
function deck(levels,mix){
 return levels.flatMap(l=>{
   const qs=charts[l].ends.map((_,i)=>question(l,i))
   return mix?shuffle(qs):qs
 })
}
const ending=e=>e==='*'?'*':'-'+e

const room=$('room'),sound=$('sound'),panel=$('gallery');
const info=$('brass');
info.onclick=()=>{
 const art=artworks[volumes[chosen][1]];
 const img=$('original');
 img.alt=art.alt;img.src=art.file;
 $('artFull').href=art.file;
 $('artist').textContent=art.artist;
 $('artTitle').textContent=art.title;
 $('locationNote').textContent=art.place;
 $('story').textContent=art.story;
 $('look').textContent=art.look;
 $('artSource').textContent=art.source+' ↗';
 $('artSource').href=art.url;
 const credit=$('artCredit');
 credit.hidden=!art.credit;
 if(art.credit)credit.href='https://commons.wikimedia.org/wiki/File:'+art.credit;
 else credit.removeAttribute('href');
 panel.showModal();panel.scrollTop=0;
};
$('dismiss').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel)panel.close()};
panel.onclose=()=>info.focus({preventScroll:true});
let ac,channel,current,serial=0;
const tracks=new Map();
async function ambience(which){
 const seq=++serial;
 if(!audio||document.hidden){if(ac)ac.suspend();return}
 ac??=new (window.AudioContext||window.webkitAudioContext)();
 await ac.resume();
 if(which===current)return;
 const file=which<0?'library.mp3':which+'.mp3';
 if(!tracks.has(file))tracks.set(file,fetch(file).then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b)));
 const buffer=await tracks.get(file);
 if(seq!==serial)return;
 const now=ac.currentTime;
 if(channel){const {g,s}=channel;g.gain.cancelScheduledValues(now);g.gain.setValueAtTime(g.gain.value,now);g.gain.linearRampToValueAtTime(0,now+1.25);s.stop(now+1.3)}
 const s=ac.createBufferSource(),g=ac.createGain();
 s.buffer=buffer;s.loop=true;s.connect(g).connect(ac.destination);
 g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.87,now+1.35);s.start();
 channel={s,g};current=which;
}
const sync=()=>{
 for(const [forward] of filmPairs)$(forward).muted=!audio||document.hidden;
 ambience(mode==='book'?chosen:-1).catch(()=>{if(audio){audio=false;sync()}});
 sound.setAttribute('aria-pressed',String(audio));
 sound.title=sound.ariaLabel=audio?'Mute sound':'Enable library sound';
 $('waves').setAttribute('d',audio?'M16 9Q19 12 16 15M19 6Q25 12 19 18':'M16 10L21 15M21 10L16 15')
};
sound.onclick=()=>{audio=!audio;sync()};
document.addEventListener('visibilitychange',sync);
const m=$('mist').getContext('2d');
function smoke(t){
 m.clearRect(0,0,400,500);
 if(chosen!==0||mode!=='book'||reduced.matches)return;
 const time=t/1000;
 for(let k=0;k<3;k++){
  let lastX=208,lastY=490;
  for(let i=1;i<=90;i++){
   let u=i/90,x=208-108*u+Math.sin(u*15-time*1.5+k*.47)*Math.min(33,180*u)+u*38*Math.sin(u*7-time*.77+k*.8),
   y=490-480*u;
   m.beginPath();m.moveTo(lastX,lastY);m.lineTo(x,y);
   m.lineWidth=5+25*u+6*Math.sin(time*1.7-u*20+k)**2;
   m.lineCap='round';m.strokeStyle='rgba(255,231,198,'+(.084*(1-u)**.67*(1+.52*Math.sin(u*16-time*2+k)))+')';m.stroke();
   lastX=x;lastY=y
  }
 }
}
requestAnimationFrame(drift)

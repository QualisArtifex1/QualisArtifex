// Coordinates for the two teams share a single moving track.
const circus=(()=>{
 const canvas=document.getElementById('arena'),ctx=canvas.getContext('2d')
 const bg=new Image();bg.src='../racer/stadium.webp'
 let t=0,travel=0,lead=0,redPhase=0,bluePhase=0,finish=0
 const tau=Math.PI*2,cos=Math.cos,sin=Math.sin
 const gold='#f4c567',ink='#28130e'
 const path=(d,fill,stroke,l=1)=>{
   const p=new Path2D(d)
   if(fill){ctx.fillStyle=fill;ctx.fill(p)}
   if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=l;ctx.stroke(p)}
 }
 function ellipse(x,y,w,h,col,rot=0){
   ctx.beginPath();ctx.ellipse(x,y,w,h,rot,0,tau);ctx.fillStyle=col;ctx.fill()
 }
 function line(x,y,u,v,c,w=1){
   ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
 }
 function gradient(y,h,...colors){
   const g=ctx.createLinearGradient(0,y,0,y+h)
   colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c));return g
 }
 // Digitigrade joints follow separate fore and hind stride cycles.
 function leg(x,y,p,front,near,coat){
   const lift=(1-cos(p))*.5,swing=-sin(p)
   const hx=x+36*swing+(front?4:-4),hy=Math.min(-3,-1-26*lift)
   const kneeX=x+17*swing+(front?15:-13)*lift+(front?0:-3)
   const kneeY=(y+hy)*.5+3
   const fetX=hx+(front?-6:4)-6*lift
   const col=near?coat:'#271615'
   line(x,y,kneeX,kneeY,col,8)
   line(kneeX,kneeY,fetX,hy-7,col,4.8)
   line(fetX,hy-7,hx,hy,ink,4)
   ellipse(kneeX,kneeY,3.9,4.1,col)
   ellipse(x+(kneeX-x)*.3,y+(kneeY-y)*.3,front?7:10,16,col,-Math.atan2(kneeX-x,kneeY-y))
   if(near){line(x-2,y,kneeX-1,kneeY-2,'#ffffff33',2);line(kneeX-1,kneeY,fetX-1,hy-8,'#ffffff44',1)}
   ellipse(hx,hy,5,3,'#261713',.4*swing)
 }
 function horse(phase,light,accent){
   const lift=sin(phase)*3
   const coat=light?'#b79b7c':'#643023',shine=light?'#fff5dc':'#b15834',mane=light?'#5a4034':'#201214'
   leg(8,-55+lift,phase+.7,false,false,coat)
   leg(62,-54+lift,phase+3.95,true,false,coat)
   ctx.save();ctx.translate(0,lift)
   for(let j=0;j<8;j++)path('M1 -66 Q-22 -70 -31 '+(-53+sin(phase+j*.1)*6)+' T-62 '+(-51+sin(phase+j*.35)*10)+' Q-37 -38 -20 -51 L1 -60Z',j<6?mane:'#321b16')
   path('M-5 -58 C-3 -82 27 -67 38 -67 Q58 -68 73 -77 L84 -59 Q77 -33 48 -39 C30 -39 28 -49 16 -44 Q-6 -35 -5 -58',gradient(-72,33,shine,coat,mane),ink,1.4)
   path('M-2 -60 Q7 -75 24 -65 M28 -64 Q43 -61 58 -67',null,light?'#ffeec6':'#e89153',2)
   ctx.save();ctx.translate(62,-62);ctx.rotate(.055*cos(phase))
   path('M19 -28 Q0 -24 -9 -14 L-23 -6 L-15 -6 L-26 1 Q-7 -1 1 -5Z',mane)
   path('M-21 5 Q-2 -24 19 -25 L22 -34 L27 -26 L34 -32 L33 -23 L47 -5 Q45 4 36 1 L22 -8 Q18 17 4 20Z',gradient(-28,45,shine,coat,mane),ink,1.5)
   path('M-17 0 Q6 -28 24 -24 L18 -19 Q3 -18 -17 0',mane)
   path('M31 -22 L45 -5 L40 -4Z','#fff1c6')
   path('M19 -22 L28 -10 L37 0 M22 -7 L34 -19 M35 -2 L42 -10',null,ink,3)
   path('M19 -22 L28 -10 L37 0 M35 -2 L42 -10',null,gold,1)
   ellipse(33,-15,2,1.8,ink);ellipse(43,-4,2,1,ink)
   ellipse(37,0,3,3,gold);ellipse(37,0,1.7,1.7,ink)
   ctx.restore()
   path('M39 -68 L42 -39 M67 -71 L81 -50 L51 -52',null,ink,6)
   path('M39 -68 L42 -39 M67 -71 L81 -50 L51 -52',null,accent,4)
   path('M39 -68 L42 -39 M68 -70 L82 -50 L51 -52',null,gold,1)
   ctx.restore()
   leg(9,-56+lift,phase-.55,false,true,coat)
   leg(64,-54+lift,phase+2.5,true,true,coat)
   ellipse(63,-55+lift,5,5,gold);ellipse(63,-55+lift,3,3,accent)
 }
 function wheel(x,r,angle){
   ctx.save();ctx.translate(x,-r);ctx.rotate(angle)
   for(let j=0;j<12;j++){ctx.rotate(tau/12);line(0,0,r,0,'#48200f',4);line(0,0,r,0,gold,1.5)}
   for(let [w,c] of [[6,ink],[3,'#b07432'],[1,gold]]){
     ctx.beginPath();ctx.arc(0,0,r,0,tau);ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke()
   }
   ellipse(0,0,7,7,ink);ellipse(0,0,5,5,gold);ellipse(0,0,2,2,'#92451a')
   ctx.restore()
 }
 function team(x,y,scale,p,isRed,boost){
   const accent=isRed?'#b41e11':'#154980',dark=isRed?'#570d08':'#102546'
   ctx.save();ctx.translate(x,y);ctx.scale(scale,scale)
   ellipse(-15,0,132,7,'#4b210e52')
   for(let j=0;j<27;j++){
     const d=(j*.618+travel/300)%1
     ellipse(-115-d*94,-d*(13+j%8*3),2+d*10,1+d*6,'rgba(255,220,153,'+(.4*(1-d))+')')
     if(boost>.15)line(-121-d*92,-9-j%9*5,-129-d*96,-9-j%9*5,'rgba(255,244,152,'+boost+')',1.8)
   }
   line(-89,-30,48,-56,ink,6);line(-89,-31,48,-57,gold,2)
   horse(p,!isRed,accent)
   const bob=sin(p*2)*1.35
   ctx.save();ctx.translate(-85,-26+bob)
   path('M19 -54 Q-25 -58 -48 '+(-50+sin(p)*5)+' L-68 -59 Q-48 -35 15 -46Z',accent,dark)
   path('M-6 -3 L-1 -30 L12 -59 L27 -56 L15 -23 L11 -4Z',dark,ink,2)
   path('M-3 -26 L9 -54 Q18 -64 29 -54 L15 -28Z',accent)
   path('M5 -36 L20 -34 M8 -41 L22 -39',null,gold,2)
   ellipse(25,-65,8,10,'#ce7946')
   path('M14 -63 Q13 -77 27 -76 Q35 -74 36 -66 L26 -67 L22 -59 L18 -60Z',gradient(-76,17,'#ffd887','#77421d'),ink)
   path('M22 -75 Q10 -87 -6 -70 L2 -73 Q14 -77 21 -71Z',accent,dark)
   line(17,-51,28,-37,ink,10);line(17,-51,28,-37,'#d89154',7)
   line(28,-37,47,-43,ink,8);line(28,-37,47,-43,'#e69858',6)
   line(46,-43,184,-36+sin(p)*3,ink,1.6);line(45,-42,184,-35+sin(p)*3,'#ffdb82',.7)
   path('M-28 -26 Q4 -15 34 -36 L30 2 L-24 12Z',gradient(-34,40,accent,dark),ink,2)
   path('M-27 -26 Q4 -17 34 -36 L30 -1 L-22 9',null,gold,3)
   path('M21 -26 L24 -19 L30 -19 L24 -15 L21 -9 L18 -16 L12 -18 L19 -20Z',gold)
   ctx.restore()
   wheel(-90,23,p*1.52)
   ctx.restore()
 }
 function draw(){
   const w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(window.devicePixelRatio||1,2)
   if(!w||!h)return
   if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
     canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
   }
   ctx.setTransform(dpr,0,0,dpr,0,0);ctx.lineCap='round';ctx.lineJoin='round'
   const sky=h*.53,sw=Math.max(w*.65,sky*3)
   ctx.fillStyle='#ecad66';ctx.fillRect(0,0,w,h)
   if(bg.naturalWidth){
     const start=Math.floor(travel*.13/sw)
     for(let i=start;i<=start+3;i++){
       ctx.save();ctx.translate(i*sw-travel*.13,0)
       if(i%2){ctx.translate(sw,0);ctx.scale(-1,1)}
       ctx.drawImage(bg,0,0,sw+1,sky+1);ctx.restore()
     }
   }
   ctx.fillStyle=gradient(sky,h-sky,'#97532e','#f0b66a','#f5c67c','#a75728')
   ctx.fillRect(0,sky,w,h-sky)
   for(let j=0;j<200;j++){
     const k=(j*47%201)/201,x=(j*183-travel*(.55+k*.65))%(w+50)
     const u=x<0?x+w+50:x
     line(u,sky+k*h*.47,u+5+j%19,sky+k*h*.47,j%3?'#67311135':'#ffe3ab70',1+j%2)
   }
   for(let j=0;j<3;j++)line(0,h*(.55+j*.18),w,h*(.55+j*.18),'#fff0c27d',1.8)
   // Passing marble distance markers behind the chariots.
   const spacing=Math.max(210,w*.32)
   for(let x=spacing-(travel*.76)%spacing-48;x<w+18;x+=spacing){
     const u=sky+1
     ctx.fillStyle='#5e2d1d';ctx.fillRect(x-10,u-4,20,5)
     path('M'+(x-6)+' '+(u-4)+'l2 -28h8l2 28Z',gradient(u-32,28,'#ffe1a1','#be8147'),'#99531f')
     ctx.fillStyle='#ffe3a5';ctx.fillRect(x-7,u-32,14,4)
     ellipse(x,u-37,4,5,'#864218');ellipse(x-1,u-39,2,2,gold)
   }
   const s=Math.min(h/409,w/465),margin=s*138
   if(finish>0){
     const x=w+34-finish*(w*.71)
     for(let j=0;j<20;j++)for(let k=0;k<2;k++){
       ctx.fillStyle=(k+j)%2?'#57180d':'#fff2ca';ctx.fillRect(x+k*h*.023,sky+j*h*.023,h*.023+1,h*.023+1)
     }
   }
   const center=w*.5,shift=lead*(center-margin)
   if(racing)team(center-shift,h*.695,s*.82,bluePhase,false,0)
   team(center+shift,h*.898,s,redPhase,true,burst)
   
 }
 let racing=false,burst=0
 return {
   reset(){t=0;lead=0;finish=0;travel=0;redPhase=0;bluePhase=1},
   frame(dt,a,b,opponent,boost,slow,reduce,n){
     racing=opponent;burst=boost
     const gap=Math.tanh((a-b)*Math.min(6,n*.43))
     const target=!opponent?0:b>=1?Math.min(-.45,gap):a===1?Math.max(.42,gap):gap
     lead+= (target-lead)*(1-Math.exp(-dt*4))
     if(a===1)finish=Math.min(1,finish+dt*.9)
     if(!reduce){
       travel+=dt*(330+boost*205-slow*95)
       redPhase+=dt*(12+boost*5-slow*3)
       bluePhase+=dt*12.4
     }
     t+=dt
     if(t>=(reduce?.12:1/65)){draw();t=0}
   }
 }
})()

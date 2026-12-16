// Crew props — cat, dog, umbrella, cart, kite, beacon.
import { H } from '../../core/draw.js';
export const crewProps={
 cat(g,x,y,alt,p){H.c(g,x,y+10,17,'#3a3a44');H.c(g,x+16,y-8,12,'#3a3a44');
   H.tri(g,x+7,y-16,x+12,y-28,x+16,y-15,'#3a3a44');H.tri(g,x+18,y-17,x+25,y-27,x+27,y-13,'#3a3a44');
   H.c(g,x+12,y-9,2,'#ffe9a8');H.c(g,x+21,y-9,2,'#ffe9a8');
   g.strokeStyle='#3a3a44';g.lineWidth=6;g.beginPath();
   if(alt){g.moveTo(x-15,y+16);g.lineTo(x-34,y+24);}else{g.arc(x-22,y+2,14,0.4,2.6);}g.stroke();},
 dog(g,x,y,alt,p){H.rr(g,x-24,y-6,44,22,10,'#c8a878');H.c(g,x+26,y-12,12,'#c8a878');
   H.tri(g,x+20,y-20,x+28,y-32,x+32,y-18,'#8a6a44');H.c(g,x+30,y-13,2,'#1a2a33');
   H.line(g,x-22,y-4,x-34,y-18,'#c8a878',6);
   [-16,12].forEach(dx=>H.line(g,x+dx,y+14,x+dx,y+32,'#b89868',6));
   H.c(g,x-6,y+2,7,'#8a6a44');if(alt)H.c(g,x+10,y-1,6,'#5d3418');},
 umbrella(g,x,y,alt,p){const c=alt?'#7a4a9e':'#c84b3a';
   g.fillStyle=c;g.beginPath();g.arc(x,y+2,38,Math.PI,0);g.closePath();g.fill();
   for(let i=0;i<4;i++)H.tri(g,x,y-36,x-38+i*19,y+2,x-19+i*19,y+2,i%2?'#f0ead8':c);
   H.line(g,x,y-36,x,y+30,'#6a5a3a',4);H.c(g,x,y-39,4,'#d8b96a');},
 cart(g,x,y,alt,p){H.rect(g,x-34,y-22,68,26,'#a8763e');H.line(g,x-34,y-9,x+34,y-9,'#7a5228',3);
   H.c(g,x-14,y-28,9,'#7ab8c8');H.c(g,x+8,y-30,10,'#a8c8d8');
   const n=alt?4:6;[-20,22].forEach(dx=>{H.ring(g,x+dx,y+18,15,'#5d3a1a',5);
     for(let i=0;i<n;i++){const a=i/n*Math.PI*2;
       H.line(g,x+dx,y+18,x+dx+Math.cos(a)*14,y+18+Math.sin(a)*14,'#8a6a44',3);}});},
 kite(g,x,y,alt,p){H.tri(g,x,y-38,x+24,y-8,x,y+16,'#c84b3a');H.tri(g,x,y-38,x-24,y-8,x,y+16,'#d8b96a');
   H.line(g,x,y+16,x-8,y+38,'#e8e0c8',2);
   const n=alt?2:4;for(let i=0;i<n;i++){const bx=x-2-i*2,by=y+22+i*6;
     H.tri(g,bx-7,by,bx,by+4,bx-7,by+8,'#2a9d8f');H.tri(g,bx+7,by,bx,by+4,bx+7,by+8,'#2a9d8f');}},
 beacon(g,x,y,alt,p){H.rect(g,x-9,y-6,18,40,'#6a7a8a');H.c(g,x,y-16,11,'#ffe9a8');
   H.ring(g,x,y-16,11,'#d8b96a',3);H.tri(g,x-13,y-24,x+13,y-24,x,y-38,'#c84b3a');
   g.fillStyle='rgba(255,233,168,0.35)';g.beginPath();g.moveTo(x,y-16);
   if(alt){g.lineTo(x-52,y-34);g.lineTo(x-52,y+2);}else{g.lineTo(x+52,y-34);g.lineTo(x+52,y+2);}
   g.closePath();g.fill();},
};

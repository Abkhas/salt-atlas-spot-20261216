// Quay props — crates, barrels, lanterns, compass, tide gauge, anchor.
import { H } from '../../core/draw.js';
export const quayProps={
 crates(g,x,y,alt,p){const pts=[[-24,10],[4,10],[-10,-18],[20,-14]];
   (alt?pts.slice(0,3):pts).forEach(([dx,dy])=>{H.rect(g,x+dx-14,y+dy-14,28,28,'#a8763e');
     H.line(g,x+dx-14,y+dy-14,x+dx+14,y+dy+14,'#7a5228',3);H.line(g,x+dx+14,y+dy-14,x+dx-14,y+dy+14,'#7a5228',3);});},
 barrels(g,x,y,alt,p){[-18,16].forEach(dx=>{H.rr(g,x+dx-14,y-26,28,54,9,'#8a5a32');
     const bands=alt?2:3;for(let i=0;i<bands;i++)H.rect(g,x+dx-14,y-16+i*(alt?30:18),28,5,'#3a3a44');});},
 lanterns(g,x,y,alt,p){const pts=[[-28,-8],[0,-20],[28,-8]];
   (alt?pts.slice(0,2):pts).forEach(([dx,dy])=>{H.line(g,x+dx,y+34,x+dx,y+dy+12,'#3a3a44',4);
     H.rr(g,x+dx-8,y+dy-12,16,24,4,'#ffe9a8','#d8b96a');H.c(g,x+dx,y+dy,4,'#f0a848');});},
 compass(g,x,y,alt,p){H.c(g,x,y,30,'#f0ead8');H.ring(g,x,y,30,'#d8b96a',4);
   const n=alt?6:8;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;
     H.tri(g,x+Math.cos(a-0.16)*7,y+Math.sin(a-0.16)*7,x+Math.cos(a)*26,y+Math.sin(a)*26,
       x+Math.cos(a+0.16)*7,y+Math.sin(a+0.16)*7,i%2?'#8a6a3a':'#c84b3a');}
   H.c(g,x,y,5,'#2a2a33');H.txt(g,'N',x,y-38,'bold 13px Georgia','#d8b96a');},
 tidegauge(g,x,y,alt,p){H.rect(g,x-11,y-38,22,74,'#e8e0c8');H.ring(g,x,y,0,'#000',0);
   const n=alt?4:5;for(let i=0;i<n;i++){H.line(g,x-11,y+26-i*15,x+3,y+26-i*15,'#2a4a5e',4);
     H.txt(g,String(i+1),x+17,y+26-i*15,'bold 11px Georgia','#9db4b8');}
   H.tri(g,x-11,y-38,x+11,y-38,x,y-48,'#c84b3a');},
 anchor(g,x,y,alt,p){H.ring(g,x,y-30,8,'#b8c0c8',4);H.line(g,x,y-22,x,y+28,'#b8c0c8',6);
   H.line(g,x-18,y-12,x+18,y-12,'#b8c0c8',5);
   g.strokeStyle='#b8c0c8';g.lineWidth=6;g.beginPath();g.arc(x,y+8,24,0.25*Math.PI,0.75*Math.PI);g.stroke();
   H.tri(g,x-30,y+16,x-14,y+22,x-26,y+30,'#b8c0c8');
   if(!alt)H.tri(g,x+30,y+16,x+14,y+22,x+26,y+30,'#b8c0c8');},
};

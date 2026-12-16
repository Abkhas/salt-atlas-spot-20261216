// Market props — rope, fish stall, bell, clock, bridge, pines.
import { H } from '../../core/draw.js';
export const marketProps={
 rope(g,x,y,alt,p){const n=alt?2:3;for(let i=0;i<n;i++)
   H.ring(g,x-20+i*20,y+10-(i%2)*16,15,'#c8a86a',6);},
 fishstall(g,x,y,alt,p){H.rect(g,x-34,y+8,68,10,'#7a5228');H.line(g,x-28,y+18,x-28,y+34,'#5d3a1a',5);
   H.line(g,x+28,y+18,x+28,y+34,'#5d3a1a',5);
   for(let i=0;i<6;i++)H.tri(g,x-36+i*13,y-24,x-23+i*13,y-24,x-30+i*13,y-10,i%2?'#c84b3a':'#f0ead8');
   const n=alt?3:5;for(let i=0;i<n;i++){const fx=x-24+i*13;
     H.tri(g,fx,y-2,fx+11,y+3,fx,y+8,'#a8c8d8');H.c(g,fx+3,y+2,1.8,'#1a2a33');}},
 bell(g,x,y,alt,p){H.line(g,x-30,y-30,x+30,y-30,'#6a5a3a',6);H.line(g,x-26,y-30,x-26,y+34,'#6a5a3a',5);
   H.line(g,x+26,y-30,x+26,y+34,'#6a5a3a',5);
   const c=alt?'#2a2a33':'#d8b96a';
   g.fillStyle=c;g.beginPath();g.arc(x,y-6,17,Math.PI,0);g.lineTo(x+20,y+16);g.lineTo(x-20,y+16);g.closePath();g.fill();
   H.c(g,x,y+21,5,c);},
 clock(g,x,y,alt,p){H.rect(g,x-16,y-14,32,48,'#6a7a8a');H.tri(g,x-20,y-14,x+20,y-14,x,y-38,'#3a2e3e');
   H.c(g,x,y-2,14,'#f4ecd8');H.ring(g,x,y-2,14,'#d8b96a',3);
   H.line(g,x,y-2,x,y-12,'#2a2a33',3);
   if(alt)H.line(g,x,y-2,x-9,y-2,'#2a2a33',3);else H.line(g,x,y-2,x+8,y+4,'#2a2a33',3);},
 bridge(g,x,y,alt,p){g.strokeStyle='#8a7a6a';g.lineWidth=9;g.beginPath();
   g.arc(x,y+26,38,Math.PI,0);g.stroke();H.line(g,x-42,y-12,x+42,y-12,'#8a7a6a',6);
   const n=alt?3:4;for(let i=0;i<n;i++){const lx=x-33+i*(66/(n-1||1));
     H.line(g,lx,y-12,lx,y-24,'#3a3a44',3);H.c(g,lx,y-28,5,'#ffe9a8');}},
 pines(g,x,y,alt,p){const pts=[[-30,8],[-10,-6],[12,-12],[30,6]];
   (alt?pts.slice(0,3):pts).forEach(([dx,dy])=>{H.rect(g,x+dx-3,y+dy+16,6,16,'#5d3a1a');
     H.tri(g,x+dx-14,y+dy+18,x+dx+14,y+dy+18,x+dx,y+dy-16,'#2e6b4a');
     H.tri(g,x+dx-10,y+dy+2,x+dx+10,y+dy+2,x+dx,y+dy-26,'#3a8560');});},
};

// Point props — cliff arch, falls, net, kettle, sign, chimney.
import { H } from '../../core/draw.js';
export const pointProps={
 cliff(g,x,y,alt,p){H.tri(g,x-36,y+34,x-12,y-34,x+36,y+34,'#7a6a5e');
   H.tri(g,x-12,y-34,x+36,y+34,x+6,y+34,'#66584c');
   if(!alt){g.fillStyle=p.sky;g.beginPath();g.arc(x+4,y+34,15,Math.PI,0);g.fill();}
   H.c(g,x-14,y-20,4,'#3a8560');H.c(g,x+2,y-28,5,'#3a8560');},
 falls(g,x,y,alt,p){H.tri(g,x-34,y-30,x+34,y-30,x+24,y+34,'#5e6a72');
   H.tri(g,x-34,y-30,x-24,y+34,x+24,y+34,'#4e5a62');
   const n=alt?2:3;for(let i=0;i<n;i++){const fx=x-14+i*14;
     H.line(g,fx,y-28,fx-3,y+26,'#a8d8e8',6);H.line(g,fx+4,y-28,fx+2,y+26,'#d8f0f8',3);}
   H.c(g,x,y+32,7,'#d8f0f8');H.c(g,x-16,y+34,5,'#a8d8e8');},
 net(g,x,y,alt,p){g.strokeStyle='#c8b898';g.lineWidth=2;
   for(let i=-3;i<=3;i++){H.line(g,x+i*11,y-24,x+i*8,y+28,'#c8b898',2);
     H.line(g,x-34,y+i*8,x+34,y+i*8,'#c8b898',2);}
   const n=alt?4:5;for(let i=0;i<n;i++)H.c(g,x-30+i*15,y-28,6,'#e8e0c8');},
 kettle(g,x,y,alt,p){H.rr(g,x-20,y-2,40,30,8,'#3a6ea5');H.tri(g,x-20,y+6,x-34,y-6,x-18,y-8,'#3a6ea5');
   g.strokeStyle='#2a4a6e';g.lineWidth=5;g.beginPath();g.arc(x,y-4,17,Math.PI,0);g.stroke();
   const n=alt?1:3;for(let i=0;i<n;i++){g.strokeStyle='#d8e8f0';g.lineWidth=3;g.beginPath();
     g.arc(x-12+i*12,y-30,7,Math.PI*0.9,Math.PI*1.9);g.stroke();}},
 sign(g,x,y,alt,p){H.line(g,x-26,y+34,x-26,y-30,'#6a5a3a',5);H.line(g,x+26,y+34,x+26,y-30,'#6a5a3a',5);
   H.rr(g,x-38,y-34,76,34,5,'#2a4a5e','#d8b96a');
   H.txt(g,alt?'SAL':'SALT',x,y-17,'bold 24px Georgia','#f2e6c8');},
 chimney(g,x,y,alt,p){H.rect(g,x-13,y-16,26,50,'#9a5a4a');H.rect(g,x-17,y-24,34,10,'#7a4438');
   for(let i=0;i<3;i++)H.line(g,x-13,y-2+i*14,x+13,y-2+i*14,'#7a4438',2);
   const n=alt?2:3;for(let i=0;i<n;i++)H.ring(g,x+4+i*7,y-36-i*13,7+i*2,'#b8c8d4',4);},
};

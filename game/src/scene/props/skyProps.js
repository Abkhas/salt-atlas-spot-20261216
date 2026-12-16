// Sky props — moon, stars, gulls, cloud, lighthouse, flag.
import { H } from '../../core/draw.js';
export const skyProps={
 moon(g,x,y,alt,p){H.c(g,x,y,24,'#f4e3b2');H.c(g,x-8,y-6,4,'#d9c48f');H.c(g,x+7,y+9,3,'#d9c48f');
   if(alt)H.c(g,x+13,y-4,21,p.sky);},
 stars(g,x,y,alt,p){const pts=[[-26,-14],[0,-22],[26,-12],[-14,8],[14,6],[-30,16],[30,16]];
   (alt?pts.slice(0,4):pts).forEach(([dx,dy],i)=>H.star(g,x+dx,y+dy,i?5:8,'#ffe9a8'));},
 gulls(g,x,y,alt,p){const pts=[[-28,6],[-10,-10],[8,-16],[24,-4],[34,12]];
   (alt?pts.slice(0,3):pts).forEach(([dx,dy])=>{H.line(g,x+dx-9,y+dy,x+dx,y+dy-6,'#e8f0e8',3);
     H.line(g,x+dx,y+dy-6,x+dx+9,y+dy,'#e8f0e8',3);});},
 cloud(g,x,y,alt,p){H.c(g,x-16,y,15,'#b8c8d4');H.c(g,x+2,y-8,19,'#cddce6');H.c(g,x+20,y,13,'#b8c8d4');
   H.rect(g,x-30,y-2,62,14,'#b8c8d4');if(!alt){H.c(g,x+38,y+6,8,'#9fb4c2');H.c(g,x+48,y+10,5,'#9fb4c2');}},
 lighthouse(g,x,y,alt,p){H.tri(g,x-15,y+34,x+15,y+34,x+9,y-26,'#f0ead8');H.tri(g,x-15,y+34,x-9,y-26,x+9,y-26,'#e2d8c0');
   const stripes=alt?2:3;for(let i=0;i<stripes;i++)H.rect(g,x-13+i*1.5,y+16-i*17,26-i*3,9,'#c84b3a');
   H.rect(g,x-8,y-38,16,13,'#2a2a33');H.c(g,x,y-31,5,'#ffe9a8');H.tri(g,x-11,y-38,x+11,y-38,x,y-48,'#c84b3a');},
 flag(g,x,y,alt,p){H.line(g,x-14,y+32,x-14,y-34,'#8a6a3a',4);
   H.tri(g,x-14,y-34,x+30,y-22,x-14,y-8,alt?'#2a9d8f':'#d8b96a');
   H.c(g,x-14,y-37,4,'#d8b96a');},
};

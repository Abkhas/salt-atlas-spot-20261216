// Sea props — brig, rowboat, buoy, waves, houses, crane.
import { H } from '../../core/draw.js';
export const seaProps={
 ship(g,x,y,alt,p){H.tri(g,x-30,y+22,x+30,y+22,x+18,y+36,'#5d3418');H.rect(g,x-30,y+16,60,8,'#7a4a24');
   H.line(g,x,y+18,x,y-40,'#8a6a3a',4);
   H.tri(g,x+3,y-38,x+3,y-8,x+26,y-8,'#f4ecd8');H.tri(g,x-3,y-30,x-3,y-6,x-24,y-6,'#e8dcc0');
   if(!alt)H.tri(g,x+3,y-46,x+3,y-40,x+16,y-40,'#f4ecd8');
   H.tri(g,x,y-40,x+14,y-36,x,y-32,'#c84b3a');},
 rowboat(g,x,y,alt,p){const hull=alt?'#c84b3a':'#3a6ea5';
   H.tri(g,x-32,y+8,x+32,y+8,x+18,y+26,hull);H.tri(g,x-32,y+8,x-18,y+26,x+18,y+26,hull);
   H.rect(g,x-32,y+2,64,7,'#8a6a3a');H.line(g,x+6,y+4,x+30,y-18,'#c8a86a',4);
   H.c(g,x-8,y-6,7,'#e8c8a0');H.rect(g,x-14,y+1,13,10,'#2a4a5e');},
 buoy(g,x,y,alt,p){H.tri(g,x-18,y+26,x+18,y+26,x,y-16,'#c84b3a');H.rect(g,x-11,y+2,22,8,'#f0ead8');
   if(!alt){H.c(g,x,y-24,8,'#d8b96a');H.rect(g,x-2,y-20,4,6,'#8a6a3a');}
   H.line(g,x-26,y+32,x+26,y+32,'#7ab8c8',3);},
 waves(g,x,y,alt,p){const n=alt?3:4;for(let i=0;i<n;i++){const wy=y-16+i*13;
   g.strokeStyle=i%2?'#7ab8c8':'#a8d4e0';g.lineWidth=4;g.beginPath();
   for(let px=-34;px<=34;px+=4)g.lineTo(x+px,wy+Math.sin(px/9+i)*4);g.stroke();}
   H.c(g,x+22,y-24,4,'#e8f4f8');},
 houses(g,x,y,alt,p){[[-30,'#8a5a6a'],[0,'#6a7a8a'],[30,'#9a7a4a']].forEach(([dx,c],hi)=>{
     H.rect(g,x+dx-15,y-6,30,38,c);H.tri(g,x+dx-18,y-6,x+dx+18,y-6,x+dx,y-26,'#3a2e3e');});
   const wins=[[-38,4],[-22,4],[-8,16],[8,4],[22,16],[38,4]];
   wins.forEach(([dx,dy],i)=>H.rect(g,x+dx-4,y+dy-5,8,10,(alt&&i>=4)?'#2a3440':'#ffe9a8'));},
 crane(g,x,y,alt,p){H.line(g,x-24,y+34,x-24,y-34,'#6a5a3a',6);H.line(g,x-24,y-34,x+32,y-34,'#6a5a3a',5);
   H.line(g,x-24,y-20,x+18,y-34,'#6a5a3a',3);H.line(g,x+24,y-34,x+24,y-6,'#c8a86a',3);
   if(!alt){H.rect(g,x+10,y-6,28,24,'#a8763e');H.line(g,x+10,y+6,x+38,y+6,'#7a5228',3);
     H.line(g,x+24,y-6,x+24,y+18,'#7a5228',3);}else H.c(g,x+24,y-2,4,'#c8a86a');},
};

// Atlas view (G) — all 864 charts as a wall of thumbnails, 36x24.
import { H } from '../core/draw.js';
import { FOLIOS } from '../data/folios/index.js';
import { GOLD,INK,MUT,BG } from '../core/layout.js';
export function drawAtlas(g,current){
  g.fillStyle=BG;g.fillRect(0,0,1024,640);
  H.txt(g,'THE SALT ATLAS — 864 HARBOUR CHARTS',512,34,'bold 27px Georgia',GOLD);
  H.txt(g,'36 folios x 24 charts · 13 differences each · 11,232 in all · every chart proven',
    512,60,'14px Georgia',MUT);
  for(let i=0;i<864;i++){
    const cx=44+(i%36)*26,cy=84+Math.floor(i/36)*21;
    const folio=FOLIOS[Math.floor(i/24)];
    H.rr(g,cx,cy,22,17,2,folio.sky,i+1===current?GOLD:'#2a4a5a');
    H.c(g,cx+6,cy+6,2.4,'#f4e3b2');
    H.tri(g,cx+13,cy+13,cx+19,cy+13,cx+16,cy+5,folio.accent);
    H.line(g,cx+3,cy+14,cx+19,cy+14,'#7ab8c8',1.5);
  }
  FOLIOS.forEach((f,i)=>{
    if(i%6===0)H.txt(g,f.name,44+(i*24%36)*26,84+Math.floor(i*24/36)*21-6,
      'bold 9px Georgia',MUT,'left');
  });
  H.txt(g,'G or click to return · chart '+current+' ringed in gold',512,626,'12px Georgia',MUT);
}

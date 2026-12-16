// Slip medallions — 13 named slips under the panels, ? until found.
import { H } from '../core/draw.js';
import { GOLD,INK,MUT,RED } from '../core/layout.js';
export function drawMedallions(g,s,x,y){
  s.chart.diffs.forEach((d,i)=>{
    const cx=x+i*34;
    const found=s.found.has(d.kind),lost=s.lost.has(d.kind);
    H.c(g,cx,y,15,found?'#2a4a3a':lost?'#4a2a2a':'#12242f');
    H.ring(g,cx,y,15,found?GOLD:lost?RED:'#3a5560',2);
    H.txt(g,found?String(i+1):lost?'x':'?',cx,y+1,'bold 13px Georgia',found?GOLD:lost?RED:MUT);
    if(found||lost)H.txt(g,d.name.split(' ')[0].toUpperCase(),cx,y+27,'bold 7px Georgia',found?INK:RED);
  });
}

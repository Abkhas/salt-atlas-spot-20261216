// Keeper's Log — one named line per slip, lost slips struck through red.
import { H } from '../core/draw.js';
import { GOLD,INK,RED,MUT } from '../core/layout.js';
export function drawLog(g,s,x,y,w){
  H.txt(g,"KEEPER'S LOG",x,y,'bold 11px Georgia',GOLD,'left');
  const entries=s.log.slice(0,4);
  if(!entries.length)H.txt(g,'no slips named yet — click a difference',x+104,y,'italic 12px Georgia',MUT,'left');
  entries.forEach((e,i)=>{
    const ex=x+104+i*0,ey=y; // single line, latest first, joined
    if(i===0){
      const line=entries.map(en=>en.text).join('   ·   ');
      H.txt(g,line.slice(0,74),ex,ey,'12px Georgia',e.lost?RED:INK,'left');
      if(e.lost){const tw=Math.min(74,line.length)*6.4;
        H.line(g,ex,ey,ex+Math.min(tw,e.text.length*6.4),ey,RED,2);}
    }
  });
}

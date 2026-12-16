// Header — title, chart name, streak, score, sealing clock.
import { H } from '../core/draw.js';
import { GOLD,INK,MUT } from '../core/layout.js';
import { clock,fmt } from '../core/format.js';
export function drawHeader(g,s){
  H.txt(g,'THE SALT ATLAS',36,30,'bold 25px Georgia',GOLD,'left');
  H.txt(g,'Chart '+s.chart.n+' of 864  ·  '+s.chart.title,512,30,'italic 17px Georgia',INK);
  if(s.streak>1)H.txt(g,'x'+Math.min(3,s.streak)+' STREAK',796,30,'bold 15px Georgia','#ffe9a8');
  H.txt(g,fmt(s.score),872,30,'bold 17px Georgia',INK);
  H.txt(g,clock(s.timeLeft),962,24,'bold 27px Georgia',s.timeLeft<30?'#e06a5a':INK);
  H.txt(g,'ATLAS SEALS IN',962,44,'bold 8px Georgia',MUT);
}

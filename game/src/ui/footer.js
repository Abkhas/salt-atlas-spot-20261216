// Footer — hero counter, scale line, UV/loupe tool pills, medallions, log.
import { H } from '../core/draw.js';
import { GOLD,INK,MUT,LAV } from '../core/layout.js';
import { leftOf } from '../hunt/huntState.js';
import { drawMedallions } from '../hunt/medallions.js';
import { drawLog } from '../hunt/keepersLog.js';
export function drawFooter(g,s){
  const left=leftOf(s);
  H.txt(g,String(left),64,566,'bold 56px Georgia',GOLD);
  H.txt(g,'DIFFERENCES',118,552,'bold 13px Georgia',INK,'left');
  H.txt(g,'LEFT',118,570,'bold 13px Georgia',INK,'left');
  H.txt(g,s.found.size+' of 13 found · '+s.lost.size+' re-inked away',118,592,
    '12px Georgia',MUT,'left');
  if(s.streak>0)H.txt(g,'+'+(160*Math.min(3,s.streak))+' · streak x'+Math.min(3,s.streak),
    118,612,'bold 13px Georgia','#ffe9a8','left');
  drawMedallions(g,s,292,562);
  drawLog(g,s,292,606,470);
  // scale line — the atlas in numbers, legible at cover size
  H.txt(g,'ATLAS · 864 HARBOUR CHARTS',988,548,'bold 14px Georgia',GOLD,'right');
  H.txt(g,'11,232 differences · 864 proven',988,568,'13px Georgia',INK,'right');
  H.txt(g,'36 kinds · Folio '+s.chart.folio.n+' '+s.chart.folio.name,988,586,'12px Georgia',MUT,'right');
  // tool pills
  H.rr(g,806,596,86,36,10,'#1c1430',LAV);
  H.txt(g,'UV LAMP',849,608,'bold 12px Georgia',LAV);
  H.txt(g,'H · -10s',849,622,'11px Georgia',INK);
  H.rr(g,902,596,86,36,10,'#12242f',GOLD);
  H.txt(g,'LOUPE',945,608,'bold 12px Georgia',GOLD);
  H.txt(g,'Z · 2.2x',945,622,'11px Georgia',INK);
}

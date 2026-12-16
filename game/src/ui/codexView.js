// Codex view (C) — all 36 re-inking kinds as named cards, 6x6.
import { H } from '../core/draw.js';
import { KINDS } from '../data/kinds/index.js';
import { GOLD,INK,MUT,BG } from '../core/layout.js';
import { PROPS } from '../scene/renderPlate.js';
export function drawCodex(g,folio){
  g.fillStyle=BG;g.fillRect(0,0,1024,640);
  H.txt(g,"THE TIDE CLERK'S CODEX",512,36,'bold 28px Georgia',GOLD);
  H.txt(g,'36 kinds of re-inking · 864 harbour charts · 11,232 differences · 864 proven',
    512,64,'14px Georgia',MUT);
  KINDS.forEach((k,i)=>{
    const cx=52+(i%6)*156,cy=92+Math.floor(i/6)*88;
    H.rr(g,cx,cy,144,78,8,'#0e2230','#2a4a5a');
    g.save();g.beginPath();g.rect(cx+4,cy+4,60,70);g.clip();
    g.translate(cx+32-k.x*0.62,cy+40-k.y*0.62);g.scale(0.62,0.62);
    if(PROPS[k.element])PROPS[k.element](g,k.x,k.y,true,folio);
    g.restore();
    H.txt(g,String(i+1).padStart(2,'0'),cx+76,cy+14,'bold 11px Georgia',GOLD,'left');
    H.txt(g,k.name,cx+76,cy+32,'bold 10px Georgia',INK,'left');
    H.txt(g,k.log.slice(0,22),cx+76,cy+50,'9px Georgia',MUT,'left');
    H.txt(g,k.log.slice(22,44),cx+76,cy+63,'9px Georgia',MUT,'left');
  });
  H.txt(g,'C or click to return to the hunt',512,626,'12px Georgia',MUT);
}

// Loupe (Z, 2.2x) — magnifier ring that follows the mouse over a panel.
import { H } from '../core/draw.js';
import { GOLD } from '../core/layout.js';
export function drawLoupe(g,mouse){
  if(!mouse)return;
  H.ring(g,mouse.x,mouse.y,54,GOLD,3);
  H.line(g,mouse.x+38,mouse.y+38,mouse.x+62,mouse.y+62,GOLD,7);
  H.txt(g,'2.2x',mouse.x,mouse.y-64,'bold 13px Georgia',GOLD);
}

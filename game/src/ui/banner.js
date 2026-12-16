// Rival banner — the Tide Clerk re-inks the copy, next steal countdown.
import { H } from '../core/draw.js';
import { clock } from '../core/format.js';
export function drawBanner(g,s,x,y){
  H.rr(g,x,y,404,46,10,'rgba(5,12,18,0.88)','#d8b96a');
  H.txt(g,'THE TIDE CLERK RE-INKS THE COPY',x+202,y+15,'bold 15px Georgia','#f2e6c8');
  H.txt(g,'slips his pen passes are lost  ·  next in '+clock(s.rivalIn),x+202,y+34,
    '12px Georgia','#9db4b8');
}

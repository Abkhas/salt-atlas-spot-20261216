// Found rings — numbered gold rings on BOTH panels, UV dashed circle.
import { H } from '../core/draw.js';
import { GOLD,LAV } from '../core/layout.js';
export function drawRings(g,s,panelX,panelY){
  s.chart.diffs.forEach((d,i)=>{
    if(s.found.has(d.kind)){
      H.ring(g,panelX+d.x,panelY+d.y,27,GOLD,4);
      H.c(g,panelX+d.x+20,panelY+d.y-20,10,'#07131c');H.ring(g,panelX+d.x+20,panelY+d.y-20,10,GOLD,2);
      H.txt(g,String(i+1),panelX+d.x+20,panelY+d.y-19,'bold 11px Georgia',GOLD);
    }else if(s.lost.has(d.kind)){
      H.ring(g,panelX+d.x,panelY+d.y,27,'rgba(224,106,90,0.75)',3);
      H.line(g,panelX+d.x-14,panelY+d.y+14,panelX+d.x+14,panelY+d.y-14,'rgba(224,106,90,0.75)',3);
    }
  });
  if(s.uv&&s.uv.panelX===panelX){
    g.strokeStyle=LAV;g.lineWidth=3;g.setLineDash([8,7]);
    g.beginPath();g.arc(panelX+s.uv.x,panelY+s.uv.y,74,0,7);g.stroke();g.setLineDash([]);
    H.txt(g,'UV',panelX+s.uv.x,panelY+s.uv.y-84,'bold 13px Georgia',LAV);
  }
}

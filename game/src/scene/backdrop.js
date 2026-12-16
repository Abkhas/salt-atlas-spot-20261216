// Harbour backdrop — night sky, sea bands, quay, distant headland.
import { H } from '../core/draw.js';
export function drawBackdrop(g,pal,w,h){
  const grad=g.createLinearGradient(0,0,0,h);
  grad.addColorStop(0,pal.sky);grad.addColorStop(0.55,'#16384a');grad.addColorStop(1,'#0d2a38');
  g.fillStyle=grad;g.fillRect(0,0,w,h);
  // distant headland + harbour silhouette
  g.fillStyle='rgba(8,20,28,0.55)';g.beginPath();g.moveTo(0,250);
  g.lineTo(90,205);g.lineTo(190,238);g.lineTo(300,212);g.lineTo(458,246);g.lineTo(458,300);g.lineTo(0,300);
  g.closePath();g.fill();
  for(let i=0;i<26;i++){const x=(i*67)%450+4,y=232+((i*37)%44);
    H.rect(g,x,y,3,4,i%3?'rgba(255,233,168,0.5)':'rgba(168,212,224,0.4)');}
  // sea
  g.fillStyle='#12384a';g.fillRect(0,300,w,h-300);
  for(let r=0;r<7;r++){g.strokeStyle=r%2?'rgba(122,184,200,0.35)':'rgba(168,212,224,0.22)';
    g.lineWidth=2;g.beginPath();
    for(let px=0;px<=w;px+=6)g.lineTo(px,316+r*19+Math.sin(px/26+r*1.7)*3);g.stroke();}
  // quay strip
  g.fillStyle='#24343e';g.fillRect(0,h-42,w,42);
  g.fillStyle='rgba(216,185,106,0.25)';g.fillRect(0,h-42,w,3);
  for(let i=0;i<12;i++)H.rect(g,14+i*40,h-30,22,4,'rgba(157,180,184,0.25)');
  // faint chart grid + rhumb lines (atlas feel, kept quiet)
  g.strokeStyle='rgba(216,185,106,0.07)';g.lineWidth=1;
  for(let x=40;x<w;x+=40){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}
  for(let y=40;y<h;y+=40){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();}
}

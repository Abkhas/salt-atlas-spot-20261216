// THE SALT ATLAS — spot 13 re-inkings per chart before the atlas seals.
// 864 harbour charts · 11,232 differences · 36 kinds · 864 proven.
// Click either chart · H UV lamp -10s · Z loupe 2.2x · C codex · G atlas.
import { PANEL,BG,GOLD,INK,MUT } from './core/layout.js';
import { H } from './core/draw.js';
import { sfx } from './core/audio.js';
import { newHunt,leftOf,markFound,markWrong,rivalSteal } from './hunt/huntState.js';
import { renderPlate } from './scene/renderPlate.js';
import { drawRings } from './hunt/rings.js';
import { drawHeader } from './ui/header.js';
import { drawBanner } from './ui/banner.js';
import { drawFooter } from './ui/footer.js';
import { drawCodex } from './ui/codexView.js';
import { drawAtlas } from './ui/atlasView.js';
import { useUvLamp } from './hint/uvLamp.js';
import { drawLoupe } from './hint/loupe.js';
import { burst,drawBursts } from './feel/particles.js';

const cv=document.getElementById('game'),g=cv.getContext('2d');
const params=new URLSearchParams(location.search);
const shot=params.get('shot');
let view='hunt',mouse=null,last=performance.now();
let s=newHunt(214);

// Shot presets — real game states for the dossier screenshots.
function preset(kind){
  if(kind==='cover'||kind==='second'){
    s=newHunt(kind==='cover'?214:701);
    const nFound=kind==='cover'?6:4;
    s.chart.diffs.slice(0,nFound).forEach(d=>markFound(s,d));
    if(kind==='cover'){const lost=s.chart.diffs[6];s.lost.add(lost.kind);
      s.log.unshift({text:lost.log,lost:true});s.streak=3;s.score=2880;
      s.timeLeft=167;s.rivalIn=14;
      const open=s.chart.diffs[8];
      s.uv={x:open.x,y:open.y,panelX:PANEL.rightX,until:1e15};}
    else{s.streak=2;s.score=1280;s.timeLeft=121;s.rivalIn=9;}
    s.log=s.log.slice(0,4);
  }else if(kind==='codex'){view='codex';}
  else if(kind==='archive'){view='atlas';}
}
if(shot)preset(shot);

function drawPanel(x,isCopy,label){
  H.rr(g,x-6,PANEL.y-6,PANEL.w+12,PANEL.h+12,6,null,GOLD);
  g.strokeStyle='rgba(216,185,106,0.45)';g.lineWidth=2;
  g.strokeRect(x-11,PANEL.y-11,PANEL.w+22,PANEL.h+22);
  renderPlate(g,s.chart,isCopy,x,PANEL.y);
  drawRings(g,s,x,PANEL.y);
  // corner ornaments + plaque
  [[x-6,PANEL.y-6],[x+PANEL.w+6,PANEL.y-6],[x-6,PANEL.y+PANEL.h+6],[x+PANEL.w+6,PANEL.y+PANEL.h+6]]
    .forEach(([cx,cy])=>H.c(g,cx,cy,5,GOLD));
  H.rr(g,x+PANEL.w/2-72,PANEL.y+PANEL.h-4,144,20,4,'#07131c',GOLD);
  H.txt(g,label,x+PANEL.w/2,PANEL.y+PANEL.h+6,'bold 11px Georgia',GOLD);
}
function draw(){
  g.fillStyle=BG;g.fillRect(0,0,1024,640);
  if(view==='codex'){drawCodex(g,s.chart.folio);return;}
  if(view==='atlas'){drawAtlas(g,s.chart.n);return;}
  drawHeader(g,s);
  drawPanel(PANEL.leftX,false,'THE ORIGINAL');
  drawPanel(PANEL.rightX,true,'THE RE-INKED COPY');
  drawBanner(g,s,PANEL.rightX+27,PANEL.y+14);
  drawFooter(g,s);
  drawBursts(g);
  if(s.loupe)drawLoupe(g,mouse);
  if(s.paused)overlay('PAUSED','P to resume · the Tide Clerk waits');
  if(s.over)overlay(s.won?'CHART PROVEN':'THE ATLAS SEALS',
    s.found.size+' of 13 found · '+s.lost.size+' re-inked away · score '+s.score+' · N next chart');
}
function overlay(title,sub){
  g.fillStyle='rgba(5,12,18,0.72)';g.fillRect(0,0,1024,640);
  H.txt(g,title,512,300,'bold 44px Georgia',GOLD);
  H.txt(g,sub,512,344,'16px Georgia',INK);
}
function tick(now){
  const dt=Math.min(0.1,(now-last)/1000);last=now;
  if(!shot&&view==='hunt'&&!s.paused&&!s.over){
    s.timeLeft-=dt;s.rivalIn-=dt;
    if(s.uv&&now>s.uv.until)s.uv=null;
    if(s.rivalIn<=0){const d=rivalSteal(s);s.rivalIn=20;
      if(d){sfx.steal();s.msg='The Tide Clerk re-inked: '+d.log;}}
    if(leftOf(s)<=0){s.over=true;s.won=s.lost.size===0;if(s.won)sfx.win();}
    if(s.timeLeft<=0){s.timeLeft=0;s.over=true;s.won=false;}
  }
  draw();requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

function panelAt(mx,my){
  for(const px of [PANEL.leftX,PANEL.rightX])
    if(mx>=px&&mx<px+PANEL.w&&my>=PANEL.y&&my<PANEL.y+PANEL.h)
      return {px,x:mx-px,y:my-PANEL.y};
  return null;
}
cv.addEventListener('mousemove',e=>{
  const r=cv.getBoundingClientRect();
  mouse={x:(e.clientX-r.left)*1024/r.width,y:(e.clientY-r.top)*640/r.height};
});
cv.addEventListener('click',e=>{
  if(view!=='hunt'){view='hunt';return;}
  if(s.over||s.paused)return;
  const r=cv.getBoundingClientRect();
  const mx=(e.clientX-r.left)*1024/r.width,my=(e.clientY-r.top)*640/r.height;
  const hit=panelAt(mx,my);if(!hit)return;
  const d=s.chart.diffs.find(d=>!s.found.has(d.kind)&&!s.lost.has(d.kind)
    &&Math.hypot(d.x-hit.x,d.y-hit.y)<36);
  if(d){markFound(s,d);sfx.find();burst(hit.px+d.x,PANEL.y+d.y);
    if(leftOf(s)<=0){s.over=true;s.won=s.lost.size===0;if(s.won)sfx.win();}}
  else{markWrong(s);sfx.wrong();}
});
addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();
  if(k==='h'&&view==='hunt'&&!s.over){if(useUvLamp(s,PANEL.rightX))sfx.find();}
  else if(k==='z')s.loupe=!s.loupe;
  else if(k==='c')view=view==='codex'?'hunt':'codex';
  else if(k==='g')view=view==='atlas'?'hunt':'atlas';
  else if(k==='p')s.paused=!s.paused;
  else if(k==='n'){s=newHunt(1+Math.floor(Math.random()*864));view='hunt';}
});

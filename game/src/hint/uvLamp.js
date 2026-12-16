// UV lamp (H, -10s) — dashed lavender circle around one unfound slip.
export function useUvLamp(s,panelX){
  const open=s.chart.diffs.filter(d=>!s.found.has(d.kind)&&!s.lost.has(d.kind));
  if(!open.length||s.timeLeft<=10)return null;
  s.timeLeft-=10;
  const d=open[Math.floor(Math.random()*open.length)];
  s.uv={x:d.x,y:d.y,panelX,until:performance.now()+6000};
  return d;
}

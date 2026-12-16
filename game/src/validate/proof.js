// Atlas audit — proves 864 charts, 11,232 differences, 36 kinds, spacing.
import { ALL_CHARTS } from '../data/charts.js';
import { KINDS } from '../data/kinds/index.js';
export function auditAtlas(){
  const charts=ALL_CHARTS();let diffs=0,proven=0,minSpacing=1e9;
  const sigs=new Set(),kindsUsed=new Set();
  for(const ch of charts){
    if(ch.diffs.length!==13)throw new Error('chart '+ch.n+' diffs '+ch.diffs.length);
    const els=new Set(ch.diffs.map(d=>d.element));
    if(els.size!==13)throw new Error('chart '+ch.n+' duplicate element');
    for(const d of ch.diffs){kindsUsed.add(d.kind);
      if(!d.log||!d.name)throw new Error('unnamed diff '+d.kind);}
    for(let i=0;i<13;i++)for(let j=i+1;j<13;j++){
      const a=ch.diffs[i],b=ch.diffs[j];
      minSpacing=Math.min(minSpacing,Math.hypot(a.x-b.x,a.y-b.y));}
    sigs.add(ch.signature);diffs+=ch.diffs.length;proven++;
  }
  if(charts.length!==864||diffs!==11232)throw new Error('scale '+charts.length+'/'+diffs);
  if(kindsUsed.size!==36||KINDS.length!==36)throw new Error('kinds '+kindsUsed.size);
  if(minSpacing<52)throw new Error('spacing '+minSpacing);
  return {charts:charts.length,diffs,proven,unique:sigs.size,
    minSpacing:Math.round(minSpacing),kinds:kindsUsed.size,fills:0};
}

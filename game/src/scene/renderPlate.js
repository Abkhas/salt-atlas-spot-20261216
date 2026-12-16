// Plate renderer — backdrop + all 36 harbour elements, copy re-inks 13.
import { KINDS } from '../data/kinds/index.js';
import { drawBackdrop } from './backdrop.js';
import { skyProps } from './props/skyProps.js';
import { seaProps } from './props/seaProps.js';
import { quayProps } from './props/quayProps.js';
import { marketProps } from './props/marketProps.js';
import { pointProps } from './props/pointProps.js';
import { crewProps } from './props/crewProps.js';
export const PROPS={...skyProps,...seaProps,...quayProps,...marketProps,...pointProps,...crewProps};
export function renderPlate(g,chart,isCopy,ox,oy){
  g.save();g.translate(ox,oy);
  g.beginPath();g.rect(0,0,458,452);g.clip();
  drawBackdrop(g,chart.folio,458,452);
  const altered=new Set(chart.diffs.map(d=>d.element));
  for(const k of KINDS){
    const draw=PROPS[k.element];
    if(draw)draw(g,k.x,k.y,isCopy&&altered.has(k.element),chart.folio);
  }
  g.restore();
}

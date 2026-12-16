// Chart generation — 864 charts x 13 named differences = 11,232, seeded.
import { KINDS } from './kinds/index.js';
import { FOLIOS } from './folios/index.js';
import { mulberry32, shuffled } from '../core/rng.js';
import { chartTitle } from './names.js';
export function makeChart(n){ // n: 1..864
  const folio=FOLIOS[Math.floor((n-1)/24)];
  const rng=mulberry32(0x5A17+n*7919);
  const picks=shuffled(KINDS,rng).slice(0,13);
  const diffs=picks.map((k,i)=>({kind:k.id,name:k.name,element:k.element,log:k.log,
    x:k.x,y:k.y,order:i+1}));
  return {n,folio,title:chartTitle(folio,(n-1)%24),diffs,
    signature:diffs.map(d=>d.kind).sort().join('|')};
}
export const ALL_CHARTS=()=>Array.from({length:864},(_,i)=>makeChart(i+1));

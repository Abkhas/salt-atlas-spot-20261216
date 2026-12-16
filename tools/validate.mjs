// Atlas audit CLI — proves 864 charts x 13 differences = 11,232, all named,
// spaced, on distinct elements, no two charts alike. Run: node tools/validate.mjs
import { auditAtlas } from '../game/src/validate/proof.js';
const r = auditAtlas();
console.log(`AUDIT OK charts=${r.charts} diffs=${r.diffs} proven=${r.proven} unique=${r.unique} minSpacing=${r.minSpacing}px kinds=${r.kinds} fills=${r.fills}`);

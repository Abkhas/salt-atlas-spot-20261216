// Number + clock formatting for the atlas HUD.
export const fmt=(n)=>n.toLocaleString('en-US');
export const clock=(s)=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};

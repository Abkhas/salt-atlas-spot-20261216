// Tiny WebAudio blips — find, wrong, steal, win. No assets, no network.
let ctx=null;
function tone(f,d=0.09,g=0.05){try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
  const o=ctx.createOscillator(),v=ctx.createGain();o.frequency.value=f;o.type='sine';
  v.gain.setValueAtTime(g,ctx.currentTime);v.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+d);
  o.connect(v).connect(ctx.destination);o.start();o.stop(ctx.currentTime+d);}catch(e){}}
export const sfx={find:()=>{tone(880);setTimeout(()=>tone(1320),70);},
  wrong:()=>tone(180,0.16,0.06),steal:()=>tone(320,0.2,0.06),
  win:()=>[660,880,1100,1320].forEach((f,i)=>setTimeout(()=>tone(f,0.14),i*110))};

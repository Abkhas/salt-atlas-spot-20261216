// Find burst — small gold sparks where a slip is caught.
export const bursts=[];
export function burst(x,y){for(let i=0;i<16;i++){const a=Math.random()*7,v=0.6+Math.random()*1.8;
  bursts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-0.6,life:1});}}
export function drawBursts(g){
  for(let i=bursts.length-1;i>=0;i--){const b=bursts[i];
    b.x+=b.vx;b.y+=b.vy;b.vy+=0.05;b.life-=0.03;
    if(b.life<=0){bursts.splice(i,1);continue;}
    g.fillStyle='rgba(255,217,120,'+b.life+')';
    g.beginPath();g.arc(b.x,b.y,3,0,7);g.fill();}
}

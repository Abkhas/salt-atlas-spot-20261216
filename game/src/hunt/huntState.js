// Hunt state — timer, streak, score, found/lost slips, rival steals.
import { makeChart } from '../data/charts.js';
export function newHunt(chartNo){
  const chart=makeChart(chartNo);
  return {chart,found:new Set(),lost:new Set(),score:0,streak:0,bestStreak:0,
    timeLeft:167,rivalIn:20,uv:null,loupe:false,paused:false,over:false,won:false,
    log:[],wrong:0,msg:''};
}
export const leftOf=(s)=>s.chart.diffs.length-s.found.size-s.lost.size;
export function markFound(s,d){
  s.found.add(d.kind);s.streak++;s.bestStreak=Math.max(s.bestStreak,s.streak);
  const gain=160*Math.min(3,s.streak);s.score+=gain;
  s.log.unshift({text:d.log,lost:false});return gain;
}
export function markWrong(s){s.wrong++;s.streak=0;s.timeLeft=Math.max(0,s.timeLeft-5);}
export function rivalSteal(s){
  const open=s.chart.diffs.filter(d=>!s.found.has(d.kind)&&!s.lost.has(d.kind));
  if(!open.length)return null;
  const d=open[Math.floor(Math.random()*open.length)];
  s.lost.add(d.kind);s.streak=0;s.log.unshift({text:d.log,lost:true});return d;
}

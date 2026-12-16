// Shared canvas helpers for every harbour prop.
export const H={
  c(g,x,y,r,fill){g.fillStyle=fill;g.beginPath();g.arc(x,y,r,0,7);g.fill();},
  ring(g,x,y,r,stroke,lw=3){g.strokeStyle=stroke;g.lineWidth=lw;g.beginPath();g.arc(x,y,r,0,7);g.stroke();},
  rect(g,x,y,w,h,fill){g.fillStyle=fill;g.fillRect(x,y,w,h);},
  tri(g,x1,y1,x2,y2,x3,y3,fill){g.fillStyle=fill;g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.lineTo(x3,y3);g.closePath();g.fill();},
  line(g,x1,y1,x2,y2,stroke,lw=3){g.strokeStyle=stroke;g.lineWidth=lw;g.lineCap='round';
    g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();},
  txt(g,s,x,y,font,fill,align='center'){g.font=font;g.fillStyle=fill;g.textAlign=align;g.textBaseline='middle';g.fillText(s,x,y);},
  star(g,x,y,r,fill){g.fillStyle=fill;g.beginPath();
    for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;
      const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;i?g.lineTo(px,py):g.moveTo(px,py);}
    g.closePath();g.fill();},
  rr(g,x,y,w,h,r,fill,stroke){g.beginPath();g.roundRect(x,y,w,h,r);
    if(fill){g.fillStyle=fill;g.fill();}if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.stroke();}},
};

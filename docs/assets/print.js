// Draw each postcard as a limited-palette print with a perforated paper border.
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
ctx.scale(2, 2);
const {motif, year, ink, bg, accent} = canvas.dataset;
let seed = Number(year) + motif.charCodeAt(0);
function random(){seed=(seed*16807)%2147483647;return seed/2147483647}
const paper='#fff4d7';
function disk(x,y,r,color){ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function ellipse(x,y,rx,ry,angle,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);ctx.fill()}
function poly(points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()}
function line(x,y,a,b,color,width=2){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke()}
function star(x,y,r,color){poly(Array.from({length:8},(_,i)=>[x+Math.cos(i*Math.PI/4)*(i%2?r*.23:r),y+Math.sin(i*Math.PI/4)*(i%2?r*.23:r)]),color)}
function flower(x,y,r,color){for(let i=0;i<7;i++){const a=i*Math.PI*2/7;ellipse(x+r*.65*Math.cos(a),y+r*.65*Math.sin(a),r*.62,r*.34,a,color)}disk(x,y,r*.26,accent)}
function heart(x,y,r,color){ctx.save();ctx.translate(x,y);ctx.scale(r,r);ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(0,1);ctx.bezierCurveTo(-2,-.4,-.75,-1.55,0,-.6);ctx.bezierCurveTo(.75,-1.55,2,-.4,0,1);ctx.fill();ctx.restore()}
ctx.fillStyle=paper;ctx.fillRect(8,8,344,384);
for(let x=10;x<354;x+=12){disk(x,8,3,bg);disk(x,392,3,bg)}
for(let y=10;y<394;y+=12){disk(8,y,3,bg);disk(352,y,3,bg)}
ctx.fillStyle=ink;ctx.fillRect(24,24,312,352);
ctx.save();ctx.beginPath();ctx.rect(25,25,310,350);ctx.clip();
for(let i=0;i<38;i++)star(30+random()*300,35+random()*320,1+random()*3,paper);
if(motif==='pine'){
 disk(245,105,37,accent);
 for(const [x,y,s] of [[96,304,.72],[211,327,1.12],[143,313,.93]]){line(x,y-75,x,y,paper,5);for(let i=0;i<3;i++){let h=y-(183-i*38)*s,w=(30+11*i)*s;poly([[x,h],[x-w,h+71*s],[x+w,h+71*s]],i%2?accent:paper)}}
}else if(motif==='heart'){heart(150,173,69,paper);heart(219,235,54,accent)}
else if(motif==='daisy'||motif==='bouquet'){
 const stems=motif==='daisy'?[[118,187,35],[211,133,48],[246,204,28]]:[[107,144,32],[165,124,40],[229,160,36],[206,209,25]];
 for(const [x,y,r] of stems){line(171,310,x,y,paper,3);ellipse((171+x)/2+10,(310+y)/2,21,7,-.6,accent);flower(x,y,r,paper)}
 if(motif==='bouquet')poly([[121,239],[219,239],[172,328]],accent);
}else if(motif==='kite'){
 line(174,199,138,269,paper);line(138,269,167,309,paper);
 poly([[185,75],[247,142],[175,215],[124,139]],paper);poly([[185,75],[247,142],[175,215]],accent);
 line(124,139,247,142,ink);for(let i=0;i<3;i++){const x=155-i*6,y=235+i*18;poly([[x-10,y-5],[x+10,y+5],[x+10,y-5],[x-10,y+5]],accent)}
}else if(motif==='cake'){
 ellipse(180,302,99,12,accent);ctx.fillStyle=paper;ctx.fillRect(99,214,162,79);ellipse(180,214,81,19,paper);
 for(let i=0;i<5;i++){let x=127+i*26;line(x,207,x,162+(i%2)*9,accent,7);ellipse(x,150+(i%2)*9,4,10,.25,paper)}
 for(let i=0;i<7;i++)disk(116+i*21,247+(i%2)*6,4,ink)
}else if(motif==='moon'){
 disk(208,137,60,paper);for(const [x,y] of [[100,218],[160,263],[254,230]]){line(x,24,x,y-20,accent);ellipse(x,y,22,30,0,accent);ellipse(x,y,8,28,0,paper);line(x,y+25,x,y+40,paper,3)}
}else if(motif==='cups'){
 for(const [x,y,c] of [[103,199,paper],[184,164,accent]]){ctx.strokeStyle=c;ctx.lineWidth=6;ctx.beginPath();ctx.arc(x+61,y+17,15,0,2*Math.PI);ctx.stroke();ctx.fillStyle=c;ctx.fillRect(x,y,61,23);ellipse(x+30,y+20,30,24,0,c);ellipse(x+30,y,30,6,0,ink);line(x-7,y+50,x+68,y+50,c,3)}
}else if(motif==='fireworks'){
 for(const [x,y,r,color] of [[122,158,62,paper],[230,130,42,accent],[212,248,53,paper]]){
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8, dx=Math.cos(a), dy=Math.sin(a);
   line(x+dx*r*.32,y+dy*r*.32,x+dx*r*.8,y+dy*r*.8,color,2);
   disk(x+dx*r,y+dy*r,2.8,color);
  }
  star(x,y,9,accent);
 }
}else if(motif==='apricot'){
 line(82,310,174,220,paper,7);
 line(174,220,236,110,paper,5);
 line(144,250,119,170,paper,3);
 line(185,200,271,164,paper,3);
 for(const [x,y,r] of [[121,172,15],[139,218,12],[177,215,17],[205,160,12],[237,109,16],[256,170,14],[225,183,11]]){
  for(let i=0;i<5;i++){
   const a=i*Math.PI*2/5;
   disk(x+r*.65*Math.cos(a),y+r*.65*Math.sin(a),r*.53,accent);
  }
  disk(x,y,r*.25,paper);
 }
}else if(motif==='book'){
 poly([[76,152],[125,144],[180,166],[180,279],[125,257],[76,262]],paper);poly([[185,166],[231,141],[283,147],[283,255],[240,252],[185,279]],accent);
 for(let i=0;i<5;i++){line(92,169+i*16,157,180+i*16,ink,1);line(202,177+i*16,265,160+i*16,ink,1)}
}
for(let i=0;i<8600;i++){ctx.globalAlpha=.09+random()*.12;ctx.fillStyle=i%2?paper:ink;ctx.fillRect(24+random()*312,24+random()*352,1,1)}
ctx.restore();ctx.fillStyle=paper;ctx.font='italic 17px Georgia';ctx.fillText('Gửi em',41,55);ctx.textAlign='right';ctx.fillText(year,318,357);

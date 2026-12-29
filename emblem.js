// One drawing for the browser badges and the iPhone alternate icon catalog.
function vesperEmblem(theme,size) {
 const [id,,,base,accent,paper,air,land,kind]=theme;
 const sides={light:['#0075ff','#51eaff'],dark:['#fa003d','#ff492a'],balanced:['#00bdff','#ff1247']};
 const standalone=!!sides[id];
 const [left,right]=sides[id]||[air?'#'+air:accent,accent];
 const c=document.createElement('canvas');c.width=c.height=size;
 const g=c.getContext('2d',{alpha:false});g.scale(size/1024,size/1024);
 let seed=73;
 for(const ch of id)seed=(seed*31+ch.charCodeAt(0))>>>0;
 function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function paint(gradient,...colors){
  colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color));return gradient;
 }
 function glow(x,y,r,color){
  g.fillStyle=paint(g.createRadialGradient(x,y,0,x,y,r),color,color.slice(0,7)+'00');
  g.fillRect(x-r,y-r,r*2,r*2);
 }
 function circle(x,y,r){g.beginPath();g.arc(x,y,r,0,Math.PI*2)}
 g.fillStyle='#000';g.fillRect(0,0,1024,1024);
 for(let i=0;i<330;i++){
  const x=rand()*1024,y=rand()*1024,r=1.2+rand()**4*3.6;
  const star=x<512?left:right;
  g.globalAlpha=.42+rand()*.58;
  g.fillStyle=star;circle(x,y,r);g.fill();
  if(i%16===0){
   glow(x,y,18,star+'9f');
   g.fillStyle=star;g.fillRect(x-1.5,y-10,3,20);g.fillRect(x-9,y-1.5,18,3);
  }
 }
 g.globalAlpha=1;
 // Faceted crystal bars with a reflected highlight along both edges.
 function rail(y,w){
  const x=512-w/2,h=standalone?101:126;
  g.save();g.translate(x,y);
  const path=new Path2D('M2 0 L36 -'+h/2+' H'+(w-36)+' L'+(w-2)+' 0 L'+(w-36)+' '+h/2+' H36 Z');
  const spectrum=paint(g.createLinearGradient(0,0,w,0),left,id==='balanced'?'#986bff':accent,right);
  g.lineJoin='round';g.strokeStyle=spectrum;g.lineWidth=10;
  g.shadowColor=left;g.shadowBlur=size*.017;g.stroke(path);
  g.shadowColor=right;g.stroke(path);g.shadowBlur=0;
  g.fillStyle=spectrum;g.fill(path);
  g.clip(path);
  if(!standalone){
   // A single continuous horizon in logo coordinates, clipped to each facet.
   g.save();g.translate(-x,-y);
   const cx=907,cy=893,r=575;
   g.fillStyle=paint(g.createRadialGradient(cx,cy,r-317,cx,cy,r+130),
    base,paper,land?'#'+land:left,left+'55',base);
   g.fillRect(0,0,1024,1024);
   g.save();circle(cx,cy,r);g.clip();
   for(let j=0;j<160;j++){
    const radius=r-rand()*310;
    g.beginPath();g.arc(cx,cy,radius,3.22,4.87);
    g.strokeStyle=[base,accent,land?'#'+land:paper,paper][j%4];
    g.globalAlpha=.03+rand()*.15;g.lineWidth=1+rand()*9;g.stroke();
   }
   g.restore();
   for(const [width,alpha] of [[100,.16],[64,.26],[30,.52],[14,.96],[6,1]]){
    circle(cx,cy,r);g.strokeStyle=width===6?'white':accent;g.globalAlpha=alpha;
    g.lineWidth=width;g.stroke();
   }
   g.restore();
  }
  g.fillStyle=paint(g.createLinearGradient(0,-h/2,0,h/2),'#ffffffab','#00052625',standalone?'#01031bb0':'#00000004',standalone?'#020522ed':'#03041422','#06113449','#ffffff9e');
  g.fillRect(0,-h/2,w,h);
  g.fillStyle=paint(g.createLinearGradient(25,0,w*.65,0),'#ffffff67','#ffffff10','#ffffff00');
  g.fill(new Path2D('M0 0L37 -51H'+(w*.78)+'L35 16Z'));
  for(const edge of [0,w]){
   g.save();g.translate(edge,0);g.scale(edge?-1:1,1);
   g.fillStyle='#ffffff80';g.fill(new Path2D('M2 0L35 -53L54 23L36 50Z'));
   g.fillStyle='#03104477';g.fill(new Path2D('M2 0L35 -53L33 0Z'));g.restore();
  }
  g.restore();
  glow(x+53,y-h/2,25,'#ffffffdf');glow(x+w-50,y+h/2,22,'#ffffffbf');
 }
 rail(512,587);rail(standalone?346:326,742);rail(standalone?678:698,742);
 return c;
}

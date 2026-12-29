// One drawing for the browser badges and the iPhone alternate icon catalog.
function vesperEmblem(theme,size) {
 const [id,,,base,accent,paper,air,land]=theme;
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
 if(!standalone)for(let i=0;i<330;i++){
  const x=rand()*1024,y=rand()*1024,r=1.5+rand()**4*3.9;
  const star=i%5<2?'#ffffff':x<512?left:right;
  g.globalAlpha=.42+rand()*.58;
  g.fillStyle=star;circle(x,y,r);g.fill();
  if(i%13===0){
   glow(x,y,18,star+'9f');
   g.fillStyle=star;g.fillRect(x-1.5,y-10,3,20);g.fillRect(x-9,y-1.5,18,3);
  }
 }
 g.globalAlpha=1;
 // Render one globe and reveal it only through the three glass bars.
 const cx=794,cy=785,r=476;
 const globe=standalone?null:makeGlobe();
 function makeGlobe(){
  const surface=document.createElement('canvas');
  const diameter=2*r;
  surface.width=surface.height=Math.ceil(size*diameter/1024);
  const ctx=surface.getContext('2d'),n=surface.width;
  const pixels=ctx.createImageData(n,n);
  const rgb=hex=>hex.match(/[0-9a-f]{2}/gi).map(v=>parseInt(v,16));
  const ground=rgb(land?'#'+land:left),light=rgb(accent),shade=rgb(paper);
  const field=Float32Array.from({length:4096},()=>rand());
  function noise(x,y){
   const i=Math.floor(x),j=Math.floor(y);
   const a=x-i,b=y-j,u=a*a*(3-2*a),v=b*b*(3-2*b);
   const k=(i+j*64)&4095;
   return (field[k]*(1-u)+field[(k+1)&4095]*u)*(1-v)
    +(field[(k+64)&4095]*(1-u)+field[(k+65)&4095]*u)*v;
  }
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const u=(2*x+1)/n-1,v=(2*y+1)/n-1,d=u*u+v*v;
   if(d>1)continue;
   const z=Math.sqrt(1-d);
   const a=5*u+z,b=7*v+u-z;
   const terrain=noise(a,b)*.48+noise(a*3,b*3)*.28+noise(a*8,b*8)*.16+noise(a*19,b*19)*.08;
   const cloud=Math.max(0,terrain-.49)*2.15;
   const sun=Math.max(0,-.86*u-.73*v-.10*z);
   const rim=Math.pow(1-z,3)*(.18+.82*sun);
   const k=4*(x+y*n);
   for(let i=0;i<3;i++){
    const rock=ground[i]*(.34+terrain*.53)+cloud*160;
    pixels.data[k+i]=shade[i]*.51+rock*sun+light[i]*(.09*z+.67*rim);
   }
   pixels.data[k+3]=255;
  }
  ctx.putImageData(pixels,0,0);
  return surface;
 }
 // Faceted crystal bars with a reflected highlight along both edges.
 function rail(y,w){
  const x=512-w/2,h=standalone?101:126;
  g.save();g.translate(x,y);
  const path=new Path2D('M2 0 L36 -'+h/2+' H'+(w-36)+' L'+(w-2)+' 0 L'+(w-36)+' '+h/2+' H36 Z');
  const spectrum=standalone
   ?paint(g.createLinearGradient(0,0,w,0),left,id==='balanced'?'#723dff':left,right)
   :paint(g.createLinearGradient(0,0,w,0),left,accent,right);
  g.lineJoin='round';g.strokeStyle=spectrum;g.lineWidth=10;
  g.shadowColor=left;g.shadowBlur=size*(standalone ? .033 : .017);g.stroke(path);
  g.shadowColor=right;g.stroke(path);g.shadowBlur=0;
  g.fillStyle=spectrum;g.fill(path);
  g.clip(path);
  if(!standalone){
   g.save();g.translate(-x,-y);

   g.fillStyle=base;g.fillRect(0,0,1024,1024);
   glow(cx-278,cy-284,364,left+'7a');
   g.drawImage(globe,cx-r,cy-r,r*2,r*2);
   const rim=paint(g.createLinearGradient(cx-337,cy-336,cx+335,cy+338),
    '#ffffff',accent,left+'99',left+'68',left+'48');
   circle(cx,cy,r);g.lineWidth=11;g.strokeStyle=rim;
   g.shadowColor=accent;g.shadowBlur=size*.018;g.stroke();
   g.restore();
  }
  g.fillStyle=paint(g.createLinearGradient(0,-h/2,0,h/2),'#ffffffab','#00052625',standalone?'#01031b88':'#00000004',standalone?'#020522bf':'#03041422','#06113449','#ffffff9e');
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

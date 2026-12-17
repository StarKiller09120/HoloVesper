const $=q=>document.querySelector(q);
const icons={
 palette:'M12 2a10 10 0 1 0 0 20c4 0-2-6 4-6h2c7 0 4-14-6-14ZM7 11h.3M10 7h.3M15 7h.3M18 11h.3',
 language:'M3 5h12M9 2v3M13 5Q11 14 3 17M6 9q2 4 6 6M13 21l4-11 4 11m-7-3h6',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 cap:'M1 9l11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v7',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.8q-1 .5-1 2M12 17h.01',
 close:'M6 6l12 12M18 6 6 18',arrow:'M3 12h18m-7-7 7 7-7 7',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7h.01',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 copy:'M9 9h12v12H9zM5 15H3V3h12v2',
 paste:'M9 5H5v16h14V5h-4M9 3h6v4H9zM9 12h6M9 16h4'
};
function icon(name){return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[name]}"/></svg>`}
document.querySelectorAll('i').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const help=$('#help'),links=$('#project-links');
function showLinks(open){
 links.hidden=!open;
 help.setAttribute('aria-expanded',String(open));
}
help.onclick=()=>showLinks(links.hidden);
$('#guide').onclick=()=>$('#instructions').showModal();
function dismissLinks(e){
 if(!links.hidden&&!links.contains(e.target)&&!help.contains(e.target))showLinks(false);
}
document.addEventListener('click',dismissLinks);
document.addEventListener('focusin',dismissLinks);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!links.hidden){
  showLinks(false);
  help.focus();
 }
});
const pages={
 translator:['Translator','language','Aurebesh Translator','Translate English into Aurebesh and see how each symbol fits together.'],
 dictionary:['Dictionary','book','Aurebesh Dictionary',`Search ${words.length.toLocaleString('en-US')} English words or try a custom spelling. Select a word to explore its symbols.`],
 alphabet:['Alphabet','grid','Aurebesh Alphabet','Explore the letters, digraphs, numbers and punctuation. Select a symbol to try it.'],
 practice:['Practice','cap','Practice Aurebesh','Learn the 26 letters and eight digraphs with flashcards and quizzes.']
};
$('nav').innerHTML=Object.entries(pages).map(([id,[label,i]])=>`<a href="#${id}"><i>${icon(i)}</i>${label}</a>`).join('');
Object.assign(pages,{
 about:[null,null,'About HoloVesper','An independent study tool for reading and writing Aurebesh.'],
 privacy:[null,null,'Privacy policy','Last updated December 17, 2026'],
 contact:[null,null,'Contact','Share feedback with the project on GitHub.'],
 brand:[null,null,'Brand kit','Icons, colors and a short guide for featuring HoloVesper.'],
 credits:[null,null,'Copyright & credits','The people and resources behind HoloVesper.']
});
document.querySelectorAll('nav a,.brand,.project-links a,.info a[href^="#"]').forEach(a=>a.onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return;
 e.preventDefault();if(location.hash!==a.hash)history.pushState(null,'',a.hash);route();
});
function route(){
 if(!links.hidden){
  showLinks(false);
  help.focus({preventScroll:true});
 }
 const id=Object.hasOwn(pages,location.hash.slice(1))?location.hash.slice(1):'translator';
 document.querySelectorAll('section').forEach(el=>el.hidden=el.id!==id);
 document.querySelectorAll('nav a,.project-links a').forEach(a=>{
  const active=a.hash==='#'+id;
  a.classList.toggle('active',active);
  if(active)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 });
 $('h1').textContent=pages[id][2];
 document.title=pages[id][2]+' · HoloVesper (Unofficial)';
 $('#sub').textContent=pages[id][3];
 if(id==='dictionary') lookup();
 scrollTo(0,0);
}
const picker=$('#picker');
// Saved key, title, inspiration, space, accent and export background.
const themes=[
 ["orbit", "Deep Orbit", "Deep Orbit", "#050913", "#66dfff", "#0a1525"],
 ["ice", "Glacier Peaks", "Hoth", "#05101a", "#8ef3ff", "#123143"],
 ["dunes", "Twin Dunes", "Tatooine", "#140d0b", "#ffc27c", "#341e18"],
 ["city", "Neon Skyline", "Coruscant", "#0e091a", "#efacff", "#271939"],
 ["lava", "Molten Rift", "Mustafar", "#130709", "#ff9675", "#331517"],
 ["forest", "Forest Moon", "Endor", "#06120f", "#90efb0", "#112d24"],
 ["cloud", "Cloud Sea", "Bespin", "#160e17", "#ffc1ac", "#35212c"],
 ["storm", "Storm Tide", "Kamino", "#060f1a", "#a3cfff", "#142639"],
 ["crystal", "Crystal Vale", "Ilum", "#0c0a1d", "#c4b0ff", "#231d40"],
 ["lake", "Lake Country", "Naboo", "#051119", "#78f5dd", "#0e2b30"],
 ["jungle", "Canopy", "Kashyyyk", "#0d1209", "#c8f68c", "#202e19"],
 ["reef", "Island Chain", "Scarif", "#03151a", "#70f9ff", "#0b313a"],
 ["bloom", "Wild Bloom", "Felucia", "#140a20", "#ff9bed", "#331933"],
 ["mesa", "Rust Mesa", "Geonosis", "#150c08", "#ffa370", "#311b11"],
 ["giant", "Amber Giant", "Yavin", "#120d09", "#ffda8e", "#302413"],
 ["night", "Shadow Moon", "Dathomir", "#150812", "#ff94ce", "#311329"]
];
const initialCount=themes.length;
themes.push(...extraWorlds);
const worldCount=themes.length;
themes.push(
 ['light','Light Side','','#040f20','#79deff','#0d294a'],
 ['dark','Dark Side','','#12050e','#ff8594','#36101e'],
 ['balanced','Balanced','','#090919','#c6a6ff','#21173b']
);

// Curated by story associations. Mixed histories and unclassified settings
// are separate so a world never needs to appear in two dropdowns.
const alignments={
 light:new Set(`ice forest crystal lake jungle giant alderaan dagobah dantooine yavin4 lothal tython ryloth polismassa moncala sullust rugosa rishi maridun onderon shili pantora krownest bothawui chandrila ossus odessen ferrix jedha tanalorr bogano atollon lirasan pabu sorgan takodana dqar ahchto crait ajankloss hosnianprime ithor toprawa`.split(' ')),
 dark:new Set(`lava night mesa korriban dromundkaas kessel umbara serenno zygerria vassek obadiah lolasayu nalhutta raxussecundus malachorv athiss ziost zakuul oricon nathema narkina5 eadu wobani nur vardos malachor peridea wayland eriadu corvus byss starkillerbase exegol`.split(' ')),
 balanced:new Set(`dunes city cloud storm reef bloom mandalore utapau corellia narshaddaa batuu mygeeto catoneimoidia christophsis mortis rodia saleucami teth dxun scipio anaxes ordmantell iridonia concordia concorddawn kalevala manaan taris telosiv voss aldhani koboh zeffo bracca jabiim seatos garel nevarro ruusan jakku kefbir`.split(' '))
};
const groups={light:'Light Side',dark:'Dark Side',balanced:'Balanced',other:'Other worlds'};
const searchWorlds=$('#worldSearch'),collection=$('#worldGroup'),grid=$('#groups');
const normalizeName=value=>value.toLowerCase().replace(/[^a-z0-9]/g,'');
const folders={};
for(const [key,label] of Object.entries(groups)){
 const section=document.createElement('details');
 section.name='worlds';
 section.dataset.group=key;
 section.innerHTML='<summary><b>'+label+(key==='other'?'':' planets')+'</b><small></small></summary><div class="options"></div>';
 section.querySelector('summary').addEventListener('click',()=>{
  requestAnimationFrame(()=>{
   if(section.open){
    grid.scrollTop+=section.getBoundingClientRect().top-grid.getBoundingClientRect().top-5;
   }
  });
 });
 grid.append(section);
 folders[key]=section;
}
function themeIcon(id,size){
 if(id==='orbit')return size===64?'icons/favicon.png':'icons/touch.png';
 return 'icons/themes/'+id+'-'+size+'.png';
}
const choices=themes.map(([id,title,world,base,accent,paper],index)=>{
 const standalone=index>=worldCount;
 const button=document.createElement('button');
 button.dataset.choice=id;
 button.dataset.search=normalizeName(world+' '+title);
 if(id==='cantonica')button.dataset.search+='cantobight';
 if(id==='starkillerbase')button.dataset.search+='ilum';
 const scene=standalone?'none':id==='orbit'?'url(sky.jpg)':'url(planets/'+id+'.jpg)';
 for(const [name,value] of Object.entries({scene,base,accent,paper})){
  button.style.setProperty('--'+name,value);
 }
 const badge='<img loading="'+(standalone?'eager':'lazy')+'" src="'+themeIcon(id,180)+'" alt="" width="44" height="44">';
 if(standalone){
  button.innerHTML=badge+'<b>'+title+'</b>';
  $('#sides').append(button);
 }else{
  const group=Object.keys(alignments).find(key=>alignments[key].has(id))||'other';
  button.dataset.group=group;
  button.dataset.world=world;
  button.style.setProperty('--preview','url(previews/'+(id==='orbit'?'sky':id)+'.jpg)');
  button.innerHTML='<span>'+badge+'</span><b>'+title+'</b><small>'+(id==='orbit'?'Original theme':'Inspired by '+world)+'</small>';
  folders[group].querySelector('.options').append(button);
 }
 return button;
});
function setTheme(theme){
 const selected=choices.find(el=>el.dataset.choice===theme)||choices[worldCount+2];
 theme=selected.dataset.choice;
 const root=document.documentElement;
 for(const key of ['--scene','--base','--accent','--paper']){
  root.style.setProperty(key,selected.style.getPropertyValue(key));
 }
 root.dataset.theme=theme;
 root.toggleAttribute('data-standalone',!selected.dataset.group);
 $('.brand img').src=themeIcon(theme,180);
 $('link[rel="icon"]').href=themeIcon(theme,64);
 $('link[rel="apple-touch-icon"]').href=themeIcon(theme,180);
 choices.forEach(el=>el.setAttribute('aria-pressed',el===selected));
 for(const [key,folder] of Object.entries(folders)){
  folder.classList.toggle('current',selected.dataset.group===key);
 }
 $('#themes').title='Current theme · '+selected.querySelector('b').textContent;
}
let saved;
try{saved=localStorage.getItem('holovesper.theme')||localStorage.getItem('holoscript.theme')||localStorage.getItem('glyphdesk.theme')}catch{}
setTheme(saved==='salt'?'crait':saved);

const planetGrid=$('#planetGrid');
const browseTabs=[$('#byAlignment'),$('#allPlanets')];
let allPlanets=false;
for(const tab of browseTabs){
 tab.onclick=()=>{
  if(tab.getAttribute('aria-selected')==='true')return;
  allPlanets=tab.id==='allPlanets';
  for(const item of browseTabs){
   item.tabIndex=item===tab?0:-1;
   item.setAttribute('aria-selected',item===tab);
  }
  grid.hidden=allPlanets;
  planetGrid.hidden=!allPlanets;
  collection.querySelector('[value=az]').textContent=allPlanets?'Worlds A–Z':'A–Z by group';
  collection.querySelector('[value=all]').textContent=allPlanets?'All worlds':'All themes';
  orderWorlds();
 };
 tab.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const next=e.key==='Home'?0:e.key==='End'?1:1-browseTabs.indexOf(tab);
  browseTabs[next].focus();
  browseTabs[next].click();
 };
}

function filterWorlds(){
 const limit=allPlanets?worldCount:themes.length;
 const q=normalizeName(searchWorlds.value),group=collection.value;
 const filtering=!!q||group!=='all';
 let count=0;
 choices.forEach((button,index)=>{
  const allowed=group==='sequel'?themes[index][11]==='sequel':
   group==='new'?index>=initialCount&&index<worldCount:
   group==='classic'?index<initialCount:true;
  button.hidden=index>=limit||!allowed||!button.dataset.search.includes(q);
  if(!button.hidden)count++;
 });
 $('#sides').hidden=!$('#sides button:not([hidden])');
 $('#themeCount').textContent=count===limit?String(count):count+' / '+limit;
 $('#no-worlds').hidden=count!==0;
 $('#surprise').disabled=!choices.some(b=>!b.hidden&&b.getAttribute('aria-pressed')!=='true');
 for(const folder of Object.values(folders)){
  const total=folder.querySelectorAll('button:not([hidden])').length;
  folder.hidden=total===0;
  folder.querySelector('small').textContent=total;
  // Searches reveal matches across groups. Browsing opens just one group at a time.
  if(filtering)folder.removeAttribute('name');
  else folder.name='worlds';
  folder.open=filtering&&total>0;
 }
 grid.scrollTop=0;
 planetGrid.scrollTop=0;
}
function orderWorlds(){
 const list=choices.slice(0,worldCount);
 if(collection.value==='az')list.sort((a,b)=>a.dataset.world.localeCompare(b.dataset.world));
 if(allPlanets)planetGrid.replaceChildren(...list);
 else for(const [key,folder] of Object.entries(folders)){
  folder.querySelector('.options').replaceChildren(...list.filter(b=>b.dataset.group===key));
 }
 filterWorlds();
}
function resetWorlds(){
 searchWorlds.value='';
 collection.value='all';
 orderWorlds();
}
searchWorlds.oninput=filterWorlds;
searchWorlds.onkeydown=e=>{
 if(e.key==='Enter'&&!e.isComposing){
  e.preventDefault();
  const exact=choices.find(b=>!b.hidden&&normalizeName(b.dataset.world||b.querySelector('b').textContent)===normalizeName(searchWorlds.value));
  (exact||picker.querySelector('[data-choice]:not([hidden])'))?.click();
 }
};
collection.onchange=orderWorlds;
$('#resetWorlds').onclick=()=>{resetWorlds();searchWorlds.focus()};
$('#surprise').onclick=()=>{
 const pool=choices.filter(b=>!b.hidden&&b.getAttribute('aria-pressed')!=='true');
 if(pool.length)pool[Math.floor(Math.random()*pool.length)].click();
};
$('#themes').onclick=()=>{
 resetWorlds();
 picker.showModal();
};
for(const el of choices)el.onclick=()=>{
 setTheme(el.dataset.choice);
 try{localStorage.setItem('holovesper.theme',el.dataset.choice)}catch{notify('Theme applied for this visit.')}
 picker.close();
 sky();
};
// Draw opposing arcs in the hero, with no planetary silhouette.
function drawStreams(ctx,w,theme){
 const colors={light:['#008cff','#8deaff'],dark:['#ff184e','#ff4629'],balanced:['#009bff','#f91950']};
 const palette=colors[theme];
 const mobile=w<=780;
 ctx.save();
 ctx.translate(w,mobile?218:201);
 ctx.scale(Math.min(1.28,w/1380),mobile ? .55 : 1);
 const blend=ctx.createLinearGradient(-715,0,10,0);
 blend.addColorStop(0,'transparent');
 blend.addColorStop(.23,palette[0]+'22');
 blend.addColorStop(.47,palette[0]);
 blend.addColorStop(.57,theme==='balanced'?'#b77aff':palette[1]);
 blend.addColorStop(.72,palette[1]);
 blend.addColorStop(1,palette[1]+'44');
 ctx.globalCompositeOperation='lighter';
 for(const sign of [-1,1]){
  for(let i=-5;i<=40;i++){
   const offset=Math.max(i,0);
   ctx.beginPath();
   ctx.moveTo(-725,sign*(76+offset));
   ctx.bezierCurveTo(-515,sign*(120-offset*2.8),-440,sign*(-93+offset*4),-305,0);
   ctx.bezierCurveTo(-150,sign*(100-offset*3.4),-98,sign*(17-offset*2),32,sign*(-92+offset*2));
   ctx.strokeStyle=blend;
   ctx.lineWidth=i<0?(-i)**2*3:1;
   ctx.globalAlpha=(i<0 ? .12/(-i) : i===0 ? .94 : .2*Math.exp(-i/13))*(mobile ? .68 : 1);
   ctx.stroke();
  }
 }
 const glow=ctx.createRadialGradient(-305,0,0,-305,0,94);
 glow.addColorStop(0,'white');
 glow.addColorStop(.05,theme==='balanced'?'#dfadff':palette[0]);
 glow.addColorStop(.28,theme==='balanced'?'#903cfc55':palette[0]+'55');
 glow.addColorStop(1,'transparent');
 ctx.fillStyle=glow;
 ctx.globalAlpha=mobile ? .65 : 1;
 ctx.fillRect(-399,-94,188,188);
 ctx.restore();
}
function sky(){
 const canvas=$('#stars'),ctx=canvas.getContext('2d'),w=innerWidth,h=innerHeight;
 canvas.width=w*2;canvas.height=h*2;ctx.scale(2,2);
 let seed=19;
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const alternate=document.documentElement.dataset.theme!=='orbit';
 const standalone=document.documentElement.hasAttribute('data-standalone');
 if(standalone)drawStreams(ctx,w,document.documentElement.dataset.theme);
 const width=w<=780?(alternate?800:900):Math.max(1150,alternate?Math.min(1650,w):w);
 const left=w<=780?(alternate?w-568:(w-width)*.42):(w-width)/2;
 const top=w<=780?(alternate?93:78):0;
 for(let i=0;i<w*h/1250;i++){
  const x=rand()*w,y=rand()*h,r=rand()**4*1+.28;
  const sx=(x-left)*1440/width,sy=(y-top)*1440/width;
  if(!standalone&&sy<440&&Math.hypot(sx-1490,sy-1207)<1120)continue;
  ctx.fillStyle='rgba(196,222,255,'+(.12+rand()*.7)+')';
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
  if(r>1.25){ctx.fillRect(x-4,y-.25,8,.5);ctx.fillRect(x-.25,y-4,.5,8)}
 }
}
sky();addEventListener('resize',sky);
const source=$('#source'),pairs=$('#pairs');
function tokenize(value,combine=pairs.checked){
 const chars=Array.from(value.replace(/[a-z]/g,x=>x.toUpperCase()).replace(/[‘’]/g,"'").replace(/[“”]/g,'"'));
 const result=[];
 for(let i=0;i<chars.length;i++){
  const pair=chars[i]+chars[i+1];
  if(combine&&letters.includes(pair)){result.push(pair);i++}
  else result.push(chars[i]);
 }
 return result;
}
function escapeText(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
function symbol(key){
 const g=glyphs[key];
 if(!g)return escapeText(key);
 return `<svg class="glyph" aria-label="${escapeText(key)}" role="img" viewBox="0 0 ${g[1]} 20"><path fill="currentColor" fill-rule="evenodd" d="${g[2]}"/></svg>`;
}
$('#aurek').innerHTML=symbol('A');
function writing(value,combine){
 return value.split(/(\s+)/).map(w=>w.trim()?'<span class="script">'+tokenize(w,combine).map(symbol).join('')+'</span>':w).join('');
}
function tile(k,chart=false){
 const name=glyphs[k]?.[0]||k;
 return `<button class="tile ${letters.includes(k)&&k.length===2?'pair':''}" data-key="${escapeText(k)}" title="${escapeText(name)}">${symbol(k)}<span>${escapeText(k)}</span>${chart&&name!==k?'<small>'+name+'</small>':''}</button>`;
}
function translate(){
 const value=source.value,keys=tokenize(value).filter(x=>x.trim());
 $('#count').textContent=value.length+' / 1,000';
 $('#total').textContent=keys.length+(keys.length===1?' symbol':' symbols');
 $('#output').innerHTML=writing(value);
 $('#tiles').innerHTML=value.trim().split(/\s+/).filter(Boolean).map(w=>'<div class="cluster">'+tokenize(w).map(k=>tile(k)).join('')+'</div>').join('');
 $('#hint').innerHTML=pairs.checked?'Digraphs combine two letters into one symbol, like <b>TH</b> in “the” or <b>OO</b> in “moon.”':'Digraphs are off. Each letter gets its own symbol.';
 $('#legend').hidden=!pairs.checked;
 $('#clear').disabled=!value;
 $('#save').disabled=$('#copy').disabled=!keys.length;
}
$('#tiles').onclick=e=>{
 const el=e.target.closest('button');if(!el)return;
 $('#tiles .selected')?.classList.remove('selected');el.classList.add('selected');
 const k=el.dataset.key;
 $('#hint').textContent=glyphs[k]?k+' — '+glyphs[k][0]+(k.length===2?' combines two letters in one symbol.':''):'This character stays as typed.';
};
function openText(value){
 source.value=value.slice(0,1000);translate();location.hash='translator';scrollTo(0,0);
}
source.oninput=pairs.onchange=translate;
$('#clear').onclick=()=>{source.value='';translate();source.focus()};
let timer;
function notify(msg){clearTimeout(timer);$('#toast').textContent=msg;timer=setTimeout(()=>$('#toast').textContent='',3200)}
$('#paste').onclick=async()=>{
 source.focus();
 try{source.setRangeText(await navigator.clipboard.readText().then(s=>s.slice(0,1000-source.value.length+source.selectionEnd-source.selectionStart)),source.selectionStart,source.selectionEnd,'end');translate()}
 catch{notify('Use ⌘V or Ctrl+V to paste into English.')}
};
function png(){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const width=k=>glyphs[k]?glyphs[k][1]+5:22;
 let x=0,y=0,max=0;
 const marks=[];
 for(const part of source.value.split(/(\s)/)){
  const keys=tokenize(part),length=keys.reduce((s,k)=>s+width(k),0);
  if(x&&x+length>760&&part.trim()){x=0;y+=42}
  for(const k of keys){
   if(k==='\n'||x+width(k)>760){x=0;y+=42}
   if(k==='\n')continue;
   marks.push([k,x,y]);x+=width(k);max=Math.max(max,x);
  }
 }
 const scale=Math.min(3,15800/(y+70),Math.sqrt(15000000/((max+48)*(y+70))));
 canvas.width=Math.ceil((max+48)*scale);canvas.height=Math.ceil((y+70)*scale);
 ctx.scale(scale,scale);ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--paper');ctx.fillRect(0,0,max+48,y+70);ctx.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--accent');ctx.font='20px sans-serif';
 for(const [k,x,y] of marks){
  ctx.save();ctx.translate(x+24,y+24);
  if(glyphs[k])ctx.fill(new Path2D(glyphs[k][2]),'evenodd');else ctx.fillText(k,0,20);
  ctx.restore();
 }
 return new Promise(resolve=>canvas.toBlob(resolve));
}
$('#save').onclick=async()=>{
 const a=document.createElement('a');a.href=URL.createObjectURL(await png());a.download='aurebesh.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.write([new ClipboardItem({'image/png':png()})]);notify('Image copied')}
 catch{notify('Clipboard unavailable. Use the download button to save a PNG.')}
};
let results,limit;
function lookup(){
 const q=$('#search').value.trim().toLowerCase();
 results=q?[q,...words.filter(w=>w!==q&&w.startsWith(q))]:['bathroom','childhood','earth','everything','school','thinking',...words.filter(w=>!['bathroom','childhood','earth','everything','school','thinking'].includes(w))];
 limit=0;$('#matches').replaceChildren();more();
}
function more(){
 for(const w of results.slice(limit,limit+30)){
  const row=document.createElement('button');row.className='row';
  const keys=tokenize(w);
  row.innerHTML=`<span>${escapeText(w)}<small>${keys.map(escapeText).join(' · ')}</small></span><span class="writing">${writing(w)}</span>${icon('arrow')}`;
  row.onclick=()=>openText(w);$('#matches').append(row);
 }
 limit+=30;$('#more').hidden=limit>=results.length;
}
$('#search').maxLength=80;$('#search').oninput=lookup;$('#more').onclick=more;
$('#search').onkeydown=e=>{if(e.key==='Enter')$('#matches button')?.click()};
for(const [name,keys] of [['Letters',letters.slice(0,26)],['Digraphs',letters.slice(26)],['Numbers and punctuation',Object.keys(glyphs).filter(k=>!letters.includes(k))]]){
 $('#alphabet').insertAdjacentHTML('beforeend',`<article><h2>${name}</h2><div class="chart">${keys.map(k=>tile(k,true)).join('')}</div></article>`);
}
$('#alphabet').onclick=e=>{
 const k=e.target.closest('button')?.dataset.key;
 if(k){if(k.length===2)pairs.checked=true;openText(k)}
};
function shuffle(list){
 const a=[...list];
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
const modes=['Flashcards','Reading','Writing'],exercise=$('#exercise');
function practice(mode){
 const deck=shuffle(letters);let index=0,score=0;
 $('#modes').innerHTML=modes.map((m,i)=>`<button class="${mode===i?'active':''}">${m}</button>`).join('');
 document.querySelectorAll('#modes button').forEach((b,i)=>b.onclick=()=>practice(i));
 function next(){
  if(index===deck.length){
   exercise.innerHTML=`<h3>${mode?score+' / 34 correct':'All 34 flashcards complete'}</h3><button class="primary">Start again</button>`;
   exercise.querySelector('button').onclick=()=>practice(mode);return;
  }
  const k=deck[index++];
  exercise.innerHTML=`<small>${index} / 34 ${mode?' · '+score+' correct':''}</small><div class="prompt">${mode===2?k:symbol(k)}</div><div id="answer"></div><button class="primary" id="next">Next</button>`;
  const answer=$('#answer'),go=$('#next');
  go.onclick=next;
  if(!mode){
   go.textContent='Reveal answer';go.onclick=()=>{answer.textContent=k+' — '+glyphs[k][0];go.textContent='Next card';go.onclick=next};return;
  }
  go.hidden=true;answer.className='choices';
  const choices=shuffle([k,...shuffle(letters.filter(x=>x!==k)).slice(0,3)]);
  for(const choice of choices){
   const btn=document.createElement('button');btn.innerHTML=mode===1?choice:symbol(choice);
   btn.onclick=()=>{
    if(choice===k)score++;else btn.className='wrong';
    answer.children[choices.indexOf(k)].className='correct';
    for(const option of answer.children)option.disabled=true;
    answer.insertAdjacentHTML('afterend','<p>'+(choice===k?'Correct! ':'Answer — ')+k+' · '+glyphs[k][0]+'</p>');
    go.hidden=false;
   };
   answer.append(btn);
  }
 }
 next();
}
practice(0);translate();addEventListener('hashchange',route);route();

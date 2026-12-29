const $=q=>document.querySelector(q);
const icons={
 music:'M2 5h10M2 10h8M2 15h5M16 17V4l6-1v4l-6 1M16 17a3 2.5 0 1 1-6 1 3 2.5 0 1 1 6-1Z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 share:'M8 7l4-5 4 5M12 2v13M7 9H5q-2 0-2 2v9q0 2 2 2h14q2 0 2-2v-9q0-2-2-2h-2',
 back:'M15 4l-8 8 8 8',
 sliders:'M2 5h4m4 0h12M2 12h12m4 0h4M2 19h6m4 0h10M10 5a2 2 0 1 1-4 0 2 2 0 1 1 4 0M18 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M12 19a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 down:'M6 9l6 6 6-6',check:'M4 12l5 5L20 6',
 palette:'M12 2a10 10 0 1 0 0 20c5 0-3-6 4-6 4 0 6-1.8 6-5C22 6 17.5 2 12 2ZM6.5 12a.8.8 0 1 0 0 .1M9 7.5a.8.8 0 1 0 0 .1M14 6.6a.8.8 0 1 0 0 .1M18.3 10a.8.8 0 1 0 0 .1',
 language:'M6 2.5h12a1.5 1.5 0 0 1 1.5 1.5v17H6a2 2 0 0 1-2-2V4.5a2 2 0 0 1 2-2ZM4 19a2 2 0 0 1 2-2h13.5M8.4 13l3.4-7 3.4 7m-5.6-2.4h4.4',
 bulb:'M9 17c0-3-3-3.5-3-7a6 6 0 1 1 12 0c0 3.5-3 4-3 7ZM9.5 20h5M11 22.5h2M12 1v.8M3.6 3.6l1.2 1.2M20.4 3.6l-1.2 1.2M1 10h1.8M21.2 10H23',
 book:'M12 5Q8 2 2 4v15q6-2 10 1 4-3 10-1V4Q16 2 12 5v15',
 grid:'M4 3h4.5A1.5 1.5 0 0 1 10 4.5v4A1.5 1.5 0 0 1 8.5 10h-4A1.5 1.5 0 0 1 3 8.5v-4Q3 3 4 3ZM15 3h4.5Q21 3 21 4.5v4Q21 10 19.5 10h-4Q14 10 14 8.5v-4Q14 3 15 3ZM4 14h4.5q1.5 0 1.5 1.5v4Q10 21 8.5 21h-4Q3 21 3 19.5v-4Q3 14 4 14ZM15 14h4.5Q21 14 21 15.5v4Q21 21 19.5 21h-4Q14 21 14 19.5v-4Q14 14 15 14Z',
 cap:'M1 8.5l11-5 11 5-11 5-11-5ZM5.5 11v6q6.5 5 13 0v-6M22 9v8',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 2.8q-1 .5-1 2M12 17h.01',
 close:'M6 6l12 12M18 6 6 18',arrow:'M3 12h18m-7-7 7 7-7 7',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7h.01',
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 copy:'M10 7h9q2 0 2 2v11q0 2-2 2h-9q-2 0-2-2V9q0-2 2-2ZM5 17q-2 0-2-2V4q0-2 2-2h9q2 0 2 2',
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
const badgeURLs=new Map();
function themeIcon(id,size){
 const key=id+'-'+size;
 if(!badgeURLs.has(key)){
  const art=vesperEmblem(themes.find(t=>t[0]===id),size);
  badgeURLs.set(key,art.toDataURL());
 }
 return badgeURLs.get(key);
}
// Draw only the visible badges, including when an alignment folder opens.
const badgeObserver=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){
  target.src=themeIcon(target.dataset.badge,180);
  badgeObserver.unobserve(target);
 }
},{rootMargin:'120px'});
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
 const badge='<img data-badge="'+id+'" alt="" width="44" height="44">';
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
 badgeObserver.observe(button.querySelector("img"));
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

// A world can be a setting in more than one film. IDs refer to the existing themes.
const films = [
 {"number": "I", "title": "The Phantom Menace", "ids": ["lake", "city", "dunes"], "cover": "dunes", "accent": "#ffdb38"},
 {"number": "II", "title": "Attack of the Clones", "ids": ["city", "lake", "storm", "dunes", "mesa"], "cover": "mesa", "accent": "#ffad66"},
 {"number": "III", "title": "Revenge of the Sith", "ids": ["city", "utapau", "jungle", "mygeeto", "bloom", "catoneimoidia", "saleucami", "lava", "polismassa", "lake", "alderaan", "dunes"], "cover": "lava", "accent": "#ff564a"},
 {"number": "IV", "title": "A New Hope", "ids": ["dunes", "alderaan", "yavin4", "giant"], "cover": "yavin4", "accent": "#ffe3a2"},
 {"number": "V", "title": "The Empire Strikes Back", "ids": ["ice", "dagobah", "cloud"], "cover": "ice", "accent": "#84dfff"},
 {"number": "VI", "title": "Return of the Jedi", "ids": ["dunes", "dagobah", "forest", "cloud", "lake", "city"], "cover": "forest", "accent": "#83f5ab"},
 {"number": "VII", "title": "The Force Awakens", "ids": ["jakku", "takodana", "hosnianprime", "hosnian", "cardota", "courtsilius", "raysho", "dqar", "starkillerbase", "ahchto"], "cover": "jakku", "accent": "#ff995e"},
 {"number": "VIII", "title": "The Last Jedi", "ids": ["dqar", "ahchto", "cantonica", "crait"], "cover": "crait", "accent": "#ff4c63"},
 {"number": "IX", "title": "The Rise of Skywalker", "ids": ["lava", "exegol", "ajankloss", "pasaana", "kijimi", "kefbir", "ahchto", "cloud", "forest", "jakku", "dunes"], "cover": "exegol", "accent": "#92acff"},
 {"number": "", "title": "The Clone Wars (film)", "ids": ["christophsis", "teth", "dunes", "city"], "cover": "christophsis", "accent": "#73e4ff"},
 {"number": "", "title": "Rogue One", "ids": ["lahmu", "wobani", "city", "jedha", "yavin4", "giant", "eadu", "lava", "reef"], "cover": "reef", "accent": "#75f1dc"},
 {"number": "", "title": "Solo", "ids": ["corellia", "mimban", "vandor", "kessel", "savareen", "numidianprime"], "cover": "kessel", "accent": "#ffca57"},
 {"number": "", "title": "The Mandalorian and Grogu", "ids": ["nalhutta", "narshaddaa"], "cover": "nalhutta", "accent": "#bfd577"},
 {"number": "", "title": "Caravan of Courage", "ids": ["forest"], "cover": "forest", "accent": "#86c89f", "series": false},
 {"number": "", "title": "Ewoks: The Battle for Endor", "ids": ["forest"], "cover": "forest", "accent": "#f6be89", "series": false},
 {"number": "", "title": "LEGO · The Holiday Special", "ids": ["jungle", "ice", "dunes", "lake"], "cover": "jungle", "accent": "#ff8389", "series": false},
 {"number": "", "title": "LEGO · Terrifying Tales", "ids": ["lava"], "cover": "lava", "accent": "#ff7850", "series": false},
 {"number": "", "title": "LEGO · Summer Vacation", "ids": ["reef", "dunes"], "cover": "reef", "accent": "#6addff", "series": false},
 {"number": "", "title": "Maul – Shadow Lord", "ids": ["janix", "night", "mandalore", "city"], "cover": "janix", "accent": "#ff4954", "series": true},
 {"number": "", "title": "Ahsoka", "ids": ["peridea", "seatos", "lothal", "corellia", "city", "mandalore"], "cover": "peridea", "accent": "#ffb585", "series": true},
 {"number": "", "title": "The Mandalorian", "ids": ["nevarro", "arvala7", "sorgan", "dunes", "trask", "corvus", "morak", "tython", "mandalore", "plazir15", "city"], "cover": "nevarro", "accent": "#9af3cb", "series": true},
 {"number": "", "title": "Andor", "ids": ["ferrix", "kenari", "aldhani", "niamos", "narkina5", "city", "ghorman", "yavin4", "dantooine"], "cover": "ferrix", "accent": "#ff9562", "series": true},
 {"number": "", "title": "Obi-Wan Kenobi", "ids": ["daiyu", "dunes", "alderaan", "mapuzo", "jabiim", "nur", "lava", "city"], "cover": "daiyu", "accent": "#86cafa", "series": true},
 {"number": "", "title": "The Book of Boba Fett", "ids": ["dunes", "storm", "city"], "cover": "dunes", "accent": "#c1d573", "series": true},
 {"number": "", "title": "Skeleton Crew", "ids": ["atattin", "atachrann"], "cover": "atattin", "accent": "#89edcd", "series": true},
 {"number": "", "title": "The Acolyte", "ids": ["brendok", "ueda", "khofar", "city"], "cover": "brendok", "accent": "#ce96ff", "series": true},
 {"number": "", "title": "The Clone Wars", "ids": ["mandalore", "city", "christophsis", "ryloth", "mesa", "storm", "umbara", "mortis", "night", "moncala", "onderon", "serenno", "teth", "rugosa", "rishi", "maridun", "pantora", "rodia", "shili", "scipio", "zygerria", "florrum", "obadiah", "lolasayu", "abafar", "concordia"], "cover": "mandalore", "accent": "#62deff", "series": true},
 {"number": "", "title": "Rebels", "ids": ["lothal", "atollon", "malachor", "yavin4", "mandalore", "concorddawn", "krownest", "lasan", "ryloth", "agamar", "bahryn", "mesa"], "cover": "lothal", "accent": "#ffb33d", "series": true},
 {"number": "", "title": "The Bad Batch", "ids": ["pabu", "storm", "kaller", "saleucami", "wayland", "bracca", "ordmantell", "ryloth", "city", "serenno", "bartoniv", "eriadu"], "cover": "pabu", "accent": "#ff7667", "series": true},
 {"number": "", "title": "Resistance", "ids": ["castilon", "dqar", "hosnianprime"], "cover": "castilon", "accent": "#69d5ff", "series": true},
 {"number": "", "title": "Tales of the Jedi", "ids": ["shili", "city", "lake", "raxussecundus"], "cover": "shili", "accent": "#ffd488", "series": true},
 {"number": "", "title": "Tales of the Empire", "ids": ["night", "corvus", "city", "nur"], "cover": "night", "accent": "#e67793", "series": true},
 {"number": "", "title": "Tales of the Underworld", "ids": ["duro", "night"], "cover": "duro", "accent": "#eeab63", "series": true},
 {"number": "", "title": "Young Jedi Adventures", "ids": ["tenoo", "city"], "cover": "tenoo", "accent": "#9bf746", "series": true},
 {"number": "", "title": "Visions", "ids": ["hyizlan", "dunes"], "cover": "hyizlan", "accent": "#fcadff", "series": true},
 {"number": "", "title": "Visions Presents – The Ninth Jedi", "ids": ["hyizlan"], "cover": "hyizlan", "accent": "#98b5ff", "series": true},
 {"number": "", "title": "Clone Wars (2003)", "ids": ["muunilinst", "city", "moncala", "yavin4", "crystal"], "cover": "muunilinst", "accent": "#e58855", "series": true},
 {"number": "", "title": "Droids", "ids": ["ingo", "tammuzan"], "cover": "ingo", "accent": "#f5c269", "series": true},
 {"number": "", "title": "Ewoks", "ids": ["forest"], "cover": "forest", "accent": "#80e392", "series": true},
 {"number": "", "title": "Forces of Destiny", "ids": ["jakku", "forest", "ice", "lothal", "lake", "takodana", "ahchto"], "cover": "jakku", "accent": "#f49abb", "series": true},
 {"number": "", "title": "Galaxy of Adventures", "ids": ["cloud", "ice", "dunes", "forest", "dagobah", "yavin4"], "cover": "cloud", "accent": "#79bdff", "series": true},
 {"number": "", "title": "Galaxy of Creatures", "ids": ["ice", "dunes", "forest", "batuu"], "cover": "ice", "accent": "#9cd67e", "series": true},
 {"number": "", "title": "Galactic Pals", "ids": ["jungle", "forest", "dunes"], "cover": "jungle", "accent": "#ffbb7b", "series": true},
 {"number": "", "title": "Roll Out", "ids": ["jakku", "dunes"], "cover": "jakku", "accent": "#ff965e", "series": true},
 {"number": "", "title": "Blips", "ids": ["ahchto", "jakku"], "cover": "ahchto", "accent": "#b6e9ff", "series": true},
 {"number": "", "title": "Fun with Nubs", "ids": ["tenoo"], "cover": "tenoo", "accent": "#99e2fa", "series": true},
 {"number": "", "title": "Grogu Cutest in the Galaxy", "ids": ["sorgan", "nevarro"], "cover": "sorgan", "accent": "#79faba", "series": true},
 {"number": "", "title": "Droid Diaries", "ids": ["dunes", "jakku"], "cover": "dunes", "accent": "#ffc063", "series": true},
 {"number": "", "title": "Icons of the Force", "ids": ["city", "lake", "dagobah"], "cover": "city", "accent": "#90b8ff", "series": true},
 {"number": "", "title": "Minis", "ids": ["ice", "forest", "dunes"], "cover": "ice", "accent": "#ec94fc", "series": true},
 {"number": "", "title": "Under the Hood with Hibi", "ids": ["dunes"], "cover": "dunes", "accent": "#ffae67", "series": true},
 {"number": "", "title": "LEGO · The Yoda Chronicles", "ids": ["city", "storm"], "cover": "city", "accent": "#89f696", "series": true},
 {"number": "", "title": "LEGO · The New Yoda Chronicles", "ids": ["dagobah", "dunes"], "cover": "dagobah", "accent": "#bdf783", "series": true},
 {"number": "", "title": "LEGO · Droid Tales", "ids": ["forest", "lake", "dunes", "city"], "cover": "forest", "accent": "#ffdd8a", "series": true},
 {"number": "", "title": "LEGO · The Freemaker Adventures", "ids": ["lake", "city", "dunes"], "cover": "lake", "accent": "#fd897b", "series": true},
 {"number": "", "title": "LEGO · The Resistance Rises", "ids": ["takodana", "jakku", "dqar"], "cover": "takodana", "accent": "#79d7fa", "series": true},
 {"number": "", "title": "LEGO · All-Stars", "ids": ["corellia", "dunes", "jakku"], "cover": "corellia", "accent": "#a5e5ff", "series": true},
 {"number": "", "title": "LEGO · Rebuild the Galaxy", "ids": ["fennesa", "dunes"], "cover": "fennesa", "accent": "#ffb98b", "series": true},
 {"number": "", "title": "LEGO · Pieces of the Past", "ids": ["fennesa", "dunes"], "cover": "fennesa", "accent": "#e3a0ff", "series": true},
 {"number": "", "title": "LEGO · The Mandalorian", "ids": ["nevarro", "dunes", "mandalore"], "cover": "nevarro", "accent": "#76f5d9", "series": true}
];
function worldsInEpisodes(...numbers){
 return new Set(films.filter(film=>numbers.includes(film.number)).flatMap(film=>film.ids));
}
const trilogyWorlds={
 prequel:worldsInEpisodes('I','II','III'),
 original:worldsInEpisodes('IV','V','VI'),
 sequel:worldsInEpisodes('VII','VIII','IX')
};
const movieGrid=$('#movieGrid'), planetGrid=$('#planetGrid'), backToMovies=$('#backToMovies');
const byID=new Map(choices.map(button=>[button.dataset.choice,button]));
const formatFilter=$('#formatFilter');
formatFilter.onchange=filterWorlds;

// Keep native controls available on browsers without popovers.
const filterButton=$('#filterButton'),filterMenu=$('#filterMenu');
function activeFilter(){
 return collection.hidden?formatFilter:collection;
}
function syncFilter(){
 if(!filterMenu.showPopover)return;
 const select=activeFilter();
 filterButton.hidden=select.hidden;
 const label=select.getAttribute('aria-label'),value=select.selectedOptions[0].textContent;
 filterButton.querySelector('span').textContent=value;
 filterButton.setAttribute('aria-label',label+', '+value);
 filterMenu.setAttribute('aria-label',label);
}
if(filterMenu.showPopover){
 $('.world-tools').classList.add('enhanced');
 filterMenu.hidden=false;
 filterMenu.onbeforetoggle=e=>{
  if(e.newState!=='open')return;
  const select=activeFilter();
  filterMenu.replaceChildren();
  for(const option of select.options){
   const item=document.createElement('button');
   item.type='button';
   item.tabIndex=-1;
   item.setAttribute('role','menuitemradio');
   item.setAttribute('aria-checked',option.selected);
   item.textContent=option.textContent;
   if(option.selected){
    item.autofocus=true;
    item.insertAdjacentHTML('beforeend',icon('check'));
   }
   item.onclick=()=>{
    filterMenu.hidePopover();
    filterButton.focus();
    select.value=option.value;
    select.dispatchEvent(new Event('change',{bubbles:true}));
   };
   filterMenu.append(item);
  }
  const rect=filterButton.getBoundingClientRect();
  const below=innerHeight-rect.bottom,above=rect.top;
  const up=below<44*select.length+30&&above>below;
  Object.assign(filterMenu.style,{
   left:Math.max(10,rect.right-206)+'px',
   top:up?'auto':rect.bottom+7+'px',
   bottom:up?innerHeight-rect.top+7+'px':'auto',
   maxHeight:(up?above:below)-16+'px'
  });
 };
 filterButton.onkeydown=e=>{
  if(['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault();
   filterMenu.showPopover();
  }
 };
 filterMenu.onkeydown=e=>{
  if(e.key==='Tab'){
   filterMenu.hidePopover();
   filterButton.focus();
   return;
  }
  const items=Array.from(filterMenu.children),i=items.indexOf(document.activeElement);
  const next={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:items.length-1}[e.key];
  if(next===undefined)return;
  e.preventDefault();
  items[(next+items.length)%items.length].focus();
 };
 const dismissFilter=()=>filterMenu.hidePopover();
 window.addEventListener('resize',dismissFilter);
 picker.addEventListener('scroll',dismissFilter);
 picker.addEventListener('close',dismissFilter);
}
const filmLabel=film=>film.number?'Episode '+film.number+' · '+film.title:film.title;
let currentFilm=null, coverQuery='', coverScroll=0;
const covers=films.map(film=>{
 const card=document.createElement('button');
 const kind=film.series?'Series':'Film';
 const planet=byID.get(film.cover).dataset.world;
 card.className='filmCover';
 card.style.setProperty('--accent',film.accent);
 card.style.setProperty('--preview','url(previews/'+film.cover+'.jpg)');
 card.dataset.search=normalizeName(filmLabel(film));
 const count=film.ids.length+(film.ids.length===1?' world':' worlds');
 card.setAttribute('aria-label',filmLabel(film)+', '+kind+', '+planet+', '+count);
 card.innerHTML='<span aria-hidden="true">'+(film.number?'<em>'+film.number+'</em>':'<strong>'+kind+'</strong>')+'</span>'+
  '<b>'+film.title+'</b><small>'+planet+' · '+count+'</small>';
 card.onclick=()=>{
  coverQuery=searchWorlds.value;
  coverScroll=movieGrid.scrollTop;
  currentFilm=film;
  searchWorlds.value='';
  orderWorlds();
  backToMovies.focus();
 };
 return card;
});
backToMovies.onclick=()=>{
 const previous=covers[films.indexOf(currentFilm)];
 currentFilm=null;
 searchWorlds.value=coverQuery;
 orderWorlds();
 movieGrid.scrollTop=coverScroll;
 previous.focus({preventScroll:true});
};
function browsingFilms(){return activeTab.id==='byMovie'&&!currentFilm}
const browseTabs=Array.from(picker.querySelectorAll('[role=tab]'));
let activeTab=browseTabs[0];
for(const tab of browseTabs){
 tab.onclick=()=>{
  if(tab===activeTab)return;
  if(activeTab.id==='byMovie'||tab.id==='byMovie')searchWorlds.value='';
  activeTab=tab;
  for(const item of browseTabs){
   item.tabIndex=item===tab?0:-1;
   item.setAttribute('aria-selected',item===tab);
   document.getElementById(item.getAttribute('aria-controls')).hidden=item!==tab;
  }
  currentFilm=null;
  collection.hidden=tab.id==='byMovie';
  collection.querySelector('[value=az]').textContent=tab.id==='allPlanets'?'Worlds A–Z':'A–Z by group';
  collection.querySelector('[value=all]').textContent=tab.id==='allPlanets'?'All worlds':'All themes';
  orderWorlds();
 };
 tab.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const n=browseTabs.length;
  const index=browseTabs.indexOf(tab)+(e.key==='ArrowLeft'?-1:1);
  const next=e.key==='Home'?0:e.key==='End'?n-1:(index+n)%n;
  browseTabs[next].focus();
  browseTabs[next].click();
 };
}


function filterWorlds(){
 syncFilter();
 const movie=activeTab.id==='byMovie';
 const inFormat=film=>formatFilter.value==='all'||(formatFilter.value==='series')===Boolean(film.series);
 const limit=browsingFilms()?films.filter(inFormat).length:movie?currentFilm.ids.length:activeTab.id==='allPlanets'?worldCount:themes.length;
 const q=normalizeName(searchWorlds.value),group=collection.value;
 const trilogy=trilogyWorlds[group];
 const filtering=!!q||group!=='all';
 let count=0;
 choices.forEach((button,index)=>{
  const allowed=!trilogy||trilogy.has(button.dataset.choice);
  const eligible=movie?currentFilm?.ids.includes(button.dataset.choice):index<limit&&allowed;
  button.hidden=!eligible||!button.dataset.search.includes(q);
  if(!button.hidden)count++;
 });
 if(browsingFilms()){
  const exactNumber=formatFilter.value!=='series'&&films.some(f=>f.number&&normalizeName(f.number)===q);
  covers.forEach((card,i)=>{
   const film=films[i];
   const matches=exactNumber?normalizeName(film.number)===q:
    card.dataset.search.includes(q)||film.ids.some(id=>byID.get(id).dataset.search.includes(q));
   card.hidden=!inFormat(film)||!matches;
   if(!card.hidden)count++;
  });
 }
 $('#sides').hidden=!$('#sides button:not([hidden])');
 $('#themeCount').textContent=count===limit?String(count):count+' / '+limit;
 $('#no-worlds').hidden=count!==0;
 $('#noMatches').textContent=browsingFilms()?'No matching titles.':'No matching themes.';
 $('#resetWorlds').textContent=browsingFilms()?'Show all titles':movie?'Show all worlds':'Show all themes';
 $('#surprise').disabled=browsingFilms()?count===0:!choices.some(b=>!b.hidden&&b.getAttribute('aria-pressed')!=='true');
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
 movieGrid.scrollTop=0;
}
function orderWorlds(){
 const list=choices.slice(0,worldCount);
 $('#movieTrail').hidden=!currentFilm;
 formatFilter.hidden=!browsingFilms();
 const prompt=browsingFilms()?'Search titles or worlds…':'Search worlds or themes…';
 searchWorlds.placeholder=prompt;
 searchWorlds.setAttribute('aria-label',prompt.replace('…',''));
 if(activeTab.id==='byMovie'){
  movieGrid.classList.toggle('covers',!currentFilm);
  if(currentFilm){
   $('#filmTitle').textContent=filmLabel(currentFilm);
   $('#filmTitle').style.color=currentFilm.accent;
   const cards=currentFilm.ids.map(id=>byID.get(id));
   for(const card of cards)card.querySelector('img').loading='eager';
   movieGrid.replaceChildren(...cards);
  }else movieGrid.replaceChildren(...covers);
  filterWorlds();
  return;
 }
 if(collection.value==='az')list.sort((a,b)=>a.dataset.world.localeCompare(b.dataset.world));
 if(activeTab.id==='allPlanets')planetGrid.replaceChildren(...list);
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
  if(browsingFilms()){covers.find(b=>!b.hidden)?.click();return}
  const exact=choices.find(b=>!b.hidden&&normalizeName(b.dataset.world||b.querySelector('b').textContent)===normalizeName(searchWorlds.value));
  (exact||picker.querySelector('[data-choice]:not([hidden])'))?.click();
 }
};
collection.onchange=orderWorlds;
$('#resetWorlds').onclick=()=>{if(browsingFilms())formatFilter.value='all';resetWorlds();searchWorlds.focus()};
$('#surprise').onclick=()=>{
 const pool=browsingFilms()?covers.filter(b=>!b.hidden):choices.filter(b=>!b.hidden&&b.getAttribute('aria-pressed')!=='true');
 if(pool.length)pool[Math.floor(Math.random()*pool.length)].click();
};
$('#themes').onclick=()=>{
 currentFilm=null;
 formatFilter.value='all';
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
 $('#share').disabled=$('#save').disabled=$('#copy').disabled=!keys.length;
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
const shareButton=$('#share');
if(navigator.canShare?.({files:[new File([''], 'HoloVesper.png',{type:'image/png'})]})){
 shareButton.hidden=false;
 shareButton.onclick=async()=>{
  try{
   const file=new File([await png()],'HoloVesper.png',{type:'image/png'});
   await navigator.share({files:[file]});
  }catch(error){if(error.name!=='AbortError')notify('Use Download to save your image.')}
 };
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


const playlist=$('#playlist');
function showPlaylistTip(){
 if(!playlist.open)playlist.showModal();
}
$('#playlistAgain').onclick=()=>{
 $('#instructions').close();
 showPlaylistTip();
};
showPlaylistTip();
window.addEventListener('pageshow',event=>{
 if(event.persisted)showPlaylistTip();
});

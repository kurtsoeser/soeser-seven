const cards=[...document.querySelectorAll('.card')],q=document.getElementById('q'),mode=document.getElementById('mode'),dur=document.getElementById('dur'),count=document.getElementById('count'),finder=document.getElementById('search-panel');function updateChapterCounts(){document.querySelectorAll('.chapter-group').forEach(group=>{const sub=group.querySelector('.chapter-sub');if(!sub)return;if(!sub.dataset.countPrefix)sub.dataset.countPrefix=sub.textContent.trim();const all=[...group.querySelectorAll('.card')],visible=all.filter(card=>!card.classList.contains('hidden')).length,total=all.length;if(!total)return;const label=visible===total?(total+' '+(total===1?'Spiel':'Spiele')):(visible+' von '+total+' '+(total===1?'Spiel':'Spiele'));sub.textContent=sub.dataset.countPrefix+' · '+label})}let onlyFav=false;let onlyTemplate=false;let fav=new Set();try{fav=new Set(JSON.parse(localStorage.getItem('p7-v2-favs')||'[]'))}catch(e){}function show(autoOpen=false){let visible=0;cards.forEach(c=>{let term=q.value.trim().toLowerCase();let ok=(!term||c.dataset.text.includes(term)||c.id.toLowerCase().includes(term))&&(!mode.value||c.dataset.mode===mode.value)&&(!dur.value||Number(c.dataset.min)<=Number(dur.value))&&(!onlyFav||fav.has(c.id))&&(!onlyTemplate||c.dataset.templateSlug);c.classList.toggle('hidden',!ok);if(ok)visible++;c.querySelector('.fav').textContent=fav.has(c.id)?'♥':'♡'});document.querySelectorAll('.chapter-group').forEach(g=>{let has=!!g.querySelector('.card:not(.hidden)');g.classList.toggle('hidden',!has);if(autoOpen&&has)g.open=true});count.textContent=visible+' von '+cards.length+' Challenges angezeigt';updateChapterCounts()}[q,mode,dur].forEach(e=>e.addEventListener(e===q?'input':'change',()=>show(true)));document.querySelectorAll('.fav').forEach(b=>b.addEventListener('click',()=>{fav.has(b.dataset.id)?fav.delete(b.dataset.id):fav.add(b.dataset.id);try{localStorage.setItem('p7-v2-favs',JSON.stringify([...fav]))}catch(e){}show()}));document.getElementById('favonly').addEventListener('click',e=>{onlyFav=!onlyFav;e.currentTarget.textContent=onlyFav?'♥ Nur Favoriten':'♡ Favoriten';show(true)});
document.getElementById('templateOnly')?.addEventListener('change',e=>{onlyTemplate=e.currentTarget.checked;show(true)});document.getElementById('reset').addEventListener('click',()=>{sortSelect.value='default';q.value='';mode.value='';dur.value='';const playerFilter=document.getElementById('playerFilter');if(playerFilter)playerFilter.value='all';onlyFav=false;onlyTemplate=false;const templateOnly=document.getElementById('templateOnly');if(templateOnly)templateOnly.checked=false;document.getElementById('favonly').textContent='♡ Favoriten';document.querySelectorAll('.chapter-group').forEach(g=>g.open=false);show()});document.getElementById('random').addEventListener('click',()=>{let pool=cards.filter(c=>!c.classList.contains('hidden'));if(!pool.length){count.textContent='Keine passende Challenge. Bitte Filter zurücksetzen.';return}let pick=pool[Math.floor(Math.random()*pool.length)];pick.closest('.chapter-group').open=true;requestAnimationFrame(()=>pick.scrollIntoView({behavior:'smooth',block:'start'}))});window.addEventListener('beforeprint',()=>document.querySelectorAll('.chapter-group').forEach(g=>g.open=true));show();
const sortSelect=document.getElementById('sort');let ratings={};try{const raw=JSON.parse(localStorage.getItem('soeser-seven-ratings-v1')||'{}');if(raw&&typeof raw==='object'&&!Array.isArray(raw))ratings=raw}catch(e){}
function ratingValue(id){const n=Number(ratings[id]);return Number.isInteger(n)&&n>=1&&n<=5?n:0}
function saveRatings(){try{localStorage.setItem('soeser-seven-ratings-v1',JSON.stringify(ratings))}catch(e){}}
function paintRatings(){document.querySelectorAll('.rating').forEach(box=>{const id=box.dataset.ratingFor,n=ratingValue(id);box.querySelectorAll('[data-rate]').forEach(b=>{const k=Number(b.dataset.rate);b.textContent=k<=n?'★':'☆';b.classList.toggle('selected',k<=n);b.setAttribute('aria-pressed',String(k===n))});box.querySelector('.rating-status').textContent=n?n+' / 5':'Noch nicht bewertet';box.querySelector('.clear-rating').disabled=!n})}
function sortRatings(){const direction=sortSelect.value;document.querySelectorAll('.chapter-group .grid').forEach(grid=>{const items=[...grid.querySelectorAll('.card')];if(direction==='best'||direction==='worst'){items.sort((a,b)=>{const ar=ratingValue(a.id),br=ratingValue(b.id);if(!ar&&br)return 1;if(ar&&!br)return -1;return (direction==='best'?br-ar:ar-br)||Number(a.id.slice(2))-Number(b.id.slice(2))});}else{items.sort((a,b)=>Number(a.id.slice(2))-Number(b.id.slice(2)))}items.forEach(c=>grid.append(c))})}
const originalShow=show;show=function(autoOpen=false){originalShow(autoOpen);let visible=0;cards.forEach(c=>{const n=ratingValue(c.id);if((sortSelect.value==='rated'&&!n)||(sortSelect.value==='unrated'&&n))c.classList.add('hidden');if(!c.classList.contains('hidden'))visible++});document.querySelectorAll('.chapter-group').forEach(g=>{const has=!!g.querySelector('.card:not(.hidden)');g.classList.toggle('hidden',!has);if(autoOpen&&has)g.open=true});count.textContent=visible+' von '+cards.length+' Challenges angezeigt';updateChapterCounts();sortRatings();paintRatings()};
document.querySelectorAll('.rating').forEach(box=>{box.querySelectorAll('[data-rate]').forEach(b=>b.addEventListener('click',()=>{ratings[box.dataset.ratingFor]=Number(b.dataset.rate);saveRatings();show()}));box.querySelector('.clear-rating').addEventListener('click',()=>{delete ratings[box.dataset.ratingFor];saveRatings();show()})});sortSelect.addEventListener('change',()=>show(true));
const idMap={"P7-002": "A-001", "P7-018": "A-002", "P7-001": "B-101", "P7-003": "B-102", "P7-005": "B-103", "P7-006": "B-104", "P7-011": "B-105", "P7-012": "B-106", "P7-013": "B-107", "P7-016": "B-108", "P7-020": "B-109", "P7-022": "B-110", "P7-024": "B-111", "P7-008": "C-201", "P7-009": "C-202", "P7-014": "C-203", "P7-017": "C-204", "P7-019": "C-205", "P7-010": "D-301", "P7-015": "D-302", "P7-021": "D-303", "P7-025": "D-304", "P7-028": "D-305", "P7-004": "E-401", "P7-007": "E-402", "P7-023": "E-403", "P7-026": "E-404", "P7-027": "E-405", "P7-029": "E-406", "P7-030": "E-407", "P7-031": "F-501", "P7-032": "F-502", "P7-033": "F-503", "P7-034": "F-504", "P7-035": "F-505", "P7-036": "F-506", "P7-037": "F-507", "P7-038": "F-508", "P7-039": "F-509", "P7-040": "F-510", "P7-041": "F-511", "P7-042": "F-512", "P7-043": "F-513", "P7-044": "F-514", "P7-045": "F-515", "P7-046": "G-601", "P7-047": "G-602", "P7-048": "G-603", "P7-049": "G-604", "P7-050": "G-605", "P7-051": "G-606", "P7-052": "G-607", "P7-053": "G-608", "P7-054": "G-609", "P7-055": "G-610", "P7-056": "G-611", "P7-057": "G-612", "P7-058": "G-613", "P7-059": "G-614", "P7-060": "G-615", "P7-061": "G-616", "P7-062": "G-617", "P7-063": "G-618"};
function migrateSavedIds(){try{const k='p7-v2-favs';const old=JSON.parse(localStorage.getItem(k)||'[]');if(Array.isArray(old)){const next=[...new Set(old.map(id=>idMap[id]||id))];localStorage.setItem(k,JSON.stringify(next));fav=new Set(next)}}catch(e){}try{const k='soeser-seven-ratings-v1';const old=JSON.parse(localStorage.getItem(k)||'{}');if(old&&typeof old==='object'){const next={};for(const [id,value] of Object.entries(old))next[idMap[id]||id]=value;localStorage.setItem(k,JSON.stringify(next));ratings=next}}catch(e){}}
migrateSavedIds();
show();

document.querySelectorAll('.christmas-links a').forEach(link=>link.addEventListener('click',e=>{const id=link.getAttribute('href').slice(1);const card=document.getElementById(id);if(!card)return;e.preventDefault();q.value='';mode.value='';dur.value='';onlyFav=false;sortSelect.value='default';show();const group=card.closest('.chapter-group');if(group)group.open=true;requestAnimationFrame(()=>{card.scrollIntoView({behavior:'smooth',block:'start'});history.replaceState(null,'','#'+id)})}));


// Focused play experience, all data comes from the existing challenge cards.
(()=>{const overlay=document.getElementById('playOverlay'),cards=[...document.querySelectorAll('article.card')];let active=-1,previousFocus=null,secs=300,remaining=300,running=false,last=0,frame=0;const el=id=>document.getElementById(id);const field=(card,index)=>card.querySelectorAll('.part')[index]?.querySelector('p')?.textContent||'';function clock(){const t=Math.ceil(remaining);el('playClock').textContent=String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')}function stop(){running=false;cancelAnimationFrame(frame)}function preset(n){stop();secs=n;remaining=n;clock();el('playStatus').textContent='Bereit.'}function openCard(id){const i=cards.findIndex(c=>c.id===id);if(i<0)return;if(overlay.hidden)previousFocus=document.activeElement;active=i;const c=cards[i];el('playId').textContent=id;el('playTitle').textContent=c.querySelector('h3').textContent;el('playMeta').textContent=[...c.querySelectorAll('.chips span')].map(x=>x.textContent.trim()).join(' · ');el('playMaterial').textContent=field(c,0);el('playSteps').textContent=field(c,1);el('playWin').textContent=field(c,2);el('playTwist').textContent=field(c,3);const m=Number(c.dataset.min);preset(m>0?Math.min(3600,Math.round(m*60)):300);el('playDie').textContent='⚄';overlay.hidden=false;document.body.classList.add('playing');overlay.scrollTop=0;el('playClose').focus();el('playPrev').disabled=i===0;el('playNext').disabled=i===cards.length-1}function close(){stop();overlay.hidden=true;document.body.classList.remove('playing');previousFocus?.focus()}document.querySelectorAll('[data-play]').forEach(b=>b.addEventListener('click',()=>openCard(b.dataset.play)));el('playClose').addEventListener('click',close);el('playPrev').addEventListener('click',()=>{if(active>0)openCard(cards[active-1].id)});el('playNext').addEventListener('click',()=>{if(active<cards.length-1)openCard(cards[active+1].id)});document.addEventListener('keydown',e=>{if(overlay.hidden)return;if(e.key==='Escape'){close();return}if(e.key==='Tab'){const focusable=[...overlay.querySelectorAll('button:not(:disabled),summary')];const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});function tick(now){if(!running)return;remaining=Math.max(0,remaining-Math.min((now-last)/1000,5));last=now;clock();if(remaining<=0){stop();el('playStatus').textContent='ZEIT! Hände weg.';return}frame=requestAnimationFrame(tick)}el('playStart').addEventListener('click',()=>{if(!remaining)preset(secs);if(!running){running=true;last=performance.now();el('playStatus').textContent='Die Zeit läuft.';frame=requestAnimationFrame(tick)}});el('playPause').addEventListener('click',()=>{stop();el('playStatus').textContent='Pausiert.'});el('playReset').addEventListener('click',()=>preset(secs));document.querySelectorAll('[data-play-secs]').forEach(b=>b.addEventListener('click',()=>preset(Number(b.dataset.playSecs))));el('playRoll').addEventListener('click',()=>{const arr=new Uint32Array(1);let v;if(globalThis.crypto?.getRandomValues){const limit=4294967296-(4294967296%6);do{crypto.getRandomValues(arr);v=arr[0]}while(v>=limit);v=v%6+1}else v=Math.floor(Math.random()*6)+1;el('playDie').textContent=['⚀','⚁','⚂','⚃','⚄','⚅'][v-1];el('playDie').setAttribute('aria-label',String(v))});})();



(()=>{
const defaults=['Paul','Martin','Elias','Tobias','Emilia','Clemens','Simon'];
const root=document.getElementById('teamPeople'),result=document.getElementById('teamResult'),playResult=document.getElementById('playTeamResult'),form=document.getElementById('addPlayerForm'),input=document.getElementById('newPlayerName'),message=document.getElementById('addPlayerMessage');
let extras=[];try{const saved=JSON.parse(localStorage.getItem('soeser-seven-extra-players-v1')||'[]');if(Array.isArray(saved))extras=saved.filter(x=>typeof x==='string'&&x.trim().length>0&&x.length<=40).slice(0,50)}catch(e){}
const normalized=x=>x.trim().replace(/\s+/g,' ');const key=x=>normalized(x).toLocaleLowerCase('de-AT');extras=[...new Map(extras.filter(x=>!defaults.some(y=>key(y)===key(x))).map(x=>[key(x),normalized(x)])).values()];
function save(){try{localStorage.setItem('soeser-seven-extra-players-v1',JSON.stringify(extras))}catch(e){message.textContent='Zusätzliche Namen sind nur für diese Sitzung gespeichert.'}}
function checked(){return [...root.querySelectorAll('input:checked')].map(x=>x.value)}
function update(){const a=checked();document.getElementById('attendanceCount').textContent=a.length+' ausgewählt';const peopleSummary=document.getElementById('peopleSummaryCount');if(peopleSummary)peopleSummary.textContent=a.length+' Personen ausgewählt';document.getElementById('playTeamHint').textContent=a.length+' ausgewählt: '+(a.join(', ')||'niemand');return a}
function render(){const selected=new Set(checked());root.replaceChildren();for(const name of [...defaults,...extras]){const label=document.createElement('label'),cb=document.createElement('input'),span=document.createElement('span');cb.type='checkbox';cb.value=name;cb.checked=selected.has(name);span.textContent=name;label.append(cb,span);if(extras.includes(name)){const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label',name+' entfernen');remove.addEventListener('click',()=>{extras=extras.filter(x=>x!==name);save();render();message.textContent=name+' entfernt.';result.textContent='Auswahl geändert. Teams neu auslosen.'});label.append(remove)}root.append(label)}update()}
function randomIndex(max){if(globalThis.crypto?.getRandomValues){const a=new Uint32Array(1),limit=4294967296-(4294967296%max);do{crypto.getRandomValues(a)}while(a[0]>=limit);return a[0]%max}return Math.floor(Math.random()*max)}
function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=randomIndex(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function draw(kind,target){const a=shuffle(update()),n=a.length;if(!n){target.textContent='Bitte zuerst Mitspieler auswählen.';return}if(kind==='auto')kind=n>=6?'trio':n>=4?'duo':'all';if(kind==='all'||n===1){target.textContent='Gemeinsam: '+a.join(' · ');return}const size=kind==='trio'?3:2;if(n<size){target.textContent='Für diese Teamgröße sind zu wenige Personen ausgewählt.';return}const teamCount=Math.floor(n/size),groups=Array.from({length:teamCount},(_,i)=>a.slice(i*size,(i+1)*size)),joker=a.slice(teamCount*size);target.replaceChildren();const heading=document.createElement('strong');heading.textContent=size+'er-Teams';target.append(heading);groups.forEach((g,i)=>{const line=document.createElement('p');line.textContent='Team '+(i+1)+': '+g.join(' & ');target.append(line)});if(joker.length){const line=document.createElement('p');line.textContent='Joker: '+joker.join(', ')+'. Zeit und Regeln übernehmen; bei der nächsten Runde mit Teammitgliedern tauschen.';target.append(line)}}
form.addEventListener('submit',e=>{e.preventDefault();const name=normalized(input.value);if(!name||name.length>40){message.textContent='Bitte einen Namen mit höchstens 40 Zeichen eingeben.';return}if([...defaults,...extras].some(x=>key(x)===key(name))){message.textContent='Dieser Name ist bereits vorhanden.';return}if(extras.length>=50){message.textContent='Maximal 50 zusätzliche Namen möglich.';return}extras.push(name);save();render();const cb=[...root.querySelectorAll('input')].find(x=>x.value===name);if(cb)cb.checked=true;update();input.value='';message.textContent=name+' hinzugefügt und ausgewählt.';result.textContent='Auswahl geändert. Teams neu auslosen.'});
root.addEventListener('change',()=>{update();result.textContent='Auswahl geändert. Teams neu auslosen.';playResult.textContent='Teams bei Bedarf neu auslosen.'});
document.getElementById('teamSelectAll').addEventListener('click',()=>{root.querySelectorAll('input').forEach(x=>x.checked=true);update();result.textContent='Alle verfügbaren Mitspieler ausgewählt. Teams auslosen.'});
document.getElementById('teamClearAll').addEventListener('click',()=>{root.querySelectorAll('input').forEach(x=>x.checked=false);update();result.textContent='Niemand ausgewählt. Wählt die Mitspieler für die nächste Runde.';playResult.textContent='Noch keine Teams ausgelost.'});
document.getElementById('teamDrawDuo').addEventListener('click',()=>draw('duo',result));document.getElementById('teamDrawTrio').addEventListener('click',()=>draw('trio',result));document.getElementById('teamDrawRandom').addEventListener('click',()=>draw('auto',result));
document.getElementById('playDrawTeams').addEventListener('click',()=>{const mode=document.getElementById('playMeta').textContent.toLowerCase();draw(mode.includes('duo')||mode.includes('2 gegen')?'duo':mode.includes('team')||mode.includes('3 gegen')?'trio':mode.includes('kooperation')||mode.includes('gemeinsam')||mode.includes('solo')||mode.includes('duell')?'all':'auto',playResult)});
render();})();

(() => {
const playerText=card => card.querySelector('.chips span')?.textContent?.trim()||'';
const parseRanges=text => [...text.matchAll(/(\d+)\s*[–-]\s*(\d+)/g)].map(match=>[Number(match[1]),Number(match[2])]);
const parseOr=text => [...text.matchAll(/(\d+)\s*oder\s*(\d+)/gi)].flatMap(match=>[Number(match[1]),Number(match[2])]);
const parsePlus=text => [...text.matchAll(/(\d+)\+/g)].map(match=>Number(match[1]));
function matchesPlayer(card,filter){
 if(!filter||filter==='all')return true;
 const text=playerText(card);
 if(filter==='solo')return card.dataset.mode==='Solo'||text.includes('1 Spieler');
 const ranges=parseRanges(text),orValues=parseOr(text),plus=parsePlus(text);
 const exact=[...text.matchAll(/(?:^|[^0-9])(\d+)\s*Spieler/gi)].map(match=>Number(match[1]));
 if(/^\d+$/.test(filter)){
  const value=Number(filter);
  return ranges.some(([min,max])=>value>=min&&value<=max)||orValues.includes(value)||plus.some(min=>value>=min)||exact.includes(value);
 }
 if(/^\d+-\d+$/.test(filter)){
  const [min,max]=filter.split('-').map(Number);
  return ranges.some(([a,b])=>Math.max(a,min)<=Math.min(b,max))||orValues.some(value=>value>=min&&value<=max)||plus.some(base=>base<=max)||exact.some(value=>value>=min&&value<=max);
 }
 return text.includes(filter);
}
const filters=document.querySelector('.filters');
if(filters&&!document.getElementById('playerFilter')){
 const label=document.createElement('label');
 label.htmlFor='playerFilter';
 label.append(document.createTextNode('SPIELERZAHL'));
 const select=document.createElement('select');
 select.id='playerFilter';
 select.setAttribute('aria-label','Spielerzahl filtern');
 select.add(new Option('Alle Spielerzahlen','all'));
 select.add(new Option('Solo','solo'));
 for(let n=1;n<=12;n++)select.add(new Option(n===1?'1 Spieler (Solo)':String(n)+' Spieler',String(n)));
 const ranges=new Set(),ors=new Set();
 cards.forEach(card=>{
  const text=playerText(card);
  for(const match of text.matchAll(/(\d+)\s*[–-]\s*(\d+)/g))ranges.add(match[1]+'-'+match[2]);
  for(const match of text.matchAll(/(\d+)\s*oder\s*(\d+)/gi))ors.add(match[1]+' oder '+match[2]);
 });
 [...ranges].sort().forEach(value=>select.add(new Option(value.replace('-', '–')+' Spieler',value)));
 [...ors].sort().forEach(value=>select.add(new Option(value+' Spieler',value)));
 label.append(select);
 const dur=document.getElementById('dur')?.closest('label');
 if(dur)dur.insertAdjacentElement('afterend',label);
}
cards.forEach(card=>{
 const parts=[...card.querySelectorAll('.part')];
 const rule=parts[1]?.querySelector('p')?.textContent?.trim();
 if(rule&&!card.querySelector('.card-description')){
  let short=rule.match(/^.{1,150}?(?:[.!?](?:\s|$))/)?.[0]?.trim()||rule;
  if(short.length>150)short=short.slice(0,147)+'...';
  const description=document.createElement('p');
  description.className='card-description';
  description.textContent=short;
  card.querySelector('.chips')?.insertAdjacentElement('afterend',description);
 }
 const rating=card.querySelector('.rating');
 const play=card.querySelector('[data-play]');
 if(play&&rating)card.insertBefore(play,rating);
 card.dataset.playerText=playerText(card);
});
const playerFilter=document.getElementById('playerFilter');
if(playerFilter){
 const originalShow=show;
 show=function(autoOpen=false){
  originalShow(autoOpen);
  const filter=playerFilter.value;
  let visible=0;
  cards.forEach(card=>{
   if(!matchesPlayer(card,filter))card.classList.add('hidden');
   if(!card.classList.contains('hidden'))visible++;
  });
  document.querySelectorAll('.chapter-group').forEach(group=>{
   const has=!!group.querySelector('.card:not(.hidden)');
   group.classList.toggle('hidden',!has);
   if(autoOpen&&has)group.open=true;
  });
  document.getElementById('count').textContent=visible+' von '+cards.length+' Challenges angezeigt';updateChapterCounts();
 };
 playerFilter.addEventListener('change',()=>show(true));
 show();
}
})();

(() => {
const wrap=document.querySelector('.wrap');
const header=wrap?.querySelector('header');
const intro=wrap?.querySelector('.intro');
const people=wrap?.querySelector('#peoplePanel');
const finder=wrap?.querySelector('#search-panel');
const catalog=wrap?.querySelector('#catalog');
if(!wrap||!header||!intro||!people||!finder||!catalog)return;

const peopleControl=document.createElement('div');
peopleControl.className='player-control';
peopleControl.innerHTML='<button type="button" id="openPlayers" aria-haspopup="dialog" aria-controls="playersDialog"><span>Wer spielt mit?</span><span id="headerPeopleCount">0 Personen ausgewählt</span></button>';

const dialog=document.createElement('dialog');
dialog.className='players-dialog';
dialog.id='playersDialog';
dialog.setAttribute('aria-labelledby','playersDialogTitle');
dialog.innerHTML='<div class="players-dialog-shell"><div class="players-dialog-head"><h2 id="playersDialogTitle">Wer spielt mit?</h2><button type="button" id="closePlayers" aria-label="Spielerauswahl schließen">×</button></div><div class="players-dialog-body"></div></div>';
const dialogBody=dialog.querySelector('.players-dialog-body');
dialogBody.append(people.querySelector('.team-panel'));

people.remove();
header.insertAdjacentElement('afterend',peopleControl);
peopleControl.insertAdjacentElement('afterend',dialog);
const desktopMedia=window.matchMedia('(min-width:768px)');
if(desktopMedia.matches){
 const overview=document.createElement('section');
 overview.className='desktop-overview';
 const panels=[...intro.querySelectorAll(':scope>.panel')];
 panels.forEach(panel=>overview.append(panel));
 peopleControl.insertAdjacentElement('afterend',overview);
 overview.insertAdjacentElement('afterend',finder);
 finder.insertAdjacentElement('afterend',catalog);
 intro.remove();
}else{
 peopleControl.insertAdjacentElement('afterend',finder);
 finder.insertAdjacentElement('afterend',catalog);
}

const openButton=peopleControl.querySelector('#openPlayers');
const closeButton=dialog.querySelector('#closePlayers');
let restoreFocus=null;
function updateHeaderCount(){
 const countText=document.querySelector('#attendanceCount')?.textContent||'0 ausgewählt';
 const n=Number.parseInt(countText,10)||0;
 document.querySelector('#headerPeopleCount').textContent=n+' Person'+(n===1?'':'en')+' ausgewählt';
}
openButton.addEventListener('click',()=>{
 restoreFocus=document.activeElement;
 updateHeaderCount();
 dialog.showModal();
 document.body.classList.add('players-open');
 closeButton.focus();
});
function closeDialog(){
 if(!dialog.open)return;
 dialog.close();
 document.body.classList.remove('players-open');
 restoreFocus?.focus();
}
closeButton.addEventListener('click',closeDialog);
dialog.addEventListener('click',event=>{if(event.target===dialog)closeDialog()});
dialog.addEventListener('cancel',event=>{event.preventDefault();closeDialog()});
dialog.addEventListener('close',()=>document.body.classList.remove('players-open'));

const teamRoot=document.querySelector('#teamPeople');
teamRoot?.addEventListener('change',()=>updateHeaderCount());
document.querySelector('#teamSelectAll')?.addEventListener('click',()=>setTimeout(updateHeaderCount,0));
document.querySelector('#teamClearAll')?.addEventListener('click',()=>setTimeout(updateHeaderCount,0));
document.querySelector('#addPlayerForm')?.addEventListener('submit',()=>setTimeout(updateHeaderCount,0));
teamRoot?.addEventListener('click',()=>setTimeout(updateHeaderCount,0));
updateHeaderCount();
[...catalog.querySelectorAll('.chapter-group')].forEach(group=>group.open=false);
})();

(()=>{
let modelManifest=null;
let activeTemplateCardId='';
let manifestRequest=0;
fetch('assets/models/manifest.json').then(r=>{
 if(!r.ok)throw new Error('Manifest konnte nicht geladen werden');
 return r.json();
}).then(data=>{
 modelManifest=data;
 const active=document.getElementById('playId')?.textContent;
 if(active){
  const card=document.getElementById(active);
  if(card?.dataset.templateSlug)setTemplateForCard(card);
 }
}).catch(()=>{
 modelManifest=null;
 const active=document.getElementById('playId')?.textContent;
 const area=document.getElementById('playTemplate');
 if(area&&!area.hidden){
  const name=document.getElementById('playTemplateName');
  const capacity=document.getElementById('playTemplateCapacity');
  name.textContent='Vorlage derzeit nicht verfügbar';
  capacity.textContent='Die Modellinformation konnte nicht geladen werden.';
 }
});

function templateArea(){
 let area=document.getElementById('playTemplate');
 if(area)return area;
 const overlay=document.getElementById('playOverlay');
 const teamBox=overlay?.querySelector('.play-team-box');
 area=document.createElement('section');
 area.id='playTemplate';
 area.className='play-template';
 area.hidden=true;
 area.innerHTML='<div class="play-template-head"><div><b>MODELLVORLAGE</b><strong id="playTemplateName"></strong></div><button type="button" id="playTemplateToggle">Vorlage zeigen</button></div><div class="play-template-images"></div><p class="play-template-capacity" id="playTemplateCapacity"></p>';
 if(teamBox?.nextSibling)teamBox.parentNode.insertBefore(area,teamBox.nextSibling);
 else teamBox?.parentNode.append(area);
 return area;
}

function modelCapacity(model){
 const cap=model?.capacity?.maxCopiesPooledByBoxCount;
 if(!cap)return '';
 return `Digital geprüft · ${model.pieceCount} Teile · identische Kopien aus 1/2/3 Boxen: ${cap['1']}/${cap['2']}/${cap['3']}`;
}

function pairCapacity(pair){
 const cap=pair?.capacityForOneOfEach?.maxCopiesPooledByBoxCount;
 if(!cap)return '';
 return `Vergleichspaar · ein Modell von jeder Variante aus 1/2/3 Boxen: ${cap['1']}/${cap['2']}/${cap['3']}`;
}

function clearTemplateArea(){
 activeTemplateCardId='';
 const area=document.getElementById('playTemplate');
 if(!area)return;
 area.hidden=true;
 area.querySelector('.play-template-images')?.replaceChildren();
 const name=document.getElementById('playTemplateName');
 const capacity=document.getElementById('playTemplateCapacity');
 const toggle=document.getElementById('playTemplateToggle');
 if(name)name.textContent='';
 if(capacity)capacity.textContent='';
 if(toggle){toggle.textContent='Vorlage zeigen';toggle.setAttribute('aria-pressed','false')}
}

function ensureTemplateImage(id,alt,src){
 const container=document.querySelector('.play-template-images');
 let img=document.getElementById(id);
 if(!img){
  img=document.createElement('img');
  img.id=id;
  img.loading='lazy';
  container.append(img);
 }
 img.alt=alt||'';
 img.src=src;
 img.hidden=true;
 return img;
}

function renderTemplateImages(model,pair,visibility){
 const container=document.querySelector('.play-template-images');
 container.replaceChildren();
 const list=pair?.modelSlugs?.length===2
  ? pair.modelSlugs.map(slug=>modelManifest.models.find(m=>m.slug===slug)).filter(Boolean)
  : [model];
 const show=visibility==='visible';
 for(let i=0;i<list.length;i++){
  const item=list[i];
  const img=document.createElement('img');
  img.id=i===0?'playTemplateImageA':'playTemplateImageB';
  img.loading='lazy';
  img.alt=show?item.alt:'';
  if(show)img.src='assets/models/'+item.image;
  else img.removeAttribute('src');
  img.hidden=!show;
  container.append(img);
 }
}

function setTemplateForCard(card){
 if(!card)return clearTemplateArea();
 const slug=card.dataset.templateSlug||'';
 activeTemplateCardId=card.id;
 if(!slug)return clearTemplateArea();
 const area=templateArea();
 if(!area)return;
 area.hidden=false;
 const toggle=document.getElementById('playTemplateToggle');
 const name=document.getElementById('playTemplateName');
 const capacity=document.getElementById('playTemplateCapacity');
 const pairId=card.dataset.templatePair||'';
 const pair=pairId?modelManifest?.comparisonPairs?.find(p=>p.id===pairId):null;
 if(!modelManifest){
  name.textContent='Vorlage wird geladen';
  capacity.textContent='';
  document.querySelector('.play-template-images')?.replaceChildren();
  toggle.disabled=true;
  toggle.textContent='Vorlage laden';
  toggle.setAttribute('aria-pressed','false');
  return;
 }
 toggle.disabled=false;
 const model=modelManifest.models.find(m=>m.slug===slug);
 if(!model){
  name.textContent='Vorlage nicht verfügbar';
  capacity.textContent='Die Modellinformation konnte nicht gefunden werden.';
  document.querySelector('.play-template-images')?.replaceChildren();
  toggle.disabled=true;
  toggle.textContent='Vorlage nicht verfügbar';
  toggle.setAttribute('aria-pressed','false');
  return;
 }
 const visibility=card.dataset.templateVisibility==='hidden'?'hidden':'visible';
 if(visibility==='hidden'){
  name.textContent='Verdeckte Vorlage';
  capacity.textContent='';
  renderTemplateImages(model,pair,'hidden');
  toggle.textContent='Vorlage zeigen';
  toggle.setAttribute('aria-pressed','false');
  toggle.disabled=false;
 }else{
  name.textContent=model.name;
  capacity.textContent=pair?pairCapacity(pair):modelCapacity(model);
  renderTemplateImages(model,pair,'visible');
  toggle.textContent='Vorlage ausblenden';
  toggle.setAttribute('aria-pressed','true');
  toggle.disabled=false;
 }
 toggle.onclick=null;
 toggle.onclick=()=>{
  if(activeTemplateCardId!==card.id)return;
  const areaImages=document.querySelectorAll('.play-template-images img');
  const currentlyShown=[...areaImages].some(img=>!img.hidden&&img.src);
  if(visibility==='hidden'){
   renderTemplateImages(model,pair,currentlyShown?'hidden':'visible');
   toggle.textContent=currentlyShown?'Vorlage zeigen':'Vorlage ausblenden';
   toggle.setAttribute('aria-pressed',currentlyShown?'false':'true');
  }else{
   renderTemplateImages(model,pair,currentlyShown?'hidden':'visible');
   toggle.textContent=currentlyShown?'Vorlage zeigen':'Vorlage ausblenden';
   toggle.setAttribute('aria-pressed',currentlyShown?'false':'true');
  }
 };
}

document.querySelectorAll('[data-play]').forEach(button=>{
 button.addEventListener('click',()=>{
  const id=button.dataset.play;
  const card=document.getElementById(id);
  setTemplateForCard(card);
 });
});
const closeButton=document.getElementById('playClose');
closeButton?.addEventListener('click',clearTemplateArea);
document.addEventListener('keydown',event=>{
 if(event.key==='Escape')clearTemplateArea();
});
document.getElementById('playPrev')?.addEventListener('click',()=>{
 const id=document.getElementById('playId')?.textContent;
 setTemplateForCard(document.getElementById(id));
});
document.getElementById('playNext')?.addEventListener('click',()=>{
 const id=document.getElementById('playId')?.textContent;
 setTemplateForCard(document.getElementById(id));
});
})();

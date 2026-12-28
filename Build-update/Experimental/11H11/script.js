const embeddedAssets={"Assets/clock.svg":"Assets/clock.svg","Assets/feedback.svg":"Assets/feedback.svg","Assets/get-started.svg":"Assets/get-started.svg","Assets/little-search.svg":"Assets/little-search.svg","Assets/news.svg":"Assets/news.svg","Assets/plus.svg":"Assets/plus.svg","Assets/power.svg":"Assets/power.svg","Assets/search-result-open.svg":"Assets/search-result-open.svg","Assets/search.svg":"Assets/search.svg","Assets/settings-outline.svg":"Assets/settings-outline.svg","Assets/settings.svg":"Assets/settings.svg","Assets/start.svg":"Assets/start.svg","Assets/sun.svg":"Assets/sun.svg","Assets/task-view.svg":"Assets/task-view.svg","Assets/tiny-widget-button.svg":"Assets/tiny-widget-button.svg","Assets/wallpaper.webp":"Assets/wallpaper.webp","Assets/weather.svg":"Assets/weather.svg","Assets/windows-gradient.svg":"Assets/windows-gradient.svg"};
'use strict';
(() => {
 const $=id=>document.getElementById(id), root=document.documentElement;
 const apps=[['news','News'],['clock','Clock'],['get-started','Get Started'],['settings','Settings'],['feedback','Feedback'],['weather','Weather']];
 const STORAGE='ww11.261165.desktop', DB='ww11.261165.wallpapers';
 const defaults={main:90,secondary:85,wallpaper:'default',glassColor:'#ffffff'};
 let prefs={...defaults}; try{prefs={...defaults,...JSON.parse(localStorage.getItem(STORAGE)||'{}')}}catch{}
 function save(){try{localStorage.setItem(STORAGE,JSON.stringify(prefs))}catch{}}
 function normalize(v,fallback){const n=Number(v);return Number.isFinite(n)?Math.max(0,Math.min(100,n)):fallback;}
 prefs.main=normalize(prefs.main,90);prefs.secondary=normalize(prefs.secondary,85);
 function makeApp(a,kind='app-button') {const [key,label,ext='svg']=a,b=document.createElement('button');b.type='button';b.className=kind;b.dataset.app=key;b.title=label;b.setAttribute('aria-label',label);b.setAttribute('aria-disabled','true');const im=document.createElement('img');im.alt='';im.src=embeddedAssets[`Assets/${key}.${ext}`];b.append(im);if(kind==='search-result'){const s=document.createElement('span');s.textContent=label;b.append(s)}return b;}
 apps.forEach(a=>$('dock').append(makeApp(a,'task-icon')));
 function refApp(a,kind='ref-app',label=true){const b=makeApp(a,kind);if(label){const t=document.createElement('span');t.textContent=a[1];b.append(t)}return b;}
 let folderPrefs=[{name:'Essential apps',keys:[]},{name:'Most used',keys:[]}];
 try{const saved=JSON.parse(localStorage.getItem('ww11.ref.folders')||'null');if(Array.isArray(saved)&&saved.length===2&&saved.every(f=>typeof f.name==='string'&&Array.isArray(f.keys)))folderPrefs=saved;}catch{}
 function drawApps(){const host=$('app-groups');host.replaceChildren(...apps.map(a=>refApp(a)));$('ref-all-apps').replaceChildren(...apps.map(a=>refApp(a)));drawFolders();}
 function drawFolders(){for(const id of ['ref-home-folders','ref-all-folders','ref-search-folders']){const target=$(id);target.replaceChildren();folderPrefs.forEach((folder,index)=>{const card=document.createElement('section');card.className='ref-folder';const head=document.createElement('div');head.className='ref-folder-head';const title=document.createElement('h3');title.textContent=folder.name;const edit=document.createElement('button');edit.className='ref-folder-edit';edit.type='button';edit.title='Edit '+folder.name;edit.setAttribute('aria-label',edit.title);edit.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="ww-custom-glyph" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="m5 15.4 9.9-9.9a2 2 0 0 1 2.8 0l.8.8a2 2 0 0 1 0 2.8l-9.9 9.9-4.4.8z"/><path d="m13.5 7 3.5 3.5"/><path d="m5 15.4-.8 4.4 4.4-.8z" class="ww-nav-accent" fill="#1688ef" stroke="none"/></svg>';head.append(title,edit);const grid=document.createElement('div');grid.className='ref-folder-grid';folder.keys.filter(k=>apps.some(a=>a[0]===k)).slice(0,6).forEach(k=>grid.append(refApp(apps.find(a=>a[0]===k),'ref-folder-app',false)));card.append(head,grid);target.append(card);edit.onclick=()=>{if(card.querySelector('form')){drawFolders();return;}grid.hidden=true;grid.style.display='none';card.classList.add('ref-folder-editing');const form=document.createElement('form');form.className='ref-folder-form';form.id=id+'-editor-'+index;const name=document.createElement('input');name.type='text';name.className='ref-folder-name';name.value=folder.name;name.maxLength=28;name.required=true;name.setAttribute('aria-label','Folder name');name.setAttribute('form',form.id);title.hidden=true;head.insertBefore(name,edit);edit.title='Cancel editing';edit.setAttribute('aria-label',edit.title);edit.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="m7 7 10 10M17 7 7 17"/></svg>';const choices=document.createElement('div');choices.className='ref-folder-choices';for(const a of apps){const label=document.createElement('label');label.className='ref-folder-choice';label.title=a[1];const check=document.createElement('input');check.type='checkbox';check.value=a[0];check.checked=folder.keys.includes(a[0]);check.setAttribute('aria-label',a[1]);const img=document.createElement('img');img.src=embeddedAssets['Assets/'+a[0]+'.svg'];img.alt='';const tick=document.createElement('span');tick.className='ref-folder-tick';tick.setAttribute('aria-hidden','true');tick.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m4 8 2.5 2.5L12 5"/></svg>';label.append(check,img,tick);choices.append(label);}form.append(choices);const save=document.createElement('button');save.type='submit';save.className='ref-folder-save';save.textContent='Save';form.append(save);card.append(form);name.focus({preventScroll:true});form.onsubmit=e=>{e.preventDefault();folderPrefs[index]={name:name.value.trim()||folder.name,keys:[...form.querySelectorAll('input:checked')].map(c=>c.value)};try{localStorage.setItem('ww11.ref.folders',JSON.stringify(folderPrefs));}catch{}drawFolders();};};});}}
 drawApps();
 let refPage='home';function selectRefPage(page){refPage=page;for(const el of document.querySelectorAll('[data-ref-page]'))el.hidden=el.dataset.refPage!==page;for(const b of document.querySelectorAll('.ref-nav[data-page]'))b.setAttribute('aria-pressed',String(b.dataset.page===page));}
 for(const b of document.querySelectorAll('.ref-nav[data-page]'))b.addEventListener('click',()=>{$('app-search').value='';drawStartSearch();selectRefPage(b.dataset.page);});
 let showSeconds=false;function updateRef(){const now=new Date();$('ref-time').textContent=now.toLocaleTimeString([],{hour:'numeric',minute:'2-digit',...(showSeconds?{second:'2-digit'}:{})});$('ref-date').textContent=now.toLocaleDateString([],{weekday:'long',month:'short',day:'numeric'});const color=getComputedStyle(root).getPropertyValue('--selected-glass').trim()||'#ffffff';$('ref-glass-swatch').style.background=color;$('ref-glass-value').textContent=color.toUpperCase();}
 updateRef();setInterval(updateRef,1000);
 $('ref-clock-art').src=embeddedAssets['Assets/clock.svg'];$('ref-seconds').onclick=()=>{showSeconds=!showSeconds;$('ref-seconds').setAttribute('aria-pressed',String(showSeconds));$('ref-seconds').querySelector('span').textContent=showSeconds?'Hide seconds':'Show seconds';updateRef();};$('ref-glass-action').onclick=()=>{const r=$('start-menu').getBoundingClientRect();openContext(r.left,r.top+50);showContextSubmenu('glass');};
 const keywords={news:'headlines articles',clock:'time date timer stopwatch','get-started':'help welcome guide',settings:'preferences personalization',feedback:'suggestions report',weather:'forecast temperature'};
 function matchingApps(query){const q=query.trim().toLocaleLowerCase();return apps.filter(([key,name])=>q.split(/\s+/).every(word=>(name+' '+keywords[key]).toLocaleLowerCase().includes(word)));}
 // Shared result affordances. Apps do not launch until their implementations exist.
 function makeSearchEntry(a,kind,scope){
  const [key,label]=a, entry=document.createElement('div');entry.className='search-entry';entry.setAttribute('role','listitem');
  const line=document.createElement('div');line.className='search-entry-line';
  const row=makeApp(a,kind);row.classList.add('search-primary');
  if(scope==='start')row.classList.add('start-search-result');
  else {const copy=document.createElement('span');copy.className='flyout-search-copy';const title=document.createElement('span');title.textContent=label;const meta=document.createElement('small');meta.textContent='App';copy.append(title,meta);row.append(copy);}
  const actions=document.createElement('span');actions.className='search-entry-actions';
  const widget=document.createElement('button');widget.type='button';widget.className='search-widget-button';widget.title='Expand';widget.setAttribute('aria-label',`Expand ${label}`);widget.setAttribute('aria-expanded','false');
  const body=document.createElement('div');body.className='search-widget-space';body.id=`${scope}-widget-${key}`;body.setAttribute('aria-hidden','true');widget.setAttribute('aria-controls',body.id);
  const im=document.createElement('span');im.className='search-widget-glyph';im.setAttribute('aria-hidden','true');const widgetMask='url("'+'Assets/tiny-widget-button.svg'+'")';im.style.maskImage=widgetMask;im.style.webkitMaskImage=widgetMask;widget.append(im);
  const open=document.createElement('span');open.className='search-result-hover-icon';open.setAttribute('aria-hidden','true');open.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="M13 4h6.5v6.5M19.4 4.2l-9.3 9.3"/><path d="M18.5 14v4.3a2 2 0 0 1-2 2H5.7a2 2 0 0 1-2-2V7.5a2 2 0 0 1 2-2H10"/></svg>`;
  widget.addEventListener('click',()=>{const expanded=widget.getAttribute('aria-expanded')!=='true';widget.setAttribute('aria-expanded',String(expanded));widget.setAttribute('aria-label',`${expanded?'Collapse':'Expand'} ${label}`);widget.title=expanded?'Collapse':'Expand';entry.classList.toggle('widget-expanded',expanded);});
  actions.append(widget,open);line.append(row,actions);entry.append(line,body);return entry;
 }
 function drawStartSearch(){
  const query=$('app-search').value, active=!!query.trim(), slot=$('start-results-slot'), host=$('start-search-results');
  const split=$('start-split'),wasActive=split.classList.contains('has-query');split.classList.toggle('has-query',active);if(active&&!wasActive&&!reducedMotion()){split.classList.add('motion-query');setTimeout(()=>split.classList.remove('motion-query'),445);}else if(!active)split.classList.remove('motion-query');slot.inert=!active;slot.setAttribute('aria-hidden',String(!active));
  host.replaceChildren();const matches=active?apps.filter(([,name])=>name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())):[];
  for(const a of matches)host.append(makeSearchEntry(a,'search-result','start'));
  $('start-search-empty').hidden=!active||!!matches.length;
 }
 $('app-search').addEventListener('input',drawStartSearch);
 $('app-search').addEventListener('keydown',e=>{if(e.key==='ArrowDown'&&$('app-search').value.trim()){const row=$('start-search-results').querySelector('button');if(row){e.preventDefault();row.focus();}}});
 $('start-search-results').addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp'].includes(e.key))return;const rows=[...$('start-search-results').querySelectorAll('.search-primary')],i=rows.indexOf(document.activeElement);if(i<0)return;e.preventDefault();const next=i+(e.key==='ArrowDown'?1:-1);if(next<0||next>=rows.length)$('app-search').focus();else rows[next].focus();});
 // Release-style motion lifecycle: keep exiting surfaces visible only for their exit transition.
 const motionTimers=new WeakMap();
 const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 function stopMotion(el){clearTimeout(motionTimers.get(el));el.classList.remove('motion-opening','motion-initial','motion-closing','search-opening');}
 function isOpen(el){return !el.hidden&&!el.classList.contains('motion-closing');}
 function showMotion(el,duration=430,transition=false){
  stopMotion(el);el.inert=false;el.hidden=false;
  if(reducedMotion())return;
  if(transition){el.classList.add('motion-initial');void el.offsetWidth;el.classList.remove('motion-initial');}
  el.classList.add('motion-opening');motionTimers.set(el,setTimeout(()=>el.classList.remove('motion-opening'),duration));
 }
 function hideMotion(el,duration=0,onDone){
  if(!isOpen(el))return;stopMotion(el);el.inert=true;
  const done=()=>{el.hidden=true;el.classList.remove('motion-closing');onDone?.();};
  if(!duration||reducedMotion()){done();return;}
  el.classList.add('motion-closing');motionTimers.set(el,setTimeout(done,duration));
 }
 function closePower(){hideMotion($('power-menu'));$('power-button').setAttribute('aria-expanded','false')}
 function closeStart(){ if(!isOpen($('start-menu')))return;$('start-button').setAttribute('aria-expanded','false');closePower();hideMotion($('start-menu'),280,()=>{$('app-search').value='';drawStartSearch();}); }
 function drawSearch(){
  const host=$('flyout-search-results'),filtered=matchingApps($('search-panel-input').value);
  host.replaceChildren();for(const a of filtered)host.append(makeSearchEntry(a,'flyout-search-result','flyout'));
  host.hidden=!filtered.length;$('flyout-search-empty').hidden=!!filtered.length;
 }
 function closeSearch(){if(!isOpen($('search-panel')))return;$('search-button').setAttribute('aria-expanded','false');hideMotion($('search-panel'),190);}
 function openSearch(query=''){closeStart();closeContext();$('search-panel-input').value=query;drawSearch();showMotion($('search-panel'),680);$('search-button').setAttribute('aria-expanded','true');$('search-panel-input').focus({preventScroll:true});}
 $('search-panel-input').addEventListener('input',drawSearch);
 $('search-panel-input').addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){const rows=$('flyout-search-results').querySelectorAll('.search-primary');if(rows.length){e.preventDefault();rows[e.key==='ArrowUp'?rows.length-1:0].focus();}}});
 $('flyout-search-results').addEventListener('keydown',e=>{if(!['ArrowUp','ArrowDown'].includes(e.key))return;const rows=[...$('flyout-search-results').querySelectorAll('.search-primary')];const i=rows.indexOf(document.activeElement);if(i<0)return;e.preventDefault();const next=i+(e.key==='ArrowUp'?-1:1);if(next<0||next>=rows.length)$('search-panel-input').focus();else rows[next].focus();});
 function closeContext(){hideContextSubmenu();hideMotion($('context-menu'));}
 function openStart(focus=false){closeSearch();closeContext();if(!isOpen($('start-menu'))){$('app-search').value='';drawStartSearch();selectRefPage('home');showMotion($('start-menu'),445,true);}$('start-button').setAttribute('aria-expanded','true');if(focus)$('app-search').focus();}
 $('start-button').addEventListener('click',()=> isOpen($('start-menu'))?closeStart():openStart());$('search-button').addEventListener('click',()=> isOpen($('search-panel'))?closeSearch():openSearch());
 $('power-button').addEventListener('click',()=>{const open=!isOpen($('power-menu'));if(open)showMotion($('power-menu'),445);else hideMotion($('power-menu'));$('power-button').setAttribute('aria-expanded',String(open));});$('restart-button').addEventListener('click',()=>location.reload());
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('#search-panel,#search-button'))closeSearch();if(!e.target.closest('#start-menu,#start-button'))closeStart();else if(!e.target.closest('#power-menu,#power-button'))closePower();if(!e.target.closest('#context-menu,.context-submenu')&&e.button!==2)closeContext();});
 document.addEventListener('keydown',e=>{if(isOpen($('start-menu'))&&$('power-menu').hidden&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.isComposing&&e.key.length===1&&e.key!==' '&&!e.target.closest('input,textarea,[contenteditable=true]')){e.preventDefault();$('app-search').focus();$('app-search').value+=e.key;drawStartSearch();return;}if(e.key==='Escape'){if(!$('power-menu').hidden){closePower();$('power-button').focus();}else if(!$('context-menu').hidden){if(contextActive){hideContextSubmenu(true);}else closeContext();}else if(isOpen($('search-panel'))){closeSearch();$('search-button').focus();}else if(isOpen($('start-menu'))){if($('app-search').value){$('app-search').value='';drawStartSearch();$('app-search').focus();}else{closeStart();$('start-button').focus();}}}if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();}if(e.key==='ContextMenu'||(e.shiftKey&&e.key==='F10')){if(document.activeElement===document.body||document.activeElement===$('desktop')){e.preventDefault();openContext(20,20,true);}}});
 function tick(){const now=new Date();$('time').textContent=now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});$('date').textContent=now.toLocaleDateString('en-US');}tick();setInterval(tick,1000);
 function applyOpacity(){for(const k of ['main','secondary']){const val=prefs[k],input=$(k+'-opacity');root.style.setProperty('--'+k+'-opacity',val/100);input.value=val;input.style.setProperty('--fill',val+'%');$(k+'-value').value=val+'%';}}
 for(const k of ['main','secondary'])$(k+'-opacity').addEventListener('input',e=>{prefs[k]=normalize(e.target.value,defaults[k]);applyOpacity();save()});applyOpacity();

 // The Release glass editor's shared RGB and contrast behavior, rebuilt for this desktop.
 function validGlass(v){const s=String(v??'').trim();const hex=s.startsWith('#')?s:'#'+s;return /^#[0-9a-f]{6}$/i.test(hex)?hex.toLowerCase():null;}
 prefs.glassColor=validGlass(prefs.glassColor)||defaults.glassColor;
 // Wallpaper-derived system accent (local pixels only). The glass color remains independent.
 let wallpaperAccent=[65,87,169], accentRequest=0;
 const accentCache=new Map();
 const rgbLuma=rgb=>rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
 const contrastRatio=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
 function accentHex(rgb){return '#'+rgb.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');}
 function syncWallpaperAccent(){
  const glass=[1,3,5].map(i=>parseInt(prefs.glassColor.slice(i,i+2),16)), base=rgbLuma(glass);
  const target=root.dataset.glassDark==='true'?255:0;
  // Keep the sampled hue, only lighten or darken it enough for visibility on glass.
  let rgb=wallpaperAccent.slice();
  if(contrastRatio(rgbLuma(rgb),base)<3){
   let lo=0,hi=1;
   for(let n=0;n<16;n++){const mid=(lo+hi)/2,trial=wallpaperAccent.map(v=>v+(target-v)*mid);if(contrastRatio(rgbLuma(trial),base)>=3)hi=mid;else lo=mid;}
   rgb=wallpaperAccent.map(v=>Math.round(v+(target-v)*hi));
  }
  const accent=accentHex(rgb);
  root.style.setProperty('--wallpaper-accent',accentHex(wallpaperAccent));
  root.style.setProperty('--accent',accent);
 }
 async function sampleWallpaperAccent(url){
  if(accentCache.has(url))return accentCache.get(url);
  const work=(async()=>{
   const img=new Image();img.src=url;await img.decode();
   const canvas=document.createElement('canvas');canvas.width=32;canvas.height=32;
   const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)throw new Error('Canvas unavailable');
   ctx.drawImage(img,0,0,32,32);
   const bytes=ctx.getImageData(0,0,32,32).data,colors=new Map();let sum=[0,0,0],count=0;
   for(let i=0;i<bytes.length;i+=4){
    if(bytes[i+3]<190)continue;
    const rgb=[bytes[i],bytes[i+1],bytes[i+2]],hi=Math.max(...rgb),delta=hi-Math.min(...rgb);
    sum=sum.map((v,j)=>v+rgb[j]);count++;
    if(hi<55||hi>240||delta<35)continue;
    const bucket=rgb.map(v=>Math.min(239,Math.round(v/24)*24)),key=bucket.join(',');
    const weight=1+delta/255;colors.set(key,(colors.get(key)||0)+weight);
   }
   const best=[...colors].sort((a,b)=>b[1]-a[1])[0];
   return best?best[0].split(',').map(Number):count?sum.map(v=>Math.round(v/count)):[65,87,169];
  })();
  accentCache.set(url,work);
  try{return await work;}catch(e){accentCache.delete(url);throw e;}
 }
 async function updateWallpaperAccent(url){
  const request=++accentRequest;
  try{const rgb=await sampleWallpaperAccent(url);if(request!==accentRequest)return;wallpaperAccent=rgb;syncWallpaperAccent();}
  catch{if(request===accentRequest){wallpaperAccent=[65,87,169];syncWallpaperAccent();}}
 }
 function applyGlassColor(){
  const c=prefs.glassColor, rgb=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
  const luminance=rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;}).reduce((s,v,i)=>s+v*[.2126,.7152,.0722][i],0);
  root.style.setProperty('--glass-rgb',rgb.join(' '));
  // Keep the original white appearance, but use one chosen RGB for custom glass.
  root.style.setProperty('--secondary-rgb',c==='#ffffff'?'251 249 247':rgb.join(' '));
  root.dataset.glassDark=String(luminance<.23);
  root.style.setProperty('--selected-glass',c);
  syncWallpaperAccent();
  const picker=$('glass-color-picker'),hex=$('glass-color-hex');picker.value=c;
  if(document.activeElement!==hex)hex.value=c.toUpperCase();
  const buttons=[...document.querySelectorAll('[data-glass-color]')];
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.glassColor===c)));
  picker.parentElement.classList.toggle('is-custom',!buttons.some(b=>b.dataset.glassColor===c));
 }
 function setGlassColor(color){const c=validGlass(color);if(!c)return false;prefs.glassColor=c;applyGlassColor();save();return true;}
 const hexField=$('glass-color-hex');
 document.querySelectorAll('[data-glass-color]').forEach(b=>b.addEventListener('click',()=>{hexField.removeAttribute('aria-invalid');setGlassColor(b.dataset.glassColor);hexField.value=prefs.glassColor.toUpperCase();}));
 $('glass-color-picker').addEventListener('input',e=>{hexField.removeAttribute('aria-invalid');setGlassColor(e.target.value);hexField.value=prefs.glassColor.toUpperCase();});
 hexField.addEventListener('input',()=>{hexField.removeAttribute('aria-invalid');if(validGlass(hexField.value))setGlassColor(hexField.value);});
 function commitHex(){if(!setGlassColor(hexField.value)){hexField.setAttribute('aria-invalid','true');hexField.value=prefs.glassColor.toUpperCase();}else{hexField.removeAttribute('aria-invalid');hexField.value=prefs.glassColor.toUpperCase();}}
 hexField.addEventListener('change',commitHex);
 hexField.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();commitHex();hexField.blur();}});
 applyGlassColor();

 let walls=[{id:'default',name:'Default wallpaper',url:'Assets/wallpaper.webp'}],dbPromise;
 function db(){if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{const request=indexedDB.open(DB,1);request.onupgradeneeded=()=>request.result.createObjectStore('wallpapers',{keyPath:'id'});request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});return dbPromise;}
 async function readWalls(){const d=await db();return new Promise((resolve,reject)=>{const r=d.transaction('wallpapers','readonly').objectStore('wallpapers').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
 async function writeWall(w){const d=await db();return new Promise((resolve,reject)=>{const t=d.transaction('wallpapers','readwrite');t.objectStore('wallpapers').put(w);t.oncomplete=resolve;t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error)})}
 function showError(s){const p=$('wallpaper-error');p.textContent=s;p.hidden=!s;}
 function applyWall(){const w=walls.find(w=>w.id===prefs.wallpaper)||walls[0];$('wallpaper').style.backgroundImage=`url("${w.url}")`;updateWallpaperAccent(w.url);drawWalls();}
 function drawWalls(){const list=$('wallpaper-list');list.replaceChildren();for(const w of walls){const b=document.createElement('button');b.type='button';b.className='wallpaper-tile';b.setAttribute('aria-label',w.name);b.title=w.name;b.setAttribute('aria-pressed',String(w.id===prefs.wallpaper));const im=document.createElement('img');im.className='wallpaper-preview';im.src=w.url;im.alt='';b.append(im);if(w.id===prefs.wallpaper){const check=document.createElement('span');check.className='selection-dot';check.textContent='✓';check.setAttribute('aria-hidden','true');b.append(check)}b.addEventListener('click',()=>{prefs.wallpaper=w.id;applyWall();save()});list.append(b)}const add=document.createElement('button');add.type='button';add.className='wallpaper-tile add';add.title='Add wallpaper';add.setAttribute('aria-label','Add wallpaper');const im=document.createElement('img');im.src='Assets/plus.svg';im.alt='';add.append(im);add.onclick=()=>$('wallpaper-input').click();list.append(add);}
 updateWallpaperAccent(walls[0].url);drawWalls();readWalls().then(items=>{for(const item of items)walls.push({...item,url:URL.createObjectURL(item.blob)});if(!walls.some(w=>w.id===prefs.wallpaper))prefs.wallpaper='default';applyWall()}).catch(()=>{prefs.wallpaper='default';applyWall()});
 $('wallpaper-input').addEventListener('change',async e=>{const file=e.target.files[0];e.target.value='';if(!file)return;showError('');// Wallpaper size is limited only by browser decoding and available storage.
 const url=URL.createObjectURL(file);try{const test=new Image();test.src=url;await test.decode();}catch{URL.revokeObjectURL(url);showError('Could not open this image.');return;}const record={id:globalThis.crypto?.randomUUID?.()||String(Date.now())+'-'+Math.random().toString(36).slice(2),name:file.name,blob:file};try{await writeWall(record)}catch{showError('Wallpaper will not be saved after restarting.');}walls.push({...record,url});prefs.wallpaper=record.id;applyWall();save();placeContext(lastX,lastY);});
 let lastX=0,lastY=0,contextActive=null,contextHoverTimer=0;
 const contextRows=[...document.querySelectorAll('[data-context-target]')];
 function hideContextSubmenu(focus=false){
  clearTimeout(contextHoverTimer);const previous=contextActive;contextActive=null;
  for(const row of contextRows){row.setAttribute('aria-expanded','false');hideMotion($('context-'+row.dataset.contextTarget));}
  if(focus&&previous)contextRows.find(r=>r.dataset.contextTarget===previous)?.focus({preventScroll:true});
 }
 function placeSubmenu(){
  if(!contextActive||$('context-menu').hidden)return;
  const menu=$('context-menu'),sub=$('context-'+contextActive),row=contextRows.find(r=>r.dataset.contextTarget===contextActive);
  const mr=menu.getBoundingClientRect(),rr=row.getBoundingClientRect(),w=sub.offsetWidth,bar=$('taskbar').getBoundingClientRect(),limit=bar.top-10;
  const right=mr.right+3,left=mr.left-w-3;
  const side=right+w<=innerWidth-10?'right':left>=10?'left':'overlay';
  sub.classList.toggle('is-overlay',side==='overlay');
  const x=side==='right'?right:side==='left'?left:Math.max(10,Math.min(mr.left,innerWidth-w-10));
  const y=Math.max(10,Math.min(side==='overlay'?mr.bottom+4:rr.top-5,limit-sub.offsetHeight));
  sub.style.left=x+'px';sub.style.top=y+'px';
 }
 function showContextSubmenu(key,focus=false){
  clearTimeout(contextHoverTimer);if(contextActive!==key){hideContextSubmenu();contextActive=key;const row=contextRows.find(r=>r.dataset.contextTarget===key);row.setAttribute('aria-expanded','true');showMotion($('context-'+key),445);}
  placeSubmenu();if(focus){const sub=$('context-'+key);const first=[...sub.querySelectorAll('button,input:not([type=file])')].find(el=>el.getClientRects().length);first?.focus({preventScroll:true});}
 }
 for(const row of contextRows){
  const key=row.dataset.contextTarget;
  row.addEventListener('pointerenter',e=>{if(e.pointerType==='touch')return;clearTimeout(contextHoverTimer);contextHoverTimer=setTimeout(()=>showContextSubmenu(key),160);});
  row.addEventListener('pointerleave',()=>clearTimeout(contextHoverTimer));
  row.addEventListener('click',()=>showContextSubmenu(key));
  row.addEventListener('keydown',e=>{const i=contextRows.indexOf(row);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const next=contextRows[(i+(e.key==='ArrowDown'?1:-1)+contextRows.length)%contextRows.length];if(contextActive)showContextSubmenu(next.dataset.contextTarget);next.focus({preventScroll:true});}else if(e.key==='ArrowRight'||e.key==='Enter'||e.key===' '){e.preventDefault();showContextSubmenu(key,true);}else if(e.key==='ArrowLeft'&&contextActive){e.preventDefault();hideContextSubmenu(true);}});
 }
 document.querySelectorAll('.context-back').forEach(b=>b.addEventListener('click',()=>hideContextSubmenu(true)));
 function placeContext(x,y){const el=$('context-menu'),bar=$('taskbar').getBoundingClientRect(),limit=bar.top-8;el.style.left=Math.max(10,Math.min(x,innerWidth-el.offsetWidth-10))+'px';el.style.top=Math.max(10,Math.min(y,limit-el.offsetHeight))+'px';placeSubmenu();}
 function openContext(x,y,keyboard=false){closeStart();closeSearch();hideContextSubmenu();lastX=x;lastY=y;showMotion($('context-menu'),220);placeContext(x,y);if(keyboard)contextRows[0]?.focus({preventScroll:true});}
 $('desktop').addEventListener('contextmenu',e=>{e.preventDefault();openContext(e.clientX,e.clientY)});
 document.querySelectorAll('#context-menu,.context-submenu').forEach(el=>el.addEventListener('contextmenu',e=>e.preventDefault()));window.addEventListener('resize',()=>{if(!$('context-menu').hidden)placeContext(lastX,lastY)});
})();

/* Keep a quick click visible long enough to complete the outward animation. */
(() => {
  const button=document.querySelector('#taskbar .task-icon[aria-label="Task View"]');
  if(!button)return;
  let returnTimer;
  const clear=()=>{clearTimeout(returnTimer);button.classList.remove('task-view-clicked');};
  button.addEventListener('pointerdown',clear);
  button.addEventListener('click',()=>{
    clearTimeout(returnTimer);
    button.classList.add('task-view-clicked');
    returnTimer=setTimeout(clear,185);
  });
  window.addEventListener('blur',clear);
})();

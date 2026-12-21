{
'use strict';
const $=i=>document.getElementById(i);
const app=$('app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Bilder ---------- */
const ICON={
 kuh:`<svg viewBox="0 0 200 180" aria-hidden="true"><path d="M52 70 C30 66 14 52 10 28 C24 44 38 50 56 52Z" fill="#fbf3e8" stroke="#e6d6c2" stroke-width="2"/><path d="M148 70 C170 66 186 52 190 28 C176 44 162 50 144 52Z" fill="#fbf3e8" stroke="#e6d6c2" stroke-width="2"/><ellipse cx="34" cy="92" rx="22" ry="13" fill="#a9481a" transform="rotate(-18 34 92)"/><ellipse cx="166" cy="92" rx="22" ry="13" fill="#a9481a" transform="rotate(18 166 92)"/><circle cx="100" cy="92" r="58" fill="#d0662a"/><path d="M50 74 C58 40 82 28 100 30 C122 28 146 42 150 74 C140 62 136 80 128 62 C122 80 112 58 106 76 C100 56 92 80 86 60 C80 80 70 58 66 78 C60 62 56 80 50 74Z" fill="#e88a4c"/><path d="M82 92 q8 7 16 0 M110 92 q8 7 16 0" fill="none" stroke="#2a1a10" stroke-width="3.5" stroke-linecap="round" transform="translate(-6 0)"/><ellipse cx="100" cy="128" rx="40" ry="30" fill="#fbf3e8"/><path d="M82 126 l8 5 M118 126 l-8 5" stroke="#1a1a1a" stroke-width="6" stroke-linecap="round"/></svg>`,
 schnee:`<svg viewBox="0 0 200 180" aria-hidden="true"><circle cx="100" cy="122" r="50" fill="#fbf8f2" stroke="#e3ddd2" stroke-width="2"/><path d="M54 92 q46 16 92 0 l-4 14 q-42 14 -84 0Z" fill="#4aa3d8"/><path d="M128 100 l14 40 l-12 0Z" fill="#4aa3d8"/><circle cx="84" cy="122" r="5" fill="#1a1a1a"/><circle cx="116" cy="122" r="5" fill="#1a1a1a"/><circle cx="100" cy="134" r="8" fill="#e8862a"/><path d="M84 148 q16 10 32 0" fill="none" stroke="#1a1a1a" stroke-width="3.5" stroke-linecap="round"/><path d="M44 80 q56 -22 112 0 l-8 -6 l-52 -56 l-44 54Z" fill="#26262b"/><path d="M44 80 q56 -22 112 0" fill="none" stroke="#fbf8f2" stroke-width="7" stroke-linecap="round"/><path d="M96 18 q-8 -14 8 -14 q16 0 -8 14" fill="none" stroke="#fbf8f2" stroke-width="4"/></svg>`,
 garn:`<svg viewBox="0 0 200 180" aria-hidden="true"><circle cx="92" cy="98" r="62" fill="#e88a4c"/><path d="M38 76 C80 62 128 80 150 118 M32 104 C78 88 126 106 140 146 M54 48 C98 44 140 70 153 100 M58 150 C74 112 108 72 138 52 M90 160 C100 122 126 86 152 74" fill="none" stroke="#b44f1b" stroke-width="5" stroke-linecap="round"/><path d="M148 142 C168 150 172 168 192 168" stroke="#e88a4c" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M162 14 L118 128" stroke="#fbf3e8" stroke-width="8" stroke-linecap="round"/><path d="M162 14 q12 -4 6 12" stroke="#fbf3e8" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`};
const CHK='<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const ABK=[
 '<b>fM</b> = feste Masche. So geht\'s: 1 Haken unter <b>beide Maschenglieder</b> der nächsten Masche stechen · 2 <b>Faden holen</b> und durchziehen: <b>2 Schlingen</b> auf dem Haken · 3 <b>Faden holen</b> und durch <b>beide</b> ziehen.',
 '<b>Zun</b> = Zunahme: <b>2 fM in dieselbe Masche</b>',
 '<b>Abn</b> = Abnahme: <b>2 Maschen zusammen abmaschen</b>',
 '<b>Lm</b> = Luftmasche · <b>MR</b> = Magic Ring, Fadenring',
 '<b>Rd</b> = Runde · <b>R</b> = Reihe',
 '<b>( … ) x 6</b>: die Klammer 6 Mal wiederholen',
 '<b>(18)</b> am Ende: so viele Maschen hast du nach der Runde',
 '<b>2 Stück</b>: das Teil zweimal häkeln. Oben im Teil zwischen <b>Stück 1 / Stück 2</b> wechseln.'];

/* ---------- Speicher ---------- */
const LS='haekelbuch-v1';
const IDOK=/^[a-z0-9_-]{1,40}$/,KOK=/^[a-z0-9_]{1,24}$/;
const blank=()=>({prog:{},notes:{},own:[],lastBackup:0});
const cleanP=x=>{const o={done:{},rounds:{},copy:{},last:null,t:0};if(!x||typeof x!=='object')return o;
 for(const[k,v]of Object.entries(x.done||{}))if(KOK.test(k)&&v===true)o.done[k]=true;
 for(const[k,v]of Object.entries(x.rounds||{}))if(KOK.test(k)&&Number.isInteger(v)&&v>=0&&v<1000)o.rounds[k]=v;
 for(const[k,v]of Object.entries(x.copy||{}))if(KOK.test(k)&&Number.isInteger(v)&&v>=1&&v<10)o.copy[k]=v;
 if(typeof x.last==='string'&&KOK.test(x.last))o.last=x.last;o.t=Number(x.t)||0;return o};
const cleanOwn=m=>{if(!m||typeof m!=='object'||typeof m.id!=='string'||!/^eigen-[a-z0-9]{1,30}$/.test(m.id))return null;
 return{id:m.id,title:String(m.title||'Meine Anleitung').slice(0,120),text:String(m.text||'').slice(0,30000),t:Number(m.t)||0}};
const cleanS=x=>{const o=blank();if(!x||typeof x!=='object')return o;
 if(x.prog&&typeof x.prog==='object')for(const[k,v]of Object.entries(x.prog))if(IDOK.test(k))o.prog[k]=cleanP(v);
 if(x.notes&&typeof x.notes==='object')for(const[k,v]of Object.entries(x.notes))if(IDOK.test(k)&&typeof v==='string')o.notes[k]=v.slice(0,30000);
 if(Array.isArray(x.own))for(const m of x.own){const c=cleanOwn(m);if(c&&!o.own.some(q=>q.id===c.id))o.own.push(c)}
 o.lastBackup=Number(x.lastBackup)||0;return o};
let S=blank(),lsOK=true;
try{S=cleanS(JSON.parse(localStorage.getItem(LS)))}catch(e){lsOK=false}
let askedPersist=false;
function save(){try{localStorage.setItem(LS,JSON.stringify(S));lsOK=true}catch(e){lsOK=false}
 if(!askedPersist&&navigator.storage&&navigator.storage.persist){askedPersist=true;navigator.storage.persist().catch(()=>{})}}

/* Fotos in IndexedDB */
let dbP=null;
function idb(){if(!dbP)dbP=new Promise((res,rej)=>{try{const r=indexedDB.open('haekelbuch',1);
 r.onupgradeneeded=()=>{const s=r.result.createObjectStore('fotos',{keyPath:'id'});s.createIndex('pid','pid')};
 r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});return dbP}
const tx=async(mode,fn)=>{const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('fotos',mode);const st=t.objectStore('fotos');let out;const r=fn(st);if(r)r.onsuccess=()=>out=r.result;t.oncomplete=()=>res(out);t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)})};
const fotoPut=f=>tx('readwrite',s=>s.put(f));
const fotoDel=id=>tx('readwrite',s=>s.delete(id));
const fotoAll=()=>tx('readonly',s=>s.getAll());
const fotoOf=pid=>tx('readonly',s=>s.index('pid').getAll(pid));
const newId=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);

async function shrink(file,max){
 const url=URL.createObjectURL(file);
 try{const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});
  const k=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
  const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*k);c.height=Math.round(img.naturalHeight*k);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  return await new Promise((res,rej)=>c.toBlob(b=>b?res(b):rej(),'image/jpeg',.85))}
 finally{URL.revokeObjectURL(url)}}
let urls=[];
const objURL=b=>{const u=URL.createObjectURL(b);urls.push(u);return u};
const freeURLs=()=>{urls.forEach(u=>URL.revokeObjectURL(u));urls=[]};

/* ---------- Anleitungen ---------- */
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(36)};
function parseOwn(text){
 const parts=[];let cur=null;const seen={};
 const add=(nm,c)=>{cur={id:'t'+hash(nm+parts.length).slice(0,6),nm:esc(nm),col:'',c,note:c>1?'<b>2 Stück</b> häkeln.':'',s:[]};parts.push(cur)};
 for(const raw of String(text).split(/\r?\n/)){
  const line=raw.trim().replace(/\s+/g,' ');if(!line)continue;
  const two=/(\b2\s*(stück|x|mal)\b|\bx\s*2\b|zweimal)/i;
  let hd=null;
  if(/^#/.test(line))hd=line.replace(/^#+\s*/,'');
  else if(/:$/.test(line)&&!/\d/.test(line.replace(two,'')))hd=line.slice(0,-1);
  if(hd!==null){add(hd.trim()||'Teil',two.test(hd)?2:1);continue}
  if(!cur)add('Anleitung',1);
  let r='',t=line,rounds=0,a=0,n=0;
  const m=line.match(/^(Rd|Rde|Runde|Rnd|Round|R|Reihe|Row)\.?\s*(\d{1,3})(?:\s*(?:-|–|bis)\s*(\d{1,3}))?\s*[:.)]?\s*(.*)$/i);
  if(m){const lab=/^(r|reihe|row)$/i.test(m[1])?'R':'Rd';const x=+m[2],y=m[3]?+m[3]:0;
   r=lab+' '+x+(y>x?'–'+y:'');if(y>x){rounds=y-x+1;a=x}t=m[4]||''}
  const q=t.match(/[(\[]\s*(\d{1,3})\s*(?:M|Maschen|fM|sts?|stitches)?\s*[)\]]\s*\.?$/i);
  if(q){n=+q[1];t=t.slice(0,q.index).trim()}
  if(!r)r='Schritt '+(cur.s.length+1);
  const base=hash(cur.nm+'|'+r+'|'+t);seen[base]=(seen[base]||0)+1;
  const id=('s'+base+(seen[base]>1?'x'+seen[base]:'')).slice(0,14);
  cur.s.push({id,r:esc(r),t:esc(t||'–'),n,d:'',rounds,a});
 }
 return parts.filter(p=>p.s.length);
}
const ownToP=o=>({id:o.id,title:esc(o.title),sub:'Selbst eingetippt',icon:'garn',info:[],parts:parseOwn(o.text),own:true,src:o});
function allP(){const b=(window.MUSTER||[]).filter(p=>p&&IDOK.test(p.id)).map(p=>Object.assign({},p,{own:false}));return b.concat(S.own.map(ownToP))}
const getP=id=>allP().find(p=>p.id===id);
const K=(sid,c)=>sid+'_'+c;
function stats(P){const st=S.prog[P.id]||cleanP(null);let tot=0,dn=0;P.parts.forEach(p=>p.s.forEach(s=>{for(let c=1;c<=p.c;c++){tot++;if(st.done[K(s.id,c)])dn++}}));return{tot,dn}}

/* ---------- Routing ---------- */
let leave=null;
function route(){
 if(leave){leave();leave=null}
 freeURLs();
 const h=decodeURIComponent(location.hash.slice(1));
 if(h.startsWith('m-')){const P=getP(h.slice(2));if(P){viewP(P);return}}
 if(h==='neu'){viewEdit(null);return}
 if(h.startsWith('bearbeiten-')){const o=S.own.find(x=>x.id===h.slice(11));if(o){viewEdit(o);return}}
 viewList();
}
const go=h=>{if(location.hash==='#'+h)route();else location.hash=h};
addEventListener('hashchange',()=>{route();scrollTo(0,0)});

/* ---------- Liste ---------- */
let bip=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();bip=e;const b=$('bInst');if(b)b.hidden=false});
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const ago=t=>{if(!t)return'noch nie';const d=Math.floor((Date.now()-t)/864e5);return d<=0?'heute':d===1?'gestern':`vor ${d} Tagen`};

function viewList(){
 document.title='Mein Häkelbuch';
 const Ps=allP();
 app.innerHTML=`<header class="band"><div class="wrap hero"><div><h1>Mein Häkelbuch</h1><p>Deine Anleitungen zum <b>Abhaken</b>, mit <b>Fotos</b> vom fertigen Stück und <b>Notizen</b>.</p></div>${ICON.garn}</div></header>
<main class="wrap">
${lsOK?'':'<p class="hint"><b>Achtung:</b> Dieser Browser lässt gerade nichts speichern (vielleicht ein privates Fenster). Bitte normal öffnen.</p>'}
<div class="cards">${Ps.map(P=>{const{tot,dn}=stats(P);return`<button class="mc${tot&&dn===tot?' fin':''}" data-open="${P.id}"><span class="th" data-th="${P.id}">${ICON[P.icon]||ICON.garn}</span><span><span class="h3">${P.title}</span><span class="sub">${P.sub||''}</span><span class="mbar"><i style="width:${tot?dn/tot*100:0}%"></i></span><span class="pc">${tot&&dn===tot?'Fertig!':dn?`${dn} von ${tot} Schritten`:`${tot} Schritte · noch nicht begonnen`}</span></span></button>`}).join('')}</div>
<button class="big" data-a="neu">+ Neue Anleitung</button>
<section class="panel" id="suche"><h2>Anleitung finden</h2>
<label class="f" for="sQ">Was möchtest du häkeln?</label>
<input type="text" id="sQ" placeholder="z. B. Igel, Schaf, Topflappen" enterkeyhint="search" autocomplete="off">
<div class="chips" id="sChips">${['Igel','Hase','Schaf','Eule','Bär','Topflappen','Mütze','Weihnachtsstern'].map(w=>`<button type="button" data-w="${w}">${w}</button>`).join('')}</div>
<div class="row" id="sLinks" hidden><a class="btn pri sl" id="sWeb" target="_blank" rel="noopener">Kostenlose Anleitungen</a><a class="btn sl" id="sImg" target="_blank" rel="noopener">Bilder ansehen</a><a class="btn sl" id="sVid" target="_blank" rel="noopener">Videos zum Mithäkeln</a></div>
<p class="mut">Die Suche öffnet sich im Browser. Gefällt dir eine Anleitung? Die Seite oder PDF an <b>Isabel</b> schicken, dann kommt sie mit Erklärungen hierher.</p></section>
<section class="panel" id="inst" hidden><h2>Als App auf den Handy-Bildschirm</h2><p id="instTx"></p><button class="btn pri" id="bInst" hidden>Als App installieren</button></section>
<section class="panel"><h2>Sichern</h2>
<p>Alles bleibt <b>nur auf diesem Handy</b>. Eine <b>Sicherung</b> ist eine Datei mit allen Haken, Notizen und Fotos. Bitte ab und zu eine machen und z. B. per E-Mail an dich selbst schicken.</p>
<p class="mut">Letzte Sicherung: <b>${ago(S.lastBackup)}</b></p>
<div class="row"><button class="btn pri" id="bShare" hidden>Sicherung verschicken</button><button class="btn" id="bSave">Sicherung speichern</button><label class="btn fileb">Sicherung laden<input type="file" id="fLoad" accept=".json,application/json"></label></div>
<p class="msg" id="bMsg" aria-live="polite"></p></section>
</main>`;
 /* Vorschaubilder: neuestes Foto vom fertigen Stück */
 fotoAll().then(fs=>{const best={};fs.filter(f=>f.kind==='werk'&&f.blob&&/^image\//.test(f.blob.type)).forEach(f=>{if(!best[f.pid]||f.t>best[f.pid].t)best[f.pid]=f});
  for(const[pid,f]of Object.entries(best)){const el=app.querySelector(`[data-th="${pid}"]`);if(el){const i=new Image();i.alt='';i.src=objURL(f.blob);el.replaceChildren(i)}}}).catch(()=>{});
 if(!standalone()){const tx=$('instTx');
  if(isIOS){tx.innerHTML='In <b>Safari</b> unten auf das <b>Teilen-Symbol</b> tippen (Quadrat mit Pfeil nach oben), dann <b>„Zum Home-Bildschirm“</b>. Dann öffnet sich das Häkelbuch wie eine App, und deine Sachen bleiben sicherer gespeichert.';$('inst').hidden=false}
  else{tx.innerHTML='Dann öffnet sich das Häkelbuch wie eine App, und deine Sachen bleiben sicherer gespeichert. Falls kein Knopf erscheint: im Browser-Menü <b>⋮</b> auf <b>„Zum Startbildschirm hinzufügen“</b> tippen.';$('inst').hidden=false;$('bInst').hidden=!bip}}
 const sq=$('sQ');const setQ=()=>{const q=sq.value.trim();$('sLinks').hidden=!q;if(!q)return;
  $('sWeb').href='https://www.google.de/search?hl=de&q='+encodeURIComponent('Häkelanleitung kostenlos '+q);
  $('sImg').href='https://www.google.de/search?hl=de&udm=2&q='+encodeURIComponent(q+' häkeln');
  $('sVid').href='https://www.youtube.com/results?search_query='+encodeURIComponent(q+' häkeln Anleitung deutsch')};
 sq.addEventListener('input',setQ);
 sq.addEventListener('keydown',e=>{if(e.key==='Enter'&&sq.value.trim()){e.preventDefault();setQ();$('sWeb').click()}});
 $('sChips').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(!b)return;sq.value=b.dataset.w;setQ();$('sLinks').scrollIntoView({block:'nearest',behavior:reduce()?'auto':'smooth'})});
 try{$('bShare').hidden=!(navigator.canShare&&navigator.canShare({files:[new File(['{}'],'t.json',{type:'application/json'})]}))}catch(e){}
}

/* ---------- Sicherung ---------- */
const b64=blob=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]||'');r.onerror=rej;r.readAsDataURL(blob)});
const unb64=(s,type)=>{const bin=atob(s);const a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type})};
const today=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
async function backupFile(){
 let fs=[];try{fs=await fotoAll()}catch(e){}
 const fotos=[];for(const f of fs)if(f.blob)fotos.push({id:f.id,pid:f.pid,kind:f.kind,t:f.t,name:f.name||'',type:f.blob.type,data:await b64(f.blob)});
 const body=JSON.stringify({app:'haekelbuch',v:1,erstellt:new Date().toISOString(),daten:S,fotos});
 return new File([body],`Haekelbuch-Sicherung-${today()}.json`,{type:'application/json'})}
async function restore(file){
 let x;try{x=JSON.parse(await file.text())}catch(e){throw new Error('Das ist keine Häkelbuch-Sicherung.')}
 if(!x||x.app!=='haekelbuch')throw new Error('Das ist keine Häkelbuch-Sicherung.');
 const d=cleanS(x.daten);
 for(const[k,v]of Object.entries(d.prog))if(!S.prog[k]||v.t>(S.prog[k].t||0))S.prog[k]=v;
 for(const[k,v]of Object.entries(d.notes)){const h=S.notes[k]||'';if(!h)S.notes[k]=v;else if(!h.includes(v))S.notes[k]=h+'\n\n'+v}
 let np=0;for(const m of d.own)if(!S.own.some(o=>o.id===m.id)){S.own.push(m);np++}
 save();
 let nf=0;const have=new Set((await fotoAll().catch(()=>[])).map(f=>f.id));
 for(const f of Array.isArray(x.fotos)?x.fotos:[]){
  if(!f||typeof f.id!=='string'||!/^[a-z0-9]{1,40}$/.test(f.id)||have.has(f.id)||!IDOK.test(String(f.pid))||typeof f.data!=='string')continue;
  const type=String(f.type||'');if(!/^image\/(jpeg|png|webp|gif)$|^application\/pdf$/.test(type))continue;
  try{await fotoPut({id:f.id,pid:f.pid,kind:f.kind==='anleitung'?'anleitung':'werk',t:Number(f.t)||Date.now(),name:String(f.name||'').slice(0,100),blob:unb64(f.data,type)});nf++}catch(e){}}
 return{np,nf}}

/* ---------- Neue / eigene Anleitung ---------- */
const EX=`Kopf:
Rd 1: 6 fM in einen Magic Ring (6)
Rd 2: 6 Zun (12)
Rd 3: (1 fM, 1 Zun) x 6 (18)
Rd 4–9: 18 fM (18)
Ohren, 2 Stück:
R 1: 2 Lm, ab der 2. Lm 1 fM (1)`;
function viewEdit(o){
 document.title=o?'Anleitung bearbeiten':'Neue Anleitung';
 app.innerHTML=`<header class="band"><div class="wrap hero"><div><button class="back" data-a="${o?'m-'+o.id:'start'}">← Zurück</button><h1>${o?'Anleitung bearbeiten':'Neue Anleitung'}</h1></div>${ICON.garn}</div></header>
<main class="wrap">
${o?'':`<section class="panel"><h2>Anleitung einbauen lassen</h2><p>Am einfachsten für lange Anleitungen:</p><ol class="how"><li>Die Seiten der Anleitung <b>fotografieren</b> (oder die <b>PDF</b> nehmen).</li><li>An <b>Isabel</b> schicken.</li><li>Sie lässt daraus eine Anleitung <b>mit Erklärungen</b> für jeden Schritt machen. Danach steht sie hier in der Liste.</li></ol></section>`}
<section class="panel"><h2>${o?'Text der Anleitung':'Selbst eintippen'}</h2>
<p>Eine <b>Zeile pro Schritt</b>. Jeder Schritt bekommt einen Haken.</p>
<label class="f" for="eT">Name</label><input type="text" id="eT" maxlength="120" placeholder="z. B. Kleiner Hase" value="${o?esc(o.title):''}">
<label class="f" for="eX">Schritte</label><textarea id="eX" rows="10" placeholder="${esc(EX)}">${o?esc(o.text):''}</textarea>
<details class="box"><summary>So schreibst du die Zeilen</summary><ul>
<li>Eine Zeile mit <b>Doppelpunkt am Ende</b> wird eine Überschrift, z. B. <b>Kopf:</b> oder <b>Ohren, 2 Stück:</b> (dann gibt es Stück 1 / Stück 2).</li>
<li><b>Rd 4–9: …</b> wird ein Schritt mit <b>Rundenzähler</b> für 6 Runden.</li>
<li>Die Zahl in Klammern am Ende, z. B. <b>(18)</b>, ist die <b>Maschenzahl</b> nach dem Schritt.</li>
<li>Haken bleiben erhalten, solange du eine Zeile nicht änderst.</li></ul></details>
<p class="mut" id="ePrev"></p>
<div class="row"><button class="btn pri" id="eSave">Speichern</button>${o?'<button class="btn del" id="eDel">Anleitung löschen</button>':''}</div>
<p class="msg" id="eMsg" aria-live="polite"></p></section>
</main>`;
 const prev=()=>{const ps=parseOwn($('eX').value);const n=ps.reduce((a,p)=>a+p.s.length,0);$('ePrev').textContent=n?`Erkannt: ${ps.length} ${ps.length===1?'Teil':'Teile'}, ${n} ${n===1?'Schritt':'Schritte'}.`:''};
 $('eX').addEventListener('input',prev);prev();
 $('eSave').onclick=()=>{const title=$('eT').value.trim(),text=$('eX').value;
  if(!parseOwn(text).length){$('eMsg').className='msg bad';$('eMsg').textContent='Bitte mindestens einen Schritt eintippen.';return}
  const m={id:o?o.id:newId('eigen-'),title:title||'Meine Anleitung',text,t:Date.now()};
  if(o)S.own=S.own.map(x=>x.id===o.id?m:x);else S.own.push(m);save();go('m-'+m.id)};
 if(o){const b=$('eDel');let armT=0;b.onclick=async()=>{
  if(!b.classList.contains('arm')){b.classList.add('arm');b.textContent='Nochmal tippen: wirklich löschen';armT=setTimeout(()=>{b.classList.remove('arm');b.textContent='Anleitung löschen'},4000);return}
  clearTimeout(armT);S.own=S.own.filter(x=>x.id!==o.id);delete S.prog[o.id];delete S.notes[o.id];save();
  try{for(const f of await fotoOf(o.id))await fotoDel(f.id)}catch(e){}
  go('start')}}
}

/* ---------- Tracker ---------- */
function viewP(P){
 document.title=P.title.replace(/&[^;]+;/g,'')+' · Häkelbuch';
 const PI={},SID={};P.parts.forEach(p=>{PI[p.id]=p;p.s.forEach(s=>{s.p=p.id;SID[s.id]=s})});
 let st=cleanP(S.prog[P.id]);const undo=[];
 const CLR=p=>'Haken löschen'+(p.c>1?' (dieses Stück)':' (dieses Teil)');
 const info=(P.info||[]).map(x=>`<li>${x}</li>`).join('');
 app.innerHTML=`<header class="band"><div class="wrap hero"><div>
<button class="back" data-a="start">← Alle Anleitungen</button>
<h1>${P.title}</h1><p>Jeden Schritt <b>abhaken</b>${P.own?'':', auf einen Schritt <b>tippen</b> für die Erklärung'}.</p>
<div class="bar"><i id="pbar"></i></div><div class="meta"><span id="ptxt"></span></div></div>${ICON[P.icon]||ICON.garn}</div></header>
<section class="now" aria-live="polite"><div class="wrap">
<div class="nl"><span class="tag" id="nPart"></span><span id="nPiece"></span></div>
<div class="nt"><b id="nR"></b> <span id="nX"></span> <span class="cnt" id="nN"></span></div>
<div class="nb"><button class="pri" id="bDone">Erledigt ✓</button><button id="bDet">Erklären</button><button id="bUndo" disabled>Rückgängig</button></div>
</div></section>
<main class="wrap">
<nav class="jump" aria-label="Springen zu"><a href="" data-j="x-schritte">Schritte</a><a href="" data-j="x-werk">Fotos</a><a href="" data-j="x-notiz">Notizen</a><a href="" data-j="x-anl">Anleitung</a></nav>
<details class="box"><summary>Material &amp; Abkürzungen</summary>${info?`<ul>${info}</ul>`:''}<ul>${ABK.map(x=>`<li>${x}</li>`).join('')}</ul></details>
<div id="x-schritte">${P.parts.map(p=>`<section class="part" id="p-${p.id}" data-p="${p.id}">
<button class="ph" aria-expanded="true"><span class="nm">${p.nm}</span><span class="col">${p.col||''}</span><span class="pp"></span><span class="chev">▾</span></button>
<div class="pbody">${p.c>1?`<div class="seg" role="group" aria-label="Welches Stück">${Array.from({length:p.c},(_,i)=>`<button data-c="${i+1}">Stück ${i+1}</button>`).join('')}</div>`:''}
${p.note?`<p class="pnote">${p.note}</p>`:''}
<ol class="steps">${p.s.map(s=>{const has=!!(s.d||s.rounds);return`<li class="st" id="s-${s.id}" data-s="${s.id}">
<button class="tick" aria-label="${s.r} abhaken"><span>${CHK}</span></button>
<button class="sb" aria-expanded="false"><span class="tx"><span class="now-b">Jetzt</span><span class="r">${s.r}:</span> ${s.t}${s.n?` <span class="n">(${s.n})</span>`:''}<span class="pr"></span></span>${has?'<span class="q" aria-hidden="true">?</span>':''}</button>
${has?`<div class="det" hidden>${s.d||''}${s.rounds?`<div class="ctr"><button class="minus" aria-label="Eine Runde zurück">−</button><span><b class="cv">0</b> von ${s.rounds} ${s.edge?'Randrunden':'Runden'} fertig</span><button class="plus">+ Runde fertig</button></div>`:''}</div>`:''}</li>`}).join('')}</ol>
<button class="clr">${CLR(p)}</button></div></section>`).join('')}</div>
<h2 id="x-werk">Mein fertiges Stück</h2>
<section class="panel"><p>Fotos von dem, was du gehäkelt hast.</p><div class="gal" id="gW"></div>
<label class="btn pri fileb">+ Foto hinzufügen<input type="file" id="fW" accept="image/*" multiple></label><p class="msg" id="mW" aria-live="polite"></p></section>
<h2 id="x-notiz">Notizen</h2>
<section class="panel"><label class="mut" for="nTx">Garn, Nadel, was du geändert hast, für wen es war …</label><textarea id="nTx" rows="6"></textarea><p class="mut" id="nSv" aria-live="polite"></p></section>
<h2 id="x-anl">Original-Anleitung</h2>
<section class="panel"><p>Fotos der Seiten oder die PDF, zum Nachschauen.</p><div class="gal" id="gA"></div>
<label class="btn fileb">+ Seite oder PDF hinzufügen<input type="file" id="fA" accept="image/*,application/pdf" multiple></label><p class="msg" id="mA" aria-live="polite"></p></section>
<section class="panel"><div class="row">${P.own?`<button class="btn" data-a="bearbeiten-${P.id}">Anleitung bearbeiten</button>`:''}<button class="btn del" id="bReset">Alle Haken löschen</button></div></section>
</main>`;

 const viewC=pid=>PI[pid].c>1?(st.copy[pid]||1):1;
 function findCur(){const order=[];const lp=st.last&&PI[st.last]?st.last:null;
  if(lp){const v=viewC(lp);order.push([lp,v]);for(let c=1;c<=PI[lp].c;c++)if(c!==v)order.push([lp,c])}
  P.parts.forEach(p=>{for(let c=1;c<=p.c;c++)order.push([p.id,c])});
  for(const[pid,c]of order)for(const s of PI[pid].s)if(!st.done[K(s.id,c)])return{s,c,pid};return null}
 let cur=null;
 function update(){
  cur=findCur();
  if(cur&&PI[cur.pid].c>1&&viewC(cur.pid)!==cur.c&&st.last!==cur.pid)st.copy[cur.pid]=cur.c;
  let tot=0,dn=0;
  P.parts.forEach(p=>{const sec=$('p-'+p.id),v=viewC(p.id);let pd=0;
   p.s.forEach(s=>{for(let c=1;c<=p.c;c++){tot++;if(st.done[K(s.id,c)]){dn++;pd++}}
    const li=$('s-'+s.id),k=K(s.id,v),d=!!st.done[k];
    li.classList.toggle('done',d);li.querySelector('.tick').setAttribute('aria-pressed',d);
    li.classList.toggle('cur',!!cur&&cur.s===s&&cur.c===v);
    if(s.rounds){const n=st.rounds[k]||0;li.querySelector('.cv').textContent=n;li.querySelector('.pr').textContent=!d&&n>0?`${n}/${s.rounds}`:''}});
   const all=p.s.length*p.c;sec.querySelector('.pp').textContent=`${pd}/${all}`;sec.classList.toggle('fin',pd===all);
   sec.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.c===v))});
  $('pbar').style.width=(tot?dn/tot*100:0)+'%';$('ptxt').textContent=`${dn} von ${tot} Schritten erledigt`;
  $('bUndo').disabled=!undo.length;
  if(!cur){$('nPart').textContent='Fertig';$('nPiece').textContent='';$('nR').textContent='';$('nX').innerHTML=`<span class="fin-msg">${P.title} ist fertig! Zeit für ein Foto.</span>`;$('nN').textContent='';$('bDone').disabled=true;$('bDet').disabled=true;return}
  const p=PI[cur.pid],s=cur.s;
  $('nPart').innerHTML=p.nm;$('nPiece').textContent=p.c>1?`Stück ${cur.c} von ${p.c}`:'';
  $('nR').innerHTML=s.r+':';$('nX').innerHTML=s.t;$('nN').textContent=s.n?`(${s.n})`:'';
  $('bDone').disabled=false;$('bDet').disabled=!(s.d||s.rounds);
  if(s.rounds){const n=st.rounds[K(s.id,cur.c)]||0;$('bDone').textContent=s.edge?`Randrunde ${n+1} von ${s.rounds} fertig`:`Rd ${s.a+n} fertig ✓`}
  else $('bDone').textContent='Erledigt ✓'}
 const commit=()=>{st.t=Date.now();S.prog[P.id]=st;save();update()};
 const snap=()=>{undo.push(JSON.stringify(st));if(undo.length>30)undo.shift()};
 const setDone=(s,c,v)=>{const k=K(s.id,c);if(v){st.done[k]=true;if(s.rounds)st.rounds[k]=s.rounds}else{delete st.done[k];if(s.rounds&&(st.rounds[k]||0)>=s.rounds)st.rounds[k]=s.rounds-1}};
 const roundStep=(s,c,d)=>{const k=K(s.id,c);const n=Math.max(0,Math.min(s.rounds,(st.rounds[k]||0)+d));st.rounds[k]=n;if(n>=s.rounds)st.done[k]=true;else delete st.done[k]};
 const openDet=(li,v)=>{const d=li.querySelector('.det');if(!d)return;const o=v??d.hidden;d.hidden=!o;li.querySelector('.sb').setAttribute('aria-expanded',o);li.classList.toggle('open',o)};
 const scrollTo2=el=>el.scrollIntoView({behavior:reduce()?'auto':'smooth',block:'start'});

 $('x-schritte').addEventListener('click',e=>{
  const sec=e.target.closest('.part');if(!sec)return;const pid=sec.dataset.p,p=PI[pid];
  if(e.target.closest('.ph')){const c=sec.classList.toggle('closed');e.target.closest('.ph').setAttribute('aria-expanded',!c);return}
  const sb=e.target.closest('.seg button');if(sb){st.copy[pid]=+sb.dataset.c;st.last=pid;commit();return}
  const clr=e.target.closest('.clr');
  if(clr){if(!clr.classList.contains('arm')){clr.classList.add('arm');clr.textContent='Nochmal tippen zum Löschen';setTimeout(()=>{clr.classList.remove('arm');clr.textContent=CLR(p)},4000);return}
   snap();const v=viewC(pid);p.s.forEach(s=>{delete st.done[K(s.id,v)];delete st.rounds[K(s.id,v)]});clr.classList.remove('arm');clr.textContent=CLR(p);commit();return}
  const li=e.target.closest('.st');if(!li)return;const s=SID[li.dataset.s],v=viewC(pid);
  if(e.target.closest('.tick')){snap();setDone(s,v,!st.done[K(s.id,v)]);st.last=pid;commit();return}
  if(e.target.closest('.plus')){snap();roundStep(s,v,1);st.last=pid;commit();return}
  if(e.target.closest('.minus')){snap();roundStep(s,v,-1);st.last=pid;commit();return}
  if(e.target.closest('.sb'))openDet(li)});
 $('bDone').onclick=()=>{if(!cur)return;const{s,c,pid}=cur;snap();st.copy[pid]=c;st.last=pid;if(s.rounds&&!st.done[K(s.id,c)])roundStep(s,c,1);else setDone(s,c,true);commit()};
 $('bDet').onclick=()=>{if(!cur)return;const{s,c,pid}=cur;st.copy[pid]=c;update();$('p-'+pid).classList.remove('closed');const li=$('s-'+s.id);openDet(li,true);scrollTo2(li)};
 $('bUndo').onclick=()=>{const x=undo.pop();if(!x)return;st=cleanP(JSON.parse(x));commit()};
 const rb=$('bReset');rb.onclick=()=>{if(!rb.classList.contains('arm')){rb.classList.add('arm');rb.textContent='Nochmal tippen: alle Haken löschen';setTimeout(()=>{rb.classList.remove('arm');rb.textContent='Alle Haken löschen'},4000);return}
  snap();st=cleanP(null);rb.classList.remove('arm');rb.textContent='Alle Haken löschen';commit()};
 app.querySelector('.jump').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();scrollTo2($(a.dataset.j))});

 /* Notizen */
 const nt=$('nTx');nt.value=S.notes[P.id]||'';let nT=0;
 const saveNote=()=>{clearTimeout(nT);const v=nt.value;if(v)S.notes[P.id]=v;else delete S.notes[P.id];save();$('nSv').textContent=lsOK?'Gespeichert':'Konnte nicht gespeichert werden'};
 nt.addEventListener('input',()=>{$('nSv').textContent='';clearTimeout(nT);nT=setTimeout(saveNote,600)});
 nt.addEventListener('blur',saveNote);
 leave=()=>{if(nT){clearTimeout(nT);const v=nt.value;if(v!==(S.notes[P.id]||'')){if(v)S.notes[P.id]=v;else delete S.notes[P.id];save()}}};

 /* Fotos */
 async function gal(){let fs=[];try{fs=await fotoOf(P.id)}catch(e){$('mW').className='msg bad';$('mW').textContent='Fotos können in diesem Browser nicht gespeichert werden.';return}
  fs.sort((a,b)=>a.t-b.t);
  for(const[k,g]of[['werk','gW'],['anleitung','gA']]){const el=$(g);el.replaceChildren();
   fs.filter(f=>f.kind===k&&f.blob).forEach((f,i)=>{const b=document.createElement('button');
    if(/^image\//.test(f.blob.type)){const im=new Image();im.alt=k==='werk'?`Foto ${i+1}`:`Seite ${i+1}`;im.loading='lazy';im.src=objURL(f.blob);b.append(im)}
    else{b.className='pdf';b.textContent='PDF'+(f.name?': '+f.name:'')}
    b.onclick=()=>viewer(f);el.append(b)})}}
 async function addFiles(files,kind,msg){const m=$(msg);m.className='msg';m.textContent='Wird gespeichert …';let n=0,bad=0;
  for(const file of files){try{let blob,name='';
    if(file.type==='application/pdf'){if(file.size>30e6){bad++;continue}blob=file;name=file.name.slice(0,100)}
    else{blob=await shrink(file,kind==='werk'?1600:2200)}
    await fotoPut({id:newId('f'),pid:P.id,kind,t:Date.now()+n,blob,name});n++}catch(e){bad++}}
  m.className=bad?'msg bad':'msg';m.textContent=(n?`${n} ${n===1?'Datei':'Dateien'} gespeichert.`:'')+(bad?` ${bad} ging nicht (kein Foto oder zu groß).`:'');
  save();gal()}
 $('fW').onchange=e=>{const f=[...e.target.files];e.target.value='';if(f.length)addFiles(f,'werk','mW')};
 $('fA').onchange=e=>{const f=[...e.target.files];e.target.value='';if(f.length)addFiles(f,'anleitung','mA')};
 function viewer(f){const v=document.createElement('div');v.className='view';v.setAttribute('role','dialog');v.setAttribute('aria-label','Foto');
  const isImg=/^image\//.test(f.blob.type),u=objURL(f.blob);
  v.innerHTML=`<div class="pic"></div><div class="vb">${isImg?'<button class="btn" data-v="zoom">Größer</button>':'<a class="btn" target="_blank" rel="noopener" style="display:grid;place-items:center;text-decoration:none">PDF öffnen</a>'}<button class="btn" data-v="del">Löschen</button><button class="btn" data-v="x">Schließen</button></div>`;
  if(isImg){const im=new Image();im.alt='';im.src=u;v.querySelector('.pic').append(im)}else{v.querySelector('a').href=u;const p=document.createElement('p');p.style.color='#fff';p.textContent=f.name||'PDF';v.querySelector('.pic').append(p)}
  const close=()=>{v.remove();removeEventListener('keydown',key);document.body.style.overflow=''};
  const key=e=>{if(e.key==='Escape')close()};addEventListener('keydown',key);
  v.addEventListener('click',async e=>{const b=e.target.closest('[data-v]');if(!b)return;
   if(b.dataset.v==='x')close();
   else if(b.dataset.v==='zoom'){const z=v.classList.toggle('zoom');b.textContent=z?'Kleiner':'Größer'}
   else if(b.dataset.v==='del'){if(!b.classList.contains('arm')){b.classList.add('arm');b.textContent='Nochmal tippen zum Löschen';return}
    try{await fotoDel(f.id)}catch(e){}close();gal()}});
  document.body.style.overflow='hidden';document.body.append(v);v.querySelector('[data-v="x"]').focus()}

 update();
 P.parts.forEach(p=>{let d=0;p.s.forEach(s=>{for(let c=1;c<=p.c;c++)if(st.done[K(s.id,c)])d++});if(d===p.s.length*p.c&&cur)$('p-'+p.id).classList.add('closed')});
 gal();
}

/* ---------- Klicks ---------- */
app.addEventListener('click',async e=>{
 const o=e.target.closest('[data-open]');if(o){go('m-'+o.dataset.open);return}
 const a=e.target.closest('[data-a]');if(a){go(a.dataset.a);return}
 const t=e.target.closest('button');if(!t)return;
 if(t.id==='bInst'&&bip){bip.prompt();bip.userChoice.finally(()=>{bip=null;t.hidden=true});return}
 if(t.id==='bSave'||t.id==='bShare'){const m=$('bMsg');m.className='msg';m.textContent='Sicherung wird erstellt …';
  try{const f=await backupFile();
   if(t.id==='bShare'){try{await navigator.share({files:[f],title:'Häkelbuch-Sicherung'})}catch(err){if(err&&err.name==='AbortError'){m.textContent='';return}throw err}}
   else{const u=URL.createObjectURL(f);const l=document.createElement('a');l.href=u;l.download=f.name;document.body.append(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}
   S.lastBackup=Date.now();save();m.textContent=`Sicherung erstellt (${f.size>=1e6?(f.size/1e6).toFixed(1).replace('.',',')+' MB':Math.max(1,Math.round(f.size/1e3))+' KB'}).`}
  catch(err){m.className='msg bad';m.textContent='Das hat nicht geklappt. Bitte nochmal versuchen.'}}
});
app.addEventListener('change',async e=>{
 if(e.target.id!=='fLoad')return;const f=e.target.files[0];e.target.value='';if(!f)return;const m=$('bMsg');m.className='msg';m.textContent='Sicherung wird geladen …';
 try{const r=await restore(f);viewList();const m2=$('bMsg');m2.className='msg';m2.textContent=`Sicherung geladen. ${r.np?r.np+' Anleitung(en) und ':''}${r.nf} Foto(s) dazugekommen, Haken und Notizen übernommen.`}
 catch(err){m.className='msg bad';m.textContent=err&&err.message?err.message:'Das hat nicht geklappt.'}
});

if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
route();
}

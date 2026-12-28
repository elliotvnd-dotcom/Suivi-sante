/* Moteur local : tout est lu et écrit dans la base IndexedDB de ce téléphone. Aucun envoi sur internet. */
const FORMAT='suivi-sante',GARMIN=['mois','jours','courses','courbes','kilometres','respirations','notes','plan','cibles','objectif'],PERSO={seances:'coches',cibles:'mescibles',journal:'journal',habitudes:'habitudes',intime:'intime',sortie:'sorties',ajustements:'ajustements',course:'monbut',ventre:'ventres',effort:'efforts'};
const base=(()=>{
  let p;const ouvrir=()=>p||(p=new Promise((ok,ko)=>{const r=indexedDB.open('suivi-sante',1);r.onupgradeneeded=()=>{r.result.createObjectStore('tables');r.result.createObjectStore('perso');r.result.createObjectStore('reglages')};r.onsuccess=()=>{r.result.onversionchange=()=>r.result.close();ok(r.result)};r.onerror=()=>{p=null;ko(r.error)}}));
  const tx=async(noms,mode,fn)=>{const d=await ouvrir();return new Promise((ok,ko)=>{const t=d.transaction(noms,mode);let res;t.oncomplete=()=>ok(res);t.onerror=t.onabort=()=>ko(t.error||new Error('base'));fn(t,v=>{res=v})})};
  const tout=nom=>tx([nom],'readonly',(t,r)=>{const o={},c=t.objectStore(nom).openCursor();r(o);c.onsuccess=()=>{const k=c.result;if(k){o[k.key]=k.value;k.continue()}}});
  return {tx,tout}})();
let coffreFerme=false,douleurVive=false;
const memoire={tables:{},perso:{},reglages:{}};

/* Origine des mesures : une montre Garmin, ou l'app Santé d'un iPhone */
const appleS=()=>memoire.tables.mois?.at(-1)?.source==='apple';

const dash=(()=>{
  const calcs={},dessins={},suivis=[];let P={},cache={},prevu=false;
  const table=id=>{
    if(id==='intime'&&coffreFerme)return {status:'ok',data:[]};
    if(id==='plan'&&memoire.tables.plan)return {status:'ok',data:planActif().map(p=>{const a=memoire.perso['ajustements/'+p.id];return a&&!a.refus&&a.titre?{...p,...a,avant:p}:p})};
    if(id==='mois'&&memoire.tables.mois)return {status:'ok',data:moisP(memoire.tables.mois)};
    const c=Object.entries(PERSO).find(x=>x[1]===id);
    if(c){const q=c[0]+'/';return {status:'ok',data:Object.keys(memoire.perso).filter(k=>k.startsWith(q)).sort().map(k=>({id:k.slice(q.length),...memoire.perso[k]}))}}
    const t=memoire.tables[id];return t?{status:'ok',data:t}:{status:'vide',data:[]}};
  const data=id=>{if(cache[id])return cache[id];const c=calcs[id];if(!c)return cache[id]=table(id);
    const E=c.inputs.map(data),x=E.find(e=>e.status!=='ok');if(x)return cache[id]={status:x.status,data:[]};
    try{return cache[id]={status:'ok',data:c.fn(...E.map(e=>e.data))}}catch(e){console.error(id,e);return cache[id]={status:'error',data:[]}}};
  const visible=el=>!el.closest('[hidden],.hors,details.pli:not([open]),[data-source=apple] .g-seul,:root:not([data-source=apple]) .a-seul');
  const un=n=>document.querySelectorAll(`[data-draw="${n}"]`).forEach(el=>{if(visible(el)&&dessins[n])try{dessins[n](el)}catch(e){console.error(n,e)}});
  const tous=()=>{prevu=false;if(!memoire.tables.mois)return;for(const f of suivis)try{f()}catch(e){console.error(e)}Object.keys(dessins).forEach(un)};
  const change=()=>{cache={};if(!prevu){prevu=true;queueMicrotask(tous)}};
  return {params:()=>P,setParams:p=>{P={...P,...p};change()},data,calc:(id,c)=>{calcs[id]=c},draw:(n,f)=>{if(f)dessins[n]=f;else un(n)},onData:f=>suivis.push(f),colors:['var(--accent)'],change,redessine:()=>{if(!prevu){prevu=true;queueMicrotask(tous)}}}})();

/* Une fiche personnelle : coche, soirée, habitude ou objectif */
const fiche=(c,id)=>{const k=c+'/'+id;return {
  set:async v=>{await base.tx(['perso'],'readwrite',t=>t.objectStore('perso').put(v,k));memoire.perso[k]=v;dash.change();regle('modifie',Date.now())},
  delete:async()=>{await base.tx(['perso'],'readwrite',t=>t.objectStore('perso').delete(k));delete memoire.perso[k];dash.change();regle('modifie',Date.now())}}};
const regle=async(k,v)=>{memoire.reglages[k]=v;try{await base.tx(['reglages'],'readwrite',t=>t.objectStore('reglages').put(v,k))}catch(e){console.error(e)}document.dispatchEvent(new Event('reglages'))};

/* Fichiers : mise à jour Garmin (tables) ou sauvegarde complète (tables et notes personnelles) */
const DATE=/^\d{4}-\d{2}-\d{2}/;
function verifie(f){
  if(!f||f.format!==FORMAT||f.version!==1||typeof f.tables!=='object'||!f.tables)throw new Error('Ce fichier ne vient pas de l’application Suivi santé.');
  const T={};for(const k of GARMIN){const v=f.tables[k];if(v===undefined)continue;if(!Array.isArray(v)||v.some(r=>!r||typeof r!=='object'||Array.isArray(r)))throw new Error('La table « '+k+' » est abîmée.');T[k]=v}
  if(T.mois&&!(T.mois.length&&T.mois.every(m=>DATE.test(m.jusquau||''))))throw new Error('La table « mois » est abîmée.');
  if(T.jours&&!T.jours.every(j=>DATE.test(j.date||'')))throw new Error('La table « jours » est abîmée.');
  if(T.plan&&!(T.plan.length&&T.plan.every(p=>DATE.test(p.date||''))))throw new Error('Le programme est abîmé.');
  const N={};for(const [k,v] of Object.entries(f.perso||{})){if(!Object.keys(PERSO).includes(k.split('/')[0])||!v||typeof v!=='object')throw new Error('Les notes personnelles sont abîmées.');N[k]=v}
  if(!Object.keys(T).length&&!Object.keys(N).length)throw new Error('Ce fichier est vide.');
  const manque=GARMIN.filter(k=>k!=='objectif'&&!T[k]&&!memoire.tables[k]);if(manque.length)throw new Error('Il manque des données dans ce fichier : '+manque.join(', ')+'.');
  return {T,N}}
async function importe(texte){
  let f;try{f=JSON.parse(texte)}catch{throw new Error('Ce fichier n’est pas lisible.')}
  const {T,N}=verifie(f);
  await base.tx(['tables','perso'],'readwrite',t=>{const a=t.objectStore('tables'),b=t.objectStore('perso');for(const k in T)a.put(T[k],k);for(const k in N)b.put(N[k],k)});
  Object.assign(memoire.tables,T);Object.assign(memoire.perso,N);await regle('importe',Date.now());dash.change();return {tables:Object.keys(T).length,notes:Object.keys(N).length}}
const sauvegarde=()=>JSON.stringify({format:FORMAT,version:1,cree:new Date().toISOString(),tables:memoire.tables,perso:memoire.perso});
async function efface(){await base.tx(['tables','perso','reglages'],'readwrite',t=>['tables','perso','reglages'].forEach(n=>t.objectStore(n).clear()))}
async function demarre(){for(const n of ['tables','perso','reglages'])memoire[n]=await base.tout(n);dash.change()}

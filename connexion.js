/* Connexion à Garmin avec ta clé personnelle : à l'ouverture, l'application demande les nouveautés et les ajoute à ce qu'elle a déjà.
   Elle essaie d'abord Garmin directement, puis le relais si le navigateur l'interdit. */
const GARMIN_API='https://personal.connectapi.garmin.com',RELAIS='https://relais-suivi-sante.vercel.app/api/garmin',JETON='/personalapitoken-service/personal-api/personal-api-key/token';
const G=()=>memoire.reglages.garmin||null,poseG=v=>regle('garmin',v&&{...G(),...v});let synchro=false,remplace=false;
const attends=ms=>new Promise(r=>setTimeout(r,ms));
async function appel(chemin,auth){
  const direct=()=>fetch(GARMIN_API+chemin,{method:chemin===JETON?'POST':'GET',credentials:'omit',headers:{Authorization:auth,Accept:chemin.startsWith('/download')?'application/x-zip-compressed':'*/*'}});
  const relais=()=>fetch(RELAIS,{method:'POST',credentials:'omit',headers:{Authorization:auth,'Content-Type':'application/json'},body:JSON.stringify({chemin})});
  for(let essai=0;;essai++){let r;
    try{if(G()?.voie==='relais'&&RELAIS)r=await relais();else try{r=await direct()}catch(e){if(!RELAIS)throw e;r=await relais();if(G())G().voie='relais'}}catch{throw new Error('Garmin est injoignable pour l’instant. Vérifie ta connexion et réessaie.')}
    if((r.status===429||r.status>=502)&&essai<2){await attends(Math.min(60,+r.headers.get('retry-after')||5*(essai+1))*1000);continue}
    return r}}
async function jeton(neuf){const g=G();if(!neuf&&g.jeton&&g.expire>Date.now()+3e5)return g.jeton;
  const r=await appel(JETON,'ApiKey '+g.cle);if(r.status===400||r.status===401||r.status===403)throw Object.assign(new Error('Garmin refuse cette clé : elle est fausse, supprimée ou expirée. Crée-en une nouvelle.'),{cle:true});if(!r.ok)throw new Error('Garmin ne répond pas correctement ('+r.status+'). Réessaie plus tard.');
  let j=(await r.text()).trim();try{const o=JSON.parse(j);j=typeof o==='string'?o:o.access_token||o.accessToken||o.token||j}catch{}
  let e=Date.now()+20*36e5;try{const x=JSON.parse(atob(j.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).exp;if(x)e=x*1000}catch{}
  await poseG({jeton:j,expire:e});return j}
async function demande(chemin,type='json'){let r=await appel(chemin,'Bearer '+await jeton());if(r.status===401)r=await appel(chemin,'Bearer '+await jeton(true));
  if(r.status===204||r.status===404)return null;if(!r.ok)throw new Error('Garmin a refusé une demande ('+r.status+'). Réessaie plus tard.');if(type==='blob')return r.blob();const t=await r.text();return t?JSON.parse(t):null}
const fusion=m=>new Promise((ok,ko)=>{const w=new Worker('garmin.js');w.onmessage=e=>{if(e.data.etape)return;w.terminate();e.data.erreur?ko(new Error(e.data.erreur)):ok(e.data.fini)};w.onerror=()=>{w.terminate();ko(new Error('Le calcul a échoué.'))};w.postMessage(m)});
async function synchronise(auto,premier){
  if(synchro||!G()?.cle||!(memoire.tables.mois||premier))return;synchro=true;etatGarmin();const dis=t=>{if(premier&&t)nDit(t);iq('#g-dit').textContent=t;iq('#g-dit').hidden=!t;iq('#g-dit').className='mu'};
  try{const J=auj(),T=premier?{mois:[],jours:[],courses:[],kilometres:[],respirations:[]}:memoire.tables,g=premier?{...G(),jusqua:null}:G(),Z0=plus(J,-JOURS_NEUF);if(!premier&&!memoire.reglages.finZip)await regle('finZip',T.mois.at(-1).jusquau);
    const Z=premier?Z0:memoire.reglages.finZip,debut=premier?Z0:g.jusqua?(plus(g.jusqua,-2)>Z?plus(g.jusqua,-2):Z):plus(Z,-14);if((JD(J)-JD(debut))/864e5>200)throw new Error('Tes données ont plus de 6 mois de retard : importe d’abord un zip récent.');
    const jours=[];for(let d=debut;d<=J;d=plus(d,1))jours.push(d);const sommeils=[],resumes={},activites=[],fits=[];dis('Lecture de tes nuits…');
    for(let i=0;i<jours.length;i+=31)sommeils.push(...(await demande(`/sleep-service/sleep/dailySleepSummariesByDate?startDate=${jours[i]}&endDate=${jours[Math.min(i+30,jours.length-1)]}`)||[]));
    for(let i=0;i<jours.length;i++){dis(`Lecture de tes journées : ${i+1} sur ${jours.length}`);resumes[jours[i]]=await demande('/usersummary-service/usersummary/daily?calendarDate='+jours[i]);if(jours.length>40)await attends(500)}
    const trou=T.courses.find(c=>c.sous150==null&&c.date>=Z&&c.date>=plus(J,-10))?.date,depuis=trou&&trou<debut?trou:debut;
    for(let s=0;;s+=40){dis('Lecture de tes activités…');const L=await demande(`/activitylist-service/activities/search/activities?startDate=${depuis}&endDate=${J}&start=${s}&limit=40`)||[];activites.push(...L);if(L.length<40)break}
    const vues=new Set(T.courses.filter(c=>c.sous150!=null||c.date<Z).map(c=>c.id));for(const a of activites)if((a.activityType?.typeKey||'').includes('running')&&a.distance>1000&&!vues.has((a.startTimeLocal||'').replace('T',' ').slice(0,16))){dis('Lecture de tes courses…');const b=await demande('/download-service/files/activity/'+a.activityId,'blob').catch(()=>null);if(b)fits.push([a.activityId,b])}
    /* Une seule fois : les mesures détaillées des courses déjà connues, et tes zones cardiaques */
    let anciennes=null;if(T.courses.some(c=>!('fcmax' in c))){anciennes=[];for(let s=0;s<4000;s+=40){dis('Lecture du détail de tes anciennes courses…');const L=await demande(`/activitylist-service/activities/search/activities?startDate=${T.courses[0].date}&endDate=${J}&start=${s}&limit=40`)||[];anciennes.push(...L);if(L.length<40)break;await attends(300)}}
    /* Une seule fois aussi : les 20 dernières courses relues en entier, pour la cadence et le relief de chaque kilomètre */
    const refaire=[];if(!g.relu){const avec=new Set(T.kilometres.filter(k=>'cad' in k).map(k=>k.id)),cible=T.courses.filter(c=>c.km>=2&&!avec.has(c.id)&&vues.has(c.id)).slice(-20).map(c=>c.id),A=[...(anciennes||[]),...activites];if(cible.length&&!anciennes)for(let s=0;s<400;s+=40){const L=await demande(`/activitylist-service/activities/search/activities?startDate=${cible[0].slice(0,10)}&endDate=${J}&start=${s}&limit=40`)||[];A.push(...L);if(L.length<40)break}
      for(const [n,id] of cible.entries()){dis(`Relecture de tes dernières courses : ${n+1} sur ${cible.length}`);const a=A.find(x=>(x.activityType?.typeKey||'').includes('running')&&(x.startTimeLocal||'').replace('T',' ').slice(0,16)===id),b=a&&await demande('/download-service/files/activity/'+a.activityId,'blob').catch(()=>null);if(b)refaire.push([id,b])}}
    const zones=await demande('/biometric-service/heartRateZones/v2').catch(()=>null),zc=Array.isArray(zones)&&(zones.find(x=>x.sport==='RUNNING')||zones.find(x=>x.sport==='DEFAULT')||zones[0]);
    dis('Mise à jour…');const {mois,jours:j,courses,kilometres,respirations}=T,r=await fusion({auto:{refaire,anciennes,avant:{mois,jours:j,courses,kilometres,respirations},sommeils,resumes,activites,fits,debut,finZip:Z,auj:J,ecartes:g.ecartes||null}});
    if(!G()?.cle)return;await importe(JSON.stringify({format:FORMAT,version:1,tables:premier?{...r.tables,courbes:[],...baseNeuve()}:r.tables}));if(premier)await regle('finZip',Z0);await poseG({...(zc&&zc.zone1Floor?{zones:[1,2,3,4,5].map(i=>zc[`zone${i}Floor`])}:{}),relu:true,jusqua:J,dernier:Date.now(),essai:Date.now(),erreur:null,...(r.ecartes?{ecartes:r.ecartes,controle:r.controle}:{})});dis('')}
  catch(e){if(G())await poseG({essai:Date.now(),erreur:e.message||'La mise à jour a échoué.'});dis('')}
  finally{synchro=false;etatGarmin()}}
const NOMSG={heures:'sommeil',coucher:'coucher',score:'score de sommeil',stress_nuit:'stress de la nuit',fc_nuit:'cœur la nuit',batterie:'Body Battery',stress_jour:'stress de jour',fc_repos:'cœur au repos',pas:'pas',minutes:'minutes intensives'};
function etatGarmin(){const g=G(),h=t=>new Date(t).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});
  iq('#g-form').hidden=!!g?.cle&&!remplace;iq('#g-actions').hidden=!g?.cle;iq('#g-maj').disabled=synchro;
  iq('#g-etat').textContent=!g?.cle?'Avec ta clé Garmin, tes mesures arrivent toutes seules à l’ouverture de l’app.':g.dernier?'Connecté. Dernière mise à jour : '+h(g.dernier)+'.':'Connecté, première mise à jour en cours.';
  iq('#g-erreur').textContent=g?.erreur||'';iq('#g-erreur').hidden=!g?.erreur;
  const c=g?.controle,E=g?.ecartes||[];iq('#g-controle').hidden=!c;if(c)iq('#g-controle').textContent=`Contrôle sur ${c} jours déjà connus : `+(E.length?`ces mesures diffèrent trop de ton zip et ne sont pas utilisées : ${E.map(k=>NOMSG[k]).join(', ')}.`:'les mesures correspondent à ton zip.')}
iq('#g-form').addEventListener('submit',async e=>{e.preventDefault();const k=iq('#g-cle').value.trim();if(!/^\S{8,4000}$/.test(k)){dit('Colle la clé complète, sans espace.',true);return}
  const b=e.submitter;b.disabled=true;dit('Vérification de la clé…');/* Une clé remplacée garde tout le reste, et l'ancienne revient si la nouvelle est refusée */const av=G();memoire.reglages.garmin={...(av||{}),cle:k,jeton:null,expire:0,erreur:null,finCle:null,...dureeCle('#g-dur')};
  try{await jeton();iq('#g-cle').value='';iq('#g-dur').value='';remplace=false;await poseG({});dit(av?'Clé remplacée. Mise à jour en cours…':'Garmin est connecté. Première mise à jour en cours…');await synchronise();dit(G()?.erreur?'':'Tes mesures sont à jour.')}catch(x){await regle('garmin',av);dit(x.message+(av?' L’ancienne clé est gardée.':''),true)}b.disabled=false;etatGarmin()});
iq('#g-maj').addEventListener('click',()=>synchronise());
iq('#g-couper').addEventListener('click',async()=>{await regle('garmin',null);etatGarmin();dit('Déconnecté : la clé est effacée de ce téléphone. Tes mesures restent. Supprime aussi la clé dans Garmin Connect.')});
document.addEventListener('reglages',etatGarmin);
const ouvreG=()=>{if(!document.hidden&&navigator.onLine&&G()?.cle&&Date.now()-(G().essai||0)>9e5)synchronise(true)};
document.addEventListener('visibilitychange',ouvreG);addEventListener('online',ouvreG);

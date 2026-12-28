/* Réglages, premier lancement, sauvegarde et mises à jour de l'application */
const D=s=>document.querySelector(s),quandL=t=>t?new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}):'jamais';
function theme(){const t=memoire.reglages.theme||'clair',s=nuitS()||t==='sombre'||(t==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=s?'sombre':'clair';apparence();D('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--haut').trim();document.querySelectorAll('[data-theme-choix]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.themeChoix===t))}
function etatReglages(){
  const plein=!!memoire.tables.mois,n=Object.keys(memoire.perso).length,r=memoire.reglages,vieux=n>0&&r.modifie&&(!r.sauve||r.modifie>r.sauve)&&Date.now()-(r.sauve||r.premier||r.modifie)>7*864e5;
  document.body.classList.toggle('vide',!plein);D('#accueil').hidden=plein;if(appleS())document.documentElement.dataset.source='apple';else delete document.documentElement.dataset.source;if(appleS()&&D('#ind').selectedOptions[0]?.hidden!==true){for(const o of D('#ind').options)o.hidden=o.disabled=['batterie','score','stress_nuit','stress_soir','stress_jour'].includes(o.value);if(D('#ind').selectedOptions[0]?.disabled)D('#ind').value='heures'}repriseN();D('#app').hidden=!plein;
  D('#r-garmin').textContent=plein?`Données ${appleS()?'Apple Santé':'Garmin'} jusqu’au `+quandL(memoire.tables.mois.at(-1).jusquau+'T12:00:00')+'. Dernier import : '+quandL(r.importe)+'.':'';
  D('#r-sauve').textContent=(n?`${n} élément${n>1?'s':''} enregistré${n>1?'s':''} : coches, journal et réglages. `:'Aucune note personnelle pour l’instant. ')+'Dernière sauvegarde : '+quandL(r.sauve)+'.';
  D('#rappel').hidden=!vieux;D('#rappel p').textContent=r.coffre?'Ta dernière sauvegarde a plus d’une semaine.':'Tes notes ne sont que sur ce téléphone. Protège-les par une sauvegarde.';
  D('#mdp-etat').textContent=r.coffre?'Mot de passe défini : tes sauvegardes sont chiffrées.':'Choisis un mot de passe : sans lui, personne ne pourra lire tes sauvegardes.';D('#mdp-titre').className=r.coffre?'':'bt';D('#mdp-titre').textContent=r.coffre?'Changer le mot de passe':'Créer le mot de passe';D('#sauve-boutons').hidden=!r.coffre;
  D('#code-form').hidden=!!r.code;D('#code-retirer').hidden=!r.code;D('#code-r').textContent=r.code?'Activé':'Protéger tes pages par un code';D('#code-etat').textContent=r.code?'Un code protège la page Journal.':'Sans code, toute personne qui a ton téléphone déverrouillé peut lire ton journal.';theme()}
document.addEventListener('reglages',etatReglages);
const dit=(t,ko)=>{document.querySelectorAll('.message').forEach(e=>{e.textContent=t;e.className='message '+(ko?'ko':'ok');e.hidden=!t})};
let attente=null;const apres=async(r,avant)=>{if(!memoire.reglages.premier)await regle('premier',Date.now());navigator.storage?.persist?.();dit(`C’est importé.${r.notes?` ${r.notes} notes personnelles restaurées.`:''}`);if(memoire.reglages.garmin?.cle){await regle('garmin',{...memoire.reglages.garmin,jusqua:null,essai:0});synchronise(true)}etatReglages();rendVerrou();if(!avant){ouvre(neuf()&&provisoire()?'courses':'semaine');scrollTo(0,0)}dash.redessine()};
/* Le zip Garmin est lu dans un fil séparé, puis comparé à ce qui est déjà là avant de le remplacer */
const garmin=f=>new Promise((ok,ko)=>{const w=new Worker('garmin.js');w.onmessage=e=>{const d=e.data;if(d.etape)dit(d.etape+(d.part?' '+Math.round(100*d.part)+' %':''));else{w.terminate();d.erreur?ko(new Error(d.erreur)):ok(d.fini)}};w.onerror=()=>{w.terminate();ko(new Error('La lecture du fichier a échoué.'))};w.postMessage(f)});
/* Passer de Garmin à Apple Santé, ou l'inverse : les mesures sont remplacées, jamais mélangées, et seulement après un oui */
let sourceA=null;const nomSrc=a=>a?'Apple Santé':'Garmin';
function demandeSource(T,fin,deA){sourceA={T,fin,deA};D('#src-t').textContent=`Remplacer tes mesures ${nomSrc(!deA)} par celles ${deA?'d’Apple Santé':'de Garmin'} ?`;D('#src-p').textContent=`${T.courses.length} course${T.courses.length>1?'s':''} trouvée${T.courses.length>1?'s':''} jusqu’au ${quandL(fin+'T12:00:00')}. Tes courses, tes nuits et tes journées ${nomSrc(!deA)} seront effacées de l’app${deA&&memoire.reglages.garmin?.cle?', et la connexion Garmin sera coupée':''}. Ta course, ton objectif, tes notes et ton journal sont gardés.`;D('#src').hidden=false;dit('');D('#src').scrollIntoView({block:'center'});D('#src-non').focus({preventScroll:true})}
D('#src-non').addEventListener('click',()=>{sourceA=null;D('#src').hidden=true;dit('Rien n’a été changé.')});
D('#src-oui').addEventListener('click',async()=>{if(!sourceA)return;const {T,fin,deA}=sourceA,b=D('#src-oui');b.disabled=true;try{const c=baseNeuve(deA).cibles,r=await importe(JSON.stringify({format:FORMAT,version:1,tables:{...T,cibles:c,notes:[]}}));if(memoire.reglages.garmin)await regle('garmin',null);await regle('finZip',fin);sourceA=null;D('#src').hidden=true;await apres(r,true);dit(`C’est fait : l’app suit maintenant tes données ${nomSrc(deA)}.`)}catch(e){dit(e.message||'Le remplacement a échoué.',true)}b.disabled=false});
async function importeGarmin(f){
  const premier=!memoire.tables.plan;
  const T=await garmin(f),A=memoire.tables.jours||[],M=new Map(T.jours.map(j=>[j.date,j])),finA=premier?'':memoire.reglages.finZip||memoire.tables.mois.at(-1).jusquau,fin=T.mois.at(-1).jusquau;
  const deA=T.mois.at(-1).source==='apple';if(!premier&&deA!==appleS()){demandeSource(T,fin,deA);return null}if(fin<finA)throw new Error(`Cet export s’arrête au ${quandL(fin+'T12:00:00')}, avant tes données actuelles. Rien n’a été changé.`);
  const N=A.filter(j=>j.heures!=null&&j.date<finA),pareil=N.filter(j=>{const x=M.get(j.date);return x&&x.heures!=null&&Math.abs(x.heures-j.heures)<.05}).length;
  if(N.length&&pareil<.9*N.length)throw new Error(`Seulement ${pareil} nuits sur ${N.length} correspondent à tes données actuelles. Par prudence, rien n’a été changé : vérifie que ce fichier vient du même compte.`);
  const V=new Map((memoire.tables.courses||[]).map(c=>[c.id,c]));T.courses=T.courses.map(c=>({...V.get(c.id),...c}));
  const r=await importe(JSON.stringify({format:FORMAT,version:1,tables:premier?{...T,...baseNeuve(deA)}:T}));await regle('finZip',fin);if(premier)await poseNeuf();return r}
document.querySelectorAll('input[data-import]').forEach(i=>i.addEventListener('change',async()=>{const f=i.files[0];if(!f)return;dit('Lecture du fichier…');const avant=!!memoire.tables.mois;let ecran=null;
  try{const t=new Uint8Array(await f.slice(0,2).arrayBuffer());if(t[0]===80&&t[1]===75||t[0]===60||/\.xml$/i.test(f.name)){try{ecran=await navigator.wakeLock?.request('screen')}catch{}const r=await importeGarmin(f);if(r)await apres(r,avant)}
    else{const x=await f.text();let o=null;try{o=JSON.parse(x)}catch{}if(o?.format===CH){attente=o;dit('');document.querySelectorAll('.mdp-ouvre').forEach(e=>{e.hidden=false});i.closest('.bloc,main').querySelector('.mdp-ouvre input').focus()}else{const r=await importe(x);if(o?.tables?.mois)await regle('finZip',null);await apres(r,avant)}}}
  catch(e){dit(e.message||'L’import a échoué.',true)}ecran?.release?.();i.value=''}));
document.querySelectorAll('.mdp-ouvre').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();if(!attente)return;const k=f.querySelector('input'),avant=!!memoire.tables.mois;dit('Ouverture de la sauvegarde…');try{const r=await ouvreSauve(attente,k.value);attente=null;k.value='';document.querySelectorAll('.mdp-ouvre').forEach(x=>{x.hidden=true});await apres(r,avant)}catch(x){dit(x.message||'La restauration a échoué.',true)}}));
document.querySelectorAll('[data-theme-choix]').forEach(b=>b.addEventListener('click',()=>{regle('theme',b.dataset.themeChoix)}));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',theme);
D('#effacer').addEventListener('click',()=>{D('#confirme').hidden=false;D('#effacer').hidden=true;D('#non').focus()});
D('#non').addEventListener('click',()=>{D('#confirme').hidden=true;D('#effacer').hidden=false});
D('#oui').addEventListener('click',async()=>{try{await efface();location.reload()}catch{dit('L’effacement a échoué.',true)}});

/* Installation */
let invite=null;const installee=()=>matchMedia('(display-mode: standalone)').matches;
const etatInst=()=>document.querySelectorAll('.installer').forEach(e=>{e.hidden=installee();e.querySelector('button').hidden=!invite;e.querySelector('.manuel').hidden=!!invite});
/* Sur iPhone, l'installation passe par Safari, et l'app installée ne voit pas ce qui a été importé dans le navigateur */
if(/iPhone|iPad/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1){document.querySelectorAll('.installer .manuel').forEach(e=>{e.textContent='Pour l’installer : dans Safari, touche Partager, puis « Sur l’écran d’accueil ».'});D('#n-dabord').hidden=installee()}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();invite=e;etatInst()});addEventListener('appinstalled',()=>{invite=null;etatInst()});
document.querySelectorAll('.installer button').forEach(b=>b.addEventListener('click',async()=>{if(!invite)return;invite.prompt();await invite.userChoice;invite=null;etatInst()}));etatInst();

/* Hors ligne et nouvelles versions */
/* La nouvelle version s'installe seule ; le bandeau n'apparaît que si une saisie est en cours */
const saisie=()=>touche||oTouche||iTouche||!!(D('#h-nom')?.value.trim());
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){let recharge=false;const eu=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!eu||recharge)return;if(saisie()){D('#maj').hidden=false;return}recharge=true;location.reload()});
  navigator.serviceWorker.register('sw.js').then(r=>{D('#maj button').addEventListener('click',()=>{if(r.waiting)r.waiting.postMessage('passe');else location.reload()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})}).catch(e=>console.error(e))}

/* Sections repliées : le contenu se dessine à l'ouverture */
document.querySelectorAll('details.pli').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)dash.redessine()}));

/* Changement de taille ou de jour */
let large=innerWidth,jourVu=auj(),att;addEventListener('resize',()=>{if(innerWidth===large)return;large=innerWidth;clearTimeout(att);att=setTimeout(()=>dash.redessine(),120)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&auj()!==jourVu){jourVu=auj();if(!touche){D('#j-date').value=jourVu}if(!iTouche)iCharge(jourVu);dash.change()}});
demarre().then(()=>{coffreFerme=!!memoire.reglages.code;rendVerrou();etatReglages();etatGarmin();dash.redessine();ouvreG()}).catch(()=>{D('#accueil').hidden=false;dit('Le stockage de ce navigateur est bloqué. Ouvre l’application dans Chrome, hors navigation privée.',true)});

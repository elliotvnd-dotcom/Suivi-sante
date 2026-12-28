/* Premier démarrage d'un nouveau coureur : il part de sa clé Garmin ou de son export, sans fichier préparé.
   Un objectif provisoire (10 km dans 10 semaines) lui donne tout de suite un programme à son niveau ; il le remplace en choisissant sa course. */
const JOURS_NEUF=120;
const baseNeuve=apple=>({notes:[],plan:[{id:'neuf',sem:1,debut:auj(),date:auj(),type:'Repos',km:0}],
  cibles:[['score','Sommeil','Score de sommeil','sur 100','min',75,'0'],['heures','Sommeil','Durée de sommeil','par nuit','min',7,'h'],['tardives','Sommeil','Couchers après 1 h','des nuits','max',15,'%'],['agitees','Récupération','Nuits agitées','des nuits','max',15,'%'],['batterie','Récupération','Body Battery au réveil','sur 100','min',65,'0'],['stress_jour','Récupération','Stress de jour','sur 100','max',45,'0'],['fc_repos','Récupération','Cœur au repos (bpm)','bpm','max',60,'0'],['pas','Activité','Pas par jour','médiane','min',7500,'0'],['minutes_sem','Activité','Minutes intensives par semaine','par semaine','min',150,'0'],['sorties_sem','Course','Sorties par semaine','par semaine','min',2,'1'],['km_sem','Course','Kilomètres par semaine','par semaine','min',15,'0'],['faciles','Course','Sorties faciles','des sorties','min',60,'%']].filter(x=>!apple||!['score','agitees','batterie','stress_jour'].includes(x[0])).map(x=>apple&&x[0]==='minutes_sem'?x.with?.(2,'Minutes d’exercice par semaine')||x:x).map(([cle,groupe,nom,unite,sens,cible,format])=>({cle,groupe,nom,unite,sens,cible,format}))});
const neuf=()=>memoire.tables.plan?.[0]?.id==='neuf';
/* L'objectif provisoire : jamais proposé comme course d'entraînement, il disparaît dès qu'une vraie course est choisie */
async function poseNeuf(){if(memoire.perso['course/choix'])return;const J=auj(),l=lundiD(J),debut=l===J?J:plus(l,7);
  await fiche('course','choix').set({id:'forme',nom:'Objectif forme',type:'R',km:10,dplus:0,date:plus(debut,69),debut,n:10,...depart(debut),defaut:true});
  await regle('bienvenue',true);setTimeout(demarreN,900)}
const nDit=(t,ko)=>{const e=iq('#n-etat');e.textContent=t||'';e.className=ko?'ko':'mu';e.hidden=!t};
const nPret=async()=>{await poseNeuf();etatReglages();rendVerrou();ouvre('courses',true);montreV('venir');dash.redessine()};
async function lanceNeuf(){const F=iq('#n-form'),R=iq('#n-reprendre');F.hidden=true;R.hidden=true;nDit('Connexion à Garmin…');let ecran=null;try{ecran=await navigator.wakeLock?.request('screen')}catch{}
  await synchronise(false,true);ecran?.release?.();if(memoire.tables.mois){nDit('');await nPret()}else{nDit(G()?.erreur||'La lecture a échoué. Réessaie.',true);R.hidden=!G()?.cle;F.hidden=!!G()?.cle}}
iq('#n-form').addEventListener('submit',async e=>{e.preventDefault();const k=iq('#n-cle').value.trim();if(!/^\S{8,4000}$/.test(k)){nDit('Colle la clé complète, sans espace.',true);return}
  const b=e.submitter;b.disabled=true;nDit('Vérification de la clé…');memoire.reglages.garmin={cle:k,...dureeCle('#n-dur')};try{await jeton();iq('#n-cle').value='';await lanceNeuf()}catch(x){await regle('garmin',null);nDit(x.message,true)}b.disabled=false});
iq('#n-reprendre').addEventListener('click',lanceNeuf);
iq('#n-apple').addEventListener('click',()=>{iq('#n-ouvre').hidden=iq('#n-choisir').hidden=true;iq('#n-bloc').hidden=true;iq('#n-apple').hidden=true;iq('#n-ablo').hidden=false;iq('#n-ablo').scrollIntoView({block:'start',behavior:'smooth'})});
iq('#n-choisir').addEventListener('click',()=>{iq('#n-ouvre').hidden=iq('#n-apple').hidden=true;iq('#n-bloc').hidden=false;iq('#n-bloc').scrollIntoView({block:'start',behavior:'smooth'})});
/* Une lecture interrompue reprend avec la clé déjà enregistrée */
function repriseN(){if(!memoire.tables.mois&&G()?.cle&&!synchro){iq('#n-bloc').hidden=false;iq('#n-ouvre').hidden=true;iq('#n-form').hidden=true;iq('#n-reprendre').hidden=false}}
/* Bienvenue : visible tant que la course n'est pas choisie */
const provisoire=()=>!!choixB()?.defaut;
dash.onData(()=>{const p=neuf()&&provisoire();iq('#n-bienvenue').hidden=!p;if(!p)return;const N=niveau(),c=toutesC().length;iq('#n-niveau').textContent=c?`Ta montre donne ${nb(N.moy,1)} km par semaine sur 8 semaines : niveau ${NIV[N.niv].nom.toLowerCase()}. Ton programme partira de là.`:'Ta montre n’a pas de course récente : ton programme démarrera en douceur.'});
iq('#n-garde').addEventListener('click',async()=>{const {defaut,...c}=memoire.perso['course/choix'];await fiche('course','choix').set(c);ouvre('programme',true)});
/* Allure de comparaison du cœur : celle des sorties habituelles du coureur, à 18 secondes près */
let bT=null,bV=null;function bande(){if(!neuf())return [5.75,6.334];const C=toutesC();if(bT===C)return bV;bT=C;const V=C.filter(c=>c.km>=5&&c.date>=plus(auj(),-365)).map(c=>c.allure).sort((a,b)=>a-b),m=V[V.length>>1];return bV=m?[m-.3,m+.3]:[5.75,6.334]}
dash.onData(()=>{if(neuf())iq('#b-bande').textContent=`entre ${al(bande()[0])} et ${al(bande()[1])} /km`});

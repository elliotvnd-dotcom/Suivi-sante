/* Réglages, premier lancement, sauvegarde et mises à jour de l'application */
const D=s=>document.querySelector(s),quandL=t=>t?new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'}):'jamais';
function theme(){const t=memoire.reglages.theme||'clair',s=t==='sombre'||(t==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=s?'sombre':'clair';D('meta[name=theme-color]').content=s?'#0E3352':'#12456B';document.querySelectorAll('[data-theme-choix]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.themeChoix===t))}
function etatReglages(){
  const plein=!!memoire.tables.mois,n=Object.keys(memoire.perso).length,r=memoire.reglages,vieux=n>0&&r.modifie&&(!r.sauve||r.modifie>r.sauve)&&Date.now()-(r.sauve||r.premier||r.modifie)>14*864e5;
  document.body.classList.toggle('vide',!plein);D('#accueil').hidden=plein;D('#app').hidden=!plein;
  D('#r-garmin').textContent=plein?'Données Garmin jusqu’au '+quandL(memoire.tables.mois.at(-1).jusquau+'T12:00:00')+'. Dernier import : '+quandL(r.importe)+'.':'';
  D('#r-sauve').textContent=(n?`${n} élément${n>1?'s':''} enregistré${n>1?'s':''} : coches, journal et réglages. `:'Aucune note personnelle pour l’instant. ')+'Dernière sauvegarde : '+quandL(r.sauve)+'.';
  D('#rappel').hidden=!vieux;theme()}
document.addEventListener('reglages',etatReglages);
const dit=(t,ko)=>{document.querySelectorAll('.message').forEach(e=>{e.textContent=t;e.className='message '+(ko?'ko':'ok');e.hidden=!t})};
document.querySelectorAll('input[data-import]').forEach(i=>i.addEventListener('change',async()=>{const f=i.files[0];if(!f)return;dit('Lecture du fichier…');
  try{const avant=!!memoire.tables.mois,r=await importe(await f.text());if(!memoire.reglages.premier)await regle('premier',Date.now());navigator.storage?.persist?.();dit(`C’est importé.${r.notes?` ${r.notes} notes personnelles restaurées.`:''}`);etatReglages();if(!avant){ouvre('semaine');scrollTo(0,0)}dash.redessine()}
  catch(e){dit(e.message||'L’import a échoué.',true)}i.value=''}));
document.querySelectorAll('[data-sauver]').forEach(b=>b.addEventListener('click',()=>{const u=URL.createObjectURL(new Blob([sauvegarde()],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download='sauvegarde-suivi-'+auj()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),6e4);regle('sauve',Date.now());dit('Sauvegarde envoyée dans tes téléchargements. Garde-la ailleurs que sur ce téléphone.')}));
document.querySelectorAll('[data-theme-choix]').forEach(b=>b.addEventListener('click',()=>{regle('theme',b.dataset.themeChoix)}));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',theme);
D('#effacer').addEventListener('click',()=>{D('#confirme').hidden=false;D('#effacer').hidden=true;D('#non').focus()});
D('#non').addEventListener('click',()=>{D('#confirme').hidden=true;D('#effacer').hidden=false});
D('#oui').addEventListener('click',async()=>{try{await efface();location.reload()}catch{dit('L’effacement a échoué.',true)}});

/* Installation */
let invite=null;const installee=()=>matchMedia('(display-mode: standalone)').matches;
const etatInst=()=>document.querySelectorAll('.installer').forEach(e=>{e.hidden=installee();e.querySelector('button').hidden=!invite;e.querySelector('.manuel').hidden=!!invite});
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
demarre().then(()=>{etatReglages();dash.redessine()}).catch(()=>{D('#accueil').hidden=false;dit('Le stockage de ce navigateur est bloqué. Ouvre l’application dans Chrome, hors navigation privée.',true)});

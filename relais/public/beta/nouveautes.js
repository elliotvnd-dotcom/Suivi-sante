/* Nouveautés : ce qui a changé, montré une seule fois après une mise à jour, puis gardé dans Réglages.
   À chaque publication : ajouter une entrée EN HAUT de la liste (numéro, date, 2 à 4 lignes courtes, en mots simples ; « Accroche.|suite » met l'accroche en gras ; t : titre, i : phrase d'introduction, facultatifs), puis changer VERSION dans sw.js.
   Si la mise à jour ajoute des courses au catalogue : mettre leur date d'ajout dans « courses ». La ligne « 6 nouvelles courses… » s'écrit alors toute seule, avec le vrai nombre. */
const NOUVEAU=[
  {v:'V1.1',d:'2026-12-28',t:'La V1.1 est là !',i:'Ton coach passe à la vitesse supérieure.',L:['Tout compte.|Pompes, gainage, vélo : ajoute-les, ton coach s’adapte.','Fini les exercices mystère.|Touche un nom, le geste s’anime sous tes yeux. D’autres arrivent.','Zéro séance oubliée.|Ajoute-les à Google Agenda, ou à un autre agenda, en quelques secondes.','Trouve ta prochaine course.|282 courses dans les Hauts-de-France, avec les prix et les montées complétés.','Ta forme se voit.|Suis ton cœur à allure égale, course après course.','Tes notes à l’abri.|Une sauvegarde chiffrée, dans ton Drive.']}];
/* Bienvenue : montrée une seule fois aux nouveaux, dès que leurs premières données sont lues. */
const BIENVENUE={t:'Bienvenue !',i:'Tes données sont lues. Un premier programme t’attend, à ton niveau.',L:['Choisis ta course.|Ton programme se cale dessus, jusqu’au jour J.','Dis comment c’était.|Après chaque sortie, note ton effort : ton coach ajuste la suite.','Apprends le bon geste.|Touche un exercice de renforcement illustré, il s’anime.','Garde tes notes.|Elles sont seulement sur ce téléphone : pense à les sauvegarder dans Réglages.']};
const versionA=()=>NOUVEAU[0].v;
let boiteN=null,aVoir=null;
/* Ce que ce téléphone n'a pas encore vu : rien à la première installation, tout ce qui a été sauté sinon */
const manqueesN=vue=>{const i=NOUVEAU.findIndex(n=>n.v===vue);return i<0?NOUVEAU:NOUVEAU.slice(0,i)};
function demarreN(){const vue=memoire.reglages.vue;if(!memoire.tables.mois){if(vue!==versionA())regle('vue',versionA());return}if(memoire.reglages.bienvenue){aVoir=[BIENVENUE];montreN();return}const L=manqueesN(vue);if(L.length){aVoir=L;montreN()}}
const occupeN=()=>saisie()||formS.some(o=>o.sale)||!!iq('#rt-texte').value.trim()||!!document.querySelector('dialog[open]')||!!document.activeElement?.matches('input,textarea,select,[contenteditable]')||document.hidden;
const listeN=n=>{const u=elt('ul','');k=n.courses?RACES.filter(r=>r.ajout===n.courses).length:0;u.append(...[...n.L,...(k?[`${k} nouvelle${k>1?'s':''} course${k>1?'s':''} dans la liste. Tu les retrouves en haut de Courses.`]:[])].map(t=>{const [a,b]=t.split('|'),l=elt('li','',b?'':a);if(b)l.append(elt('b','',a),' '+b);return l}));return u};
/* Notée vue avant de fermer : une relance en attente ne peut pas la rouvrir entre les deux */
const vuN=()=>{if(aVoir){if(aVoir[0]===BIENVENUE)regle('bienvenue',false);aVoir=null;regle('vue',versionA())}},fermeN=()=>{vuN();boiteN.close()};
function montreN(){if(!aVoir||iq('#app').hidden||occupeN())return;const [n,...av]=aVoir,bv=n===BIENVENUE,B=(c,t,f)=>{const b=elt('button',c,t);b.type='button';b.addEventListener('click',f);return b},c=elt('div','fex-c'),i=elt('div','fex-i'),h=elt('h2','',n.t||`Nouveautés de la ${n.v}`),ro=elt('div','ro');h.id='nv-t';h.tabIndex=-1;
  if(!boiteN){boiteN=elt('dialog','fex nouv');boiteN.setAttribute('aria-labelledby','nv-t');/* Vue seulement une fois refermée : une app coupée en plein milieu la remontrera */boiteN.addEventListener('cancel',vuN);boiteN.addEventListener('close',vuN);iq('#app').append(boiteN)}
  i.append(h);if(n.i)i.append(elt('p','',n.i));i.append(listeN(n));if(av.length){i.append(elt('h3','','Et depuis ta dernière version'));for(const x of av)i.append(elt('b','',x.v),listeN(x))}
  if(bv)ro.append(B('bt','Choisir ma course',()=>{fermeN();ouvre('courses',true);montreV('venir');scrollTo(0,0)}),B('bt b2','Plus tard',fermeN));
  else ro.append(B('bt','C’est parti',fermeN),B('bt b2','Faire un retour',()=>{fermeN();ouvre('reglages',true);const d=deplie('#retour');d.open=true;d.scrollIntoView({block:'start'});iq('#rt-texte').focus({preventScroll:true})}));
  i.append(elt('p','mu',bv?'Une question, un souci ? Écris-le dans Réglages, « Faire un retour ».':'Une idée, un souci ? La prochaine version se construit avec toi.'),ro);c.append(i);boiteN.replaceChildren(c);boiteN.showModal();h.focus()}
/* Reportée pendant une saisie : on réessaie quand elle est finie */
document.addEventListener('visibilitychange',()=>setTimeout(montreN,400));document.addEventListener('focusout',()=>setTimeout(montreN,1500));dash.onData(()=>{if(aVoir)setTimeout(montreN,1500)});
iq('#nv-v').textContent=`Tu as la ${versionA()}`;iq('#nv-liste').append(...NOUVEAU.flatMap(n=>[elt('h3','',`${n.v}, ${new Date(n.d+'T12:00:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}`),listeN(n)]));

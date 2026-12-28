/* Sauvegarde chiffrée (AES-256, clé tirée du mot de passe) et code d'accès au journal */
const CH='suivi-sante-chiffre',TOURS=600000,octets=n=>crypto.getRandomValues(new Uint8Array(n)),enB=u=>{let s='';u=new Uint8Array(u);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},deB=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const secret=t=>crypto.subtle.importKey('raw',new TextEncoder().encode(t.normalize('NFKC')),'PBKDF2',false,['deriveKey','deriveBits']);
const cleDe=async(mdp,sel,n)=>crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:sel,iterations:n},await secret(mdp),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const chiffre=async(cle,t)=>{const iv=octets(12);return {iv:enB(iv),donnees:enB(await crypto.subtle.encrypt({name:'AES-GCM',iv},cle,new TextEncoder().encode(t)))}};
const dechiffre=async(cle,o)=>new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:deB(o.iv)},cle,deB(o.donnees)));
async function poseMdp(mdp){const sel=octets(16),cle=await cleDe(mdp,sel,TOURS);await regle('coffre',{cle,sel:enB(sel),tours:TOURS,temoin:await chiffre(cle,'ok')})}
async function bonMdp(mdp){const c=memoire.reglages.coffre;if(!c)return false;try{return await dechiffre(await cleDe(mdp,deB(c.sel),c.tours),c.temoin)==='ok'}catch{return false}}
async function fichierSauve(){const c=memoire.reglages.coffre,t=JSON.stringify({...JSON.parse(sauvegarde()),reglages:{theme:memoire.reglages.theme,code:memoire.reglages.code||null,finZip:memoire.reglages.finZip||null}});return JSON.stringify({format:CH,version:1,cree:new Date().toISOString(),sel:c.sel,tours:c.tours,...await chiffre(c.cle,t)})}
async function ouvreSauve(f,mdp){if(f.version!==1||!f.sel||!f.iv||!f.donnees||!(f.tours>=1e5&&f.tours<=5e6))throw new Error('Cette sauvegarde est abîmée.');let t;try{t=await dechiffre(await cleDe(mdp,deB(f.sel),f.tours),f)}catch{throw new Error('Mot de passe incorrect, ou sauvegarde abîmée.')}
  const o=JSON.parse(t),r=await importe(t);if(o.reglages?.code)await regle('code',o.reglages.code);await regle('finZip',o.reglages?.finZip||null);if(o.reglages?.theme)await regle('theme',o.reglages.theme);await poseMdp(mdp);await regle('sauve',Date.parse(f.cree)||Date.now());return r}
/* Rappel sur toutes les pages : après 3 jours si rien n'a jamais été sauvegardé, après 7 jours ensuite, et seulement si des notes ont changé. « Plus tard » le cache un jour ; le point sur Réglages reste. */
let svDit=null;
function sauveDue(){const r=memoire.reglages,n=Object.keys(memoire.perso).length,j=Math.floor((Date.now()-(r.sauve||r.premier||r.modifie||Date.now()))/864e5);return n&&r.modifie&&(!r.sauve||r.modifie>r.sauve)&&j>=(r.sauve?7:3)?{j,jamais:!r.sauve,fort:!r.sauve||j>=14}:null}
function rendRappel(){const x=sauveDue(),r=memoire.reglages,e=iq('#rappel'),vu=!!svDit||!!x&&!(Date.now()<(r.rappelApres||0));e.hidden=!vu||!memoire.tables.mois;e.classList.toggle('fort',!svDit&&!!x?.fort);iq('.engr').classList.toggle('point',!!x);iq('.engr').setAttribute('aria-label',x?'Réglages, sauvegarde à faire':'Réglages');if(!vu)return;
  iq('#rap-t').textContent=svDit?svDit.ko?'Sauvegarde non faite':'Sauvegarde faite':x.jamais?'Tes notes n’ont jamais été sauvegardées':`Ta dernière sauvegarde date de ${x.j} jours`;iq('#rap-p').textContent=svDit?svDit.t:'Si tu perds ce téléphone, tes notes, tes efforts et ton journal sont perdus.';iq('#rap-oui').hidden=!!svDit&&!svDit.ko;iq('#rap-oui').textContent=svDit?.ko?'Réessayer':'Sauvegarder maintenant';iq('#rap-non').textContent=svDit&&!svDit.ko?'OK':'Plus tard'}
iq('#rap-non').addEventListener('click',()=>{const fait=svDit&&!svDit.ko;svDit=null;if(fait)rendRappel();else regle('rappelApres',Date.now()+864e5)});
/* Le résultat s'affiche là où on a touché le bouton : dans Réglages, ou dans le rappel */
const ditS=(t,ko)=>{dit(t,ko);svDit=t&&onglet!=='reglages'?{t,ko}:null;rendRappel()};
/* Première sauvegarde : le mot de passe se choisit sur place, puis la sauvegarde part aussitôt */
let boiteM=null;function demandeMdp(partage){if(!boiteM){boiteM=elt('dialog','fex mdp');boiteM.setAttribute('aria-labelledby','sv-t');boiteM.addEventListener('close',()=>boiteM.replaceChildren());iq('#app').append(boiteM)}
  const c=elt('div','fex-c'),f=elt('form','fex-i champs'),h=elt('h2','','Choisis un mot de passe'),ko=elt('p','ko'),I=(l)=>{const i=elt('input','');i.type='password';i.autocomplete='new-password';i.placeholder=l;i.setAttribute('aria-label',l);return i},a=I('8 caractères ou plus'),b=I('Le même, pour vérifier'),av=elt('p',''),ok=elt('button','bt','Créer et sauvegarder'),x=elt('button','fex-x','Fermer');h.id='sv-t';ko.hidden=true;ko.setAttribute('role','alert');ok.type='submit';x.type='button';x.addEventListener('click',()=>boiteM.close());
  av.append(elt('b','','Personne ne peut le retrouver. '),'Note-le en lieu sûr : sans lui, tes sauvegardes sont illisibles.');f.append(h,elt('p','','Il chiffre tes sauvegardes. Tu ne le choisis qu’une fois : ensuite, un seul geste suffit.'),a,b,av,ko,ok);
  f.addEventListener('submit',async e=>{e.preventDefault();const non=t=>{ko.textContent=t;ko.hidden=false};if(a.value.length<8)return non('Choisis au moins 8 caractères.');if(a.value!==b.value)return non('Les deux mots de passe sont différents.');ok.disabled=true;ok.textContent='Création…';try{await poseMdp(a.value)}catch{ok.disabled=false;ok.textContent='Créer et sauvegarder';return non('L’enregistrement a échoué. Réessaie.')}boiteM.close();lanceS(partage)});
  c.append(f);boiteM.replaceChildren(x,c);boiteM.showModal();a.focus()}
const lanceS=partage=>sauve(partage).catch(()=>ditS('La sauvegarde a échoué. Réessaie.',true));
/* Partage vers Drive ou autre ; à défaut, téléchargement. L'extension .txt est la seule que le partage d'Android accepte ici. */
async function sauve(partage){
  if(!memoire.reglages.coffre){demandeMdp(partage);return}
  dit('Chiffrement…');const f=new File([await fichierSauve()],'sauvegarde-suivi-'+auj()+'.txt',{type:'text/plain'});
  if(partage&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});await regle('sauve',Date.now());ditS('Sauvegarde envoyée. Vérifie qu’elle est bien arrivée dans Drive.');return}catch(e){if(e.name==='AbortError'){dit('');return}}}
  const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),6e4);await regle('sauve',Date.now());ditS('Le fichier chiffré est dans tes téléchargements. Range-le dans Drive : sur ce téléphone seul, il ne te protège pas.')}
document.querySelectorAll('[data-sauver]').forEach(b=>b.addEventListener('click',()=>lanceS(b.dataset.sauver!=='fichier')));
iq('#mdp-form').addEventListener('submit',async e=>{e.preventDefault();const a=iq('#mdp-1').value,b=iq('#mdp-2').value;if(a.length<8){dit('Choisis au moins 8 caractères.',true);return}if(a!==b){dit('Les deux mots de passe sont différents.',true);return}
  const k=e.submitter;k.disabled=true;dit('Création de la clé…');try{await poseMdp(a);iq('#mdp-1').value=iq('#mdp-2').value='';iq('#mdp-changer').open=false;dit('Mot de passe enregistré. Note-le en lieu sûr, puis fais une première sauvegarde.')}catch{dit('L’enregistrement a échoué. Réessaie.',true)}k.disabled=false});

/* Code du journal : il protège des regards dans l'application. Oublié, il se retire avec le mot de passe de sauvegarde. */
const empreinte=async(code,sel)=>enB(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:deB(sel),iterations:200000},await secret(code),256));
const vDit=t=>{const e=iq('#v-dit');e.textContent=t||'';e.hidden=!t};
function rendVerrou(){iq('#i-coffre').hidden=coffreFerme;iq('#i-verrou').hidden=!coffreFerme;iq('#v-fermer').hidden=!memoire.reglages.code;iq('#v-oubli').hidden=true;if(!coffreFerme)taille()}
function ferme(){if(!memoire.reglages.code||coffreFerme)return;iBrouillon();coffreFerme=true;iq('#v-code').value='';vDit('');rendVerrou();dash.change()}
function ouvreCoffre(){coffreFerme=false;iq('#v-code').value='';vDit('');rendVerrou();dash.change()}
iq('#v-form').addEventListener('submit',async e=>{e.preventDefault();const r=memoire.reglages,x=r.essais||{n:0,jusqua:0};if(Date.now()<x.jusqua){vDit(`Trop d’essais. Réessaie dans ${Math.ceil((x.jusqua-Date.now())/1000)} secondes.`);return}
  if(await empreinte(iq('#v-code').value,r.code.sel)===r.code.h){await regle('essais',null);ouvreCoffre();return}const n=x.n+1;await regle('essais',{n,jusqua:n>=5?Date.now()+3e4:0});iq('#v-code').value='';vDit(n>=5?'Trop d’essais. Attends 30 secondes.':'Code incorrect.')});
iq('#v-perdu').addEventListener('click',()=>{iq('#v-oubli').hidden=false;iq('#v-mdp').focus()});
iq('#v-oubli').addEventListener('submit',async e=>{e.preventDefault();vDit('Vérification…');if(await bonMdp(iq('#v-mdp').value)){iq('#v-mdp').value='';await regle('code',null);await regle('essais',null);ouvreCoffre();etatReglages();iDit('Le code est retiré. Tu peux en créer un nouveau dans Réglages.')}else vDit('Mot de passe de sauvegarde incorrect.')});
iq('#v-fermer').addEventListener('click',()=>{ferme();scrollTo(0,0)});
iq('#code-form').addEventListener('submit',async e=>{e.preventDefault();const a=iq('#code-1').value,b=iq('#code-2').value;if(!memoire.reglages.coffre){dit('Crée d’abord ton mot de passe de sauvegarde : il servira si tu oublies le code.',true);return}if(!/^\d{4,8}$/.test(a)){dit('Le code doit contenir 4 à 8 chiffres.',true);return}if(a!==b){dit('Les deux codes sont différents.',true);return}
  const sel=enB(octets(16));await regle('code',{sel,h:await empreinte(a,sel)});iq('#code-1').value=iq('#code-2').value='';rendVerrou();dit('Code créé. Le journal se verrouille à la fermeture de l’app et après une minute d’absence.')});
iq('#code-retirer').addEventListener('click',async()=>{if(coffreFerme){dit('Ouvre d’abord ton journal avec le code.',true);return}await regle('code',null);rendVerrou();dit('Le code est retiré.')});
let parti=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)parti=Date.now();else if(parti&&Date.now()-parti>6e4)ferme()});

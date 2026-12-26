/* Journal intime : une note de 1 à 5 et un texte libre par jour, puis le lien avec les mesures Garmin. Tout reste sur le téléphone. */
const NOTES=[null,'Très dure','Difficile','Correcte','Bonne','Excellente'],iq=s=>document.querySelector(s);
let iJour=auj(),iNote=null,iTouche=false,iMois=iJour.slice(0,7),iNb=5,iPret=false,iAtt;
const pages=()=>dash.data('intime').data,page=d=>memoire.perso['intime/'+d];
const enLettres=d=>{const n=ec(d);return n===0?'Aujourd’hui':n===-1?'Hier':JS[JD(d).getUTCDay()].replace(/^./,c=>c.toUpperCase())+' '+jr(d)};
const iDit=(t,ko)=>{const e=iq('#i-dit');e.textContent=t||'';e.className=ko?'ko':'ok';e.hidden=!t};
const taille=()=>{const t=iq('#i-texte');t.style.height='auto';if(t.scrollHeight)t.style.height=Math.max(132,t.scrollHeight+2)+'px'};
function iEtat(){
  iq('#i-date').value=iJour;iq('#i-date').max=auj();iq('#i-quand').textContent=enLettres(iJour);
  document.querySelectorAll('#i-notes button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.note===iNote));
  iq('#i-suppr').hidden=!page(iJour);iq('#i-oui').hidden=true;taille()}
function iCharge(d){iJour=d;const p=page(d)||{};iNote=p.note||null;iq('#i-texte').value=p.texte||'';iTouche=false;iEtat();
  const j=iq('#j-date');if(j&&!touche&&d>=j.min){j.value=d;charge()}}
/* Brouillon : ce qui est en cours d'écriture survit à une fermeture de l'application */
const iBrouillon=()=>{clearTimeout(iAtt);if(iTouche)regle('brouillon',{jour:iJour,note:iNote,texte:iq('#i-texte').value})};
const iChange=()=>{iTouche=true;iDit('');clearTimeout(iAtt);iAtt=setTimeout(iBrouillon,500)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)iBrouillon()});
async function iEnregistre(){
  const texte=iq('#i-texte').value.trim();if(!iNote&&!texte){iDit('Choisis une note ou écris quelques mots.',true);return false}
  clearTimeout(iAtt);try{await fiche('intime',iJour).set({note:iNote,texte});iTouche=false;await regle('brouillon',null);navigator.storage?.persist?.();return true}catch{iDit('L’enregistrement a échoué. Réessaie.',true);return false}}
/* Changer de jour ne perd jamais un texte commencé : il est enregistré d'abord */
async function iVers(d,haut){
  if(!d||d>auj())return;const avant=iJour;let garde=false;
  if(iTouche&&d!==iJour&&(iNote||iq('#i-texte').value.trim())){if(!await iEnregistre()){iq('#i-date').value=iJour;return}garde=true}
  iCharge(d);iMois=d.slice(0,7);iDit(garde?`Ta page du ${jr(avant)} est enregistrée.`:'');dash.redessine();if(haut)iq('#i-carte').scrollIntoView({block:'center',behavior:'smooth'})}
iq('#i-notes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=+b.dataset.note;iNote=iNote===n?null:n;iChange();iEtat()});
iq('#i-texte').addEventListener('input',()=>{iChange();taille()});
iq('#i-date').addEventListener('change',e=>{if(e.target.value&&e.target.validity.valid)iVers(e.target.value);else e.target.value=iJour});
iq('#i-ok').addEventListener('click',async e=>{e.target.disabled=true;if(await iEnregistre()){iEtat();iDit('C’est enregistré.')}e.target.disabled=false});
iq('#i-suppr').addEventListener('click',()=>{iq('#i-oui').hidden=false;iq('#i-suppr').hidden=true;iq('#i-non').focus()});
iq('#i-non').addEventListener('click',()=>iEtat());
iq('#i-efface').addEventListener('click',async()=>{try{await fiche('intime',iJour).delete();clearTimeout(iAtt);await regle('brouillon',null);iCharge(iJour);iDit('Cette page est supprimée.')}catch{iDit('La suppression a échoué. Réessaie.',true)}});
document.querySelectorAll('[data-im]').forEach(b=>b.addEventListener('click',()=>{const d=new Date(Date.UTC(+iMois.slice(0,4),+iMois.slice(5)-1+(+b.dataset.im),1)).toISOString().slice(0,7);if(d<=auj().slice(0,7)){iMois=d;dash.redessine()}}));
iq('#i-plus').addEventListener('click',()=>{iNb+=10;dash.redessine()});
dash.onData(()=>{if(!iPret){iPret=true;const b=memoire.reglages.brouillon;if(b&&b.jour){iJour=b.jour;iNote=b.note||null;iq('#i-texte').value=b.texte||'';iTouche=true;iMois=iJour.slice(0,7);iEtat();iDit('Brouillon retrouvé. Pense à l’enregistrer.')}else iCharge(iJour)}else if(!iTouche&&!iq('#i-oui').contains(document.activeElement)){const t=iq('#i-texte');if((page(iJour)?.texte||'')!==t.value||(page(iJour)?.note||null)!==iNote)iCharge(iJour)}});
const elt=(b,c,t)=>{const e=document.createElement(b);if(c)e.className=c;if(t!=null)e.textContent=t;return e};

/* Le mois en couleurs */
dash.draw('imois',el=>{const [a,m]=[+iMois.slice(0,4),+iMois.slice(5)],n=new Date(Date.UTC(a,m,0)).getUTCDate(),v=(new Date(Date.UTC(a,m-1,1)).getUTCDay()+6)%7,J=auj();
  iq('#i-titre-mois').textContent=(MO[m-1]+' '+a).replace(/^./,c=>c.toUpperCase());iq('[data-im="1"]').disabled=iMois>=J.slice(0,7);
  const C=['L','M','M','J','V','S','D'].map(l=>elt('span','jl',l));for(let i=0;i<v;i++)C.push(elt('span'));
  for(let i=1;i<=n;i++){const d=iMois+'-'+String(i).padStart(2,'0'),p=page(d),b=elt('button',p?(p.note?'niv'+p.note:'txt'):'',i);b.type='button';b.disabled=d>J;if(d===iJour)b.setAttribute('aria-current','date');b.setAttribute('aria-label',jr(d)+(p?', '+(p.note?NOTES[p.note]:'texte sans note'):', rien'));b.addEventListener('click',()=>iVers(d,true));C.push(b)}
  el.replaceChildren(...C);const N=pages().filter(p=>p.id.startsWith(iMois)&&p.note),r=iq('#i-resume');r.textContent=N.length?`${N.length} journée${N.length>1?'s':''} notée${N.length>1?'s':''}, ${nb(N.reduce((x,p)=>x+p.note,0)/N.length,1)} sur 5 en moyenne.`:'Aucune journée notée ce mois-ci.'});

/* Dernières pages */
const contexte=d=>{const j=ok('jours')&&dash.data('jours').data.find(x=>x.date===d);if(!j)return '';const k=ok('courses')?dash.data('courses').data.filter(c=>c.date===d).reduce((x,c)=>x+c.km,0):0;
  return [j.heures!=null&&'Nuit d’avant : '+hm(j.heures),j.stress_jour!=null&&'stress '+Math.round(j.stress_jour),k>0&&'course de '+nb(k,1)+' km'].filter(Boolean).join(' · ')};
dash.draw('ipages',el=>{const f=simple(iq('#i-cherche').value.trim()),R=[...pages()].sort((a,b)=>a.id<b.id?1:-1).filter(p=>!f||simple([p.texte,NOTES[p.note]||'',enLettres(p.id),MO[+p.id.slice(5,7)-1]].join(' ')).includes(f));iq('#i-trouve').textContent=f?`${R.length} page${R.length>1?'s':''} trouvée${R.length>1?'s':''}`:'';iq('#i-plus').hidden=R.length<=iNb;
  el.replaceChildren(...(R.length?R.slice(0,iNb).map(p=>{const a=elt('button','page');a.type='button';const h=elt('span','ph');h.append(elt('b','',enLettres(p.id)));if(p.note)h.append(elt('span','pt niv'+p.note,NOTES[p.note]));a.append(h);if(p.texte)a.append(elt('span','px',p.texte));const c=contexte(p.id);if(c)a.append(elt('small','',c));a.addEventListener('click',()=>iVers(p.id,true));return a}):[elt('p','mu',f?'Aucune page ne contient ces mots.':'Tes pages apparaîtront ici.')]))});

/* Lien entre la note du jour et les mesures : corrélation de rangs, avec un seuil qui dépend du nombre de journées */
const rangs=V=>{const o=V.map((v,i)=>[v,i]).sort((a,b)=>a[0]-b[0]),r=[];for(let i=0;i<o.length;){let j=i;while(j<o.length&&o[j][0]===o[i][0])j++;for(let k=i;k<j;k++)r[o[k][1]]=(i+j-1)/2;i=j}return r};
const lien=(X,Y)=>{const a=rangs(X),b=rangs(Y),m=(X.length-1)/2;let p=0,u=0,w=0;a.forEach((x,i)=>{p+=(x-m)*(b[i]-m);u+=(x-m)**2;w+=(b[i]-m)**2});return u&&w?p/Math.sqrt(u*w):0};
const MINI=10,MES=[
  ['La nuit d’avant','heures',0,'Durée de sommeil',hm,'tu as dormi plus longtemps','tu as dormi moins longtemps'],['La nuit d’avant','score',0,'Score de sommeil',nb,'ton score de sommeil est plus haut','ton score de sommeil est plus bas'],['La nuit d’avant','stress_nuit',0,'Stress de la nuit',nb,'ta nuit a été plus agitée','ta nuit a été plus calme'],['La nuit d’avant','batterie',0,'Body Battery au réveil',nb,'ta Body Battery est plus haute au réveil','ta Body Battery est plus basse au réveil'],
  ['Le jour même','stress_jour',0,'Stress de jour',nb,'ton stress de jour est plus haut','ton stress de jour est plus bas'],['Le jour même','pas',0,'Pas',nb,'tu marches plus','tu marches moins'],['Le jour même','course',0,'Jours de course',v=>Math.round(100*v)+' %','tu as couru','tu n’as pas couru'],
  ['La nuit d’après','stress_nuit',1,'Stress de la nuit',nb,'la nuit qui suit est plus agitée','la nuit qui suit est plus calme'],['La nuit d’après','score',1,'Score de sommeil',nb,'la nuit qui suit est mieux notée','la nuit qui suit est moins bien notée']];
dash.calc('humeur',{inputs:['intime','jours'],fn:(P,J)=>{const M=new Map(J.map(j=>[j.date,j])),N=P.filter(p=>p.note),moy=V=>V.reduce((x,y)=>x+y,0)/V.length;
  const L=MES.map(([groupe,k,s,nom,f,plusT,moins])=>{const D=N.map(p=>[p.note,M.get(plus(p.id,s))?.[k]]).filter(x=>x[1]!=null),h=D.filter(x=>x[0]>=4).map(x=>x[1]),b=D.filter(x=>x[0]<=3).map(x=>x[1]);
    if(D.length<MINI||h.length<4||b.length<4)return null;const r=lien(D.map(x=>x[0]),D.map(x=>x[1])),z=Math.abs(r)*Math.sqrt(D.length-1);
    return {groupe,nom,n:D.length,haut:f(moy(h)),bas:f(moy(b)),r,z,force:z>=2.6?'Net':z>=2?'Possible':'Aucun',phrase:r>0?plusT:moins,apres:s===1}}).filter(Boolean);
  return [{notees:N.length,mesurees:N.filter(p=>{const j=M.get(p.id);return j&&(j.heures!=null||j.stress_jour!=null)}).length,lignes:L}]}});
dash.draw('humeur',el=>{const g=dash.data('humeur');if(g.status!=='ok'){el.textContent='—';return}const {notees,mesurees,lignes:L}=g.data[0];el.replaceChildren();
  if(!L.length){const p=elt('p','',mesurees<MINI?`${mesurees} journée${mesurees>1?'s':''} sur ${MINI} pour lancer la comparaison.`:'Il faut au moins 4 journées notées 4 ou 5, et 4 notées de 1 à 3.'),b=elt('div','jauge'),i=elt('i');i.style.width=Math.min(100,100*mesurees/MINI)+'%';b.append(i);el.append(p,b);
    if(notees>mesurees)el.append(elt('p','mu',`${notees-mesurees} journée${notees-mesurees>1?'s':''} notée${notees-mesurees>1?'s':''} en attente de tes mesures Garmin : elles compteront après ton prochain import.`));return}
  const F=L.filter(l=>l.force!=='Aucun').sort((a,b)=>b.z-a.z);
  el.append(elt('p','',F.length?(F[0].apres?`Après tes journées les mieux notées, ${F[0].phrase}.`:`Tu notes mieux tes journées quand ${F[0].phrase}.`)+(F[0].force==='Possible'?' À confirmer avec plus de journées.':''):'Pour l’instant, aucun lien clair entre tes notes et tes mesures.'));
  const w=elt('div','wrap'),t=elt('table'),h=t.createTHead().insertRow();['Moyenne','Notes 4-5','Notes 1-3','Lien'].forEach(x=>h.append(elt('th','',x)));const c=t.createTBody();let q0='';
  for(const l of L){if(l.groupe!==q0){q0=l.groupe;const r=c.insertRow(),x=elt('th','grp',q0);x.colSpan=4;x.scope='rowgroup';r.append(x)}const r=c.insertRow();r.append(elt('td','',l.nom),elt('td','',l.haut),elt('td','',l.bas),elt('td','f'+l.force,l.force))}w.append(t);el.append(w)});

/* Recherche dans les pages */
const simple=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
iq('#i-cherche').addEventListener('input',()=>{iNb=5;dash.draw('ipages')});

/* Humeur du mois, dans le Bilan */
dash.draw('humois',el=>{el.replaceChildren();if(coffreFerme){el.append(elt('p','mu','Ton journal est verrouillé. Ouvre-le avec ton code pour voir cette partie.'));return}if(!ok('mois'))return;
  const m=cur().mois,N=pages().filter(p=>p.note),de=x=>N.filter(p=>p.id.startsWith(x)).map(p=>p.note),moy=V=>V.reduce((a,b)=>a+b,0)/V.length,av=k=>new Date(Date.UTC(+m.slice(0,4),+m.slice(5)-1-k,1)).toISOString().slice(0,7),V=de(m),W=de(av(1));
  if(!V.length){el.append(elt('p','','Aucune journée notée ce mois-ci.'));return}
  el.append(elt('p','',`${V.length} journée${V.length>1?'s':''} notée${V.length>1?'s':''}, ${nb(moy(V),1)} sur 5 en moyenne${W.length>=3&&V.length>=3?`, contre ${nb(moy(W),1)} en ${nm(av(1))}`:''}.`));
  const r=elt('div','rep');for(let i=5;i;i--){const n=V.filter(v=>v===i).length,b=elt('span','rb'),f=elt('i','niv'+i);f.style.width=100*n/V.length+'%';b.append(f);r.append(elt('span','',NOTES[i]),b,elt('span','',String(n)))}el.append(r);
  const H=[5,4,3,2,1,0].map(k=>[av(k),de(av(k))]).filter(x=>x[1].length>=3);if(H.length>=2){el.append(elt('h3','','Moyenne par mois'));const h=elt('div','rep');for(const [x,U] of H){const b=elt('span','rb'),f=elt('i','niv'+Math.round(moy(U)));f.style.width=20*moy(U)+'%';b.append(f);h.append(elt('span','',MC[+x.slice(5)-1].replace(/^./,c=>c.toUpperCase())),b,elt('span','',nb(moy(U),1)))}el.append(h)}});

/* Activités ponctuelles : quelques pompes au réveil, du gainage, une sortie à vélo. Notées en quelques touches, elles comptent dans la charge et dans le programme.
   Elles sont rangées avec les notes d'effort (clé effort/x-…), donc déjà comprises dans les sauvegardes.
   Ce qu'elles changent :
   - la charge de Foster (minutes × effort), donc la monotonie et la contrainte ;
   - le renforcement : un gainage récent dispense de celui de la séance, et 20 minutes de renforcement des jambes dans la journée valent une séance ;
   - les courses, par une proposition à accepter : pas d'intensité au lendemain d'un effort dur des jambes, et un footing plus court si vélo, marche ou natation dépassent 15 % de la charge prévue de la semaine.
   Des pompes ou du gainage ne raccourcissent jamais une course. Les seuils (30 et 20 minutes, effort 5, 15 %) sont des choix prudents de l'application, pas des valeurs tirées d'une étude. */
const ACTS={pompes:{nom:'Pompes',dit:n=>`${n} pompe${n>1?'s':''}`,def:20,pas:5},gainage:{nom:'Gainage',min:true,dit:n=>`${n} min de gainage`,def:3,pas:1},squats:{nom:'Squats',dit:n=>`${n} squat${n>1?'s':''}`,def:20,pas:5,jambes:true},fentes:{nom:'Fentes',dit:n=>`${n} fente${n>1?'s':''}`,def:20,pas:5,jambes:true},abdos:{nom:'Abdos',dit:n=>`${n} abdo${n>1?'s':''}`,def:20,pas:5},tractions:{nom:'Tractions',dit:n=>`${n} traction${n>1?'s':''}`,def:5,pas:1},
  renfo:{nom:'Séance de renfo',min:true,dit:n=>`${n} min de renforcement`,def:30,pas:5,jambes:true,type:'Renforcement'},velo:{nom:'Vélo',min:true,dit:n=>`${n} min de vélo`,def:30,pas:5,jambes:true,endurance:true,type:'Vélo'},marche:{nom:'Marche',min:true,dit:n=>`${n} min de marche`,def:30,pas:5,jambes:true,endurance:true,type:'Marche'},natation:{nom:'Natation',min:true,dit:n=>`${n} min de natation`,def:30,pas:5,endurance:true,type:'Natation'},autre:{nom:'Autre sport',min:true,dit:n=>`${n} min d’un autre sport`,def:30,pas:5,jambes:true,endurance:true,type:'Autre'}};
const REP=6,maxA=k=>ACTS[k].min?600:2000,minA=(k,n)=>ACTS[k].min?n:n*REP/60;/* une répétition compte 6 secondes, pauses comprises : c'est une estimation */
/* Les exercices d'une activité. Les anciennes séances n'avaient qu'un type et une durée. */
const exA=x=>{const L=Array.isArray(x.ex)?x.ex.filter(e=>e&&Object.hasOwn(ACTS,e.k)&&e.n>0):[];return L.length?L:[{k:Object.keys(ACTS).find(k=>ACTS[k].type===x.type)||'autre',n:x.min}]};
const chargeA=x=>Math.round(x.min*x.r),partA=(x,f)=>exA(x).reduce((a,e)=>a+(f(ACTS[e.k])?minA(e.k,e.n):0),0),enduA=x=>Math.round(partA(x,a=>a.endurance)*x.r);
const ditA=x=>exA(x).map(e=>ACTS[e.k].dit(e.n)).join(', '),semaineA=l=>autresF().filter(x=>x.date>=l&&x.date<=plus(l,6));
/* Renforcement et petites activités : le programme de course ne les compte pas dans la charge prévue, on ne les compare donc pas avec elle */
const horsA=l=>semaineA(l).reduce((a,x)=>a+chargeA(x)-enduA(x),0);
/* Une journée avec 20 minutes de renforcement, jambes comprises, vaut une séance */
const joursRfA=l=>[...d3.group(semaineA(l),x=>x.date)].filter(([,L])=>L.some(x=>!x.ex&&x.type==='Renforcement')||d3.sum(L,x=>partA(x,a=>!a.endurance))>=20&&L.some(x=>partA(x,a=>a.jambes&&!a.endurance)>0)).map(([d])=>d);
/* Gainage déjà fait dans les deux jours avant une séance de renforcement, ou le jour même */
function gainA(l,d){const L=autresF().filter(x=>x.date>=l&&x.date>=plus(d,-2)&&x.date<=d).map(x=>({date:x.date,n:d3.sum(exA(x),e=>e.k==='gainage'?e.n:0)})).filter(x=>x.n),n=d3.sum(L,x=>x.n);return n>=4?{n,date:d3.max(L,x=>x.date)}:null}

/* Un effort dur des jambes : au moins 30 minutes, à 5 sur 10 ou plus */
const dureA=x=>x.r>=5&&partA(x,a=>a.jambes)>=30;
/* Propositions pour les courses, montrées avec les autres ajustements */
function proposeA(R,suite,X,libre){const J=auj(),l=lundiD(J),al=baseF(principale().debut).al,pose=(p,n,raison,acts)=>{const q={...n,acts};q.r=cibleF({...p,...q});q.charge=prevuF({...p,...q},al);R.push({p,n:q,raison})},pris=p=>!libre(p)||R.some(r=>r.p===p),quand=d=>d===J?'d’aujourd’hui':'d’hier';
  const dur=autresF().filter(x=>x.date>=plus(J,-1)&&x.date<=J&&dureA(x)).sort((a,b)=>chargeA(b)-chargeA(a))[0];
  if(dur){const p=suite.find(p=>p.date>=dur.date&&p.date<=plus(dur.date,1)&&(INT.includes(p.type)||p.bloc)&&!pris(p));if(p){const km=INT.includes(p.type)?Math.min(p.km,8):p.km;pose(p,{type:INT.includes(p.type)?'Footing facile':p.type,km,dplus:INT.includes(p.type)?0:p.dplus||0,bloc:false,titre:`${kmP(km)} km en aisance`,bpm:zTx('135-150 bpm'),detail:zTx('Au-dessus de 150 bpm, ralentis ou marche une minute.')},`ton activité ${quand(dur.date)} (${ditA(dur)}, effort ${dur.r} sur 10) a déjà fatigué tes jambes`,[dur.id])}}
  /* Une activité ne change qu'une seule course : celle déjà allégée ci-dessus ne compte pas une deuxième fois */
  const vus=new Set([...R.flatMap(r=>r.n.acts||[]),...X.W.flatMap(p=>memoire.perso['ajustements/'+p.id]?.acts||[])]),L=semaineA(l).filter(x=>x.date<=J&&enduA(x)>0&&!vus.has(x.id)),plusA=d3.sum(L,enduA),marge=.15*X.prevu,deja=X.W.some(p=>memoire.perso['ajustements/'+p.id]?.surplus);
  if(X.prevu&&plusA>marge&&!deja){const p=suite.find(p=>p.debut===l&&p.type==='Footing facile'&&!pris(p));if(p){const km=Math.max(Math.min(4,p.km),Math.ceil(p.km)/2,DEMI(p.km-(plusA-marge)/(al*3)));if(km<p.km)pose(p,{type:p.type,km,titre:`${kmP(km)} km en aisance`,bpm:p.bpm,detail:p.detail||'',surplus:true},`tes activités à côté ajoutent ${nb(100*plusA/X.prevu)} % à la charge prévue cette semaine`,L.map(x=>x.id))}}}
/* Un refus garde sa cause : la même activité ne redemande pas la même chose sur une autre séance */
const causeA=n=>n.acts?{acts:n.acts,...(n.surplus?{surplus:true}:{})}:{};
/* Une activité corrigée ou supprimée retire l'ajustement qu'elle avait causé. S'il est encore utile, il sera proposé de nouveau. */
async function libereA(id){const J=auj(),P=ok('plan')?dash.data('plan').data:[];for(const p of P)if(p.date>=J&&memoire.perso['ajustements/'+p.id]?.acts?.includes(id))await fiche('ajustements',p.id).delete()}

/* Ce que l'activité change, en clair */
function effetA(x){const L=[],J=auj(),l=lundiD(x.date),D=ACTS;L.push(`Charge : +${nb(chargeA(x))}, soit environ ${nb(x.min)} min × effort ${x.r}.`);if(!ok('plan','courses'))return {L};
  const P=dash.data('plan').data,W=P.filter(p=>p.debut===l),force=exA(x).every(e=>!D[e.k].endurance);
  if(W.length&&joursRfA(l).includes(x.date)&&partA(x,a=>!a.endurance)>0)L.push('Renforcement : cette journée compte comme une séance de ta semaine.');
  else if(W.length&&exA(x).some(e=>e.k==='gainage')){const S=placeR(l),r=renfoS(W).find(r=>r.date>=J&&!S[r.i]&&gainA(l,r.date));if(r)L.push(`Renforcement de ${r.quand.toLowerCase()} : ton gainage est déjà fait, tu peux sauter cet exercice.`)}
  const R=propositions().filter(r=>r.n.acts?.includes(x.id));
  if(R.length)L.push(...R.map(({p,n})=>`Course de ${jourC(p.date).toLowerCase().replace(/\.$/,'')} : je te propose ${n.titre} au lieu de ${p.titre}.`));
  else if(P.some(p=>p.date>=J&&p.km))L.push(dureA(x)?'Tes courses ne changent pas : aucune séance intense à alléger juste après.':force?'Tes courses ne changent pas : cet effort ne pèse pas assez sur tes jambes.':'Tes courses ne changent pas : tu gardes assez de marge cette semaine.');
  return {L,propose:R.length>0}}

/* La fenêtre de saisie */
let boiteA=null,aS=null;
const totalA=()=>{const m=Object.entries(aS.q).reduce((a,[k,n])=>a+minA(k,n),0);return m?Math.max(1,Math.round(m)):0};
function ouvreA(o={}){aS={q:{...(o.q||{})},r:o.r||null,date:o.date||auj(),id:o.id||null};
  if(!boiteA){boiteA=elt('dialog','fex acti');boiteA.setAttribute('aria-labelledby','act-t');boiteA.addEventListener('click',e=>{if(e.target===boiteA)boiteA.close()});iq('#app').append(boiteA)}
  dessineA();if(!boiteA.open)boiteA.showModal();boiteA.querySelector('.fex-c').scrollTop=0}
const boutA=(c,t,f)=>{const b=elt('button',c,t);b.type='button';b.addEventListener('click',f);return b};
function cadreA(...E){const c=elt('div','fex-c'),i=elt('div','fex-i');i.append(...E);c.append(i);boiteA.replaceChildren(boutA('fex-x','Fermer',()=>boiteA.close()),c)}
function dessineA(){const h=elt('h2','',aS.id?'Modifier l’activité':'Ajouter une activité'),ch=elt('div','act-ch'),li=elt('div','act-l'),bas=elt('p','mu act-tot'),ko=elt('p','ko'),okB=boutA('bt',aS.id?'Enregistrer':'Ajouter',enregistre);h.id='act-t';ko.hidden=true;ko.setAttribute('role','alert');bas.setAttribute('role','status');
  const total=()=>{const m=totalA();bas.textContent=!m?'Choisis au moins une activité.':aS.r?`Environ ${nb(m)} min, charge ${nb(m*aS.r)}.`:`Environ ${nb(m)} min. Choisis ton effort.`};
  const lignesA=()=>{li.replaceChildren(...Object.keys(aS.q).map(k=>{const a=ACTS[k],d=elt('div','act-q'),n=elt('input','');n.type='number';n.min=1;n.max=maxA(k);n.inputMode='numeric';n.value=aS.q[k];n.setAttribute('aria-label',`${a.nom}, ${a.min?'en minutes':'nombre'}`);
      const met=v=>{aS.q[k]=Math.max(0,Math.min(maxA(k),Math.round(v)||0));ko.hidden=true;total()},pas=s=>()=>{const v=aS.q[k],p=a.pas;met(Math.max(1,s>0?Math.floor(v/p)*p+p:Math.ceil(v/p)*p-p));n.value=aS.q[k]};
      n.addEventListener('input',()=>met(+n.value));n.addEventListener('focus',()=>n.select());const m=boutA('act-b','−',pas(-1)),p=boutA('act-b','+',pas(1));m.setAttribute('aria-label',`Moins, ${a.nom}`);p.setAttribute('aria-label',`Plus, ${a.nom}`);d.append(elt('b','',a.nom),m,n,p,elt('span','mu',a.min?'min':'fois'));return d}));total()};
  for(const k in ACTS){const b=boutA('',ACTS[k].nom,()=>{if(k in aS.q)delete aS.q[k];else aS.q[k]=ACTS[k].def;b.setAttribute('aria-pressed',k in aS.q);ko.hidden=true;lignesA()});b.setAttribute('aria-pressed',k in aS.q);ch.append(b)}
  const g=elt('div','rpe'),ed=elt('p','mu'),ef=()=>{g.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i+1===aS.r));ed.textContent=aS.r?`${aS.r} sur 10 : ${ECHELLE[aS.r].toLowerCase()}.`:'De 1, très facile, à 10, maximal.'};g.setAttribute('role','group');g.setAttribute('aria-label','Effort de l’activité, de 1 à 10');
  for(let i=1;i<=10;i++){const b=boutA(i<=3?'r1':i<=6?'r2':'r3',String(i),()=>{aS.r=i;ko.hidden=true;ef();total()});b.setAttribute('aria-label',`${i} : ${ECHELLE[i]}`);g.append(b)}
  const dl=elt('label','act-d','Date'),dt=elt('input','');dt.type='date';dt.max=auj();dt.value=aS.date;dt.addEventListener('change',()=>{aS.date=dt.value;ko.hidden=true});dl.append(dt);
  async function enregistre(){const E=Object.entries(aS.q).filter(([,n])=>n>0).map(([k,n])=>({k,n})),m=totalA(),J=auj(),refuse=t=>{ko.textContent=t;ko.hidden=false};
    if(!E.length)return refuse('Choisis au moins une activité et sa quantité.');if(m>600)return refuse('L’activité dépasse 10 heures : vérifie les quantités.');if(!aS.r)return refuse('Choisis ton effort, de 1 à 10.');if(!DATE.test(aS.date)||aS.date>J)return refuse('Choisis une date passée ou celle d’aujourd’hui.');
    okB.disabled=true;const id=aS.id||'x-'+Date.now().toString(36),pr=E.reduce((a,b)=>minA(b.k,b.n)>minA(a.k,a.n)?b:a),x={date:aS.date,type:ACTS[pr.k].type||'Renforcement',min:m,r:aS.r,ex:E};
    try{await poseF(id,x);if(aS.id)await libereA(id)}catch{okB.disabled=false;return refuse('L’enregistrement a échoué. Réessaie.')}faitA({id,...x})}
  const E=[h];if(!aS.id&&!Object.keys(aS.q).length){const J=auj(),V=autresF().filter(x=>x.ex&&x.date<J).sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:a.id<b.id?1:-1)[0];if(V&&!autresF().some(x=>x.date===J&&ditA(x)===ditA(V)))E.push(boutA('bt b2 act-re',`Refaire : ${ditA(V)}`,()=>ouvreA({q:Object.fromEntries(exA(V).map(e=>[e.k,e.n])),r:V.r})))}
  E.push(ch,li,elt('h3','','Effort'),g,ed,dl,bas,ko,okB);
  const T=autresF().sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:a.id<b.id?1:-1).slice(0,4);if(T.length&&!aS.id){const u=elt('ul','act-r');u.append(...T.map(x=>ligneA(x,()=>dessineA())));E.push(elt('h3','','Dernières activités'),u)}
  cadreA(...E);ef();lignesA()}
function faitA(x){const {L,propose}=effetA(x),h=elt('h2','','C’est noté'),u=elt('ul',''),ro=elt('div','ro'),t=boutA('bt',propose?'Voir la proposition':'Terminé',()=>{boiteA.close();if(propose){ouvre('semaine',true);setTimeout(()=>iq('#ajust').scrollIntoView({block:'center',behavior:'smooth'}),60)}});h.id='act-t';u.append(...L.map(s=>elt('li','',s)));ro.append(t,boutA('bt b2','Ajouter autre chose',()=>ouvreA()));
  cadreA(h,elt('p','',`${ditA(x)}, ${enLettres(x.date).toLowerCase()}.`),elt('h3','','Ce que ça change'),u,ro);t.focus()}
/* Une activité passée, à corriger ou à supprimer */
function ligneA(x,apres){const l=elt('li',''),d=elt('span',''),b=boutA('lien','Modifier',()=>ouvreA({id:x.id,q:Object.fromEntries(exA(x).map(e=>[e.k,e.n])),r:x.r,date:x.date})),s=boutA('lien','Supprimer',async()=>{s.disabled=true;try{await libereA(x.id);await fiche('effort',x.id).delete();apres?.()}catch{s.disabled=false;s.textContent='Échec, réessaie'}});b.setAttribute('aria-label',`Modifier : ${ditA(x)}`);s.setAttribute('aria-label',`Supprimer : ${ditA(x)}`);
  d.append(elt('b','',ditA(x)),elt('small','mu',`${enLettres(x.date)}, effort ${x.r}, charge ${nb(chargeA(x))}`));l.append(d,b,s);return l}
dash.draw('autresf',el=>el.replaceChildren(...autresF().sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:a.id<b.id?1:-1).slice(0,8).map(x=>ligneA(x))));
/* Accueil : ce qui est déjà noté aujourd'hui, et l'ajout en un geste */
dash.draw('aact',el=>{const L=autresF().filter(x=>x.date===auj());el.replaceChildren(entete(L.length?'Activités du jour':'Pompes, gainage, vélo…',L.length?L.map(ditA).join(', '):'Ajouter une activité'),elt('strong','','+'));el.setAttribute('aria-label',(L.length?`Activités du jour : ${L.map(ditA).join(', ')}. `:'')+'Ajouter une activité')});
document.querySelectorAll('[data-acti]').forEach(b=>b.addEventListener('click',()=>ouvreA()));

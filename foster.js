/* Méthode de Foster : charge d'une séance = effort ressenti de la séance entière (0 à 10) × durée en minutes.
   Sources : Foster 1996 (charge et performance), 1998 (monotonie, contrainte, seuils individuels), 2001 (échelle, jours faciles courus trop fort), 2017 et 2021 (synthèses).
   Limites connues : les seuils de 1998 ont été fixés après coup, 59 % des dépassements de contrainte n'ont été suivis d'aucune maladie, et une étude de 25 traileurs (Matos 2020) n'a pas trouvé d'écart net avant blessure.
   Les seuils universels (monotonie de 2, contrainte de 6 000) ne servent donc jamais à décider ici : chacun est comparé à lui-même. */
const ECHELLE=['Repos','Très, très facile','Facile','Modéré','Un peu dur','Dur','Dur','Très dur','Très dur','Très dur','Maximal'];
const notesF=()=>dash.data('efforts').data,noteF=id=>memoire.perso['effort/'+id];
/* Sans note, l'effort est estimé d'après le cœur moyen et la durée. C'est toujours signalé comme une estimation. */
function estimeF(c){if(c.fc==null)return 4;const f=c.fc,r=f<=zB(140)?2:f<=zB(150)?3:f<=zB(156)?4:f<=zB(163)?5:f<=zB(170)?6:7;return Math.min(9,r+(c.minutes>=120?1:0))}
const effortF=c=>noteF(c.id)?.r??estimeF(c),chargeF=c=>Math.round(c.minutes*effortF(c)),autresF=()=>notesF().filter(x=>x.min>0&&x.date);
/* Effort visé pour la séance entière, échauffement compris */
const cibleF=p=>p.type==='Repos'||!p.km?0:p.type==='Course'?(/en aisance/.test(p.bpm||'')?5:p.km<=25?9:8):p.type==='Côtes'||p.type==='Allure soutenue'?(/45 s|1 min|3 × 6 min|2 × 10 min|4 × 3 min/.test(p.titre)?5:6):p.type==='Sortie longue'?(p.bloc?5:p.km>14?4:3):3;
/* Allure facile et charge habituelle à une date : calculées sur les mesures d'avant cette date, elles ne bougent plus ensuite */
let fT=null,fK='',fM=new Map();
function baseF(d){const C=toutesC();const kF=volP()+(memoire.perso['course/niveau']?.n||'')+(memoire.perso['course/niveau']?.du||'');if(fT!==C||fK!==kF){fT=C;fK=kF;fM=new Map()}const j=auj()<d?plus(auj(),1):d;if(fM.has(j))return fM.get(j);
  const V=C.filter(c=>c.date<j&&c.date>=plus(j,-365)&&c.km>=3&&c.dplus/c.km<20),F=V.filter(c=>c.fc!=null&&c.fc<=zB(155)),L=(F.length>=5?F:V).map(c=>c.allure).sort((a,b)=>a-b),al=L.length?Math.min(9,L[L.length>>1]+(F.length>=5?0:.3)):6.7;
  const f=finD(),fin=f&&plus(f,1)<j?plus(f,1):j,six=C.filter(c=>c.date<fin&&c.date>=plus(fin,-42)).reduce((a,c)=>a+c.minutes*estimeF(c),0)/6,N=niveauA(d),R={al,six:Math.round(N.ret?Math.max(six,N.cap.f*N.cap.part):six),ret:N.ret};fM.set(j,R);return R}
const minF=(p,al)=>p.km*al+(p.dplus||0)*.06,prevuF=(p,al)=>Math.round(minF(p,al)*cibleF(p)),semF=S=>S.filter(p=>!p.facultatif);
/* Monotonie : charge moyenne par jour, divisée par l'écart entre les jours (repos compris). Contrainte : charge de la semaine × monotonie. */
const indicesF=J=>{const t=d3.sum(J),s=d3.deviation(J);return {charge:Math.round(t),mono:t&&s?t/7/s:null,contr:t&&s?Math.round(t*t/7/s):0}};
/* Le programme relu avec Foster : le départ suit ta charge habituelle, une semaine ne dépasse pas de plus de 15 % la plus chargée des 4 précédentes ni ta charge habituelle, et la dernière avant la course tombe à 60 % du pic au plus.
   Seules les sorties faciles, puis la séance intense, raccourcissent. Sortie longue et courses ne bougent pas : elles ont déjà leur propre règle des 10 %. Un coureur qui a déjà encaissé plus dans l'année ne perd jamais plus de 15 % sur une séance. */
const HAUSSE=1.15;
function foster(P,debut){if(!P.length)return P;const {al,six,ret}=baseF(debut),W=[],Q=P.map(p=>({...p,r:cibleF(p)}));for(const p of Q)(W[p.sem]??=[]).push(p);const H=[];let pic=0;const N=W.length-1;
  W.forEach((S,n)=>{const A=semF(S),ch=()=>A.reduce((a,p)=>a+prevuF(p,al),0),course=A.some(p=>p.type==='Course'),av=H.slice(-4),aff=n===N-1&&N>4&&W[N].some(p=>p.type==='Course'&&!p.etape);
    let max=av.length?Math.max(...av,six)*HAUSSE:six*1.3;if(aff&&pic)max=Math.min(max,pic*.6);
    if(!course){const tour=(L,min)=>{let k=0;while(ch()>max+5&&L.some(p=>p.km-.5>=min(p))&&k++<60){const p=L.filter(p=>p.km-.5>=min(p)).reduce((a,b)=>b.km>a.km?b:a);p.avantF??=p.km;p.km-=.5}},o=new Map(A.map(p=>[p,p.km]));
      tour(A.filter(p=>p.type==='Footing facile'),p=>Math.max(neuf()?4:5,ret?o.get(p)*.85:Math.ceil(o.get(p))/2));tour(A.filter(p=>INT.includes(p.type)),p=>Math.max(6.5,o.get(p)*(ret?.85:.75)))}
    for(const p of A)if(p.avantF){p.titre=p.titre.replace(/^[\d,]+ km/,kmP(p.km)+' km')}
    const c=ch();for(const p of S)p.charge=prevuF(p,al);if(!course||n<N)H.push(c);if(!course)pic=Math.max(pic,c)});return Q}
/* Charge réelle, jour par jour */
function joursF(a,n=7){const J=Array(n).fill(0);for(const c of toutesC()){const i=ecartJ(c.date,a);if(i>=0&&i<n)J[i]+=chargeF(c)}for(const x of autresF()){const i=ecartJ(x.date,a);if(i>=0&&i<n)J[i]+=Math.round(x.min*x.r)}return J}
/* Maladies et douleurs notées dans le journal : Foster les plaçait sur la même courbe que la contrainte */
const ennuisF=()=>dash.data('journal').data.filter(r=>r.malade===true||r.intensite>=4).map(r=>r.id);
/* Semaines complètes, de la plus ancienne à la plus récente. suite : un ennui dans les 10 jours qui suivent, la fenêtre de Foster */
function historiqueF(n=26){const l=lundiD(auj()),E=ennuisF(),R=[];for(let i=n;i>=0;i--){const a=plus(l,-7*i),z=plus(a,6);R.push({debut:a,...indicesF(joursF(a)),suite:E.some(d=>d>=a&&d<=plus(z,10)),encours:i===0})}return R}
/* Jours faciles : ceux que le programme demandait faciles, sinon les sorties courtes hors programme ne comptent pas */
function facilesF(j=42){return toutesC().filter(c=>c.date>plus(auj(),-j)).map(c=>({c,p:seanceDe(c)})).filter(x=>x.p&&x.p.type!=='Course'&&cibleF(x.p)<=4).map(x=>({...x,r:effortF(x.c),trop:effortF(x.c)>=cibleF(x.p)+2,note:noteF(x.c.id)?.r!=null}))}
function etatF(){const H=historiqueF(),S=H.at(-1),P=H.slice(0,-1),six=Math.round(d3.mean(P.slice(-6),x=>x.charge)||0),J7=indicesF(joursF(plus(auj(),-6))),bons=P.filter(x=>!x.suite&&x.contr>0),haut=bons.length>=4?Math.max(...bons.map(x=>x.contr)):null,durs=P.filter(x=>x.suite&&x.contr>0);
  const al=ok('plan')?baseF(principale().debut).al:6.7,W=ok('plan')?dash.data('plan').data.filter(p=>p.debut===S.debut):[],prevu=semF(W).reduce((a,p)=>a+(p.charge??prevuF(p,al)),0),F=facilesF(),dF=F.slice(-3);
  return {H,S,six,J7,haut,durs,prevu,W,F,tropF:dF.filter(x=>x.trop).length>=2,contrH:haut&&J7.contr>haut*1.2&&J7.charge>Math.max(300,six*1.3)&&!(prevu&&S.charge<=prevu*1.1)}}

/* Saisie de l'effort */
const poseF=(id,o)=>fiche('effort',id).set(o);
function boutonsF(el,id,titre,sous){el.replaceChildren(elt('h2','',titre));if(sous)el.append(elt('p','mu',sous));const n=noteF(id)?.r,g=elt('div','rpe'),d=elt('p','mu',n==null?'De 1, très facile, à 10, maximal.':`${n} sur 10 : ${ECHELLE[n].toLowerCase()}.`);g.setAttribute('role','group');g.setAttribute('aria-label','Effort de la séance entière, de 0 à 10');
  for(let i=1;i<=10;i++){const b=elt('button',i<=3?'r1':i<=6?'r2':'r3',String(i));b.type='button';b.title=ECHELLE[i];b.setAttribute('aria-label',`${i} : ${ECHELLE[i]}`);b.setAttribute('aria-pressed',i===n);b.addEventListener('click',()=>{if(el.dataset.draw==='aeffort')tenuF=id;return poseF(id,{...noteF(id),r:i}).catch(()=>{d.className='ko';d.textContent='L’enregistrement a échoué. Réessaie.'})});g.append(b)}
  const e=elt('div','rpe-e');for(const t of ['Facile','Modéré','Dur','Maximal'])e.append(elt('small','',t));el.append(g,e,d)}
/* Sur l'accueil, la carte reste ouverte après la note, le temps d'ajouter un titre ou un commentaire */
let tenuF=null;const aNoter=()=>{const c=toutesC().at(-1);return c&&c.date>=plus(auj(),-3)&&(noteF(c.id)?.r==null||tenuF===c.id)?c:null};
dash.onData(()=>{const n=!!aNoter();iq('#a-effort').hidden=!n;iq('#semaine').classList.toggle('anoter',n)});
dash.draw('aeffort',el=>{const c=aNoter();if(c)boutonsF(el,c.id,essentiel()?'Quel effort, sur toute la course ?':'Quel effort pour ta course ?',`${jourC(c.date)}, ${nb(c.km,1)} km${essentiel()?'':'. Note la séance entière, pas son moment le plus dur. L’idéal : environ 30 minutes après.'}`);const l=c&&ligneR(c);if(l)el.append(l)});
dash.draw('ceffort',el=>{const c=course();if(!c){el.replaceChildren();return}boutonsF(el,c.id,'Effort de la séance entière','Combien c’était dur, en tout ? Tu peux encore répondre plusieurs jours après.');const n=noteF(c.id)?.r,r=effortF(c),p=seanceDe(c);
  el.append(elt('p','',`Charge de cette sortie : ${nb(chargeF(c))}, soit ${nb(Math.round(c.minutes))} min × effort ${r}${n==null?', estimé d’après ton cœur':''}.${p&&p.type!=='Course'?` Effort visé : ${cibleF(p)}.`:''}`));const l=ligneR(c)||voulR(c);if(l)el.append(l)});

/* Coach : « Ta charge » */
dash.draw('charge',el=>{const X=etatF(),p=(t,c='')=>el.append(elt('p',c,t));el.replaceChildren(elt('h2','','Ta charge d’entraînement'));
  if(!toutesC().length){p('Elle se calculera dès ta première course : effort ressenti × durée.','mu');return}
  const g=elt('div','cg deux');for(const [t,v] of [['Cette semaine',nb(X.S.charge)+(X.prevu?` / ${nb(X.prevu)}`:'')],['Moyenne, 6 semaines',nb(X.six)],['Monotonie, 7 jours',X.J7.mono==null?'—':nb(X.J7.mono,1)],['Contrainte, 7 jours',X.J7.contr?nb(X.J7.contr):'—']]){const d=elt('div','');d.append(elt('small','',t),elt('b','',v));g.append(d)}el.append(g);
  const F=X.F,trop=F.filter(x=>x.trop).length;let dit;
  if(X.tropF)dit=['Tes jours faciles sont trop durs. C’est une erreur très fréquente chez les coureurs : elle fatigue sans faire progresser. Ralentis franchement, marche si besoin.','avert'];
  else if(X.contrH)dit=[`Ta contrainte dépasse de loin ce que tu as déjà encaissé sans souci (${nb(X.haut)}). Prends un jour de repos de plus, puis une sortie courte et facile.`,'avert'];
  else if(X.prevu&&X.S.charge>X.prevu*1.25)dit=['Tu es nettement au-dessus de la charge prévue cette semaine. N’ajoute rien.','avert'];
  else if(X.prevu&&X.S.charge)dit=[`Tu as fait ${nb(100*X.S.charge/X.prevu)} % de la charge prévue cette semaine. Continue comme ça.`,''];
  else if(X.prevu)dit=[`Charge prévue cette semaine : ${nb(X.prevu)}. Les séances faciles se courent à 3 sur 10.`,''];
  else dit=['Pas de séance prévue cette semaine.','mu'];p(...dit);
  if(F.length)p(`Jours faciles vraiment faciles : ${F.length-trop} sur ${F.length} en 6 semaines.`);
  const n=toutesC().filter(c=>c.date>plus(auj(),-42)),m=n.filter(c=>noteF(c.id)?.r!=null).length;if(n.length&&m<n.length)p(`${m} course${m>1?'s':''} sur ${n.length} notée${m>1?'s':''} par toi : les autres sont estimées d’après ton cœur.`,'mu')});
dash.draw('chargeg',el=>cadre(el,['courses','mois'],210,'Charge par semaine sur 16 semaines, et semaines suivies d’une maladie ou d’une douleur',(s,w,on)=>{const H=historiqueF(15),al=ok('plan')?baseF(principale().debut).al:6.7,P=ok('plan')?dash.data('plan').data:[],D=H.map(x=>({...x,prevu:semF(P.filter(p=>p.debut===x.debut)).reduce((a,p)=>a+(p.charge??prevuF(p,al)),0)})),h=210,x=d3.scaleBand(D.map(r=>r.debut),[0,w]).padding(.25),y=d3.scaleLinear([0,d3.max(D,r=>Math.max(r.charge,r.prevu))||1],[h-26,20]),B=x.bandwidth(),t=r=>`Semaine du ${jr(r.debut)}\nCharge ${nb(r.charge)}${r.prevu?` sur ${nb(r.prevu)} prévus`:''}${r.mono==null?'':`\nMonotonie ${nb(r.mono,1)}, contrainte ${nb(r.contr)}`}${r.suite?'\nMaladie ou douleur dans les 10 jours':''}`;
  on(s.append('g').selectAll('rect').data(D.filter(r=>r.prevu)).join('rect').attr('x',r=>x(r.debut)).attr('width',B).attr('y',r=>y(r.prevu)).attr('height',r=>h-26-y(r.prevu)).style('fill','var(--cds-chart-muted)'),t);
  on(s.append('g').selectAll('rect').data(D.filter(r=>r.charge)).join('rect').attr('x',r=>x(r.debut)+B*.18).attr('width',B*.64).attr('y',r=>y(r.charge)).attr('height',r=>h-26-y(r.charge)).attr('rx',2).style('fill',dash.colors[0]),t);
  s.append('g').selectAll('circle').data(D.filter(r=>r.suite)).join('circle').attr('cx',r=>x(r.debut)+B/2).attr('cy',r=>y(Math.max(r.charge,r.prevu))-8).attr('r',4).style('fill','var(--color-bad)');
  D.forEach((r,i)=>{if(i%4===0||i===D.length-1&&i%4>1)s.append('text').attr('x',x(r.debut)+B/2).attr('y',h-6).attr('text-anchor',i===0?'start':i===D.length-1?'end':'middle').text(jr(r.debut))})}));
dash.draw('chargep',el=>{const X=etatF(),L=[];el.replaceChildren();L.push(X.haut?`Contrainte la plus haute que tu as encaissée sans maladie ni douleur dans les 10 jours : ${nb(X.haut)}.`:'Il faut au moins 4 semaines d’entraînement pour connaître la contrainte que tu supportes.');
  if(X.durs.length)L.push(`${X.durs.length} semaine${X.durs.length>1?'s ont':' a'} été suivie${X.durs.length>1?'s':''} d’une maladie ou d’une douleur, avec une contrainte de ${X.durs.map(x=>nb(x.contr)).slice(-4).join(', ')}.`);else L.push('Aucune maladie ni douleur notée dans ton journal après une semaine d’entraînement. Note-les dans « Détails du soir » : c’est ce qui rend ce repère personnel.');
  const b=baseF(principale().debut),P=ok('plan')?dash.data('plan').data:[],r=P.filter(p=>p.avantF);if(b.six)L.push(`Charge retenue au départ du programme : ${nb(b.six)} par semaine${b.ret?', d’après ton meilleur mois de l’année et pas seulement tes dernières semaines':''}.`);if(r.length)L.push(`${r.length} séance${r.length>1?'s ont':' a'} été raccourcie${r.length>1?'s':''} pour que la charge monte plus doucement : ${r.slice(0,4).map(p=>`${jr(p.date)}, ${kmP(p.km)} km au lieu de ${kmP(p.avantF)}`).join(' ; ')}${r.length>4?'…':'.'}`);L.forEach(t=>el.append(elt('p','',t)))});

/* Une séance sans course : elle compte aussi dans la charge */
iq('#f-date').value=auj();iq('#f-date').max=auj();
iq('#f-ok').addEventListener('click',async()=>{const m=+iq('#f-min').value,r=+iq('#f-r').value,d=iq('#f-date').value,t=iq('#f-dit');t.hidden=false;if(!(m>=5&&m<=600)||!r||!DATE.test(d)||d>auj()){t.className='ko';t.textContent='Indique une date passée, une durée entre 5 et 600 minutes et un effort.';return}
  try{await poseF('x-'+Date.now().toString(36),{date:d,type:iq('#f-type').value,min:m,r});iq('#f-min').value='';t.className='ok';t.textContent=`C’est noté : ${m} min × ${r} = ${nb(m*r)}.`}catch{t.className='ko';t.textContent='L’enregistrement a échoué. Réessaie.'}});
dash.draw('autresf',el=>{const L=autresF().sort((a,b)=>a.date<b.date?1:-1).slice(0,6);el.replaceChildren();for(const x of L){const l=elt('li',''),b=elt('button','lien','Supprimer');b.type='button';b.addEventListener('click',()=>fiche('effort',x.id).delete().catch(()=>{b.textContent='Échec, réessaie'}));l.append(`${jr(x.date)} : ${x.type.toLowerCase()}, ${nb(x.min)} min à ${x.r} sur 10, charge ${nb(x.min*x.r)} `,b);el.append(l)}});

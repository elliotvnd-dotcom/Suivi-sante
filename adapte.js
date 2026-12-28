/* Séances manquées, douleur du journal, sortie longue trop ambitieuse : des propositions prudentes, appliquées seulement si tu les acceptes. La course elle-même n'est jamais modifiée. */
const reelle=(p,F)=>F.has(p.id);
function propositions(){
  if(!ok('plan','courses'))return [];const J=auj(),F=faites(),C=dash.data('courses').data,P=dash.data('plan').data,R=[];
  const rate=P.filter(p=>p.date<J&&p.date>=plus(J,-14)&&p.type!=='Repos'&&!p.facultatif&&!reelle(p,F,C)),malade=dash.data('journal').data.some(r=>r.malade===true&&r.id>=plus(J,-1)&&r.id<=J);
  const suite=P.filter(p=>p.date>=J&&p.date<=plus(J,7)&&!F.has(p.id)&&p.type!=='Course'&&p.type!=='Repos'),libre=p=>!memoire.perso['ajustements/'+p.id];
  const X=etatF();
  const nr=rate.length,quoi=nr>1?`${nr} séances n’ont pas été faites ces 14 derniers jours`:'une séance n’a pas été faite ces 14 derniers jours';
  if((douleurVive||malade)&&suite[0]&&suite[0].date<=plus(J,2)&&libre(suite[0]))R.push({p:suite[0],n:{type:'Repos',km:0,dplus:0,titre:'Repos',bpm:'',detail:douleurVive?'À reprendre quand la douleur a disparu.':'À reprendre une fois rétabli, sans rattraper.'},raison:douleurVive?'tu as signalé une douleur à surveiller':'tu t’es noté malade'});
  /* Foster : après une contrainte jamais encaissée, la séance suivante est allégée. Les notes et commentaires agissent directement (retours.js). */
  if(X.contrH){const p=suite.find(p=>libre(p)&&!R.some(r=>r.p===p));if(p&&p.type!=='Sortie longue'){const km=Math.min(p.km,5);R.push({p,n:{type:'Footing facile',km,dplus:0,titre:`${kmP(km)} km en aisance`,bpm:zTx('135-150 bpm'),detail:'Court et très facile, 2 à 3 sur 10.'},raison:`ta contrainte des 7 derniers jours (${nb(X.J7.contr)}) dépasse de loin ce que tu as déjà encaissé sans souci (${nb(X.haut)})`})}}
  proposeA(R,suite,X,libre);
  for(const p of suite){if(!libre(p)||R.some(r=>r.p===p))continue;
    if((p.type==='Côtes'||p.type==='Allure soutenue')&&nr>=2){const km=Math.min(p.km,8);R.push({p,n:{type:'Footing facile',km,dplus:0,titre:`${kmP(km)} km en aisance`,bpm:zTx('135-150 bpm'),detail:zTx('Au-dessus de 150 bpm, ralentis ou marche une minute.')},raison:quoi+' : on reprend sans intensité'})}
    else if(p.type==='Sortie longue'){/* Au plus 10 % de plus que la plus longue sortie des 30 derniers jours */const d=plus(p.date,-30),ref=Math.max(6,...C.filter(c=>c.date>=d&&c.date<=J).map(c=>c.km),...P.filter(x=>F.has(x.id)&&!mesurees().has(x.id)&&x.date>=d&&x.date<=J).map(x=>x.km)),fait=C.some(c=>c.date>=d&&c.date<=J);
      if(fait&&p.km>ref*1.1+.55){const km=Math.max(6,Math.floor(ref*1.1*2)/2);R.push({p,n:{type:'Sortie longue',km,dplus:Math.round(p.dplus*km/p.km/10)*10,titre:`${kmP(km)} km en aisance`,bpm:zTx('135-150 bpm'),bloc:false,detail:zTx('En aisance du début à la fin, en marchant dès que ton cœur dépasse 155 bpm en montée.')},raison:`ta plus longue sortie des 30 derniers jours fait ${nb(ref,ref%1?1:0)} km, et dépasser de plus de 10 % augmente le risque de blessure`})}
      else if(p.bloc&&nr>=2)R.push({p,n:{type:'Sortie longue',km:p.km,titre:`${kmP(p.km)} km en aisance`,bpm:zTx('135-150 bpm'),bloc:false,detail:'Même distance, sans bloc à effort de course.'},raison:quoi+' : on reprend sans intensité'})}}
  for(const r of R)[r.n]=zP([{...r.n}]);return R}
const ajustees=()=>ok('plan')?dash.data('plan').data.filter(p=>p.avant&&p.date>=auj()):[];
dash.onData(()=>{iq('#ajust').hidden=!propositions().length&&!ajustees().length});
dash.draw('ajust',el=>{const L=propositions(),J=auj(),D=ajustees();el.replaceChildren();
  const lib=p=>JS[JD(p.date).getUTCDay()].replace(/^./,c=>c.toUpperCase())+' '+jr(p.date);
  if(L.length){el.append(elt('h2','','Ajustement proposé'));for(const {p,n,raison} of L){const d=elt('div','aj');d.append(elt('p','',`${lib(p)} : ${n.type==='Repos'?'repos':n.titre} au lieu de ${p.titre}.`),elt('p','mu','Pourquoi : '+raison+'.'));const r=elt('div','ro'),a=elt('button','bt','Appliquer'),b=elt('button','bt b2','Garder la séance');a.type=b.type='button';
      a.addEventListener('click',()=>fiche('ajustements',p.id).set({...n,raison,cree:J}).catch(()=>{a.textContent='Échec, réessaie'}));b.addEventListener('click',()=>fiche('ajustements',p.id).set({refus:true,cree:J,...causeA(n)}).catch(()=>{b.textContent='Échec, réessaie'}));r.append(a,b);d.append(r);el.append(d)}
    el.append(elt('p','mu','Séance faite sans ta montre ? Coche-la dans Programme, la proposition disparaîtra. Ces règles sont des repères généraux, pas un avis médical.'))}
  if(D.length){el.append(elt(L.length?'h3':'h2','','Séances ajustées'));for(const p of D){const d=elt('div','aj ro'),b=elt('button','bt b2','Rétablir');b.type='button';b.addEventListener('click',()=>fiche('ajustements',p.id).set({refus:true,cree:J,...causeA(p)}).catch(()=>{b.textContent='Échec, réessaie'}));d.append(elt('p','',`${lib(p)} : ${p.titre} (prévu : ${p.avant.titre})`),b);el.append(d)}}});

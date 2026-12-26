/* Programme qui s'adapte : des propositions prudentes, appliquées seulement si tu les acceptes. La course elle-même n'est jamais modifiée. */
const reelle=(p,F,C)=>F.has(p.id)||C.some(c=>Math.abs((JD(c.date)-JD(p.date))/864e5)<=1&&c.km>=p.km/2);
function propositions(){
  if(!ok('plan','courses'))return [];const J=auj(),F=faites(),C=dash.data('courses').data,P=dash.data('plan').data,R=[];
  const rate=P.filter(p=>p.date<J&&p.date>=plus(J,-14)&&p.type!=='Repos'&&!reelle(p,F,C)),malade=dash.data('journal').data.some(r=>r.malade===true&&r.id>=plus(J,-1)&&r.id<=J);
  const suite=P.filter(p=>p.date>=J&&p.date<=plus(J,7)&&!F.has(p.id)&&p.type!=='Course'&&p.type!=='Repos'),libre=p=>!memoire.perso['ajustements/'+p.id];
  const nr=rate.length,quoi=nr>1?`${nr} séances n’ont pas été faites ces 14 derniers jours`:'une séance n’a pas été faite ces 14 derniers jours';
  if((douleurVive||malade)&&suite[0]&&suite[0].date<=plus(J,2)&&libre(suite[0]))R.push({p:suite[0],n:{type:'Repos',km:0,dplus:0,titre:'Repos',bpm:'',detail:douleurVive?'À reprendre quand la douleur a disparu.':'À reprendre une fois rétabli, sans rattraper.'},raison:douleurVive?'tu as signalé une douleur à surveiller':'tu t’es noté malade'});
  for(const p of suite){if(!libre(p)||R.some(r=>r.p===p))continue;
    if((p.type==='Côtes'||p.type==='Allure soutenue')&&nr>=2){const km=Math.min(p.km,8);R.push({p,n:{type:'Footing facile',km,dplus:0,titre:`${km} km à 6:15-7:00 /km`,bpm:'135-150 bpm',detail:'Au-dessus de 150 bpm, ralentis, même si tu passes à 7:15 /km.'},raison:quoi+' : on reprend sans intensité'})}
    else if(p.type==='Sortie longue'&&nr){const ref=Math.max(6,...C.filter(c=>c.date>=plus(J,-28)&&c.date<=J).map(c=>c.km),...P.filter(x=>F.has(x.id)&&x.date>=plus(J,-28)&&x.date<=J).map(x=>x.km));if(p.km>Math.max(ref*1.2,ref+2)+.05){const km=Math.round(Math.max(ref*1.1,ref+1));R.push({p,n:{type:'Sortie longue',km,dplus:Math.round(p.dplus*km/p.km/10)*10,titre:`${km} km à 6:30-7:15 /km`,bpm:'135-150 bpm',detail:'Reste à 135-150 bpm du début à la fin. Marche les montées au-dessus de 155 bpm.'},raison:`${quoi}, et ta plus longue sortie des 4 dernières semaines fait ${nb(ref,ref%1?1:0)} km`})}}}
  return R}
const ajustees=()=>ok('plan')?dash.data('plan').data.filter(p=>p.avant&&p.date>=auj()):[];
dash.onData(()=>{iq('#ajust').hidden=!propositions().length&&!ajustees().length});
dash.draw('ajust',el=>{const L=propositions(),J=auj(),D=ajustees();el.replaceChildren();
  const lib=p=>JS[JD(p.date).getUTCDay()].replace(/^./,c=>c.toUpperCase())+' '+jr(p.date);
  if(L.length){el.append(elt('h2','','Ajustement proposé'));for(const {p,n,raison} of L){const d=elt('div','aj');d.append(elt('p','',`${lib(p)} : ${n.type==='Repos'?'repos':n.titre} au lieu de ${p.titre}.`),elt('p','mu','Pourquoi : '+raison+'.'));const r=elt('div','ro'),a=elt('button','bt','Appliquer'),b=elt('button','bt b2','Garder la séance');a.type=b.type='button';
      a.addEventListener('click',()=>fiche('ajustements',p.id).set({...n,raison,cree:J}).catch(()=>{a.textContent='Échec, réessaie'}));b.addEventListener('click',()=>fiche('ajustements',p.id).set({refus:true,cree:J}).catch(()=>{b.textContent='Échec, réessaie'}));r.append(a,b);d.append(r);el.append(d)}
    el.append(elt('p','mu','Séance faite mais pas cochée ? Coche-la, la proposition disparaîtra. Ces règles sont des repères généraux, pas un avis médical.'))}
  if(D.length){el.append(elt(L.length?'h3':'h2','','Séances ajustées'));for(const p of D){const d=elt('div','aj ro'),b=elt('button','bt b2','Rétablir');b.type='button';b.addEventListener('click',()=>fiche('ajustements',p.id).set({refus:true,cree:J}).catch(()=>{b.textContent='Échec, réessaie'}));d.append(elt('p','',`${lib(p)} : ${p.titre} (prévu : ${p.avant.titre})`),b);el.append(d)}}});

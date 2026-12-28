/* Ajouter une séance à l'agenda : un lien Google Agenda déjà rempli, ou un fichier .ics pour les autres agendas.
   Seuls le titre, le jour, l'heure et la durée partent, et seulement quand on touche un bouton. L'app ne lit pas l'agenda : une séance qui change ensuite est à corriger à la main. */
let boiteG=null;
const agendable=p=>!!p&&!!p.km&&p.type!=='Repos'&&p.type!=='Renfo'&&p.date>=auj()&&!faites().has(p.id);
const titreG=p=>p.type==='Course'?p.titre:`Course à pied : ${kmP(p.km)} km, ${nomS(p).toLowerCase()}`;
const dureeG=p=>Math.max(15,Math.ceil(minF(p,baseF(principale().debut).al)/5)*5);
/* L'heure habituelle est retenue, à part pour le midi, le soir et le week-end */
const cleH=p=>[0,6].includes(JD(p.date).getUTCDay())?'w':/midi/.test(p.quand||'')?'m':'s',heureG=p=>memoire.reglages.heuresA?.[cleH(p)]||{w:'09:30',m:'12:15',s:'18:30'}[cleH(p)];
/* Heure locale, sans fuseau : la fin peut tomber le lendemain */
const momentG=(d,h,m=0)=>new Date(Date.parse(`${d}T${h}:00Z`)+m*6e4).toISOString().slice(0,19).replace(/[-:]/g,'');
const lienG=(p,h)=>'https://calendar.google.com/calendar/render?'+new URLSearchParams({action:'TEMPLATE',text:titreG(p),dates:momentG(p.date,h)+'/'+momentG(p.date,h,dureeG(p)),ctz:Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Paris'});
const icsT=t=>t.replace(/[\\;,]/g,'\\$&').replace(/\n/g,'\\n');
function icsG(p,h){const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Suivi sante//FR','BEGIN:VEVENT',`UID:${p.date}-${p.id}@suivi-sante`,'DTSTAMP:'+new Date().toISOString().slice(0,19).replace(/[-:]/g,'')+'Z','DTSTART:'+momentG(p.date,h),'DTEND:'+momentG(p.date,h,dureeG(p)),'SUMMARY:'+icsT(titreG(p)),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsT(titreG(p)),'TRIGGER:-PT1H','END:VALARM','END:VEVENT','END:VCALENDAR'],o=new TextEncoder();
  /* 75 octets par ligne au plus, sans couper un caractère */
  return L.map(l=>{let r='',n=0;for(const c of l){const k=o.encode(c).length;if(n+k>74){r+='\r\n ';n=1}r+=c;n+=k}return r}).join('\r\n')+'\r\n'}
/* Ce qui a déjà été envoyé, pour signaler un doublon ou un changement */
const envoiG=p=>memoire.reglages.agendaA?.[p.id],changeG=p=>{const e=envoiG(p);return !!e&&(e.d!==p.date||e.k!==p.km)};
const retientG=(p,h)=>{const A=Object.fromEntries(Object.entries(memoire.reglages.agendaA||{}).filter(([,e])=>e.d>=plus(auj(),-14)));regle('heuresA',{...memoire.reglages.heuresA,[cleH(p)]:h});return regle('agendaA',{...A,[p.id]:{d:p.date,k:p.km}}).then(()=>dash.change())};
async function fichierG(p,h,dit){const f=new File([icsG(p,h)],`seance-${p.date}.ics`,{type:'text/calendar'});if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});await retientG(p,h);dit('Choisis ton agenda, puis enregistre la séance.');return}catch(e){if(e.name==='AbortError')return}}
  const u=URL.createObjectURL(f),a=elt('a','');a.href=u;a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(u),6e4);await retientG(p,h);dit('Le fichier est téléchargé : ouvre-le pour ajouter la séance à ton agenda.')}
function ouvreAgenda(p){if(!agendable(p))return;
  if(!boiteG){boiteG=elt('dialog','fex agen');boiteG.setAttribute('aria-labelledby','ag-t');boiteG.addEventListener('click',e=>{if(e.target===boiteG)boiteG.close()});iq('#app').append(boiteG)}
  const B=(c,t,f)=>{const b=elt('button',c,t);b.type='button';b.addEventListener('click',f);return b},c=elt('div','fex-c'),i=elt('div','fex-i'),h=elt('h2','','Ajouter à mon agenda'),l=elt('label','act-d',p.type==='Course'?'Heure du départ':'À quelle heure ?'),t=elt('input',''),fin=elt('p','mu'),g=elt('a','bt','Ouvrir Google Agenda'),etat=elt('p',''),ro=elt('div','ro'),e=envoiG(p),dit=x=>{etat.textContent=x;etat.hidden=false};
  h.id='ag-t';h.tabIndex=-1;t.type='time';t.value=heureG(p);l.append(t);g.target='_blank';g.rel='noopener noreferrer';etat.hidden=true;etat.setAttribute('role','status');
  const autre=B('bt b2','Autre agenda',()=>{if(t.value)fichierG(p,t.value,dit)}),maj=()=>{const v=t.value;autre.disabled=!v;if(v){g.href=lienG(p,v);g.removeAttribute('aria-disabled');const f=momentG(p.date,v,dureeG(p));fin.textContent=`Environ ${dureeS(dureeG(p))}, jusqu’à ${+f.slice(9,11)} h ${f.slice(11,13)}.`}else{g.removeAttribute('href');g.setAttribute('aria-disabled','true');fin.textContent='Choisis une heure.'}};
  t.addEventListener('input',maj);g.addEventListener('click',()=>{if(!t.value)return;retientG(p,t.value);dit('Dans Google Agenda, touche « Enregistrer » pour garder la séance.')});ro.append(g,autre);
  i.append(h,elt('p','fex-s',`${jourC(p.date)} : ${p.type==='Course'?p.titre:seaD(p)}`));
  if(e)i.append(elt('p','avert',changeG(p)?`Cette séance a changé depuis ton dernier ajout (${jD(e.d)}, ${kmP(e.k)} km). Supprime l’ancienne dans ton agenda.`:'Tu l’as déjà envoyée vers ton agenda. Si tu l’as enregistrée, une deuxième fois créerait un doublon.'));
  i.append(l,fin,ro,etat,elt('p','mu','Si ton programme change ensuite, ton agenda ne suit pas : il faudra corriger l’événement. Seuls le titre, le jour, l’heure et la durée sont transmis.'));c.append(i);
  const x=B('fex-x','Fermer',()=>boiteG.close());boiteG.replaceChildren(x,c);maj();if(!boiteG.open)boiteG.showModal();h.focus()}
iq('#p-agenda').addEventListener('click',()=>{if(ok('plan'))ouvreAgenda(proch())});
dash.onData(()=>{const p=ok('plan')&&proch(),b=iq('#p-agenda');b.hidden=!agendable(p);if(!b.hidden)b.textContent=changeG(p)?'Séance changée : corriger mon agenda':'Ajouter à mon agenda'});

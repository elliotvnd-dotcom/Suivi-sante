/* Courses d'entraînement : elles se superposent au programme de la course principale.
   Leurs séances remplacent des séances du programme, elles ne s'ajoutent pas : une seule séance intense par semaine, et la course prend la place de la sortie longue. */
const etapes=()=>memoire.perso['course/etapes']?.L||[],cleE=e=>e.id+'/'+e.km,nomE=e=>e.nom.startsWith(kmP(e.km)+' km')?e.nom:`${kmP(e.km)} km, ${e.nom}`;
const principale=()=>choix()||{id:ID_NTMF,nom:'NTMF',type:'T',km:42,dplus:1040,date:'2027-04-18',debut:LUNDI,n:16};
const PREPA=km=>km<=12?5:km<=25?6:8,ecartJ=(a,b)=>Math.round((JD(a)-JD(b))/864e5);
/* Une course d'entraînement est-elle possible dans le programme de M ? L : les autres courses déjà ajoutées */
function etapeOk(e,M,L=[]){const w=lundiD(e.date),A=[];if(!e.km)return {non:'La distance de cette course n’est pas publiée.'};
  if(e.id===M.id&&e.km===M.km)return {non:'C’est ta course principale.'};
  if(w<M.debut)return {non:`Elle a lieu avant le début de ton programme ${M.nom}, le ${dateC(M.debut).toLowerCase()}. Elle ne peut pas y être intégrée.`};
  if(e.date>=M.date)return {non:`Elle a lieu après ta course principale (${M.nom}, ${jr(M.date)}). Tu pourras la préparer ensuite.`};
  if(w===lundiD(M.date))return {non:`Elle tombe la semaine de ta course principale (${M.nom}).`};
  if(e.km>M.km)return {non:`Elle est plus longue que ta course principale (${kmP(M.km)} km). Choisis-la plutôt comme course principale.`};
  if(L.some(x=>lundiD(x.date)===w))return {non:'Tu as déjà une course d’entraînement cette semaine-là.'};
  const j=ecartJ(M.date,e.date);if(e.km>12&&j<21||j<10)A.push(`Elle est à ${j} jours de ta course principale : cours-la en aisance, sans chercher un temps.`);
  if(e.km>M.km*.7)A.push('Sa distance est proche de celle de ta course principale. Elle demande une vraie récupération, et peut te coûter de la forme.');
  const v=L.find(x=>Math.abs(ecartJ(x.date,e.date))<14);if(v)A.push(`Elle est à moins de 2 semaines de ${v.nom} : cours l’une des deux en aisance.`);return {A}}
const etapesV=()=>{const M=principale(),V=[];for(const e of [...etapes()].sort((a,b)=>a.date<b.date?-1:1))if(!etapeOk(e,M,V).non)V.push(e);return V};
const tempsE=e=>e.but==='temps'&&e.temps>0?e.temps:0,INT=['Côtes','Allure soutenue'];
function superpose(P,M,E){if(!E.length)return P;let Q=P.map(p=>({...p}));const fM=lundiD(M.date),sem=w=>Q.filter(p=>p.debut===w),aisee=(p,km,t='')=>Object.assign(p,{type:'Footing facile',km,dplus:0,titre:`${kmP(km)} km en aisance`,bpm:'135-150 bpm',bloc:false,detail:'Cours au cœur, pas à l’allure : au-dessus de 150 bpm, ralentis ou marche une minute.'+t});
  const longue=(p,km,t)=>Object.assign(p,{dplus:Math.round(p.dplus*km/p.km/10)*10,km,titre:`${kmP(km)} km en aisance`,bpm:'135-150 bpm',bloc:false,detail:t+'Du début à la fin en aisance, en marchant dès que ton cœur dépasse 155 bpm en montée.'});
  /* 1. Séances propres à chaque course, à la place de la séance intense des semaines qui précèdent */
  const W=[...new Set(P.map(p=>p.debut))],rang=new Map();
  for(const w of W){const e=E.find(x=>lundiD(x.date)>w);if(!e||E.some(x=>lundiD(x.date)===w)||w<plus(lundiD(e.date),-7*PREPA(e.km)))continue;const s=sem(w);if(/Allégée|Affûtage/.test(s[0].phase))continue;
    const av=E.findLast?E.findLast(x=>x.date<w):[...E].reverse().find(x=>x.date<w);if(av&&ecartJ(w,av.date)<=(av.km>=30?8:1))continue;
    const i=s.findIndex(p=>p.quand.startsWith('Mardi')),p=s[i];if(!p||s[0].sem<3||e.km>25)continue;if(!tempsE(e)){continue}
    if(e.type!=='R'&&(e.dplus||0)/e.km>=8&&p.type==='Côtes'){p.pour=nomE(e);continue}
    const k=rang.get(e)||0;rang.set(e,k+1);const [x,d,r,v]=e.km<=12?[[8,1,1,1],[6,2,2,1],[5,3,2,1],[4,4,2,1]][Math.min(3,k)]:[[3,6,3,0],[3,8,3,0],[3,10,3,0],[2,15,3,0]][Math.min(3,k)],km=Math.max(e.km<=12?7:8,p.km);
    Object.assign(p,{type:'Allure soutenue',km,dplus:0,bloc:false,pour:nomE(e),titre:`${kmP(km)} km dont ${x} × ${d} min ${v?'rapides':'soutenues'}`,bpm:v?'165-172 bpm':'160-168 bpm',detail:`15 min en aisance, puis ${x} × ${d} min ${v?'rapides mais régulières':'à 160-168 bpm'}, avec ${r} min très lentes entre chaque. ${v?'La dernière doit aller aussi vite que la première.':'Tu dois pouvoir dire quelques mots.'} Termine en aisance.`})}
  for(const e of E){const w=lundiD(e.date),t=tempsE(e),nom=nomE(e),gM=ecartJ(M.date,e.date),doux=!t||e.km>12&&gM<21||gM<10;
    /* 2. La semaine d'après : on récupère */
    for(let k=1;k<=(e.km>=30?2:1);k++){const w2=plus(w,7*k);if(w2>=fM)break;for(const p of sem(w2)){if(INT.includes(p.type))aisee(p,Math.min(p.km,6),' Tu récupères de ta course.');else if(p.type==='Sortie longue'&&e.km>=18){const km=Math.max(5,Math.round(p.km*(e.km>=30?1:1.4))/2);longue(p,Math.min(p.km,km),'Raccourcie pour récupérer de ta course. ')}}}
    /* 3. La semaine de la course : allégée, et la course remplace la sortie longue */
    Q=Q.filter(p=>p.debut!==w||p.type==='Course'||!(Math.abs(ecartJ(e.date,p.date))<=1&&p.type!=='Sortie longue')&&!p.facultatif);
    for(const p of sem(w)){if(p.type==='Sortie longue'){const reste=ecartJ(p.date,e.date);if(reste>=3)longue(p,Math.max(5,Math.round(p.km*1.2)/2),'Raccourcie après ta course. ');else if(reste>=1&&e.km<=12)Object.assign(aisee(p,Math.min(8,Math.max(5,Math.round(p.km)/2))),{facultatif:true,titre:`${kmP(Math.min(8,Math.max(5,Math.round(p.km)/2)))} km en aisance, facultatif`});else p.ote=true}
      else if(p.type!=='Course')aisee(p,Math.min(p.km,6),p.date<e.date&&p.quand.startsWith('Mardi')?' Ajoute 4 accélérations de 15 secondes, sans forcer.':'')}
    Q=Q.filter(p=>!p.ote);const s0=P.find(p=>p.debut===w);
    Q.push({sem:s0.sem,debut:w,phase:s0.phase,id:`${e.id}-${e.km}-etape`,date:e.date,quand:JS[JD(e.date).getUTCDay()].replace(/^./,x=>x.toUpperCase()),type:'Course',etape:e.nom,pour:nom,km:e.km,dplus:e.dplus||0,titre:`${e.nom} : ${kmP(e.km)} km${t&&!doux?' en '+hmin(t):''}`,bpm:doux?'135-155 bpm, en aisance':e.km<=12?'165-175 bpm':e.km<=25?'160-168 bpm':'150-158 bpm',
      detail:(doux?'Cours-la comme une sortie longue, sans chercher un temps. ':`Vise ${al(t/e.km)} /km, en partant un peu plus lentement. `)+(e.km<=12?'Échauffe-toi 15 à 20 min avant, et trottine 10 min après. ':'')+(e.km>=15?`Teste ce que tu prévois pour ${M.nom} : tenue, petit-déjeuner, boisson et nourriture.`:'Garde tes habitudes du matin, rien de nouveau.')})}
  /* 4. Après une course, la sortie longue ne dépasse pas de plus de 10 % la plus longue des 30 jours précédents */
  Q.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);const d1=E[0].date;
  for(const p of Q)if(p.type==='Sortie longue'&&p.date>d1){const V=Q.filter(x=>x.date<p.date&&x.date>=plus(p.date,-30)&&!x.facultatif).map(x=>x.km),m=Math.max(...V);if(p.km>m*1.1+.25){const km=Math.max(5,Math.floor(m*2.2)/2);if(km<p.km){p.titre=p.titre.replace(/^[\d,]+ km/,kmP(km)+' km');p.dplus=Math.round(p.dplus*km/p.km/10)*10;p.km=km}}}
  return Q}

/* Enregistrement */
const poseE=async L=>{if(L.length)await fiche('course','etapes').set({L});else if(memoire.perso['course/etapes'])await fiche('course','etapes').delete()};
const majE=(c,o)=>poseE(etapes().map(e=>cleE(e)===c?{...e,...o}:e));
const dejaE=()=>raceV&&etapes().find(e=>e.id===raceV.id&&e.km===raceKm);
const candE=()=>{const f=fmtR();return f?{id:raceV.id,nom:raceV.nom,type:raceV.type,km:f.km,dplus:f.dplus,date:raceD,but:'plaisir'}:null};

/* Page d'une course : l'ajouter au programme en cours, ou en faire la course principale */
dash.draw('retape',el=>{el.replaceChildren();const e=raceV&&candE();if(!e||enPrep())return;const M=principale(),d=dejaE();if(d){el.append(elt('p','ok','Cette course est dans ton programme '+M.nom+'.'));return}
  if(e.date<=auj())return;const R=etapeOk(e,M,etapesV());el.append(elt('h3','','En entraînement pour '+(choix()?`${M.nom}, ${kmP(M.km)} km`:'le NTMF')));if(R.non){el.append(elt('p','mu',R.non));return}
  const n=Math.min(PREPA(e.km),Math.round(ecartJ(lundiD(e.date),lundiD(auj())<M.debut?M.debut:lundiD(auj()))/7));el.append(elt('p','',`Elle s’intègre à ton programme en cours : elle remplace la sortie longue du ${jr(plus(lundiD(e.date),6))}${n>0?`, et jusqu’à ${n} semaine${n>1?'s':''} avant la préparent`:''}.`));for(const a of R.A)el.append(elt('p','avert',a))});
function majAjout(){if(!raceV)return;const e=candE(),d=!!dejaE(),ok2=e&&!enPrep()&&!d&&e.date>auj()&&!etapeOk(e,principale(),etapesV()).non;iq('#x-add').hidden=!ok2;iq('#x-retire').hidden=!d;if(d)iq('#x-coach').hidden=false;iq('#x-go').className=ok2||d?'bt b2':'bt';iq('#x-go').textContent=ok2||d?'En faire ma course principale':'Préparer cette course'}
dash.onData(majAjout);
iq('#x-add').addEventListener('click',async()=>{const e=candE();if(!e)return;try{await poseE([...etapes().filter(x=>cleE(x)!==cleE(e)),e]);ouvreE=cleE(e);ouvre('programme',true);iq('#p-courses').scrollIntoView({block:'start'})}catch{iq('#x-err').hidden=false}});
iq('#x-retire').addEventListener('click',()=>poseE(etapes().filter(x=>x!==dejaE())).catch(()=>{iq('#x-err').hidden=false}));

/* Coach : la frise et une carte par course */
dash.draw('frise',el=>{const E=etapesV(),M=principale();el.replaceChildren();if(!E.length||!ok('plan'))return;const n=M.n,sm=d=>Math.round(ecartJ(lundiD(d),M.debut)/7)+1,a=sm(auj());
  const l=(nom,de,af,cl)=>{const r=elt('div','fl'),b=elt('i',cl);b.style.gridColumn=`${de}/${af+1}`;r.style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`;r.append(b);el.append(elt('small','',nom),r)};
  l(`${M.nom}, ${kmP(M.km)} km · ${jr(M.date)}`,1,n,'fp');for(const e of E){const f=sm(e.date);l(`${nomE(e)} · ${jr(e.date)}`,Math.max(1,f-PREPA(e.km)),f,'fe')}
  if(a>=1&&a<=n)el.append(elt('small','mu',`Tu es en semaine ${a} sur ${n}.`));else if(a<1)el.append(elt('small','mu',`Début le ${jourC(M.debut).toLowerCase()}, sur ${n} semaines.`))});
let cleT='',ouvreE='';
dash.draw('etapes',el=>{const L=[...etapes()].sort((a,b)=>a.date<b.date?-1:1),V=etapesV(),M=principale(),k=JSON.stringify(L.map(cleE))+M.id+M.km+ouvreE;
  if(k!==cleT||!el.children.length&&L.length){cleT=k;const av=new Set([...el.querySelectorAll('details[open]')].map(d=>d.dataset.e));el.replaceChildren(...L.map(e=>{const c=cleE(e),d=elt('details','pli'),s=elt('summary',''),t=elt('span',''),b=elt('div','dedans');d.dataset.e=c;d.open=av.has(c)||c===ouvreE;d.addEventListener('toggle',()=>{if(d.open)dash.redessine()});t.append(elt('b','',nomE(e)),elt('small',''));s.append(t);
      const f=elt('div','but'),l1=elt('label','','Mon objectif'),but=elt('select',''),l2=elt('div','duree'),h=elt('select',''),m=elt('select',''),g=elt('div','');for(const [v,x] of [['plaisir','M’entraîner, sans chercher un temps'],['temps','Un temps précis']]){const o=elt('option','',x);o.value=v;but.append(o)}
      for(let i=0;i<9;i++){const o=elt('option','',i+' h');o.value=i;h.append(o)}for(let i=0;i<60;i++){const o=elt('option','',String(i).padStart(2,'0')+' min');o.value=i;m.append(o)}but.dataset.r='but';h.dataset.r='h';m.dataset.r='m';l2.dataset.r='duree';h.setAttribute('aria-label','Heures');m.setAttribute('aria-label','Minutes');l1.append(but);g.append(h,m);l2.append(elt('b','','Mon objectif de temps'),g);f.append(l1,l2);
      const echec=()=>{d.querySelector('[data-r=dit]').textContent='L’enregistrement a échoué. Réessaie.'};but.addEventListener('change',()=>{const x=etapes().find(y=>cleE(y)===c),E=estimeC(x);majE(c,{but:but.value,...(but.value==='temps'?{temps:x.temps||Math.round((E?(E.min+E.max)/2:x.km*6.5))}:{})}).catch(echec)});for(const q of [h,m])q.addEventListener('change',()=>majE(c,{temps:+h.value*60+ +m.value}).catch(echec));
      const dit=elt('div','txt');dit.dataset.r='dit';const se=elt('div','');se.dataset.draw='seances';se.dataset.k='e:'+c;const r=elt('button','bt b2','Retirer cette course');r.type='button';r.addEventListener('click',()=>poseE(etapes().filter(x=>cleE(x)!==c)).catch(echec));b.append(f,dit,elt('h2','','Son programme'),elt('p','mu','Ces séances font partie de ton programme global : elles ne s’y ajoutent pas. Celles marquées « Pour » la préparent directement.'),se,r);d.append(s,b);return d}));ouvreE=''}
  for(const d of el.children){const e=L.find(x=>cleE(x)===d.dataset.e);if(!e)continue;const r=q=>d.querySelector(`[data-r=${q}]`),on=V.includes(e),j=ecartJ(e.date,auj()),R=etapeOk(e,M,V.filter(x=>x!==e)),t=tempsE(e),E=estimeC(e);
    d.querySelector('summary small').textContent=`${dateC(e.date)} · ${j>0?`dans ${j} jours`:j===0?'aujourd’hui':'terminée'}${on?'':' · hors du programme'}`;if(document.activeElement!==r('but'))r('but').value=e.but||'plaisir';r('duree').hidden=!t;if(t&&![r('h'),r('m')].includes(document.activeElement)){r('h').value=String(Math.floor(t/60));r('m').value=String(t%60)}
    const x=r('dit');x.replaceChildren();if(!on)x.append(elt('p','avert',R.non||'Elle n’entre pas dans ton programme actuel.'));else for(const a of R.A||[])x.append(elt('p','avert',a));if(t){const dv=devancesG(cleE(e),t);x.append(elt('p','',`${hmin(t)}, c’est ${al(t/e.km)} /km en moyenne.${dv?` Tu devancerais ${dv} des arrivants.`:''}`))}if(E)x.append(elt('p','mu',`Temps possible d’après ${E.court?'tes 3 meilleures sorties de distance proche':`tes ${E.n} sorties de 25 km et plus`} : ${plageE(E)}.`))}});
dash.onData(()=>{const n=etapes().length;iq('#p-frise').hidden=!etapesV().length;iq('#p-vide').hidden=!!n});
iq('#p-ajoute').addEventListener('click',()=>{ouvre('courses',true);montreV('venir')});
/* Accueil : la prochaine course d'entraînement */
const prochE=()=>etapesV().find(e=>e.date>=auj());
dash.onData(()=>{iq('#a-etape').hidden=!prochE()});
dash.draw('aetape',el=>{const e=prochE();el.replaceChildren();if(!e)return;const j=ecartJ(e.date,auj()),a=elt('span','');a.append(elt('small','','Prochaine course d’entraînement'),elt('b','',nomE(e)),elt('span','mu',`${jourC(e.date)}${j?`, dans ${j} jours`:', aujourd’hui'}`));el.replaceChildren(a,elt('strong','','›'))});
iq('#a-etape').addEventListener('click',()=>{const e=prochE();ouvreE=e?cleE(e):'';ouvre('programme',true);iq('#p-courses').scrollIntoView({block:'start'})});

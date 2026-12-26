/* Courses : la dernière sur Semaine, le détail et le commentaire de chacune, la liste dans Programme.
   Le commentaire est écrit par des règles fixes, sur le téléphone, à partir des seules mesures de la montre et du programme. */
const toutesC=()=>ok('courses')?dash.data('courses').data:[];
const course=()=>{const L=toutesC();return L.find(c=>c.id===dash.params().course)||L[L.length-1]};
const jourC=d=>JS[JD(d).getUTCDay()].replace(/^./,c=>c.toUpperCase())+' '+jr(d),moyC=(L,f)=>L.reduce((a,x)=>a+f(x),0)/L.length;
const dureeC=m=>{const t=Math.round(m);return t<60?t+' min':Math.floor(t/60)+' h '+String(t%60).padStart(2,'0')},bosse=c=>c.km?c.dplus/c.km:0,secs=x=>Math.round(Math.abs(x)*60);
/* Chaque course est associée à la séance la plus proche de la même semaine, en date et en distance */
function apparie(P,C){const T=[],M=new Map(),U=new Set(),J=d=>JD(d)/864e5;P.forEach(p=>C.forEach((c,i)=>T.push([Math.abs(J(c.date)-J(p.date))+Math.abs(c.km-p.km)/3,p,i])));T.sort((a,b)=>a[0]-b[0]);for(const [,p,i] of T)if(!M.has(p.id)&&!U.has(i)){M.set(p.id,C[i]);U.add(i)}return {M,U}}
function seanceDe(c){if(!ok('plan'))return null;const P=dash.data('plan').data.filter(p=>p.type!=='Repos'&&c.date>=p.debut&&c.date<plus(p.debut,7));if(!P.length)return null;const C=toutesC().filter(x=>x.date>=P[0].debut&&x.date<plus(P[0].debut,7)),{M}=apparie(P,C);return P.find(p=>M.get(p.id)===c)||null}
/* Sorties comparables : 90 jours avant, distance à 25 % près, relief proche */
const prochesDe=c=>toutesC().filter(x=>x.id<c.id&&x.date>=plus(c.date,-90)&&x.fc!=null&&Math.abs(x.km-c.km)<=c.km*.25&&Math.abs(bosse(x)-bosse(c))<=10);
function commente(c){
  const p=seanceDe(c),hors=!p&&ok('plan')&&c.date>=dash.data('plan').data[0].debut,facile=!p||p.type==='Footing facile'||p.type==='Sortie longue',jourJ=p?.type==='Course',B=[],V=[];let conseil='',titre='';const limite=facile&&!jourJ&&c.fc!=null&&c.fc<=150&&c.sous150!=null&&c.sous150<50;
  const K=(ok('kilometres')?dash.data('kilometres').data:[]).filter(k=>k.id===c.id&&k.metres>=900),plat=bosse(c)<=15,court=p&&!jourJ&&c.km<p.km*.8,long=p&&!jourJ&&c.km>p.km*1.2&&c.km-p.km>=1.5;
  /* Intensité */
  const part=c.sous150==null?'':`, dont ${nb(c.sous150)} % du temps sous 150`;
  if(c.fc==null)V.push('Le cœur n’a pas été mesuré : je ne peux pas juger l’intensité.');
  else if(facile&&!jourJ){if(limite)V.push(`Cœur moyen de ${nb(c.fc)} bpm${part} : tu es à la limite de l’endurance.`);else if(c.fc<=150)B.push(`Cœur moyen de ${nb(c.fc)} bpm${part} : tu es resté en endurance.`);else V.push(`Cœur moyen de ${nb(c.fc)} bpm${part} : ${c.fc>160?'c’est une séance intense':'c’est soutenu'}${p?', au-dessus des 150 bpm prévus':'. C’est très bien si tu le voulais, mais ce n’est pas une sortie facile'}.`)}
  else if(p?.type==='Allure soutenue'){const z=(p.bpm.match(/\d+/g)||[]).map(Number).slice(0,2),n=K.filter(k=>k.fc>=z[0]&&k.fc<=z[1]+3).length;if(z.length===2&&K.length>=3)(n?B:V).push(n?`${n} kilomètre${n>1?'s':''} dans la zone de ${z[0]}-${z[1]} bpm visée pour les blocs.`:`Aucun kilomètre complet dans la zone de ${z[0]}-${z[1]} bpm visée. Avec des blocs courts, la moyenne au kilomètre peut les cacher.`)}
  else if(p?.type==='Côtes'){if(K.length>=3){const x=Math.max(...K.map(k=>k.fc));B.push(`${nb(c.dplus)} m de montée, avec un kilomètre jusqu’à ${nb(x)} bpm de moyenne.`)}}
  /* Distance prévue */
  if(p&&!jourJ){if(court)V.push(`${nb(c.km,1)} km courus sur ${nb(p.km)} prévus.`);else if(long)V.push(`${nb(c.km,1)} km courus au lieu de ${nb(p.km)} : c’est plus que prévu.`);else B.push(`Distance tenue : ${nb(c.km,1)} km pour ${nb(p.km)} prévus.`)}
  /* Régularité, à partir du 2e kilomètre pour laisser passer l'échauffement ; ignorée en relief et pour les séances rapides */
  let lache=false,derive=false;const L=K.slice(1);if((facile||jourJ)&&plat&&L.length>=4){const m=L.length>>1,a=L.slice(0,m),b=L.slice(-m),da=moyC(b,k=>k.allure)-moyC(a,k=>k.allure),fa=moyC(a,k=>k.fc),fb=moyC(b,k=>k.fc),r=da/moyC(a,k=>k.allure);
    if(r>=.05&&fb<fa-2)B.push('Tu ralentis en seconde moitié et ton cœur redescend : l’effort reste maîtrisé.');
    else if(r>=.05){lache=true;V.push(`Tu ralentis de ${secs(da)} secondes au kilomètre en seconde moitié${fb-fa>=3?`, et ton cœur monte quand même de ${nb(fb-fa)} bpm`:''}.`)}
    else if(r<=-.04)B.push(`Tu accélères de ${secs(da)} secondes au kilomètre en seconde moitié.`);
    else if(fb-fa>=7&&r>-.02){derive=true;V.push(`À allure presque égale, ton cœur passe de ${nb(fa)} à ${nb(fb)} bpm entre les deux moitiés : fatigue, chaleur ou manque d’eau possibles.`)}
    else B.push('Allure régulière du début à la fin.')}
  /* Face aux sorties comparables : une conclusion seulement si l'allure et le cœur vont dans le même sens. Aller plus lentement avec un cœur plus bas ne prouve rien. */
  const X=prochesDe(c);if(X.length>=3&&c.fc!=null&&facile){const A=moyC(X,x=>x.allure),F=moyC(X,x=>x.fc),da=c.allure-A,df=c.fc-F,s=da*60,mieux=(s<=5&&df<=-3)||(s<=-8&&df<=1),moins=(s>=-5&&df>=3)||(s>=8&&df>=-1),dit1=secs(da)<5?'à la même allure':`${secs(da)} secondes au kilomètre plus ${da<0?'vite':'lentement'}`,dit2=Math.abs(df)<1.5?'le même cœur':`un cœur ${nb(Math.abs(df))} bpm plus ${df<0?'bas':'haut'}`;
    if(mieux!==moins)(mieux?B:V).push(`Face à tes ${X.length} sorties comparables des 3 derniers mois, tu cours ${dit1} avec ${dit2} : ${mieux?'ton effort est plus économe':'l’effort te coûte plus'}.`)}
  /* Nuit d'avant : citée seulement si elle peut expliquer un cœur haut */
  const j=ok('jours')&&dash.data('jours').data.find(x=>x.date===c.date);if(j&&V.length&&c.fc!=null&&(c.fc>150||derive||lache)){const N=[];if(j.heures!=null&&j.heures<6.5)N.push(`nuit courte (${hm(j.heures)})`);if(j.stress_nuit!=null&&j.stress_nuit>=35)N.push('nuit agitée');if(j.batterie!=null&&j.batterie<40)N.push(`Body Battery de ${nb(j.batterie)} au réveil`);if(N.length)V.push(`Contexte : ${N.join(', ')}. Cela peut suffire à faire monter le cœur.`)}
  const dur=c.fc!=null&&((c.fc>160&&c.km>=5)||(!facile&&!jourJ))||c.km>=14;
  if(jourJ){titre='Le NTMF est couru, bravo';conseil='Place à la récupération : quelques jours sans courir, puis une reprise courte et facile.'}
  else if(facile&&c.fc>150){titre=c.fc>160?'Une sortie intense':p?'Plus rapide que prévu':'Une sortie soutenue';conseil='À la prochaine sortie facile, reste sous 150 bpm, même si tu passes à 7:15 /km, et marche dans les montées si besoin.'}
  else if(court){titre='Une sortie écourtée';conseil='Ne rattrape pas les kilomètres manquants : reprends le programme à la séance suivante.'}
  else if(lache){titre='Une fin plus difficile';conseil='Pars 10 à 15 secondes au kilomètre moins vite sur les deux premiers kilomètres.'}
  else if(derive){titre='Bien, avec un cœur qui grimpe';conseil='Bois avant de partir, et ralentis dès que ton cœur dépasse 150 bpm.'}
  else if(long){titre='Plus long que prévu';conseil='Garde la distance prévue la prochaine fois : c’est la montée progressive qui protège des blessures.'}
  else if(limite){titre='À la limite de l’endurance';conseil='Ralentis un peu dès que ton cœur dépasse 150 bpm : tu garderas plus de jambes pour la suite.'}
  else if(c.fc==null){titre='Course enregistrée';conseil='Serre un peu plus la montre au départ pour que le cœur soit mesuré.'}
  else{titre=p?'Séance réussie':'Bonne sortie en endurance';conseil=facile?'Garde ce rythme sur tes prochaines sorties faciles.':'Fais suivre cette séance d’une sortie facile, sous 150 bpm.'}
  if(dur&&!jourJ&&facile)conseil+=' Laisse aussi un jour calme avant ta prochaine séance.';
  return {titre,seance:p?`Séance prévue : ${p.type.toLowerCase()}, ${nb(p.km)} km`:hors?'Hors programme':'',bien:B,voir:V,conseil,X}}
const vueC=new Map();let vueT=null;const avis=c=>{const t=[dash.data('courses'),dash.data('plan'),dash.data('kilometres'),dash.data('jours')].map(x=>x.data);if(!vueT||t.some((x,i)=>x!==vueT[i])){vueT=t;vueC.clear()}if(!vueC.has(c.id))vueC.set(c.id,commente(c));return vueC.get(c.id)};
const resumeC=c=>`${al(c.allure)} /km${c.fc==null?'':` · ${nb(c.fc)} bpm`}`;
function voirCourse(id){dash.setParams({course:id});history.replaceState(null,'','#'+onglet);location.hash='course'}
dash.onData(()=>{const c=toutesC().at(-1);iq('#derniere').hidden=!c});
dash.draw('derniere',el=>{const c=toutesC().at(-1);if(!c){el.replaceChildren();return}const a=elt('span','');a.append(elt('small','','Dernière course · '+jourC(c.date)),elt('b','',avis(c).titre),elt('span','',resumeC(c)));el.replaceChildren(a,elt('strong','',nb(c.km,1)+' km'))});
iq('#derniere').addEventListener('click',()=>{const c=toutesC().at(-1);if(c)voirCourse(c.id)});
iq('#c-retour').addEventListener('click',()=>{if(cDepuis)history.back();else ouvre('semaine',true)});let cDepuis=false;addEventListener('hashchange',e=>{cDepuis=location.hash==='#course'&&/#/.test(e.oldURL);if(cDepuis)scrollTo(0,0)});
document.querySelectorAll('[data-cpas]').forEach(b=>b.addEventListener('click',()=>{const L=toutesC(),n=L[L.indexOf(course())+ +b.dataset.cpas];if(n)dash.setParams({course:n.id})}));
dash.draw('cdetail',el=>{const c=course();el.replaceChildren();if(!c){el.append(elt('p','mu','Aucune course enregistrée.'));return}const L=toutesC(),i=L.indexOf(c),A=avis(c);
  document.querySelectorAll('[data-cpas]').forEach(b=>{b.disabled=!L[i+ +b.dataset.cpas]});iq('#c-quand').textContent=jourC(c.date)+(c.date.slice(0,4)===auj().slice(0,4)?'':' '+c.date.slice(0,4));
  const g=elt('div','cg');for(const [t,v] of [['Distance',nb(c.km,2)+' km'],['Temps',dureeC(c.minutes)],['Allure',al(c.allure)+' /km'],['Cœur moyen',c.fc==null?'—':nb(c.fc)+' bpm'],['Sous 150 bpm',c.sous150==null?'—':nb(c.sous150)+' %'],['Montée',nb(c.dplus)+' m']]){const d=elt('div','');d.append(elt('small','',t),elt('b','',v));g.append(d)}
  const k=elt('div','carte com');k.append(elt('h2','',A.titre));if(A.seance)k.append(elt('p','mu',A.seance));for(const [t,V,q] of [['Ce qui va bien',A.bien,'ok'],['À surveiller',A.voir,'ko']])if(V.length){const u=elt('ul','');V.forEach(x=>u.append(elt('li','',x)));k.append(elt('h3',q,t),u)}k.append(elt('h3','','Pour la suite'),elt('p','',A.conseil));el.append(g,k);
  if(A.X.length>=3&&c.fc!=null){const f=x=>x,t=elt('div','cmp'),R=[['Allure',al(c.allure),al(moyC(A.X,x=>x.allure))],['Cœur moyen',nb(c.fc)+' bpm',nb(moyC(A.X,x=>x.fc))+' bpm']];t.append(elt('span','mu',''),elt('b','','Cette course'),elt('b','','Moyenne'));for(const r of R)r.forEach((x,n)=>t.append(elt('span',n?'':'mu',x)));el.append(elt('h2','','Face à tes sorties comparables'),elt('p','mu',`${A.X.length} sorties des 3 mois précédents, de distance et de relief proches.`),t)}});
const kmC=()=>{const c=course();return c&&ok('kilometres')?dash.data('kilometres').data.filter(k=>k.id===c.id):[]};
let cNb=10;dash.draw('clistes',el=>{const L=[...toutesC()].reverse();el.replaceChildren();if(!L.length){el.append(elt('p','mu','Aucune course enregistrée.'));return}
  for(const c of L.slice(0,cNb)){const b=elt('button','cl'),a=elt('span','');b.type='button';a.append(elt('small','',jourC(c.date)+(c.date.slice(0,4)===auj().slice(0,4)?'':' '+c.date.slice(0,4))),elt('b','',avis(c).titre),elt('span','mu',resumeC(c)));b.append(a,elt('strong','',nb(c.km,1)+' km'));b.addEventListener('click',()=>voirCourse(c.id));el.append(b)}
  if(L.length>cNb){const b=elt('button','bt b2','Voir plus de courses');b.type='button';b.addEventListener('click',()=>{cNb+=20;dash.draw('clistes')});el.append(b)}});

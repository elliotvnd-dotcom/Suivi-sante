/* Le programme suit tes retours : note d'effort, commentaire et cœur de chaque course, lus dans l'ordre depuis le premier jour du programme.
   Tout est recalculé à partir de ces retours, rien n'est figé : corriger une note corrige le programme. Le commentaire est lu par une liste de mots, sur le téléphone.
   Hausse de 8 % et baisse de 10 % : repères prudents choisis pour l'application, pas des valeurs tirées d'une étude. */
const MONTE=1.08,BAISSE=.9,KMIN=.7,KMAX=1.3;
const VENTRE='(?!ventre|estomac|bide|debut|fin|depart|tete|km)',MOTS={douleur:RegExp(`\\b(douleurs?(?! (au|a l) ?(ventre|estomac))|douloureu\\w*|bless\\w+|tendinite|elancements?|contracture|entorse|dechirure|periostite|boite[rs]?|boitais|(mal|gene\\w*|tire\\w*|pointe) (aux?|a la|a l|derriere|dans|sous) (le |la |les |l )?${VENTRE}\\w+)`),
  malade:/\b(malade|fievre|grippe|rhume|angine|gastro|covid)\b/,
  dur:/\b(dure?s?|difficiles?|galere\w*|epuise\w*|creve\w*|fatigue\w*|(jambes?|cuisses?|mollets?) (tres |bien |un peu |vraiment )?(lourde?s?|dure?s?)|rince\w*|cuite?s?|souffert|a bout|trop (long|longue|vite|intense)|dans le rouge|crampes?|mal dormi|essouffle\w*|plus de jus)\b/,
  facile:/\b(faciles?|facilement|tranquille\w*|a l aise|de la marge|trop (court|courte|lent)|aurais pu|pu continuer|easy)\b/},
  FORT=/\b(trop (faciles?|court|courte)|pas assez (dur|dure|long|longue|de volume|intense))\b/,NON=/\b(pas|sans|aucune?|plus|jamais|ni|zero|peu)( \w+){0,3} $/,DECOR=/\b(cotes?|montees?|parcours|terrain|vent|chaleur|meteo|chemins?|descentes?) (\w+ ){0,2}$/;
const plat=t=>[...t].map(c=>c.normalize('NFD')[0]).join('').replace(/[’'-]/g,' '),COUPE=/[.,;:!?\n()]| mais | puis | et /;
/* Une négation retourne le sens : « pas dur » compte comme facile, « pas facile » comme dur, « pas de douleur » comme rien. « Côte difficile » parle du parcours, pas du coureur. */
function lisC(t){const R={};if(!t)return R;for(const o0 of t.normalize('NFC').toLowerCase().replace(/[ \t]+/g,' ').split(COUPE)){const o=' '+o0.trim()+' ',g=plat(o);const F=g.match(FORT);if(F){R.facile=R.fort=true;(R.mots??={}).facile=o.slice(F.index,F.index+F[0].length);continue}
  for(const k in MOTS){const m=g.match(MOTS[k]);if(!m)continue;const av=g.slice(0,m.index),N=m[0]!=='plus de jus'&&av.match(NON),q=/^(dur|difficile)/.test(m[0]);if(k==='dur'&&q&&DECOR.test(av))continue;const s=!N?k:k==='dur'&&q?'facile':k==='facile'?'dur':null;if(s){R[s]=true;(R.mots??={})[s]??=o.slice(N?N.index:m.index,m.index+m[0].length).trim()}}}
  return R}
const JLR=c=>jourC(c.date).toLowerCase(),annulR=()=>memoire.perso['course/retours']?.annule||[];
/* Ce qu'une course dit de la séance prévue */
function signalR(c,p){const n=noteF(c.id)?.r,T=lisC(noteS(c).texte),v=p?cibleF(p):3,course=p?.type==='Course',mot=k=>T.mots?.[k]?`tu as écrit « ${T.mots[k]} »`:'',note=n==null?'':`tu as noté ${n} sur 10 pour ${v} visé${v>1?'s':''}`,et=(...L)=>L.filter(Boolean).join(' et ');
  if(T.douleur)return {s:'douleur',dit:mot('douleur')};if(T.malade)return {s:'malade',dit:mot('malade')};if(course||n==null&&!T.dur&&!T.facile)return n==null?null:{s:'ok',dit:note};
  if(n!=null?n>=v+2||T.dur&&n>v:T.dur)return {s:'dur',x:n!=null&&n>=v+4?2:1,dit:et(note,T.dur&&mot('dur'))};
  if(n!=null?n<v||n===v&&T.fort:T.facile&&!T.dur){const d=et(note,T.facile&&mot('facile'));return v<=4&&c.fc>zB(155)?{s:'coeur',dit:d}:{s:'facile',x:T.fort?2:1,dit:d}}
  return {s:'ok',dit:et(note,T.dur&&mot('dur'))}}
/* Chaque retour, dans l'ordre, et ce qu'il change */
function litRetours(P){const D=P[0]?.debut,C=toutesC().filter(c=>D&&c.date>=D&&c.date<=auj()),pris=new Set(),non=annulR(),E=[],R=[];let k=1,n=0,d=0,haut='';
  for(const c of C){const p=P.filter(p=>p.km&&!pris.has(p.id)&&Math.abs(ecartJ(p.date,c.date))<=2&&c.km>=p.km/2).map(p=>[Math.abs(ecartJ(p.date,c.date))+Math.abs(c.km-p.km)/3,p]).sort((a,b)=>a[0]-b[0])[0]?.[1];if(p)pris.add(p.id);
    const g=signalR(c,p);if(!g)continue;const e={id:c.id,date:c.date,...g},off=non.includes(c.id),pose=(o)=>{E.push({...e,...o,non:off})};R.push(e);
    if(g.s==='douleur'||g.s==='malade'){n=d=0;pose({fin:plus(c.date,g.s==='douleur'?10:7),repos:true,sage:true,fait:'prochaine séance remplacée par du repos, sortie longue raccourcie d’un quart, et pas d’intensité pendant '+(g.s==='douleur'?10:7)+' jours'})}
    else if(g.s==='dur'){n=0;d+=g.x;if(d>=2){d=0;const a=k;k=Math.max(KMIN,k*BAISSE);if(k<a)pose({m:k/a,fin:plus(c.date,7),sage:true,fait:'footings et sorties longues réduits de 10 %, et pas d’intensité pendant 7 jours'});if(off)k=a}else pose({fin:plus(c.date,7),sage:true,fait:'ta prochaine séance intense devient un footing facile, si elle tombe dans les 7 jours'})}
    else if(g.s==='facile'){d=0;n+=g.x;if(n>=2&&k<KMAX-.01&&(!haut||ecartJ(c.date,haut)>=6)){n=0;haut=c.date;const a=k;k=Math.min(KMAX,k*MONTE);pose({m:k/a,fait:'footings allongés de 8 %, sorties longues de 4 %'});if(off)k=a}}
    else n=d=0}
  return {E,R,k,n,d,haut}}
const DEMI=v=>Math.round(v*2)/2,retitre=(p,km)=>({...p,km,titre:p.titre.replace(/^[\d,]+ km/,kmP(km)+' km')});
let rT=[],rV=null,rL={E:[],R:[],k:1,n:0,d:0};
function suitRetours(P){const q=Object.keys(memoire.perso).filter(x=>x.startsWith('effort/')||x.startsWith('sortie/')||x==='course/retours').map(x=>x+JSON.stringify(memoire.perso[x])).join('|'),C=toutesC(),J=auj();if(rT[0]===P&&rT[1]===C&&rT[2]===q&&rT[3]===J)return rV;rT=[P,C,q,J];
  rL=litRetours(P);const V=rL.E.filter(e=>!e.non);if(!V.length)return rV=P;const al=baseF(P[0].debut).al,repos=new Map(),longue=Math.max(...P.filter(p=>p.type==='Sortie longue').map(p=>p.km),0);
  for(const e of V)if(e.repos){const p=P.find(p=>p.date>e.date&&p.date<=plus(e.date,3)&&p.km&&p.type!=='Course');if(p)repos.set(p.id,e)}
  return rV=P.map(p=>{if(!p.km||p.type==='Course'||p.type==='Repos')return p;const r=repos.get(p.id);if(r)return {...p,type:'Repos',km:0,dplus:0,titre:'Repos',bpm:'',charge:0,r:0,bloc:false,detail:r.s==='douleur'?'Tu as signalé une douleur. Reprends quand elle a disparu ; si elle dure ou te fait boiter, consulte.':'Reprends une fois rétabli, sans rattraper.',retour:'Repos après ton retour'};
    let k=1,q={...p};const calme=/Affûtage|Course/.test(p.phase);for(const e of V)if(e.date<p.date&&e.m)k*=e.m;if(calme)k=Math.min(1,k);
    const sage=V.some(e=>e.sage&&e.date<p.date&&p.date<=e.fin);
    if(sage&&INT.includes(p.type))q={...q,type:'Footing facile',dplus:0,titre:`${kmP(p.km)} km en aisance`,bpm:zTx('135-150 bpm'),detail:'Sans intensité cette fois, pour récupérer. Au-dessus de '+zB(150)+' bpm, ralentis ou marche une minute.'};
    const mal=V.some(e=>e.repos&&e.date<p.date&&p.date<=plus(e.date,7));if(sage&&p.bloc)q={...q,bloc:false,titre:`${kmP(p.km)} km en aisance`,bpm:zTx('135-150 bpm'),detail:'Même distance, sans bloc à effort de course.'};
    const f=p.type==='Sortie longue'?(k>1?1+(k-1)/2:k):INT.includes(q.type)&&k>1?1+(k-1)/2:k;if(mal&&p.type==='Sortie longue')k=Math.min(k,1);let km=Math.max(Math.min(4,p.km),DEMI(p.km*f*(mal&&p.type==='Sortie longue'?.75:1)));if(k>1)km=p.type==='Sortie longue'?Math.min(km,Math.max(longue,Math.min(30,longue*1.08))):Math.min(km,Math.max(p.km,16));km=DEMI(km);
    if(km===p.km&&q.type===p.type&&q.bloc===p.bloc)return p;if(km!==p.km)q=retitre(q,km);q.r=cibleF(q);q.charge=prevuF(q,al);q.retour=km===p.km?'Allégée après tes retours':`${kmP(km)} km au lieu de ${kmP(p.km)}, après tes retours`;return q})}
/* Où en est la lecture, en une phrase */
const PHR={facile:'plus facile que prévu',dur:'plus dur que prévu',ok:'conforme à la séance',coeur:'facile, mais avec un cœur trop haut',douleur:'une douleur',malade:'une maladie'};
function suiteR(){const L=rL,e=L.R.at(-1);if(!e)return '';const a=L.E.find(x=>x.id===e.id);if(a)return a.non?'Changement annulé par toi.':`Programme adapté : ${a.fait}.`;
  if(e.s==='coeur')return `Facile pour toi, mais ton cœur est resté au-dessus de ${zB(155)} bpm. Le volume montera quand tes jours faciles seront vraiment lents.`;
  if(e.s==='facile')return L.k>=KMAX-.01?'Le volume est déjà au maximum prévu par l’application.':L.n>=2?`Volume déjà augmenté le ${jr(L.haut).replace(/\.$/,'')} : la prochaine hausse attend au moins 6 jours, et une séance facile de plus.`:'Encore une séance facile de suite, et le volume monte.';
  return 'Le programme reste tel quel.'}
const ligneR=c=>{const e=rL.R.at(-1);return e&&e.id===c.id?elt('p','rsuite',suiteR()):null};
dash.draw('retours',el=>{if(!ok('plan','courses'))return;dash.data('plan');const L=rL,p=Math.round((L.E.reduce((a,e)=>e.m&&!e.non?a*e.m:a,1)-1)*100),t=elt('div','tete');t.append(elt('h2','','Adapté à tes retours'),elt('span','mu',p?`Volume ${p>0?'+':'−'}${Math.abs(p)} %`:'Volume prévu'));el.replaceChildren(t);
  const e=L.R.at(-1);if(!e)el.append(elt('p','','Après chaque course, note ton effort et écris un commentaire, même court. Le programme en tient compte dès la séance suivante.'));
  else el.append(elt('p','',`${JLR(e).replace(/^./,x=>x.toUpperCase())} : ${PHR[e.s]}${e.dit?` (${e.dit})`:''}. ${L.E.some(x=>x.id===e.id)?'':suiteR()}`));
  for(const x of L.E.slice(-3).reverse()){const d=elt('div','aj ro'),b=elt('button','bt b2',x.non?'Remettre':'Annuler');b.type='button';b.addEventListener('click',()=>{const N=new Set(annulR());x.non?N.delete(x.id):N.add(x.id);fiche('course','retours').set({annule:[...N]}).catch(()=>{b.textContent='Échec, réessaie'})});d.append(elt('p',x.non?'mu':'',`${jr(x.date)} : ${x.fait}${x.non?' (annulé)':''}.`),b);el.append(d)}});
dash.onData(()=>{iq('#e-retours').hidden=!ok('plan','courses')||auj()>dash.data('plan').data.at(-1).date});

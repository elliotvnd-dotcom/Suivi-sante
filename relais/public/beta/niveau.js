/* Point de départ : le niveau du moment, d'après les courses réellement mesurées par la montre. Il règle le volume, l'intensité et la distance maximale des programmes. */
const NIV={reprise:{nom:'Reprise',k:.85,int:5,pic:.9,x:.9,cap:12,ap:9,t:'semaines plus courtes, première séance intense en semaine 5'},regulier:{nom:'Régulier',k:1,int:3,pic:1,x:1.1,cap:16,ap:12,t:'semaines normales, première séance intense en semaine 3'},confirme:{nom:'Confirmé',k:1.15,int:2,pic:1.1,x:1.1,cap:20,ap:14,t:'semaines plus longues, intensité dès la semaine 2'}};
/* Dernier jour couvert par les données : un export ancien ne doit pas passer pour des semaines sans courir */
const finD=()=>{const J=ok('jours')?dash.data('jours').data.at(-1)?.date||'':'',C=toutesC().at(-1)?.date||'';return J>C?J:C};
let nivT=[],nivM=new Map();
/* Niveau au matin du jour d, sur les 8 semaines qui précèdent */
function niveauA(d){const C=toutesC(),o=memoire.perso['course/niveau'];if(nivT[0]!==C||nivT[1]!==o){nivT=[C,o];nivM=new Map()}if(nivM.has(d))return nivM.get(d);
  const f=finD(),fin=f&&plus(f,1)<d?plus(f,1):d,S=[...Array(8)].map((_,i)=>{const a=plus(fin,-7*(i+1)),b=plus(a,7);return C.filter(c=>c.date>=a&&c.date<b)}),n=S.flat().length,moy=d3.sum(S.flat(),c=>c.km)/8,freq=n/8,vides=S.filter(s=>!s.length).length,long=Math.max(0,...C.filter(c=>c.date>=plus(fin,-30)&&c.date<fin).map(c=>c.km));
  const auto=moy<15||freq<1.5||vides>=3?'reprise':moy>=40&&freq>=3.5&&!vides?'confirme':'regulier',cor=o&&NIV[o.n]&&o.du<=d&&d<=plus(o.du,56)?o.n:null,niv=cor||auto,N=NIV[niv];
  const base=Math.min(N.cap,Math.max(niv==='reprise'?5:6,Math.floor(Math.max(5,long)*N.x*2)/2)),R={niv,auto,cor,moy,freq,vides,long,fin:plus(fin,-1),base,doux:freq<1&&niv==='reprise'};nivM.set(d,R);return R}
const niveau=()=>niveauA(plus(auj(),1));
/* Avant le départ d'un programme, il suit le niveau du jour ; ensuite, celui de son premier jour : les semaines déjà commencées ne bougent plus */
const depart=debut=>{const N=niveauA(auj()<debut?plus(auj(),1):debut);return {niv:N.niv,base:N.base,doux:N.doux,vol:Math.round(N.moy)}};
/* Après une autre course : provisoire tant que cette course n'est pas dans les données, puis calculé d'après ce qui a vraiment été couru */
function departApres(A,debut){if(auj()<debut||finD()<plus(debut,-7)){const n=niveau();return {niv:n.cor||(n.niv==='confirme'?'confirme':'regulier'),base:Math.min(12,Math.max(6,Math.round(A.km*.9)/2)),prov:true}}
  const N=niveauA(debut),fait=toutesC().some(c=>Math.abs(ecartJ(c.date,A.date))<=1&&c.km>=A.km/2);return {niv:N.niv,base:fait?Math.min(NIV[N.niv].ap,Math.max(6,Math.round(A.km*.9)/2)):Math.min(N.base,NIV[N.niv].ap),doux:N.doux&&!fait,vol:Math.round(N.moy)}}
const conseilS=c=>NIV[c?.niv]&&c.niv==='confirme'?'4':'3',motN=c=>(NIV[c.niv]||NIV.regulier).nom.toLowerCase();

/* Zones de cœur : les repères valent pour un cœur qui monte à 190. Ils sont décalés si tes propres mesures montrent autre chose. */
let zT=[],zV=null;
function coeur(){const K=ok('kilometres')?dash.data('kilometres').data:[],C=toutesC();if(zT[0]===K&&zT[1]===C)return zV;zT=[K,C];const d=plus(finD()||auj(),-730),M=new Map();for(const k of K)if(k.fc&&k.metres>=900&&k.id.slice(0,10)>=d)M.set(k.id,Math.max(M.get(k.id)||0,k.fc));
  const T=[...M.values()].sort((a,b)=>b-a);if(T.length<10)return zV={r:1,n:T.length,max:null};const max=Math.round(T[2]+2),durs=C.filter(c=>c.date>=d&&c.fc>=max*.88&&c.km>=3).length,sur=max>=190||durs>=3,r=Math.abs(max/190-1)<=.015||!sur?1:Math.min(1.08,Math.max(.85,max/190));return zV={r,n:T.length,max,sur}}
const zB=v=>Math.round(v*coeur().r),zTx=(t,tous)=>t.replace(tous?/\b1[3-7]\d\b/g:/\b1[3-7]\d(?=(?:-1[3-7]\d)? bpm)/g,x=>zB(+x));
const zP=P=>coeur().r===1?P:P.map(p=>({...p,bpm:zTx(p.bpm||'',true),detail:zTx(p.detail||'')}));

/* Coach : « Ton point de départ » */
dash.draw('depart',el=>{const N=niveau(),M=principale(),ch=choix(),Z=coeur(),n1=v=>nb(v,v%1?1:0);el.replaceChildren();const p=(t,c='')=>el.append(elt('p',c,t));if(!toutesC().length){p('Aucune course mesurée pour l’instant : les programmes démarrent en douceur.');return}
  const g=elt('div','cg deux');for(const [t,v] of [['Kilomètres par semaine',nb(N.moy,1)],['Sorties par semaine',nb(N.freq,1)],['Semaines sans courir',N.vides+' sur 8'],['Plus longue sortie, 30 jours',n1(Math.round(N.long*10)/10)+' km']]){const x=elt('div','');x.append(elt('small','',t),elt('b','',v));g.append(x)}el.append(g);
  p(`D’après tes 8 dernières semaines mesurées, jusqu’au ${jr(N.fin).replace(/\.$/,'')}.`+(ecartJ(auj(),N.fin)>14?' Ces données sont anciennes : mets-les à jour.':''),ecartJ(auj(),N.fin)>14?'avert':'mu');
  p(`Niveau ${NIV[N.niv].nom.toLowerCase()}${N.cor?', choisi par toi':''} : ${NIV[N.niv].t}. Un nouveau programme démarrerait avec une sortie longue de ${kmP(N.base)} km${N.doux?' et 2 séances par semaine les 2 premières semaines':''}.`);
  if(ch){p(`Ton programme ${M.nom} est réglé sur le niveau ${motN(ch)}, avec un départ à ${kmP(ch.base)} km.${ch.prov?' C’est provisoire.':''}${auj()<ch.debut?' Il suit tes données jusqu’à son premier jour.':' Il ne bouge plus depuis son premier jour : les ajustements proposés prennent le relais.'}`);const s=monBut().seances;if(s!==conseilS(ch))p(`Tu as choisi ${s==='3+'?'3 séances et une 4e facultative':s+' séances'} par semaine. Pour ton niveau, j’en conseille ${conseilS(ch)}.`,'mu')}
  else if(auj()<plus(LUNDI,21)){const P=planActif().filter(q=>q.sem===1&&!q.facultatif),k=d3.sum(P,q=>q.km);p(N.moy<k*.6?`Ton programme NTMF garde ses distances. Il commence à ${n1(k)} km par semaine, contre ${nb(N.moy,1)} en ce moment : la reprise est rapide. Cours les premières semaines très lentement, et saute la séance du jeudi si tes jambes sont lourdes.`:'Ton programme NTMF garde ses distances, et elles collent à ce que tu cours en ce moment.',N.moy<k*.6?'avert':'')}
  p(Z.max?`Cœur : ton maximum observé est d’environ ${Z.max} bpm, sur ${Z.n} sorties en 2 ans. ${Z.r===1?Z.sur?'Tes zones habituelles te correspondent : 135-150 bpm en aisance.':'Tu n’as pas assez d’efforts intenses pour en déduire tes zones : les repères généraux sont gardés.':`Tes zones sont décalées en conséquence : ${zB(135)}-${zB(150)} bpm en aisance.`}`:'Cœur : pas assez de mesures pour calculer tes zones, les repères généraux sont gardés.');
  p('Le maximum observé au poignet n’est pas un test d’effort : c’est un ordre de grandeur.','mu')});
dash.onData(()=>{const N=niveau();iq('#dep-r').textContent=toutesC().length?`${NIV[N.niv].nom} · ${nb(N.moy,1)} km par semaine`:'Aucune course mesurée';iq('#dep-n').value=N.cor||'';const a=iq('#dep-n').options[0];a.textContent=`Calculé d’après mes courses (${NIV[N.auto].nom.toLowerCase()})`});
iq('#dep-n').addEventListener('change',async e=>{const v=e.target.value,d=iq('#dep-dit');try{if(v)await fiche('course','niveau').set({n:v,du:auj()});else if(memoire.perso['course/niveau'])await fiche('course','niveau').delete();d.className='ok';d.textContent=v?'C’est noté pour 8 semaines. Un programme déjà commencé ne change pas.':'Le niveau suit de nouveau tes courses.'}catch{d.className='ko';d.textContent='L’enregistrement a échoué. Réessaie.'}d.hidden=false});

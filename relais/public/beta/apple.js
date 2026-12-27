/* Lecture de l'export Apple Santé, chargée par garmin.js quand le zip vient d'un iPhone. Tout se passe sur le téléphone, au fil de la lecture : le fichier peut dépasser 1 Go.
   Aucune position GPS n'est lue : des tracés, seules l'altitude et l'heure servent. Body Battery, stress et score de sommeil n'existent pas chez Apple : ils restent vides, jamais estimés. */
const MEMOIRE=760,HISTO=1100,PAR={km:1,m:.001,mi:1.609344,cm:1e-5,ft:.0003048,yd:.0009144};
class Suite{constructor(n){this.n=0;this.C=Array.from({length:n},()=>new Float64Array(4096))}
  push(...v){if(this.n===this.C[0].length)this.C=this.C.map(c=>{const d=new Float64Array(c.length*2);d.set(c);return d});for(let i=0;i<v.length;i++)this.C[i][this.n]=v[i];this.n++}
  trie(){const t=this.C[0];let bon=true;for(let i=1;i<this.n;i++)if(t[i]<t[i-1]){bon=false;break}if(bon){this.C=this.C.map(c=>c.subarray(0,this.n));return this}const O=Uint32Array.from({length:this.n},(_,i)=>i).sort((a,b)=>t[a]-t[b]);this.C=this.C.map(c=>Float64Array.from(O,i=>c[i]));return this}
  bord(x){const t=this.C[0];let a=0,z=this.n;while(a<z){const m=(a+z)>>1;t[m]<x?a=m+1:z=m}return a}}
const jourM=new Map(),decM=new Map(),deux=(s,i)=>(s.charCodeAt(i)-48)*10+s.charCodeAt(i+1)-48;
/* « 2026-12-13 10:20:00 +0100 » : secondes universelles, et décalage local */
const decalage=s=>{const o=s.slice(20);let d=decM.get(o);if(d===undefined){d=(o[0]==='-'?-1:1)*((+o.slice(1,3)||0)*3600+(+o.slice(-2)||0)*60);decM.set(o,d)}return d};
const sec=s=>{const j=s.slice(0,10);let d=jourM.get(j);if(d===undefined){d=Date.parse(j+'T00:00:00Z')/1000;jourM.set(j,d)}return d+deux(s,11)*3600+deux(s,14)*60+deux(s,17)-decalage(s)};
const att=(t,n)=>{const i=t.indexOf(' '+n+'="');if(i<0)return null;const a=i+n.length+3;return t.slice(a,t.indexOf('"',a))},jourP=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
const mesure=s=>{const m=/^(-?[\d.]+)\s*(\w+)?/.exec(s||'');return m?+m[1]*1000*(PAR[m[2]]??.001):null};

async function lisXml(flux,taille){
  const lim=Date.now()/1000-MEMOIRE*86400,H=new Suite(2),DI=new Suite(4),PA=new Suite(4),src=new Map(),num=s=>{let k=src.get(s);if(k===undefined)src.set(s,k=src.size);return k};
  const pas=new Map(),exo=new Map(),repos=new Map(),coeurJ=new Map(),dodo=new Map(),vo2=[],calme=[],W=[];let w=null,vu=0,dernier=0,trouve=false;
  const ajoute=(M,j,s,v)=>{let m=M.get(j);if(!m)M.set(j,m=new Map());m.set(s,(m.get(s)||0)+v)};
  const balise=t=>{
    if(t.startsWith('<Record ')){const a=t.indexOf('type="')+6,ty=t.slice(a,t.indexOf('"',a));trouve=true;
      switch(ty){
        case 'HKQuantityTypeIdentifierHeartRate':{const d=att(t,'startDate'),s=sec(d),v=+att(t,'value');coeurJ.set(d.slice(0,10),(coeurJ.get(d.slice(0,10))||0)+1);if(s>=lim&&v>20&&v<240)H.push(s,v);break}
        case 'HKQuantityTypeIdentifierDistanceWalkingRunning':{const s=sec(att(t,'startDate'));if(s>=lim)DI.push(s,sec(att(t,'endDate')),+att(t,'value')*1000*(PAR[att(t,'unit')]??1),num(att(t,'sourceName')));break}
        case 'HKQuantityTypeIdentifierStepCount':{const d=att(t,'startDate'),s=sec(d),v=+att(t,'value'),k=num(att(t,'sourceName'));ajoute(pas,d.slice(0,10),k,v);if(s>=lim){const e=sec(att(t,'endDate'));if(e-s<=120)PA.push(s,e,v,k)}break}
        case 'HKQuantityTypeIdentifierAppleExerciseTime':{const d=att(t,'startDate');ajoute(exo,d.slice(0,10),att(t,'sourceName'),+att(t,'value')*(att(t,'unit')==='s'?1/60:1));break}
        case 'HKQuantityTypeIdentifierRestingHeartRate':repos.set(att(t,'startDate').slice(0,10),+att(t,'value'));break;
        case 'HKQuantityTypeIdentifierVO2Max':vo2.push([att(t,'startDate').slice(0,10),+att(t,'value')]);break;
        case 'HKCategoryTypeIdentifierSleepAnalysis':{if(!/Asleep/.test(att(t,'value')||''))break;const d=att(t,'startDate'),a=sec(d),b=sec(att(t,'endDate')),l=a+decalage(d);if(b<=a||b-a>57600)break;const n=new Date((l+21600)*1000).toISOString().slice(0,10),s=att(t,'sourceName');let m=dodo.get(n);if(!m)dodo.set(n,m=new Map());let L=m.get(s);if(!L)m.set(s,L=[]);L.push([a,b,l]);break}
        case 'HKCategoryTypeIdentifierMindfulSession':{const d=att(t,'startDate');calme.push([d,(sec(att(t,'endDate'))-sec(d))/60]);break}}}
    else if(t.startsWith('<Workout ')){w=null;if(/WorkoutActivityTypeRunning"/.test(t)){const d=att(t,'startDate'),u=att(t,'durationUnit'),q=+att(t,'totalDistance');w={d,a:sec(d),b:sec(att(t,'endDate')),minutes:+att(t,'duration')*(u==='s'?1/60:u==='hr'?60:1),km:q?q*(PAR[att(t,'totalDistanceUnit')]??1):0,fc:null,fcmax:null,dplus:null,trace:null,pauses:[],x:{}};W.push(w);if(t.endsWith('/>'))w=null}}
    else if(w){
      if(t.startsWith('</Workout>'))w=null;
      else if(t.startsWith('<WorkoutStatistics ')){const ty=att(t,'type')||'',m=att(t,'average');if(/HeartRate$/.test(ty)){if(m)w.fc=+m;const x=att(t,'maximum');if(x)w.fcmax=+x}else if(/DistanceWalkingRunning$/.test(ty)){const s=+att(t,'sum');if(s)w.km=s*(PAR[att(t,'unit')]??1)}else if(/ActiveEnergyBurned$/.test(ty))w.x.calories=+att(t,'sum')*(att(t,'unit')==='kJ'?.239:1)||null;else if(m&&/RunningStrideLength$/.test(ty))w.x.foulee=mesure(m+' '+att(t,'unit'));else if(m&&/RunningGroundContactTime$/.test(ty))w.x.sol=+m;else if(m&&/RunningVerticalOscillation$/.test(ty))w.x.osc=mesure(m+' '+att(t,'unit'))*100}
      else if(t.startsWith('<MetadataEntry ')){if(att(t,'key')==='HKElevationAscended')w.dplus=mesure(att(t,'value'))}
      else if(t.startsWith('<WorkoutEvent ')){const m=/EventType(?:Motion)?(Pause|Resume)d?"/.exec(t);if(m)w.pauses.push([sec(att(t,'date')),m[1]==='Pause'])}
      else if(t.startsWith('<FileReference '))w.trace=att(t,'path')}};
  const R=flux.getReader(),T=new TextDecoder();let buf='';
  for(;;){const {done,value}=await R.read();buf+=done?T.decode():T.decode(value,{stream:true});if(value)vu+=value.length;
    let i=0;for(;;){const a=buf.indexOf('<',i);if(a<0){i=buf.length;break}let e=a;do e=buf.indexOf('>',e+1);while(e>0&&buf[e-1]!=='"'&&buf[e-1]!=='/'&&buf[a+1]!=='/'&&buf[a+1]!=='!'&&buf[a+1]!=='?'&&buf[a+1]!=='H');if(e<0){i=a;break}const c=buf.charCodeAt(a+1);if(c===82||c===87||w)balise(buf.slice(a,e+1));i=e+1}
    buf=buf.slice(i);if(buf.length>4e6)throw new Error('Ce fichier Apple Santé est illisible.');
    if(performance.now()-dernier>300){dernier=performance.now();dit('Lecture de tes données Apple…',taille?Math.min(.95,vu/taille):null)}
    if(done)break}
  if(!trouve)throw new Error('Je ne trouve pas de mesures Apple Santé dans ce fichier. Il faut l’export complet de l’app Santé.');
  return {H:H.trie(),DI:DI.trie(),PA:PA.trie(),pas,exo,repos,coeurJ,dodo,vo2,calme,W}}

/* La plus longue suite de sommeil de la nuit, d'après la source qui en a mesuré le plus. Deux morceaux séparés de plus de 90 min ne sont pas la même nuit. */
function nuitP(M){let top=null;for(const L of M.values()){L.sort((x,y)=>x[0]-y[0]);let g=null;const G=[];for(const [a,b,l] of L){if(g&&a-g.b<=5400){g.s+=Math.max(0,b-Math.max(a,g.b));g.b=Math.max(g.b,b)}else G.push(g={a,b,l,s:b-a})}for(const x of G)if(!top||x.s>top.s)top=x}return top&&top.s>=7200?top:null}
const maxi=m=>m?Math.max(...m.values()):null;
/* Une même course peut être enregistrée par deux apps : on garde la plus complète */
function sansDoublons(W){const note=w=>(w.fc?4:0)+(w.trace?2:0)+(w.dplus!=null?1:0)+w.km/1000,G=[];for(const w of W.sort((x,y)=>x.a-y.a)){const p=G.at(-1),c=p?Math.min(p.b,w.b)-Math.max(p.a,w.a):0;if(p&&c>.5*Math.min(p.b-p.a,w.b-w.a)){if(note(w)>note(p))G[G.length-1]=w}else G.push(w)}return G}
/* Une course seconde par seconde : distance, cœur, cadence, altitude, sans les pauses */
function seconde(w,{H,DI,PA},alt){const n=Math.ceil(w.b-w.a)+1;if(n<100||n>172800)return [];
  const par=(S,k,mini)=>{const M=new Map(),[a,b,v,s]=S.C;for(let i=S.bord(w.a-600);i<S.n&&a[i]<w.b;i++){if(b[i]<=w.a)continue;let m=M.get(s[i]);if(!m)M.set(s[i],m={q:new Float64Array(n),t:0});const d=Math.max(1,b[i]-a[i]),r=v[i]/d;for(let x=Math.max(0,Math.floor(a[i]-w.a)),z=Math.min(n,Math.max(x+1,Math.ceil(a[i]-w.a+d)));x<z;x++){m.q[x]+=r;m.t+=r}}return [...M.values()].sort((x,y)=>k?Math.abs(x.t-k)-Math.abs(y.t-k):y.t-x.t).find(m=>m.t>=mini)};
  const D=par(DI,w.km*1000,w.km*600);if(!D)return [];const e=w.km*1000/D.t,S=par(PA,0,w.minutes*60),[ht,hv]=H.C;let h=H.bord(w.a-30);const P=[];let m=0,al=0,pz=null;const Z=[];for(const [t,p] of w.pauses.sort((x,y)=>x[0]-y[0])){if(p)pz??=t;else if(pz!=null){Z.push([pz,t]);pz=null}}
  for(let x=0;x<n;x++){m+=D.q[x]*e;const t=w.a+x;if(Z.some(z=>t>z[0]&&t<z[1]))continue;while(h+1<H.n&&ht[h+1]<=t)h++;if(h>=H.n||ht[h]>w.b)break;const a=ht[h],b=h+1<H.n?ht[h+1]:null;let c=null;if(a<=t&&b!=null&&b-a<=60)c=hv[h]+(hv[h+1]-hv[h])*(t-a)/Math.max(1,b-a);else if(Math.abs(t-a)<=30)c=hv[h];if(c==null)continue;
    let z=null;if(alt?.length){while(al+1<alt.length&&alt[al+1][0]<=t)al++;if(Math.abs(alt[al][0]-t)<=20)z=alt[al][1]}
    let k=null;if(S){let s=0,q=0;for(let y=Math.max(0,x-10);y<Math.min(n,x+11);y++){s+=S.q[y];q++}k=s/q*30}
    P.push([t,m,c,k,z])}
  if(S){const V=P.map(p=>2*p[3]).filter(v=>v>100);if(V.length>P.length*.5)w.x.cadence=moyV(V)}return P}
const monte=A=>{let s=null,m=0;for(const [,v] of A){if(s==null||v<s)s=v;else if(v-s>=2){m+=v-s;s=v}}return m};

async function calculeApple(Z,brut){
  const X=brut?{s:0}:Z.filter(f=>/^[^/]*\/?[^/]+\.xml$/i.test(f.nom.replace(/^\.?\//,''))&&!/_cda\.xml$/i.test(f.nom)).sort((a,b)=>b.s-a.s)[0];if(!X)throw new Error('Je ne trouve pas tes mesures dans ce zip Apple Santé. Exporte de nouveau toutes tes données.');
  const flux=async f=>{const h=new DataView(await f.b.slice(f.p,f.p+30).arrayBuffer()),d=f.p+30+h.getUint16(26,true)+h.getUint16(28,true),z=f.b.slice(d,d+f.s).stream();return f.m===0?z:z.pipeThrough(new DecompressionStream('deflate-raw'))};
  const L=await lisXml(brut?brut.stream():await flux(X),brut?brut.size:X.u);dit('Analyse de tes courses…',.96);
  const lim=Date.now()/1000-MEMOIRE*86400,traces=new Map((Z||[]).filter(f=>/\.gpx$/i.test(f.nom)).map(f=>[f.nom.split('/').at(-1),f])),K=[],C=[];
  for(const w of sansDoublons(L.W.filter(w=>w.km>1&&w.minutes>3))){const c={id:w.d.slice(0,16),date:w.d.slice(0,10),km:w.km,minutes:w.minutes,allure:w.minutes/w.km,fc:w.fc,dplus:w.dplus,sous150:null};let alt=null;
    if(w.a>=lim){const f=w.trace&&traces.get(w.trace.split('/').at(-1));if(f)try{alt=[...(await (await contenu(f)).text()).matchAll(/<ele>([^<]+)<\/ele>\s*<time>([^<]+)<\/time>/g)].map(m=>[Date.parse(m[2])/1000,+m[1]])}catch{}
      if(c.fc==null){const [t,v]=L.H.C,i=L.H.bord(w.a),k=L.H.bord(w.b);if(k-i>=5)c.fc=moyV([...v.subarray(i,k)])}
      const P=seconde(w,L,alt);if(P.length>=100)K.push(...troncons(c,P));Object.assign(c,{fcmax:w.fcmax,z:null,cadence:null,...w.x,arret:Math.max(0,w.b-w.a-w.minutes*60)})}
    c.dplus??=alt?.length?monte(alt):0;C.push(c)}
  C.sort((a,b)=>a.id<b.id?-1:1);
  dit('Calcul de tes moyennes…',.98);
  const fin=[...L.pas.keys(),...L.coeurJ.keys(),...L.repos.keys(),...C.map(c=>c.date)].sort().at(-1);if(!fin)throw new Error('Cet export Apple Santé ne contient ni pas, ni cœur, ni course.');
  const deb=jourP(fin,-HISTO),couru=new Set(C.map(c=>c.date)),J=[...new Set([...L.pas.keys(),...L.coeurJ.keys(),...L.repos.keys(),...L.dodo.keys(),...couru])].filter(d=>d>=deb&&d<=jourP(fin,1)).sort(),[ht,hv]=L.H.C;
  const T2=J.map(date=>{const n=L.dodo.has(date)?nuitP(L.dodo.get(date)):null,r={date,porte:(L.coeurJ.get(date)||0)>=50,batterie:null,score:null,stress_nuit:null,stress_soir:null,stress_jour:null,fc_repos:L.repos.get(date)??null,pas:maxi(L.pas.get(date)),minutes:maxi(L.exo.get(date))??(L.exo.size?0:null),course:couru.has(date)?1:0};
    if(n){r.heures=n.s/3600;const h=((n.l%86400)+86400)%86400/3600;r.coucher=(h-12+24)%24+12;const i=L.H.bord(n.a),k=L.H.bord(n.b);if(k-i>=10)r.fc_nuit=moyV([...hv.subarray(i,k)])}return r});
  const V=new Map();for(const [d,v] of L.vo2.sort((a,b)=>a[0]<b[0]?-1:1))V.set(d.slice(0,7),v);
  const mois=moisDe(J[0].slice(0,7),fin,T2,C).map(m=>({...m,source:'apple',agitees:null,faciles:C.some(c=>c.fc!=null&&c.date.startsWith(m.mois))?m.faciles:null,minutes_sem:L.exo.size?m.minutes_sem:null,vo2:V.has(m.mois)?ron(V.get(m.mois),1):null}));
  const choisit=(r,L)=>Object.fromEntries(L.map(k=>[k,typeof r[k]==='number'?ron(r[k],2):r[k]??null]));K.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:a.km-b.km);
  return {mois,jours:T2.map(r=>choisit(r,['date','batterie','score','heures','coucher','stress_nuit','stress_soir','fc_nuit','stress_jour','fc_repos','pas','minutes','course'])),courses:C.map(c=>choisit(c,['id','date','km','minutes','allure','fc','dplus','sous150',...('fcmax' in c?PLUS:[])])),courbes:[],kilometres:K,
    respirations:L.calme.filter(([,m])=>m>=1).map(([d,m])=>({id:d.slice(0,16),date:iso((sec(d)+decalage(d)-14400)*1000,10),minutes:ron(m,1),fc:null,avant:null,pendant:null,apres:null})).sort((a,b)=>a.id<b.id?-1:1)}}

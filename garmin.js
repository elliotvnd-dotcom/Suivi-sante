/* Import de l'export Garmin complet (.zip), entièrement sur le téléphone. Aucune position GPS n'est lue.
   Mêmes règles que le calcul d'origine : nuit agitée à partir de 35 de stress, coucher tardif à partir de 1 h, 8 nuits ou jours au moins par moyenne. */
const AGITEE=35,FACILE=150,TARD=25,PORT=.6,MIN=8,texteU=new TextDecoder();
const dit=(t,p)=>self.postMessage({etape:t,part:p});
/* --- Lecture d'un zip, morceau par morceau --- */
async function zip(b){
  const fin=new DataView(await b.slice(Math.max(0,b.size-65557)).arrayBuffer());let e=-1;for(let i=fin.byteLength-22;i>=0;i--)if(fin.getUint32(i,true)===0x06054b50){e=i;break}
  if(e<0)throw new Error('Ce fichier n’est pas un zip lisible. Refais l’export, puis réessaie.');
  let n=fin.getUint16(e+10,true),t=fin.getUint32(e+12,true),o=fin.getUint32(e+16,true);
  if(o===0xffffffff||n===0xffff||t===0xffffffff){const l=e-20;if(l<0||fin.getUint32(l,true)!==0x07064b50)throw new Error('Ce zip est incomplet.');const p=Number(fin.getBigUint64(l+8,true)),d=new DataView(await b.slice(p,p+56).arrayBuffer());n=Number(d.getBigUint64(32,true));t=Number(d.getBigUint64(40,true));o=Number(d.getBigUint64(48,true))}
  const c=new DataView(await b.slice(o,o+t).arrayBuffer()),L=[];let i=0;
  for(let k=0;k<n&&i+46<=c.byteLength;k++){if(c.getUint32(i,true)!==0x02014b50)break;const m=c.getUint16(i+10,true),nl=c.getUint16(i+28,true),xl=c.getUint16(i+30,true),cl=c.getUint16(i+32,true);let s=c.getUint32(i+20,true),u=c.getUint32(i+24,true),p=c.getUint32(i+42,true);
    const nom=texteU.decode(new Uint8Array(c.buffer,i+46,nl));let x=i+46+nl;const xf=x+xl;
    while(x+4<=xf){const id=c.getUint16(x,true),w=c.getUint16(x+2,true);if(id===1){let y=x+4;if(u===0xffffffff){u=Number(c.getBigUint64(y,true));y+=8}if(s===0xffffffff){s=Number(c.getBigUint64(y,true));y+=8}if(p===0xffffffff)p=Number(c.getBigUint64(y,true))}x+=4+w}
    L.push({nom,m,s,u,p,b});i+=46+nl+xl+cl}
  return L}
async function contenu(f){const h=new DataView(await f.b.slice(f.p,f.p+30).arrayBuffer()),d=f.p+30+h.getUint16(26,true)+h.getUint16(28,true),z=f.b.slice(d,d+f.s);
  if(f.m===0)return z;if(f.m!==8)throw new Error('Compression inconnue dans ce zip.');return new Response(z.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob()}
/* --- Fichiers bruts de la montre (FIT) : stress minute par minute, ou temps, distance et cœur d'une course --- */
const TAILLE={0:1,1:1,2:1,3:2,4:2,5:4,6:4,7:1,8:4,9:8,10:1,11:2,12:4,13:1,14:8,15:8,16:8},EPOQUE=631065600;
function fit(o){
  const v=new DataView(o),t0=v.getUint8(0);if(v.byteLength<14||v.getUint32(8,true)!==0x5449462e)return [null,[]];
  const defs={},pts=[];let genre=null,i=t0,horo=0;const fin=Math.min(v.byteLength,t0+v.getUint32(4,true));
  try{while(i<fin){const h=v.getUint8(i++);
    if(!(h&0x80)&&(h&0x40)){i++;const petit=v.getUint8(i++)===0,num=v.getUint16(i,petit);i+=2;const n=v.getUint8(i++),C=[];let l=0;for(let k=0;k<n;k++,i+=3){const s=v.getUint8(i+1);C.push([v.getUint8(i),s,v.getUint8(i+2)&31,l]);l+=s}
      if(h&0x20){const m=v.getUint8(i++);for(let k=0;k<m;k++,i+=3)l+=v.getUint8(i+1)}defs[h&15]={petit,num,C,l};continue}
    const comp=h&0x80,d=defs[comp?(h>>5)&3:h&15];if(!d)return [genre,pts];
    const val=n=>{const c=d.C.find(x=>x[0]===n);if(!c||c[1]<TAILLE[c[2]])return null;const p=i+c[3],e=d.petit;switch(c[2]){case 0:case 2:case 13:{const x=v.getUint8(p);return x===255?null:x}case 10:{const x=v.getUint8(p);return x===0?null:x}case 1:{const x=v.getInt8(p);return x===127?null:x}case 3:{const x=v.getInt16(p,e);return x===32767?null:x}case 4:{const x=v.getUint16(p,e);return x===65535?null:x}case 11:{const x=v.getUint16(p,e);return x===0?null:x}case 5:{const x=v.getInt32(p,e);return x===2147483647?null:x}case 6:{const x=v.getUint32(p,e);return x===4294967295?null:x}case 12:{const x=v.getUint32(p,e);return x===0?null:x}default:return null}};
    let ts=val(253);if(ts!=null)horo=ts;else if(comp){const dec=h&31;horo=horo-(horo%32)+dec+(dec<horo%32?32:0);ts=horo}
    if(d.num===0){genre=val(0);if(genre!==32&&genre!==4)return [null,[]]}
    else if(d.num===227&&genre===32){const s=val(0),t=val(1);if(t!=null&&s>0)pts.push([t+EPOQUE,s])}
    else if(d.num===20&&genre===4&&ts!=null){const m=val(5),c=val(3),al=val(78)??val(2);if(m!=null&&c)pts.push([ts+EPOQUE,m/100,c,val(4),al==null?null:al/5-500])}
    i+=d.l}}catch(e){if(!(e instanceof RangeError))throw e}
  return [genre,pts]}
/* --- Calculs --- */
const ron=(x,k)=>{if(x==null||Number.isNaN(x))return null;const p=10**k,y=x*p,f=Math.floor(y),d=y-f;return (d>.5||(d===.5&&f%2)?f+1:f)/p};
const moyV=V=>V.reduce((a,b)=>a+b,0)/V.length,utc=s=>Date.parse(/Z$|[+-]\d\d:?\d\d$/.test(s)?s:s+'Z')/1000,iso=(ms,n)=>new Date(ms).toISOString().slice(0,n).replace('T',' ');
const paris=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
/* Dérive du cœur : baisse du rapport vitesse / cœur entre les deux moitiés, sans les 8 premières minutes. passe : minute où le cœur dépasse 150 bpm pour de bon (une minute d'affilée). */
function fond(c,P){c.dec=c.passe=null;const t0=P[0][0];let deb=null;for(const p of P){if(p[2]>FACILE){deb??=p[0];if(p[0]-deb>=60){c.passe=ron((deb-t0)/60,0);break}}else deb=null}
  const Q=P.filter(p=>p[0]-t0>=480);if(Q.length<600||Q.at(-1)[0]-Q[0][0]<1500)return;const mi=(Q[0][0]+Q.at(-1)[0])/2,ef=L=>{let d=0,t=0,f=0;for(let i=1;i<L.length;i++){const dt=L[i][0]-L[i-1][0];if(dt<=0||dt>10)continue;d+=L[i][1]-L[i-1][1];t+=dt;f+=L[i][2]*dt}return t?(d/t)/(f/t):null},a=ef(Q.filter(p=>p[0]<=mi)),b=ef(Q.filter(p=>p[0]>mi));if(a&&b)c.dec=ron(100*(a-b)/a,1)}
const troncons=(c,P)=>{const R=[];fond(c,P);let bas=0,tot=0;const G=new Map();
      P.forEach((p,i)=>{const dt=i?Math.min(10,Math.max(0,p[0]-P[i-1][0])):0;tot+=dt;if(p[2]<=FACILE)bas+=dt;const k=Math.floor(p[1]/1000);let q=G.get(k);if(!q)G.set(k,q={a:p[1],z:p[1],dt:0,f:0,c:0,ct:0,m:0,s:null});if(p[3]>0){q.c+=2*p[3]*dt;q.ct+=dt}if(p[4]!=null){if(q.s==null||p[4]<q.s)q.s=p[4];else if(p[4]-q.s>=1){q.m+=p[4]-q.s;q.s=p[4]}}q.a=Math.min(q.a,p[1]);q.z=Math.max(q.z,p[1]);q.dt+=dt;q.f+=p[2]*dt});
      if(tot)c.sous150=ron(100*bas/tot,0);for(const [k,q] of [...G].sort((a,b)=>a[0]-b[0])){const d=q.z-q.a;if(d>=300)R.push({id:c.id,km:k+1,allure:ron(q.dt/60/(d/1000),2),fc:ron(q.f/Math.max(q.dt,1),0),metres:ron(d,0),cad:q.ct?ron(q.c/q.ct,0):null,mont:q.s==null?null:ron(q.m,0)})}return R};
/* Moyennes par mois, du mois m à la date fin */
function moisDe(m,fin,T2,C){const mois=[];
  for(;m<=fin.slice(0,7);){const [a,k]=m.split('-').map(Number),der=new Date(Date.UTC(a,k,0)).toISOString().slice(0,10),jusquau=der<fin?der:fin,sem=+jusquau.slice(8)/7,j=T2.filter(x=>x.date.startsWith(m)),c=C.filter(x=>x.date.startsWith(m)),n=j.filter(x=>x.heures!=null),portes=j.filter(x=>x.porte).length;
    const moy=(L,k,d=1)=>{const V=L.map(x=>x[k]).filter(v=>v!=null);return V.length>=MIN?ron(moyV(V),d):null},part=f=>n.length>=MIN?ron(100*n.filter(f).length/n.length,1):null,pas=j.map(x=>x.pas).filter(v=>v!=null).sort((a,b)=>a-b),h=pas.length>>1,km=c.reduce((s,x)=>s+x.km,0);
    mois.push({mois:m,jusquau,nuits:n.length,jours_portes:portes,score:moy(n,'score'),heures:moy(n,'heures',2),tardives:part(x=>x.coucher>=TARD),agitees:part(x=>x.stress_nuit!=null&&x.stress_nuit>=AGITEE),stress_nuit:moy(n,'stress_nuit'),stress_soir:moy(n,'stress_soir'),fc_nuit:moy(n,'fc_nuit'),batterie:moy(j,'batterie'),stress_jour:moy(j,'stress_jour'),fc_repos:moy(j,'fc_repos'),pas:pas.length>=MIN?ron(pas.length%2?pas[h]:(pas[h-1]+pas[h])/2,0):null,minutes_sem:portes>=MIN?ron(j.reduce((s,x)=>s+(x.minutes||0),0)/sem,0):null,
      sorties:c.length,km:ron(km,1),sorties_sem:ron(c.length/sem,1),km_sem:ron(km/sem,1),faciles:c.length?ron(100*c.filter(x=>x.fc!=null&&x.fc<=FACILE).length/c.length,0):null,vo2:c.map(x=>x.vo2).filter(v=>v!=null).at(-1)??null});
    m=new Date(Date.UTC(a,k,1)).toISOString().slice(0,7)}
  return mois}
async function calcule(fichier){
  dit('Ouverture du fichier…',0);const debut=new Uint8Array(await fichier.slice(0,2).arrayBuffer());if(debut[0]!==80||debut[1]!==75){importScripts('apple.js');return calculeApple(null,fichier)}
  const Z=(await zip(fichier)).sort((a,b)=>a.nom<b.nom?-1:1),lire=async m=>{const R=[];for(const f of Z)if(m.test(f.nom))R.push(JSON.parse(await (await contenu(f)).text()));return R};
  if(Z.some(f=>/apple_health|workout-routes\//i.test(f.nom))||Z.some(f=>/^[^/]*\/?export\w*\.xml$/i.test(f.nom))){importScripts('apple.js');return calculeApple(Z)}
  const U=await lire(/\/UDSFile_.*\.json$/),SO=await lire(/_sleepData\.json$/),AC=await lire(/summarizedActivities\.json$/),brutsZ=Z.filter(f=>/\/UploadedFiles.*\.zip$/.test(f.nom));
  if(!U.length||!SO.length)throw new Error('Je ne trouve pas tes journées et tes nuits dans ce zip. Il faut l’export complet du compte Garmin, pas une seule activité.');
  const J=new Map();
  for(const u of U.flat()){const A=Object.fromEntries((u.allDayStress?.aggregatorList||[]).map(a=>[a.type,a])),B=Object.fromEntries((u.bodyBattery?.bodyBatteryStatList||[]).map(b=>[b.bodyBatteryStatType,b.statsValue])),absent=A.TOTAL?A.TOTAL.stressOffWristCount||0:1440,porte=absent<=1440*(1-PORT),s=A.AWAKE?.averageStressLevel;
    J.set(u.calendarDate,{porte,pas:porte?u.totalSteps??null:null,fc_repos:u.restingHeartRate??null,batterie:B.SLEEPEND??null,stress_jour:porte&&s>0?s:null,minutes:(u.moderateIntensityMinutes||0)+2*(u.vigorousIntensityMinutes||0)})}
  const jours=new Set(J.keys()),S=new Map();
  for(const s of SO.flat()){if(!s.sleepStartTimestampGMT)continue;const heures=((s.deepSleepSeconds||0)+(s.lightSleepSeconds||0)+(s.remSleepSeconds||0))/3600,debut=utc(s.sleepStartTimestampGMT),[h,m]=paris.format(new Date(debut*1000)).split(':').map(Number),av=S.get(s.calendarDate);if(av&&av.heures>heures)continue;
    S.set(s.calendarDate,{debut,fin:utc(s.sleepEndTimestampGMT),heures,coucher:(h+m/60-12+24)%24+12,score:s.sleepScores?.overallScore??null,stress_nuit:s.avgSleepStress??null,fc_nuit:s.spo2SleepSummary?.averageHR??null})}
  const T=AC.flatMap(f=>f[0]?.summarizedActivitiesExport||[]),C=T.filter(a=>(a.activityType||'').includes('running')&&(a.distance||0)>1e5).map(a=>({id:iso(a.startTimeLocal,16),depart:a.startTimeGmt/1000,date:iso(a.startTimeLocal,10),km:a.distance/1e5,minutes:a.duration/6e4,fc:a.avgHr??null,dplus:(a.elevationGain||0)/100,vo2:a.vO2MaxValue??null,sous150:null})).sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);C.forEach(c=>{c.allure=c.minutes/c.km});
  /* Fichiers bruts */
  const STR=new Map(),K=[];let vus=0,total=0;const lots=[];for(const f of brutsZ){const L=(await zip(await contenu(f))).filter(x=>x.nom.endsWith('.fit'));total+=L.length;lots.push(L)}
  for(const f of lots.flat().sort((a,b)=>a.nom<b.nom?-1:1)){if(vus++%50===0)dit('Lecture de la montre…',.05+.9*vus/total);let g,P;try{[g,P]=fit(await (await contenu(f)).arrayBuffer())}catch{continue}
    if(g===32)for(const [t,s] of P){if(!STR.has(t))STR.set(t,s)}
    else if(g===4&&P.length>=100){const c=C.find(c=>Math.abs(c.depart-P[0][0])<180);if(!c)continue;K.push(...troncons(c,P))}}
  dit('Calcul de tes moyennes…',.97);
  const X=[...STR].sort((a,b)=>a[0]-b[0]),xt=X.map(x=>x[0]),bord=t=>{let a=0,z=xt.length;while(a<z){const m=(a+z)>>1;xt[m]<t?a=m+1:z=m}return a},stress=(a,b,mini)=>{const i=bord(a),k=bord(b);if(k-i<mini)return null;let s=0;for(let n=i;n<k;n++)s+=X[n][1];return ron(s/(k-i),1)};
  const courbes=[];for(const [date,r] of [...S].sort((a,b)=>a[0]<b[0]?-1:1)){r.stress_soir=stress(r.debut-10800,r.debut,60);const b={date};let n=0;for(let i=0;i<8;i++){const v=stress(r.debut+3600*i,Math.min(r.debut+3600*(i+1),r.fin),20);b['h'+(i+1)]=v;if(v!=null)n++}if(n>=3)courbes.push(b)}
  const respirations=T.filter(a=>/breath|meditat/.test(a.activityType||'')).sort((a,b)=>a.startTimeGmt-b.startTimeGmt).map(a=>{const d=a.startTimeGmt/1000,f=(a.startTimeGmt+a.duration)/1000;return {id:iso(a.startTimeLocal,16),date:iso(a.startTimeLocal-144e5,10),minutes:ron(a.duration/6e4,1),fc:a.avgHr??null,avant:stress(d-1800,d,10),pendant:stress(d,f,3),apres:stress(f,f+1800,10)}});
  const couru=new Set(C.map(c=>c.date)),D=[...new Set([...J.keys(),...S.keys()])].sort(),T2=D.map(date=>({date,porte:false,...(J.get(date)||{minutes:null}),...(S.get(date)||{}),course:couru.has(date)?1:0}));
  const fin=[...jours,...couru].sort().at(-1),mois=[];
  mois.push(...moisDe(D[0].slice(0,7),fin,T2,C));
  const choisit=(r,L)=>Object.fromEntries(L.map(k=>[k,typeof r[k]==='number'?ron(r[k],2):r[k]??null]));
  K.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:a.km-b.km);
  return {mois,jours:T2.map(r=>choisit(r,['date','batterie','score','heures','coucher','stress_nuit','stress_soir','fc_nuit','stress_jour','fc_repos','pas','minutes','course'])),courses:C.map(c=>choisit(c,['id','date','km','minutes','allure','fc','dplus','sous150',...('dec' in c?['dec','passe']:[])])),courbes,kilometres:K,respirations}}
/* --- Nouveautés reçues par la connexion : elles complètent les données du zip sans jamais remplacer une journée déjà complète.
   Sur les jours communs, chaque mesure est comparée au zip ; celle qui diffère trop est écartée. Le stress minute par minute n'existe que dans le zip. --- */
const TOL={heures:.05,coucher:.05,score:1,stress_nuit:1.5,fc_nuit:2,batterie:2,stress_jour:2,fc_repos:1,pas:150,minutes:5},msU=v=>typeof v==='number'?v/1000:utc(v),nul=v=>v==null||v<0?null:v;
/* Mesures détaillées d'une course. La cadence maximale est laissée de côté : elle est souvent faussée par un pic isolé. */
const PLUS=['dec','passe','fcmax','z','cadence','foulee','descente','calories','sueur','te','tean','charge','energie','arret','marche','pointe','sol','osc'];
const plusDe=a=>{const n=v=>typeof v==='number'&&Number.isFinite(v)?v:null,z=[1,2,3,4,5].map(i=>n(a['hrTimeInZone_'+i])||0),ec=n(a.elapsedDuration),W=(a.splitSummaries||[]).find(s=>s.splitType==='RWD_WALK');
  return {fcmax:n(a.maxHR),z:z.some(x=>x)?z.map(x=>ron(x,0)):null,cadence:n(a.averageRunningCadenceInStepsPerMinute),foulee:n(a.avgStrideLength)==null?null:a.avgStrideLength/100,descente:n(a.elevationLoss),calories:n(a.calories),sueur:n(a.waterEstimated),te:n(a.aerobicTrainingEffect),tean:n(a.anaerobicTrainingEffect),charge:n(a.activityTrainingLoad),energie:n(a.differenceBodyBattery),arret:ec==null?null:Math.max(0,ec-a.duration),marche:W?n(W.duration):null,pointe:a.maxSpeed>0?1000/60/a.maxSpeed:null,sol:n(a.avgGroundContactTime),osc:n(a.avgVerticalOscillation)}};
async function auto({refaire,anciennes,avant,sommeils,resumes,activites,fits,debut,finZip,auj,ecartes}){
  const S=new Map();for(const s of sommeils){if(!s?.sleepStartTimestampGMT)continue;const heures=((s.deepSleepSeconds||0)+(s.lightSleepSeconds||0)+(s.remSleepSeconds||0))/3600,av=S.get(s.calendarDate);if(!heures||av&&av.heures>heures)continue;const [h,m]=paris.format(new Date(msU(s.sleepStartTimestampGMT)*1000)).split(':').map(Number);
    S.set(s.calendarDate,{heures,coucher:(h+m/60-12+24)%24+12,score:s.sleepScores?.overall?.value??null,stress_nuit:nul(s.avgSleepStress),fc_nuit:nul(s.avgHeartRate)})}
  const CH=['date','batterie','score','heures','coucher','stress_nuit','stress_soir','fc_nuit','stress_jour','fc_repos','pas','minutes','course'],N=new Map(),dates=new Set([...S.keys(),...Object.keys(resumes)].filter(d=>d>=debut&&d<=auj));
  for(const d of dates){const u=resumes[d]||{},s=S.get(d)||{},porte=d<auj&&(u.totalStressDuration||0)>=.6*86400,e=u.measurableAwakeDuration,n=u.measurableAsleepDuration,t=nul(u.averageStressLevel);
    const j=porte&&t>0&&e>0?(n>0&&s.stress_nuit!=null?(t*(e+n)-s.stress_nuit*n)/e:n>0?null:t):null;
    N.set(d,{date:d,...s,batterie:nul(u.bodyBatteryAtWakeTime),fc_repos:nul(u.restingHeartRate),stress_jour:j,pas:porte?u.totalSteps??null:null,minutes:resumes[d]?(u.moderateIntensityMinutes||0)+2*(u.vigorousIntensityMinutes||0):null})}
  const A=new Map(avant.jours.map(j=>[j.date,j]));let controle=0,rend=null;
  if(!ecartes){ecartes=[];for(const k in TOL){const E=[];for(const [d,n] of N){const a=A.get(d);if(d<finZip&&a&&a[k]!=null&&n[k]!=null)E.push(Math.abs(a[k]-n[k]))}controle=Math.max(controle,E.length);E.sort((x,y)=>x-y);if(E.length>=4&&E[E.length>>1]>TOL[k])ecartes.push(k)}rend=ecartes}
  const cle=a=>(a.startTimeLocal||'').replace('T',' ').slice(0,16),type=a=>a.activityType?.typeKey||'',B=new Map(fits),lues=new Set(activites.filter(a=>B.has(a.activityId)).map(cle)),gardees=avant.courses.filter(c=>c.sous150!=null||c.date<finZip||!lues.has(c.id)),vues=new Set(gardees.map(c=>c.id)),C=[...gardees],K=avant.kilometres.filter(k=>vues.has(k.id)),V=new Map();
  for(const a of activites){const id=cle(a);if(type(a).includes('running')&&a.distance>1000){if(a.vO2MaxValue!=null)V.set(id,a.vO2MaxValue);if(vues.has(id)||id.slice(0,10)<finZip)continue;vues.add(id);
      const c={id,date:id.slice(0,10),km:a.distance/1000,minutes:a.duration/60,fc:a.averageHR??null,dplus:a.elevationGain||0,sous150:null};c.allure=c.minutes/c.km;
      if(B.has(a.activityId))try{for(const f of await zip(B.get(a.activityId)))if(/\.fit$/i.test(f.nom)){const [g,P]=fit(await (await contenu(f)).arrayBuffer());if(g===4&&P.length>=100)K.push(...troncons(c,P))}}catch{}
      C.push(c)}}
  /* Relecture des courses connues dont le détail au kilomètre date d'avant la cadence et l'altitude */
  for(const [id,b] of refaire||[]){const i=C.findIndex(c=>c.id===id);if(i<0)continue;try{for(const f of await zip(b))if(/\.fit$/i.test(f.nom)){const [g,P]=fit(await (await contenu(f)).arrayBuffer());if(g===4&&P.length>=100){const c={...C[i]},R=troncons(c,P);if(R.length){C[i]=c;for(let k=K.length;k--;)if(K[k].id===id)K.splice(k,1);K.push(...R)}}}}catch{}}
  const respirations=[...avant.respirations],rv=new Set(respirations.map(r=>r.id));for(const a of activites){const id=cle(a);if(/breath|meditat/.test(type(a))&&id&&!rv.has(id)){rv.add(id);respirations.push({id,date:iso(Date.parse(id.replace(' ','T')+'Z')-144e5,10),minutes:ron(a.duration/60,1),fc:a.averageHR??null,avant:null,pendant:null,apres:null})}}
  const choisit=(r,L)=>Object.fromEntries(L.map(k=>[k,typeof r[k]==='number'?ron(r[k],2):r[k]??null])),couru=new Set(C.map(c=>c.date));
  for(const [d,n] of N){if(d<finZip)continue;const a=A.get(d)||{},r={...n};for(const k of CH)if(k!=='date'&&(ecartes.includes(k)||r[k]==null))r[k]=a[k]??null;r.course=couru.has(d)?1:0;A.set(d,choisit(r,CH))}
  const det=new Map([...(anciennes||[]),...activites].filter(a=>type(a).includes('running')).map(a=>[cle(a),a]));C.forEach((c,i)=>{const a=det.get(c.id);if(a)C[i]={...c,...plusDe(a)}});
  C.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);K.sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:a.km-b.km);respirations.sort((a,b)=>a.id<b.id?-1:1);
  const jours=[...A.values()].sort((a,b)=>a.date<b.date?-1:1),m=finZip.slice(0,7),neufs=moisDe(m,auj,jours.map(j=>({...j,porte:j.pas!=null})),C.map(c=>({...c,vo2:V.get(c.id)??null}))),am=new Map(avant.mois.map(x=>[x.mois,x]));
  for(const x of neufs)if(x.vo2==null)x.vo2=am.get(x.mois)?.vo2??null;
  return {tables:{mois:[...avant.mois.filter(x=>x.mois<m),...neufs],jours,courses:C.map(c=>choisit(c,['id','date','km','minutes','allure','fc','dplus','sous150',...(anciennes||'fcmax' in c||'dec' in c?PLUS:[])])),kilometres:K,respirations},ecartes:rend,controle}}
self.onmessage=async e=>{try{self.postMessage({fini:e.data.auto?await auto(e.data.auto):await calcule(e.data)})}catch(x){self.postMessage({erreur:x?.message||'La lecture a échoué.'})}};

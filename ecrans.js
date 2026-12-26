/* Écrans : calculs et graphiques, repris du tableau de bord « Suivi santé et activité » */
const MO=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'],MC=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'];
const nm=m=>MO[+m.slice(5,7)-1]+' '+m.slice(0,4),jr=d=>+d.slice(8)+' '+MC[+d.slice(5,7)-1];
const nb=(v,k=0)=>(+v).toLocaleString('fr-FR',{minimumFractionDigits:k,maximumFractionDigits:k});
const hm=x=>{const t=Math.round(x*60);return Math.floor(t/60)+' h '+String(t%60).padStart(2,'0')},al=x=>{const t=Math.round(x*60);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const fm=(v,f)=>v==null?'—':f==='h'?hm(v):f==='%'?nb(v)+' %':nb(v,f==='1'?1:0);
const vus=()=>dash.data('mois').data.filter(m=>m.nuits||m.jours_portes||m.sorties);
const cur=()=>{const L=vus();return L.find(m=>m.mois===dash.params().mois)||L[L.length-1]};
const va=m=>dash.setParams({mois:m,vue:'mois'});
dash.calc('objectifs',{inputs:['cibles','mescibles'],title:'Objectifs appliqués',description:'Objectifs proposés, remplacés par ceux que la personne a enregistrés.',fn:(cibles,mescibles)=>cibles.map(c=>{const p=mescibles.find(m=>m.id===c.cle);return p&&p.cible!=null?{...c,cible:+p.cible}:c})});
dash.calc('bornes',{inputs:['mois'],title:'Période affichée',description:'Dates de la période choisie, de celle d’avant et de la période de référence.',fn:(mois)=>{
  const L=mois.filter(m=>m.nuits||m.jours_portes||m.sorties);if(!L.length)return [];const q=dash.params(),v=q.vue||'mois',c=L.find(m=>m.mois===q.mois)||L[L.length-1],fin=mois[mois.length-1].jusquau,P=(s,n)=>new Date(Date.parse(s+'T00:00:00Z')+n*864e5).toISOString().slice(0,10),E=(a,b)=>Math.round((Date.parse(b)-Date.parse(a))/864e5)+1;
  let du=q.du||fin,au=q.au||du;if(v==='mois'){du=c.mois+'-01';au=c.jusquau}else if(v==='jour')au=du;else if(v==='semaine'){du=P(du,-((new Date(du+'T00:00:00Z').getUTCDay()+6)%7));au=P(du,6)}else if(au<du)[du,au]=[au,du];
  const n=E(du,au);return [{vue:v,du,au,fin,jours:n,pdu:P(du,-n),pau:P(du,-1),hdu:P(du,-90),hau:P(du,-1)}]}});
dash.calc('fiche',{inputs:['mois','objectifs','jours','courses','bornes'],title:'Résultats de la période',description:'Compare la période choisie à la précédente, à l’habitude et aux objectifs.',fn:(mois,objectifs,jours,courses,bornes)=>{
  const f=(v,k)=>{if(v==null)return '—';if(k==='h'){const t=Math.round(v*60);return Math.floor(t/60)+' h '+String(t%60).padStart(2,'0')}const d=k==='1'?1:0;return (+v).toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d})+(k==='%'?' %':'')};
  const r=(v,k)=>k==='h'?Math.round(v*60)/60:k==='1'?Math.round(v*10)/10:Math.round(v);
  const o=bornes[0];if(!o)return [];
  if(o.vue!=='mois'){
    const calc=(a,b,min)=>{const z=b>o.fin?o.fin:b,J=jours.filter(j=>j.date>=a&&j.date<=z),C=courses.filter(c=>c.date>=a&&c.date<=z),n=Math.max(1,Math.round((Date.parse(z)-Date.parse(a))/864e5)+1)/7,V=k=>J.map(j=>j[k]).filter(v=>v!=null),m=k=>{const v=V(k);return v.length>=min?v.reduce((x,y)=>x+y,0)/v.length:null},t=(k,f)=>{const v=V(k);return v.length>=min?100*v.filter(f).length/v.length:null},p=V('pas').sort((x,y)=>x-y),h=p.length>>1,ok=a<=o.fin;
      return {score:m('score'),heures:m('heures'),tardives:t('coucher',v=>v>=25),agitees:t('stress_nuit',v=>v>=35),batterie:m('batterie'),stress_jour:m('stress_jour'),fc_repos:m('fc_repos'),pas:p.length>=min?(p.length%2?p[h]:(p[h-1]+p[h])/2):null,minutes_sem:V('stress_jour').length>=min?V('minutes').reduce((x,y)=>x+y,0)/n:null,sorties_sem:ok?C.length/n:null,km_sem:ok?C.reduce((x,c)=>x+c.km,0)/n:null,faciles:C.length?100*C.filter(c=>c.fc<=150).length/C.length:null}};
    const jr=o.vue==='jour',min=jr?1:o.jours<21?3:8,c=calc(o.du,o.au,min),p=calc(o.pdu,o.pau,min),h=calc(o.hdu,o.hau,8),T={score:3,heures:.25,tardives:5,agitees:5,batterie:5,stress_jour:3,fc_repos:1,pas:500,minutes_sem:30,sorties_sem:.4,km_sem:3,faciles:10};
    return objectifs.filter(k=>!jr||['score','heures','batterie','stress_jour','fc_repos','pas'].includes(k.cle)).map(k=>{const v=c[k.cle],e=v==null||h[k.cle]==null?null:(k.sens==='min'?1:-1)*(v-h[k.cle]),s=T[k.cle]*(jr?2:1);return {indicateur:k.nom,unite:k.unite,valeur:f(v,k.format),precedent:f(p[k.cle],k.format),moyenne:f(h[k.cle],k.format),objectif:(k.sens==='min'?'≥ ':'≤ ')+f(k.cible,k.format),etat:v==null?'Pas assez de données':(k.sens==='min'?r(v,k.format)>=k.cible:r(v,k.format)<=k.cible)?'Atteint':'À améliorer',tendance:e==null?'':e>=s?'Mieux':e<=-s?'Moins bien':'Comme d’habitude'}});
  }
  const L=mois.filter(m=>m.nuits||m.jours_portes||m.sorties);if(!L.length)return [];
  const c=L.find(m=>m.mois===dash.params().mois)||L[L.length-1],i=mois.indexOf(c),p=mois[i-1]||{},d=mois.slice(Math.max(0,i-12),i);
  return objectifs.map(k=>{const v=c[k.cle],a=d.map(m=>m[k.cle]).filter(x=>x!=null);
    return {indicateur:k.nom,unite:k.unite,valeur:f(v,k.format),precedent:f(p[k.cle],k.format),moyenne:f(a.length?a.reduce((x,y)=>x+y,0)/a.length:null,k.format),objectif:(k.sens==='min'?'≥ ':'≤ ')+f(k.cible,k.format),etat:v==null?'Pas assez de données':(k.sens==='min'?r(v,k.format)>=k.cible:r(v,k.format)<=k.cible)?'Atteint':'À améliorer'}})}});
dash.calc('sorties',{inputs:['courses','bornes'],title:'Courses de la période',description:'Sorties de plus de 1 km de la période affichée.',fn:(courses,bornes)=>{
  const o=bornes[0];if(!o)return [];const n=(v,d)=>(+v).toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
  return courses.filter(r=>r.date>=o.du&&r.date<=o.au).map(r=>{const t=Math.round(r.allure*60);return {id:r.id,date:r.date,sous150:r.sous150==null?'—':n(r.sous150,0)+' %',km:n(r.km,1)+' km',allure:Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+' /km',fc:r.fc==null?'—':n(r.fc,0)+' bpm',dplus:n(r.dplus,0)+' m',effort:r.fc==null?'—':r.fc<=150?'Facile':r.fc<=160?'Soutenu':'Intense'}})}});
const ok=(...i)=>i.every(k=>dash.data(k).status==='ok');
dash.draw('fin',el=>{const L=ok('mois')?vus():[];el.textContent=L.length?jr(L[L.length-1].jusquau)+' '+L[L.length-1].mois.slice(0,4):'—'});
dash.draw('choix',el=>{if(!ok('mois')){el.replaceChildren();return}el.replaceChildren(...vus().reverse().map(m=>new Option(nm(m.mois),m.mois)));el.value=cur().mois;el.onchange=()=>va(el.value)});
const bo=()=>dash.data('bornes').data?.[0],dec=(d,n)=>new Date(Date.parse(d+'T00:00:00Z')+n*864e5).toISOString().slice(0,10);
function montrePer(vue,du,au){const o=bo();if(!o)return;const L=vus(),f=(au||du)>o.fin?o.fin:(au||du),m=L.find(x=>x.mois===f.slice(0,7));dash.setParams({vue,du,au:au||'',...(m?{mois:m.mois}:{})})}
function voirJour(d){montrePer('jour',d);window.scrollTo?.({top:0});ouvre('bilan',true)}
document.querySelectorAll('.s [data-vue]').forEach(b=>b.addEventListener('click',()=>{const o=bo(),v=b.dataset.vue;if(!o||v===o.vue)return;if(v==='mois'){va(cur().mois);return}
  const z=o.au>o.fin?o.fin:o.au;if(v==='jour'){const D=dash.data('jours').data.filter(j=>j.date<=z&&j.heures!=null);montrePer('jour',D.length?D[D.length-1].date:z)}else if(v==='semaine')montrePer('semaine',z);else montrePer('periode',o.vue==='jour'?dec(z,-29):o.du,z)}));
document.querySelectorAll('.s [data-pas]').forEach(b=>b.addEventListener('click',()=>{const o=bo(),k=+b.dataset.pas;if(!o)return;if(o.vue==='mois'){const L=vus(),n=L[L.indexOf(cur())+k];if(n)va(n.mois);return}
  montrePer(o.vue,dec(o.du,k*o.jours),o.vue==='periode'?dec(o.au,k*o.jours):'')}));
document.querySelectorAll('#p-date').forEach(e=>e.addEventListener('change',()=>{const o=bo();if(o&&e.value&&e.validity.valid)montrePer(o.vue,e.value)}));
document.querySelectorAll('#p-du,#p-au').forEach(e=>e.addEventListener('change',()=>{const a=document.querySelector('#p-du'),b=document.querySelector('#p-au');if(a?.value&&b?.value&&a.validity.valid&&b.validity.valid)montrePer('periode',a.value,b.value)}));
dash.onData(()=>{const o=bo();if(!o)return;const L=vus(),i=L.indexOf(cur()),v=o.vue,cache=(q,h)=>document.querySelectorAll(q).forEach(e=>{e.hidden=h});
  document.querySelectorAll('.s [data-vue]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.vue===v));cache('#p-mois',v!=='mois');cache('#p-date',v!=='jour'&&v!=='semaine');cache('#p-du,#p-au',v!=='periode');cache('#v-mois',v!=='mois');cache('#v-per',v==='mois');
  for(const [q,x] of [['#p-date',o.du],['#p-du',o.du],['#p-au',o.au]])document.querySelectorAll(q).forEach(e=>{if(document.activeElement!==e||e.validity.valid)e.value=x});
  document.querySelectorAll('.s [data-pas]').forEach(b=>{b.disabled=v==='mois'?!L[i+ +b.dataset.pas]:+b.dataset.pas>0?o.au>=o.fin:o.du<=dash.data('mois').data[0].mois+'-01'});
  const g=dash.data('sorties'),vide=g.status==='ok'&&!g.data.length;document.querySelectorAll('#aucune').forEach(e=>{e.hidden=!vide});document.querySelectorAll('#tab-courses').forEach(e=>{e.hidden=vide})});
/* Résumé automatique d'un mois sans commentaire rédigé */
const ACT={score:'Garder des horaires de coucher réguliers',heures:'Te coucher 30 minutes plus tôt',tardives:'Éviter les couchers après 1 h',agitees:'Repérer ce qui précède tes nuits agitées dans les Détails du soir',batterie:'Prévoir une soirée calme après les journées chargées',stress_jour:'Placer une pause de 5 minutes de respiration dans la journée',fc_repos:'Privilégier la récupération avant d’ajouter de l’intensité',pas:'Ajouter une marche de 20 minutes par jour',minutes_sem:'Répartir l’activité sur plusieurs jours de la semaine',sorties_sem:'Bloquer tes 3 créneaux de course à l’avance',km_sem:'Suivre les distances du programme, sans rattraper',faciles:'Courir tes footings sous 150 bpm'};
const noteDe=()=>{const m=cur().mois,n=ok('mois','notes')&&dash.data('notes').data.find(r=>r.mois===m);if(n||!ok('mois','objectifs'))return n;const c=cur(),v=(x,k)=>k==='h'?hm(x):k==='%'?nb(x)+' %':nb(x,k==='1'?1:0),O=dash.data('objectifs').data.filter(o=>c[o.cle]!=null),a=k=>k==='h'?60:k==='1'?10:1,bon=o=>{const x=Math.round(c[o.cle]*a(o.format))/a(o.format);return o.sens==='min'?x>=o.cible:x<=o.cible},t=o=>`${o.nom} : ${v(c[o.cle],o.format)}, pour un objectif de ${v(o.cible,o.format)}`,oui=O.filter(bon),non=O.filter(o=>!bon(o));if(!O.length)return null;
  return {mois:m,titre:nm(m).replace(/^./,x=>x.toUpperCase())+' en bref',bilan:`Résumé automatique : ${oui.length} objectif${oui.length>1?'s':''} atteint${oui.length>1?'s':''} sur ${O.length}.${c.heures!=null?' Tu as dormi '+hm(c.heures)+' par nuit en moyenne.':''}${c.km?' Tu as couru '+nb(c.km)+' km.':''}`,bien:oui.slice(0,4).map(t).join(' | ')||'Pas encore d’objectif atteint',mal:non.slice(0,4).map(t).join(' | ')||'Aucun objectif manqué',actions:non.slice(0,3).map(o=>ACT[o.cle]).filter(Boolean).join(' | ')||'Continuer sur ce rythme',suivi:''}};
dash.draw('tit',el=>{const n=ok('mois')&&noteDe();el.textContent=n?n.titre:ok('mois')?nm(cur().mois):'—'});
dash.draw('liste',el=>{const n=ok('mois')&&noteDe();d3.select(el).selectAll('li').data(n?n[el.dataset.k].split(' | '):['—']).join('li').text(t=>t)});
const note=k=>el=>{const n=ok('mois')&&noteDe();el.textContent=n?n[k]:ok('mois','notes')?(k==='bilan'?'Pas de commentaire pour ce mois : les commentaires commencent en octobre 2026.':'—'):'—'};
dash.draw('bil',note('bilan'));
dash.draw('couv',el=>{if(!ok('mois')){el.textContent='—';return}const c=cur(),j=+c.jusquau.slice(8);el.textContent=`${c.nuits} nuits enregistrées et ${c.jours_portes} journées bien mesurées sur ${j} jours`+(j<new Date(Date.UTC(+c.mois.slice(0,4),+c.mois.slice(5),0)).getUTCDate()?', mois incomplet.':'.')});
const lignes=(el,R,cols,cle)=>d3.select(el).selectAll('tr').data(R,r=>r[cle]).join('tr').attr('data-key',r=>r[cle]).each(function(r){d3.select(this).selectAll('td').data(cols).join('td').attr('class',k=>k==='moyenne'||k==='precedent'||k==='dplus'?'m12':k==='valeur'?'v':k==='etat'?(r.etat==='Atteint'?'ok':r.etat==='À améliorer'?'ko':'na'):null).text(k=>k==='date'?jr(r.date)+(cur().mois===r.date.slice(0,7)?'':' '+r.date.slice(0,4)):r[k])});
dash.draw('fiche',el=>{const g=dash.data('fiche');lignes(el,g.status==='ok'?g.data:[],['indicateur','valeur','precedent','moyenne','objectif','etat'],'indicateur')});
dash.draw('sorties',el=>{const g=dash.data('sorties');lignes(el,g.status==='ok'?g.data:[],['date','km','allure','fc','sous150','dplus','effort'],'id')});
function cadre(el,ids,h,label,fn){el.replaceChildren();if(!ok(...ids)){el.textContent=ids.some(i=>dash.data(i).status==='error')?'Ce graphique n’a pas pu se charger.':'—';return}
  const w=el.clientWidth||320,s=d3.select(el).append('svg').attr('width',w).attr('height',h).attr('role','img').attr('aria-label',label),tip=d3.select(el).append('div').attr('class','tip').attr('hidden','');
  fn(s,w,(sel,txt)=>sel.on('pointerenter pointermove',(e,d)=>{tip.attr('hidden',null).text(txt(d));const b=el.getBoundingClientRect(),t=tip.node();t.style.left=Math.max(0,Math.min(w-t.offsetWidth,e.clientX-b.left+10))+'px';t.style.top=Math.max(0,e.clientY-b.top-t.offsetHeight-10)+'px'}).on('pointerleave',()=>tip.attr('hidden','')))}
const cib=k=>k==='stress_soir'?{cible:60,sens:'strict',format:'0'}:k==='stress_nuit'?{cible:35,sens:'strict',format:'0'}:dash.data('objectifs').data.find(c=>c.cle===k);
const arr=(v,c)=>c.format==='h'?Math.round(v*60)/60:c.format==='1'?Math.round(v*10)/10:Math.round(v);
const hors=(x,c,v=c.sens==='strict'?x:arr(x,c))=>c.sens==='min'?v<c.cible:c.sens==='strict'?v>=c.cible:v>c.cible;
const sel=()=>document.querySelector('#ind')?.value||'batterie';
document.querySelectorAll('#ind').forEach(e=>e.addEventListener('change',()=>dash.draw('jours')));
function serie(){const o=bo(),J=dash.data('jours').data;let a=o.du,z=o.au;if(o.vue==='jour'){a=dec(o.du,-13)}else if(o.vue==='mois'){z=dec(dec(o.du.slice(0,8)+'28',5).slice(0,8)+'01',-1)}
  const M=new Map(J.filter(j=>j.date>=a&&j.date<=z).map(j=>[j.date,j])),D=[];for(let d=a;d<=z;d=dec(d,1))D.push(M.get(d)||{date:d});if(D.length<=62)return {R:D,sem:false,o};
  const K=['batterie','score','heures','stress_nuit','stress_soir','stress_jour','fc_repos','pas'],G=[];for(let i=0;i<D.length;i+=7){const S=D.slice(i,i+7),r={date:S[0].date,fin:S[S.length-1].date,course:S.some(x=>x.course)?1:0,agit:S.filter(x=>x.stress_nuit>=35).length};for(const k of K){const v=S.map(x=>x[k]).filter(x=>x!=null);r[k]=v.length>=3?v.reduce((p,q)=>p+q,0)/v.length:null}G.push(r)}return {R:G,sem:true,o}}
const etq=(R,w,o)=>{const p=Math.max(1,Math.ceil(R.length/(w<560?5:o.vue==='mois'?16:10)));return R.map((r,i)=>i%p===0?(o.vue==='mois'?+r.date.slice(8):jr(r.date)):'')};
const quand=(r,sem)=>sem?`${jr(r.date)} – ${jr(r.fin)}`:`${jr(r.date)} ${r.date.slice(0,4)}`;
dash.draw('jours',el=>cadre(el,['mois','jours','objectifs','bornes'],270,'Valeurs de la période choisie pour l’indicateur sélectionné',(s,w,on)=>{
  const k=sel(),c=cib(k),{R,sem,o}=serie(),V=R.filter(r=>r[k]!=null),f=v=>fm(v,c.format),g=52,h=270;
  if(!V.length){s.append('text').attr('x',w/2).attr('y',h/2).attr('text-anchor','middle').text('Aucune mesure sur cette période');return}
  const x=d3.scaleBand(R.map(r=>r.date),[g,w]).padding(.22),y=d3.scaleLinear([k==='fc_repos'?40:0,Math.max(c.cible*1.1,d3.max(V,r=>+r[k]))],[h-40,12]).nice(4),J=x.bandwidth()/2;
  for(const t of y.ticks(4)){s.append('line').attr('x1',g).attr('x2',w).attr('y1',y(t)).attr('y2',y(t)).style('stroke','var(--cds-chart-grid)');s.append('text').attr('x',g-8).attr('y',y(t)+4).attr('text-anchor','end').text(k==='heures'?nb(t)+' h':nb(t))}
  etq(R,w,o).forEach((t,i)=>s.append('text').attr('x',x(R[i].date)+J).attr('y',h-6).attr('text-anchor','middle').text(t));
  const b=on(s.append('g').selectAll('rect').data(V).join('rect').attr('x',r=>x(r.date)).attr('width',x.bandwidth()).attr('y',r=>y(+r[k])).attr('height',r=>Math.max(1,h-40-y(+r[k]))).style('fill',r=>hors(+r[k],c)?'var(--color-bad)':dash.colors[0]).style('opacity',r=>o.vue==='jour'&&r.date!==o.du?.4:1),r=>`${quand(r,sem)}\n${f(r[k])}${r.coucher!=null?'\nCoucher '+hm(r.coucher%24):''}${r.course?'\nCourse':''}`);
  if(!sem)b.style('cursor','pointer').on('click',(e,r)=>voirJour(r.date));
  s.append('line').attr('x1',g).attr('x2',w).attr('y1',y(c.cible)).attr('y2',y(c.cible)).style('stroke','var(--color-fg)').attr('stroke-dasharray','4 4').style('pointer-events','none');
  s.append('g').selectAll('circle').data(R.filter(r=>r.course)).join('circle').attr('cx',r=>x(r.date)+J).attr('cy',h-31).attr('r',3.5).style('fill','var(--color-fg)');
}));
dash.draw('tend',el=>cadre(el,['mois','objectifs'],130,'Évolution mensuelle sur 24 mois, avec l’objectif',(s,w,on)=>{
  const k=el.dataset.k,c=cib(k),T=dash.data('mois').data,R=T.slice(-24),V=R.filter(m=>m[k]!=null),a=cur().mois,h=130;if(!V.length)return;
  const x=d3.scalePoint(R.map(m=>m.mois),[8,w-8]),e=d3.extent([...V.map(m=>+m[k]),c.cible]),q=(e[1]-e[0])*.12||1,y=d3.scaleLinear([e[0]-q,e[1]+q],[h-24,20]);
  s.append('line').attr('x1',0).attr('x2',w).attr('y1',y(c.cible)).attr('y2',y(c.cible)).style('stroke','var(--cds-chart-reference)').attr('stroke-dasharray','4 4');
  s.append('path').attr('d',d3.line().defined(m=>m[k]!=null).x(m=>x(m.mois)).y(m=>y(+m[k]))(R)).style('fill','none').style('stroke',dash.colors[0]).style('stroke-width',2);
  s.append('text').attr('x',0).attr('y',h-4).text(MC[+R[0].mois.slice(5)-1]+' '+R[0].mois.slice(0,4));s.append('text').attr('x',w).attr('y',h-4).attr('text-anchor','end').text(MC[+R[R.length-1].mois.slice(5)-1]+' '+R[R.length-1].mois.slice(0,4));
  s.append('g').selectAll('circle').data(V.filter(m=>m.mois===a)).join('circle').attr('cx',m=>x(m.mois)).attr('cy',m=>y(+m[k])).attr('r',5).style('fill',m=>hors(+m[k],c)?'var(--color-bad)':dash.colors[0]);
  s.append('g').selectAll('text').data(V.filter(m=>m.mois===a)).join('text').attr('x',w).attr('y',12).attr('text-anchor','end').style('fill','var(--color-fg)').text(m=>fm(m[k],c.format));
  on(s.append('g').selectAll('circle').data(V).join('circle').attr('cx',m=>x(m.mois)).attr('cy',m=>y(+m[k])).attr('r',9).style('fill','transparent').style('cursor','pointer').on('click',(e,m)=>va(m.mois)),m=>`${nm(m.mois)}\n${fm(m[k],c.format)}`);
}));

document.querySelectorAll('.s [data-c]').forEach(e=>e.style.background=dash.colors[+e.dataset.c]);
const JD=s=>new Date(Date.UTC(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10))),plus=(s,n)=>{const d=JD(s);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10)},auj=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
/* En-tête : compte à rebours sur Semaine et Programme, notes du mois sur Bilan */
let onglet='semaine';const enTete=()=>{document.querySelector('#cime').hidden=onglet!=='semaine'&&onglet!=='programme';const s=document.querySelector('#scores'),o=bo();s.hidden=onglet!=='bilan'||(!!o&&o.vue!=='mois')};
dash.onData(enTete);
const TITRES={semaine:'Cette semaine',intime:'Journal',bilan:'Bilan',suivi:'Suivi détaillé',programme:'Programme NTMF',reglages:'Réglages'},TABS=Object.keys(TITRES);
function ouvre(t,lien){TABS.forEach(k=>document.querySelectorAll('#'+k+'.tab').forEach(e=>{e.hidden=k!==t}));document.querySelectorAll('.s [data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===t));document.querySelectorAll('#choix-periode').forEach(e=>{e.hidden=t!=='bilan'&&t!=='suivi'});onglet=t;enTete();document.querySelector('#titre').textContent=TITRES[t];document.querySelector('#st-garmin').hidden=t==='intime';document.querySelector('#st-journal').hidden=t!=='intime';if(lien){history.replaceState(null,'','#'+t);scrollTo(0,0)}dash.redessine()}
document.querySelectorAll('.s [data-tab]').forEach(b=>b.addEventListener('click',()=>ouvre(b.dataset.tab,true)));
const h0=location.hash.slice(1);ouvre(TABS.includes(h0)?h0:'semaine');addEventListener('hashchange',()=>{const t=location.hash.slice(1);if(TABS.includes(t))ouvre(t)});
const debut12=()=>{const m=cur().mois;return (+m.slice(0,4)-1)+m.slice(4)};
dash.calc('nuitsmois',{inputs:['jours','mois'],title:'Qualité des nuits par mois',description:'Nuits agitées (stress moyen de 35 ou plus), courtes (moins de 7 h, calmes) et bonnes (7 h ou plus, calmes), pour les 12 mois jusqu’au mois affiché.',fn:(jours,mois)=>{
  const L=mois.filter(m=>m.nuits||m.jours_portes||m.sorties);if(!L.length)return [];const c=L.find(m=>m.mois===dash.params().mois)||L[L.length-1],i=mois.indexOf(c);
  return mois.slice(Math.max(0,i-11),i+1).map(m=>{const N=jours.filter(j=>j.date.startsWith(m.mois)&&j.stress_nuit!=null&&j.heures!=null),n=N.length,a=N.filter(j=>j.stress_nuit>=35).length,k=N.filter(j=>j.stress_nuit<35&&j.heures<7).length;return {mois:m.mois,mesurees:n,bonnes:n-a-k,courtes:k,agitees:a,heures:n>=8?Math.round(N.reduce((s,j)=>s+j.heures,0)/n*100)/100:null}})}});
dash.draw('nphrase',el=>{const g=dash.data('nuitsmois'),r=g.status==='ok'&&g.data[g.data.length-1],p=(n,t)=>`${n||'aucune'} ${t}${n>1?'s':''}`;el.textContent=!r?'—':r.mesurees<8?`Seulement ${r.mesurees} nuits mesurées en ${nm(r.mois)} : trop peu pour conclure.`:`En ${nm(r.mois)}, sur ${r.mesurees} nuits : ${p(r.bonnes,'bonne')}, ${p(r.courtes,'courte')} et ${p(r.agitees,'agitée')}. Tu dors ${hm(r.heures)} en moyenne.`});
dash.draw('ndates',el=>{if(!ok('jours','mois')){el.textContent='—';return}const D=dash.data('jours').data.filter(j=>j.date.startsWith(cur().mois)&&j.stress_nuit>=35&&j.heures!=null).map(j=>`${jr(j.date)} (${hm(j.heures)} de sommeil)`);el.textContent=D.length?'Nuits agitées, à la date du réveil : '+D.join(', ')+'.':''});
dash.draw('nuits',el=>cadre(el,['nuitsmois'],270,'Part des nuits bonnes, courtes et agitées pour chacun des 12 mois, avec la durée moyenne',(s,w,on)=>{
  const R=dash.data('nuitsmois').data,h=270,x=d3.scaleBand(R.map(r=>r.mois),[0,w]).padding(.2),y=d3.scaleLinear([0,1],[h-28,26]),B=x.bandwidth(),der=R[R.length-1].mois,K=[['agitees','var(--color-bad)'],['courtes','var(--color-warn)'],['bonnes','var(--color-ok)']];
  R.forEach(r=>{const c=x(r.mois)+B/2;s.append('text').attr('x',c).attr('y',h-8).attr('text-anchor','middle').style('fill',r.mois===der?'var(--color-fg)':null).text(w<560?MC[+r.mois.slice(5)-1][0].toUpperCase():MC[+r.mois.slice(5)-1]);
    s.append('text').attr('x',c).attr('y',y(r.mesurees>=8?1:0)-8).attr('text-anchor','middle').style('fill','var(--color-fg)').style('font-size',w<560?'11px':null).text(r.heures==null?'–':w<560?hm(r.heures).replace(' h ','h'):hm(r.heures));
    if(r.mesurees<8)return;let b=0;for(const [k,f] of K){const v=r[k]/r.mesurees;if(!v)continue;s.append('rect').attr('x',x(r.mois)).attr('width',B).attr('y',y(b+v)+1).attr('height',Math.max(0,y(b)-y(b+v)-1)).style('fill',f);const e=y(b)-y(b+v);if(e>=18&&B>=18)s.append('text').attr('x',c).attr('y',y(b+v/2)+5).attr('text-anchor','middle').style('fill','var(--sur-barre)').style('font-weight',600).text(r[k]);b+=v}});
  on(s.append('g').selectAll('rect').data(R.filter(r=>r.mesurees>=8)).join('rect').attr('x',r=>x(r.mois)).attr('width',B).attr('y',26).attr('height',h-54).style('fill','transparent'),r=>`${nm(r.mois)} : ${r.mesurees} nuits\n${r.bonnes} bonnes, ${r.courtes} courtes, ${r.agitees} agitées\n${hm(r.heures)} en moyenne`);
}));
dash.calc('coeur',{inputs:['courses','mois'],title:'Cœur à allure comparable',description:'Fréquence cardiaque moyenne des sorties d’au moins 5 km courues entre 5:45 et 6:20 /km, par mois.',fn:(courses,mois)=>{
  const L=mois.filter(m=>m.nuits||m.jours_portes||m.sorties);if(!L.length)return [];const c=L.find(m=>m.mois===dash.params().mois)||L[L.length-1],i=mois.indexOf(c);
  return mois.slice(Math.max(0,i-12),i+1).map(m=>{const G=courses.filter(r=>r.date.startsWith(m.mois)&&r.fc!=null&&r.km>=5&&r.allure>=5.75&&r.allure<=6.334),k=f=>G.reduce((a,r)=>a+r[f],0)/G.length;return {mois:m.mois,sorties:G.length,fc:G.length?Math.round(k('fc')):null,allure:G.length?Math.round(k('allure')*100)/100:null}})}});
dash.draw('allure',el=>cadre(el,['coeur'],230,'Fréquence cardiaque moyenne par mois à allure comparable',(s,w,on)=>{
  const R=dash.data('coeur').data,V=R.filter(r=>r.fc!=null),h=230;if(!V.length){s.append('text').attr('x',w/2).attr('y',h/2).attr('text-anchor','middle').text('Aucune sortie à cette allure sur la période');return}
  const x=d3.scalePoint(R.map(r=>r.mois),[50,w-22]),y=d3.scaleLinear([Math.min(140,d3.min(V,r=>r.fc)-4),Math.max(170,d3.max(V,r=>r.fc)+4)],[h-28,22]);
  for(const t of y.ticks(4)){s.append('line').attr('x1',38).attr('x2',w).attr('y1',y(t)).attr('y2',y(t)).style('stroke','var(--cds-chart-grid)');s.append('text').attr('x',30).attr('y',y(t)+4).attr('text-anchor','end').text(t)}
  R.forEach((r,i)=>{if(w>=560||i%3===0)s.append('text').attr('x',x(r.mois)).attr('y',h-6).attr('text-anchor','middle').text(MC[+r.mois.slice(5)-1])});
  const l=d3.line().x(r=>x(r.mois)).y(r=>y(r.fc));s.append('path').attr('d',l(V)).style('fill','none').style('stroke','var(--cds-chart-muted)').attr('stroke-dasharray','3 4');
  s.append('path').attr('d',l.defined(r=>r.fc!=null)(R)).style('fill','none').style('stroke',dash.colors[0]).style('stroke-width',2);
  const der=r=>r.mois===cur().mois;on(s.append('g').selectAll('circle').data(V).join('circle').attr('cx',r=>x(r.mois)).attr('cy',r=>y(r.fc)).attr('r',r=>der(r)?7:5).style('fill',dash.colors[0]),r=>`${nm(r.mois)}\n${r.fc} bpm à ${al(r.allure)} /km\n${r.sorties} sortie${r.sorties>1?'s':''}`);
  s.append('g').selectAll('text').data(V).join('text').attr('x',r=>x(r.mois)).attr('y',r=>y(r.fc)-11).attr('text-anchor','middle').style('fill','var(--color-fg)').text(r=>r.fc);
}));
dash.calc('domaines',{inputs:['mois','objectifs'],title:'Notes par domaine',description:'Objectifs atteints par domaine, ce mois-ci et le mois précédent, sur ceux qui ont assez de données.',fn:(mois,objectifs)=>{
  const L=mois.filter(m=>m.nuits||m.jours_portes||m.sorties);if(!L.length)return [];const c=L.find(m=>m.mois===dash.params().mois)||L[L.length-1],p=mois[mois.indexOf(c)-1]||{};
  const r=(v,k)=>k==='h'?Math.round(v*60)/60:k==='1'?Math.round(v*10)/10:Math.round(v),n=(m,G)=>{const V=G.filter(k=>m[k.cle]!=null);return V.length?V.filter(k=>k.sens==='min'?r(m[k.cle],k.format)>=k.cible:r(m[k.cle],k.format)<=k.cible).length+'/'+V.length:'—'};
  return [['Sommeil',['Sommeil']],['Récupération',['Récupération']],['Course',['Course','Activité']]].map(([d,g])=>{const G=objectifs.filter(o=>g.includes(o.groupe));return {domaine:d,note:n(c,G),avant:n(p,G)}})}});
dash.draw('notes3',el=>{const g=dash.data('domaines');const D=d3.select(el).selectAll('div').data(g.status==='ok'?g.data:[],r=>r.domaine).join(e=>{const d=e.append('div');d.append('span').attr('class','a');d.append('strong');d.append('span').attr('class','b');return d});D.select('.a').text(r=>r.domaine);D.select('strong').each(function(r){const [a,b]=r.note.split('/');this.textContent=a;if(b){const e=document.createElement('small');e.textContent='/'+b;this.append(e)}});D.select('.b').text(r=>`${r.avant} le mois d’avant`)});
dash.calc('mouvements',{inputs:['mois','objectifs'],title:'Plus fortes évolutions',description:'Écart avec le mois précédent, rapporté à la variation habituelle de chaque indicateur sur 24 mois. Trois hausses et trois baisses au plus.',fn:(mois,objectifs)=>{
  const L=mois.filter(m=>m.nuits||m.jours_portes||m.sorties);if(!L.length)return [];const c=L.find(m=>m.mois===dash.params().mois)||L[L.length-1],i=mois.indexOf(c),p=mois[i-1]||{};
  const f=(v,k)=>{if(k==='h'){const t=Math.round(v*60);return Math.floor(t/60)+' h '+String(t%60).padStart(2,'0')}const d=k==='1'?1:0;return (+v).toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d})+(k==='%'?' %':'')};
  const T=objectifs.map(k=>{const a=p[k.cle],b=c[k.cle],V=mois.slice(Math.max(0,i-23),i+1).map(m=>m[k.cle]).filter(v=>v!=null);if(a==null||b==null||V.length<4)return null;const q=V.reduce((x,y)=>x+y,0)/V.length,e=Math.sqrt(V.reduce((x,y)=>x+(y-q)**2,0)/V.length)||1;return {indicateur:k.nom,avant:f(a,k.format),apres:f(b,k.format),force:Math.round((k.sens==='min'?1:-1)*(b-a)/e*100)/100}}).filter(r=>r&&r.avant!==r.apres&&Math.abs(r.force)>=.2);
  return [...T.filter(r=>r.force>0).sort((a,b)=>b.force-a.force).slice(0,3),...T.filter(r=>r.force<0).sort((a,b)=>a.force-b.force).slice(0,3)]}});
dash.draw('tuiles',el=>{const g=dash.data('mouvements'),R=g.status==='ok'?g.data:[];if(!R.length){el.replaceChildren(g.status==='ok'?'Pas assez de données pour comparer.':'—');return}if(!el.querySelector('div'))el.replaceChildren();el.classList.toggle('q4',R.length===4);
  const D=d3.select(el).selectAll('div').data(R,r=>r.indicateur).join(e=>{const d=e.append('div');d.append('span').attr('class','n');const t=d.append('strong');t.append('small');t.append('i').style('font-style','normal');d.append('span').attr('class','v');return d}).order();
  D.select('.n').text(r=>r.indicateur);D.select('small').text(r=>r.avant+' → ');D.select('i').text(r=>r.apres);D.select('span:last-child').attr('class',r=>r.force>0?'ok':'ko').text(r=>r.force>0?'En progrès':'En recul')});
dash.draw('msuiv',el=>{el.textContent=ok('mois')?MO[+cur().mois.slice(5)%12]:'—'});
dash.draw('suivi',el=>{const n=ok('mois')&&noteDe(),R=n&&n.suivi?n.suivi.split(' | ').map(t=>t.split(' :: ')):[];
  const L=d3.select(el).selectAll('li').data(R.length?R:[['','','Pas d’action à suivre pour ce mois.']]).join('li');L.selectAll('*').remove();L.text('');L.filter(r=>r[0]).append('span').text(r=>r[0]+' : ');L.filter(r=>r[0]).append('em').attr('class',r=>r[1]==='Tenu'?'ok':r[1]==='Non tenu'?'ko':'').text(r=>r[1]);L.append('span').text(r=>(r[0]?', ':'')+r[2]+(r[0]?'.':''))});
dash.calc('avance',{inputs:['plan','courses','mois','controle'],title:'Avancement NTMF du mois',description:'Séances du programme prévues dans le mois affiché, jusqu’à la dernière date exportée. Verdict selon les kilomètres : 85 % et plus, dans les temps ; plus de 110 %, en avance.',fn:(plan,courses,mois,controle)=>{
  const L=mois.filter(m=>m.nuits||m.jours_portes||m.sorties);if(!L.length)return [];const c=L.find(m=>m.mois===dash.params().mois)||L[L.length-1],n=(v,k)=>(+v).toLocaleString('fr-FR',{maximumFractionDigits:k});
  const P=plan.filter(p=>p.date.startsWith(c.mois)&&p.date<=c.jusquau);if(!P.length)return [];
  const C=courses.filter(r=>r.date.startsWith(c.mois)&&r.date>=plan[0].debut),pr=P.reduce((a,p)=>a+p.km,0),co=C.reduce((a,r)=>a+r.km,0),q=co/pr,I=new Set(P.filter(p=>p.type==='Footing facile'||p.type==='Sortie longue').map(p=>p.id)),F=controle.filter(r=>I.has(r.id)&&r.fc!=='—');
  return [{repere:'Verdict',valeur:q>1.1?'En avance':q>=.85?'Dans les temps':'En retard'},{repere:'Kilomètres courus / prévus',valeur:n(co,0)+' / '+n(pr,0)},{repere:'Plus longue sortie courue / prévue',valeur:(C.length?n(Math.max(...C.map(r=>r.km)),1):'0')+' km / '+n(Math.max(...P.map(p=>p.km)),0)+' km'},{repere:'Séances faciles sous 150 bpm',valeur:F.length?F.filter(r=>parseInt(r.fc)<=150).length+' sur '+F.length:'—'}]}});
dash.draw('ntmf',el=>{const g=dash.data('avance');el.textContent=g.status!=='ok'?'—':g.data.length?g.data[0].valeur+' ce mois-ci.':ok('mois')&&cur().mois<='2026-12'?'Le programme commence le 28 décembre 2026. Ce point se remplira avec le premier export suivant.':'Aucune séance du programme sur ce mois.'});
dash.draw('tntmf',el=>{const g=dash.data('avance');lignes(el,g.status==='ok'?g.data.slice(1):[],['repere','valeur'],'repere')});
dash.onData(()=>{const g=dash.data('avance');document.querySelectorAll('#tab-ntmf').forEach(e=>{e.hidden=!(g.status==='ok'&&g.data.length)})});
dash.calc('semaines',{inputs:['plan','courses','mois'],title:'Kilomètres prévus et courus',description:'Additionne les séances prévues et les courses enregistrées, semaine par semaine.',fn:(plan,courses,mois)=>{
  const fin=mois.length?mois[mois.length-1].jusquau:'',S=[...new Set(plan.map(p=>p.sem))];
  return S.map(n=>{const P=plan.filter(p=>p.sem===n),d=P[0].debut,e=new Date(d+'T00:00:00Z');e.setUTCDate(e.getUTCDate()+6);const f=e.toISOString().slice(0,10);
    return {semaine:n,debut:d,fin:f,phase:P[0].phase,prevu:P.reduce((a,p)=>a+p.km,0),couru:fin<d?null:Math.round(courses.filter(c=>c.date>=d&&c.date<=f).reduce((a,c)=>a+c.km,0)*10)/10}})}});
dash.draw('jmoins',el=>{el.textContent=Math.max(0,Math.round((JD(ok('plan')?dash.data('plan').data.at(-1).date:auj())-JD(auj()))/864e5))});
dash.draw('volume',el=>cadre(el,['semaines'],270,'Kilomètres prévus et courus pour chacune des 16 semaines',(s,w,on)=>{
  const R=dash.data('semaines').data,h=270,x=d3.scaleBand(R.map(r=>r.semaine),[0,w]).padding(.2),y=d3.scaleLinear([0,d3.max(R,r=>Math.max(r.prevu,r.couru||0))],[h-26,20]),B=x.bandwidth();
  const t=r=>`Semaine ${r.semaine} · ${r.phase}\n${jr(r.debut)} – ${jr(r.fin)}\nPrévu ${nb(r.prevu)} km${r.couru==null?'':'\nCouru '+nb(r.couru,1)+' km'}`;
  on(s.append('g').selectAll('rect').data(R).join('rect').attr('x',r=>x(r.semaine)).attr('width',B).attr('y',r=>y(r.prevu)).attr('height',r=>h-26-y(r.prevu)).style('fill','var(--cds-chart-muted)'),t);
  on(s.append('g').selectAll('rect').data(R.filter(r=>r.couru!=null)).join('rect').attr('x',r=>x(r.semaine)+B*.22).attr('width',B*.56).attr('y',r=>y(r.couru)).attr('height',r=>h-26-y(r.couru)).style('fill',dash.colors[0]),t);
  for(const r of R){s.append('text').attr('x',x(r.semaine)+B/2).attr('y',h-6).attr('text-anchor','middle').text(w<520?r.semaine:'S'+r.semaine);s.append('text').attr('x',x(r.semaine)+B/2).attr('y',y(r.prevu)-5).attr('text-anchor','middle').text(r.prevu)}
}));
async function coche(id,fait){let bon=true;try{await fiche('seances',id).set({fait})}catch{bon=false}document.querySelectorAll('.s [data-erreur]').forEach(p=>{p.hidden=bon});if(!bon){dash.draw('seances');dash.draw('semseances')}}
const faites=()=>{const c=dash.data('coches');return new Set((c.status==='ok'?c.data:[]).filter(r=>r.fait===true||r.fait==='true').map(r=>r.id))};
function lignesSea(D,f,F){
  const L=D.selectAll('label').data(f,p=>p.id).join(e=>{const l=e.append('label').attr('class','sea');l.append('input').attr('type','checkbox').on('change',(ev,p)=>coche(p.id,ev.target.checked));const t=l.append('span');t.append('b');t.append('small');l.append('span').attr('class','k');return l});
  L.select('input').property('checked',p=>F.has(p.id));L.select('b').text(p=>p.titre+(p.bpm?' · '+p.bpm:''));L.select('small').text(p=>`${p.quand}, ${jr(p.date)} : ${p.detail}`);L.select('.k').text(p=>!p.km?'':`${nb(p.km)} km${p.dplus?' · '+nb(p.dplus)+' m D+':''}`);
}
dash.draw('seances',el=>{
  if(!ok('plan')){el.replaceChildren('—');return}
  if(!el.querySelector('details'))el.replaceChildren();
  const P=dash.data('plan').data,F=faites(),J=auj(),W=d3.groups(P,p=>p.sem).map(([n,s])=>({n,s,fin:plus(s[0].debut,6)})),act=(W.find(x=>x.fin>=J)||W[W.length-1]).n;
  const D=d3.select(el).selectAll('details').data(el.dataset.k==='act'?W.filter(x=>x.n===act):W,d=>d.n).join(e=>{const d=e.append('details').attr('class','sem').property('open',x=>el.dataset.k==='act'&&x.n===act);const s=d.append('summary').append('span');s.append('b');s.append('small');return d});
  D.select('summary b').text(d=>`Semaine ${d.n} · ${nb(d3.sum(d.s,p=>p.km))} km`);D.select('summary small').text(d=>`${jr(d.s[0].debut)} – ${jr(d.fin)} · ${d.s[0].phase} · ${d.s.filter(p=>F.has(p.id)).length}/3 faites`);
  lignesSea(D,d=>d.s,F);
});

dash.draw('objectif',el=>{const o=memoire.tables.objectif?.[0];el.replaceChildren(...(o?[['h2',o.titre],...String(o.texte||'').split('\n').map(t=>['p',t])]:[]).map(([b,t])=>{const e=document.createElement(b);e.textContent=t;return e}))});
/* Cette semaine */
const semC=()=>{const P=dash.data('plan').data,J=auj();return (P.find(p=>p.quand==='Dimanche'&&p.date>=J)||P[P.length-1]).sem};
const proch=()=>{const P=dash.data('plan').data,J=auj(),F=faites();return P.find(p=>p.date>=J&&!F.has(p.id))};
const JS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],ec=d=>Math.round((JD(d)-JD(auj()))/864e5);
dash.draw('pquand',el=>{if(!ok('plan')){el.textContent='—';return}const p=proch();if(!p){el.textContent='Programme terminé';return}const n=ec(p.date);el.textContent=(n===0?'aujourd’hui':n===1?'demain':JS[JD(p.date).getUTCDay()]+' '+jr(p.date)).replace(/^./,c=>c.toUpperCase())});
dash.draw('ptype',el=>{const p=ok('plan')&&proch();el.textContent=p?`${p.titre}, ${p.bpm}${p.dplus?', '+nb(p.dplus)+' m de montée':''}`:'—'});
const allure=p=>p.titre.replace(/^NTMF : 42 km /,'').replace(/^\d+ km (à|dont) /,'').replace(/ à 165-175 bpm$/,'').replace(/^./,c=>c.toUpperCase());
dash.draw('pdetail',el=>{const p=ok('plan')&&proch();el.textContent=p?allure(p)+(p.bpm?' · '+p.bpm:'')+`${p.dplus?' · '+nb(p.dplus)+' m D+':''}`:'Bravo pour ta préparation.'});
dash.draw('pkm',el=>{const p=ok('plan')&&proch();el.textContent=p&&p.km?nb(p.km)+' km':''});
dash.draw('semtitre',el=>{if(!ok('plan')){el.textContent='—';return}const n=semC(),P=dash.data('plan').data.filter(p=>p.sem===n);el.textContent=`Semaine ${n} : ${nb(d3.sum(P,p=>p.km))} km, du ${jr(P[0].debut)} au ${jr(plus(P[0].debut,6))}`});
dash.draw('semseances',el=>{if(!ok('plan')){el.replaceChildren('—');return}if(!el.querySelector('label'))el.replaceChildren();const n=semC();lignesSea(d3.select(el),()=>dash.data('plan').data.filter(p=>p.sem===n),faites())});
/* Journal */
const q=x=>document.querySelector(x),montre=(...v)=>{for(const k of ['j-fait','j-efface','j-rate','o-fait','o-invalide','o-rate'])document.querySelectorAll('#'+k).forEach(e=>{e.hidden=!v.includes(k)})};
const perso=async(c,id)=>fiche(c,id);
const carnet=()=>[...dash.data('journal').data];
const loc=new Map(),ligneBase=d=>{const g=dash.data('journal'),x=(g.status==='ok'&&g.data.find(r=>r.id===d))||{},{id,...r}=x;return {...r,...(loc.get(d)||{})}};
async function ecrisJ(d,c){const av=loc.get(d),n={...ligneBase(d),...c};loc.set(d,{...(av||{}),...c});try{await (await perso('journal',d)).set(n);av?loc.set(d,av):loc.delete(d)}catch(e){av?loc.set(d,av):loc.delete(d);throw e}}
let touche=false;
function charge(){const d=q('#j-date')?.value,g=dash.data('journal'),r=(g.status==='ok'&&g.data.find(x=>x.id===d))||{};document.querySelectorAll('.s [data-j]').forEach(e=>{e.checked=r[e.dataset.j]===true});const f=q('#j-fatigue'),n=q('#j-note');if(f)f.value=r.fatigue?String(r.fatigue):'';if(n)n.value=r.note||'';const t=q('#j-tension'),z=q('#j-zone'),i=q('#j-intensite');if(t)t.value=r.tension?String(r.tension):'';if(z)z.value=r.zone||(r.douleur===true?'Autre':'');if(i){i.value=r.intensite?String(r.intensite):'';i.disabled=!z?.value}}
document.querySelectorAll('#j-date').forEach(e=>{e.value=auj();e.addEventListener('change',()=>{touche=false;montre();charge()})});
document.querySelectorAll('#journal [data-j],#j-fatigue,#j-note,#j-tension,#j-zone,#j-intensite').forEach(e=>e.addEventListener('input',()=>{touche=true;montre()}));
document.querySelectorAll('#j-zone').forEach(z=>z.addEventListener('change',()=>{const i=q('#j-intensite');if(i){i.disabled=!z.value;if(!z.value)i.value=''}}));
dash.onData(()=>{if(!touche)charge()});
document.querySelectorAll('#j-ok').forEach(b=>b.addEventListener('click',async()=>{const e=q('#j-date');if(!e?.value||!e.validity.valid){montre('j-rate');return}
  const r={fatigue:+(q('#j-fatigue')?.value||0)||null,note:(q('#j-note')?.value||'').trim()};document.querySelectorAll('.s [data-j]').forEach(c=>{r[c.dataset.j]=c.checked});r.tension=+(q('#j-tension')?.value||0)||null;r.zone=q('#j-zone')?.value||null;r.intensite=r.zone?+(q('#j-intensite')?.value||0)||null:null;r.douleur=!!r.zone;
  b.disabled=true;try{await ecrisJ(e.value,r);touche=false;montre('j-fait')}catch{montre('j-rate')}b.disabled=false}));
document.querySelectorAll('#j-suppr').forEach(b=>b.addEventListener('click',async()=>{const e=q('#j-date');if(!e?.value)return;try{await (await perso('journal',e.value)).delete();loc.delete(e.value);touche=false;charge();montre('j-efface')}catch{montre('j-rate')}}));
const EL=[['diner','Dîner tardif ou copieux'],['alcool','Alcool'],['charge','Grosse journée'],['ecran','Travail ou écran tard'],['malade','Malade'],['cafeine','Caféine après 15 h'],['renfo','Renforcement'],['etirements','Étirements'],['meditation','Méditation']];
const ligneJ=r=>`${jr(r.id)} : ${[...EL.filter(e=>r[e[0]]===true).map(e=>e[1].toLowerCase()),r.zone?'douleur '+r.zone.toLowerCase()+(r.intensite?' '+r.intensite+'/10':''):r.douleur===true?'douleur':'',r.tension?'tension '+r.tension+'/5':'',r.fatigue?'fatigue '+r.fatigue+'/5':'',r.note||''].filter(Boolean).join(', ')||'rien à signaler'}`;
dash.draw('soirees',el=>{const g=dash.data('journal'),R=g.status==='ok'?carnet().sort((a,b)=>a.id<b.id?1:-1).slice(0,7):[];d3.select(el).selectAll('li').data(R.length?R.map(ligneJ):['Aucune soirée notée pour l’instant.']).join('li').text(t=>t)});
dash.calc('effets',{inputs:['journal','jours','habitudes','respirations'],title:'Effet des soirées sur la nuit',description:'Compare le stress de la nuit suivante selon ce qui est coché dans le journal. Résultat affiché à partir de 5 soirées avec et 5 sans.',fn:(journal,jours,habitudes,respirations)=>{
  const E=[['diner','Dîner tardif ou copieux'],['alcool','Alcool'],['charge','Grosse journée'],['ecran','Travail ou écran tard'],['malade','Malade'],['cafeine','Caféine après 15 h'],['renfo','Renforcement'],['etirements','Étirements'],['meditation','Méditation'],['douleur','Douleur'],['tendue','Tension mentale à 4 ou 5'],...habitudes.filter(h=>h.perso===true&&h.masque!==true).map(h=>['h_'+h.id,h.nom])],H=k=>['renfo','etirements','meditation'].includes(k)||k.startsWith('h_'),F=(r,k)=>k==='tendue'?(r.tension==null?null:r.tension>=4):r[k]===true?true:H(k)?(r.alcool!=null?false:null):r[k]==null?null:false,N=new Map(jours.map(j=>[j.date,j.stress_nuit]));
  const RD=new Set(respirations.map(r=>r.date)),JD0=new Set(journal.map(r=>r.id)),T0=[...journal.map(r=>RD.has(r.id)?{...r,meditation:true}:r),...[...RD].filter(d=>!JD0.has(d)).map(d=>({id:d,meditation:true}))];
  const S=T0.map(r=>{const d=new Date(r.id+'T00:00:00Z');d.setUTCDate(d.getUTCDate()+1);return {...r,v:N.get(d.toISOString().slice(0,10))}}),moy=L=>L.reduce((a,r)=>a+r.v,0)/L.length;
  return E.map(([k,n])=>{const V=S.filter(r=>r.v!=null),a=V.filter(r=>F(r,k)===true),b=V.filter(r=>F(r,k)===false),bon=a.length>=5&&b.length>=5,x=bon?Math.round(moy(a)):null,y=bon?Math.round(moy(b)):null;
    return {element:n,soirs:String(S.filter(r=>F(r,k)===true).length),avec:bon?String(x):'—',sans:bon?String(y):'—',lecture:!bon?'Pas assez de nuits':x-y>=5?'Nuits plus agitées':y-x>=5?'Nuits plus calmes':'Pas d’écart net'}})}});
dash.draw('effets',el=>{const g=dash.data('effets');lignes(el,g.status==='ok'?g.data.filter(r=>r.soirs!=='0'):[],['element','soirs','avec','sans','lecture'],'element')});
dash.calc('ressenti',{inputs:['journal','jours'],title:'Tension notée et stress mesuré',description:'Stress moyen de la journée selon la tension notée le soir. Affiché à partir de 3 journées.',fn:(journal,jours)=>{
  const N=new Map(jours.map(j=>[j.date,j.stress_jour]));return [['1 ou 2',1,2],['3',3,3],['4 ou 5',4,5]].map(([n,a,b])=>{const L=journal.filter(r=>r.tension>=a&&r.tension<=b).map(r=>N.get(r.id)).filter(v=>v!=null);return {tension:n,jours:String(L.length),stress:L.length>=3?String(Math.round(L.reduce((x,y)=>x+y,0)/L.length)):'—'}})}});
dash.draw('ressenti',el=>{const g=dash.data('ressenti');lignes(el,g.status==='ok'?g.data:[],['tension','jours','stress'],'tension')});
dash.onData(()=>{const g=dash.data('journal'),J=auj(),d0=plus(J,-7),L=(g.status==='ok'?g.data:[]).filter(r=>r.id>=d0&&r.id<=J&&r.zone&&r.intensite).sort((a,b)=>a.id<b.id?-1:1),Z=new Map();L.forEach(r=>Z.set(r.zone,[...(Z.get(r.zone)||[]),r.intensite]));
  const al=[...Z.values()].some(v=>v[v.length-1]>=4||v[v.length-1]-Math.min(...v)>=2);douleurVive=al;document.querySelectorAll('#alerte-douleur').forEach(e=>{e.hidden=!al})});
/* Mes objectifs */
let oTouche=false;
document.querySelectorAll('.s [data-o]').forEach(e=>e.addEventListener('input',()=>{oTouche=true;montre()}));
dash.onData(()=>{if(oTouche)return;const g=dash.data('mescibles');document.querySelectorAll('.s [data-o]').forEach(e=>{const r=g.status==='ok'&&g.data.find(x=>x.id===e.dataset.o);e.value=r&&r.cible!=null?r.cible:''})});
document.querySelectorAll('#o-ok').forEach(b=>b.addEventListener('click',async()=>{const I=[...document.querySelectorAll('.s [data-o]')];if(I.some(e=>!e.validity.valid)){montre('o-invalide');return}
  b.disabled=true;try{for(const e of I){const av=dash.data('mescibles').data.find(x=>x.id===e.dataset.o),v=e.value===''?null:+e.value;if((av?av.cible:null)!==v)await (await perso('cibles',e.dataset.o)).set({cible:v})}oTouche=false;montre('o-fait')}catch{montre('o-rate')}b.disabled=false}));
/* Coucher */
dash.calc('coucher',{inputs:['jours','mois'],title:'Score selon l’heure de coucher',description:'Moyennes des nuits sur les 12 mois jusqu’au mois affiché.',fn:(jours,mois)=>{
  const L=mois.filter(m=>m.nuits||m.jours_portes||m.sorties);if(!L.length)return [];
  const b=(L.find(m=>m.mois===dash.params().mois)||L[L.length-1]).mois,a=(+b.slice(0,4)-1)+b.slice(4),V=jours.filter(j=>j.score!=null&&j.coucher!=null&&j.date.slice(0,7)>a&&j.date.slice(0,7)<=b);
  return [['Avant 22 h 30',0,22.5],['22 h 30 – 23 h 15',22.5,23.25],['23 h 15 – minuit',23.25,24],['Minuit – 1 h',24,25],['Après 1 h',25,99]].map(([n,x,y])=>{const G=V.filter(j=>j.coucher>=x&&j.coucher<y),k=G.length,m=f=>k?G.reduce((s,j)=>s+j[f],0)/k:null;return {coucher:n,nuits:k,score:k?Math.round(m('score')):null,heures:k?Math.round(m('heures')*100)/100:null}})}});
dash.draw('coucher',el=>cadre(el,['coucher'],240,'Score de sommeil moyen selon l’heure de coucher',(s,w,on)=>{
  const R=dash.data('coucher').data,h=240,y=d3.scaleBand(R.map(r=>r.coucher),[0,h]).padding(.34),x0=Math.min(140,w*.4),x=d3.scaleLinear([0,100],[x0,w-34]),B=y.bandwidth();
  for(const r of R){s.append('text').attr('x',x0-10).attr('y',y(r.coucher)+B/2+4).attr('text-anchor','end').text(r.coucher);s.append('text').attr('x',x(r.score||0)+8).attr('y',y(r.coucher)+B/2+4).text(r.score==null?'—':r.score)}
  on(s.append('g').selectAll('rect').data(R.filter(r=>r.score!=null)).join('rect').attr('x',x0).attr('width',r=>x(r.score)-x0).attr('y',r=>y(r.coucher)).attr('height',B).style('fill',r=>r.coucher==='Après 1 h'?'var(--color-bad)':dash.colors[0]),r=>`${r.coucher}\nScore ${r.score} · ${hm(r.heures)} de sommeil\n${r.nuits} nuits`);
}));
/* Prévu et couru */
dash.calc('controle',{inputs:['plan','courses','mois'],title:'Contrôle des séances',description:'Associe chaque course à la séance la plus proche de la même semaine (date et distance), puis vérifie la distance (80 % au moins) et le cœur moyen des sorties faciles (150 bpm au plus).',fn:(plan,courses,mois)=>{
  const fin=mois.length?mois[mois.length-1].jusquau:'',J=d=>Date.parse(d+'T00:00:00Z')/864e5,n=(v,k)=>(+v).toLocaleString('fr-FR',{maximumFractionDigits:k}),O=[];
  for(const w of [...new Set(plan.map(p=>p.sem))]){const P=plan.filter(p=>p.sem===w),C=courses.filter(c=>J(c.date)>=J(P[0].debut)&&J(c.date)<J(P[0].debut)+7),T=[],M=new Map(),U=new Set();
    P.forEach(p=>C.forEach((c,i)=>T.push([Math.abs(J(c.date)-J(p.date))+Math.abs(c.km-p.km)/3,p,i])));T.sort((a,b)=>a[0]-b[0]);
    for(const [,p,i] of T)if(!M.has(p.id)&&!U.has(i)){M.set(p.id,C[i]);U.add(i)}
    for(const p of P){const c=M.get(p.id);if(!c&&p.date>fin)continue;const f=p.type==='Footing facile'||p.type==='Sortie longue';
      O.push({id:p.id,seance:`S${w} · ${p.type}`,prevu:n(p.km,0)+' km · '+p.bpm,couru:c?n(c.km,1)+' km à '+Math.floor(Math.round(c.allure*60)/60)+':'+String(Math.round(c.allure*60)%60).padStart(2,'0')+' /km':'—',fc:c&&c.fc!=null?n(c.fc,0)+' bpm'+(c.sous150!=null?' · '+n(c.sous150,0)+' % sous 150':''):'—',montee:c?n(c.dplus,0)+' m'+(p.dplus?' / '+n(p.dplus,0):''):'—',verdict:!c?'Non courue':c.km<p.km*.8?'Trop courte':f&&c.fc>150?'Trop intense':'Conforme'})}
    C.forEach((c,i)=>{if(!U.has(i))O.push({id:c.date+'-'+i,seance:`S${w} · Hors programme`,prevu:'—',couru:n(c.km,1)+' km',fc:c.fc!=null?n(c.fc,0)+' bpm':'—',montee:n(c.dplus,0)+' m',verdict:'En plus'})})}
  return O.reverse()}});
dash.draw('controle',el=>{const g=dash.data('controle'),R=g.status==='ok'?g.data:[];lignes(el,R,['seance','prevu','couru','fc','montee','verdict'],'id');d3.select(el).selectAll('tr').data(R,r=>r.id).select('td:last-child').attr('class',r=>r.verdict==='Conforme'?'ok':r.verdict==='En plus'?'na':'ko')});
dash.onData(()=>{const g=dash.data('controle');if(g.status!=='ok')return;document.querySelectorAll('#pas-controle').forEach(e=>{e.hidden=!!g.data.length});document.querySelectorAll('#tab-controle').forEach(e=>{e.hidden=!g.data.length})});

/* Bilan d'une semaine, d'un jour ou d'une période */
const dl=(d,x)=>d.slice(8).replace(/^0/,'').replace(/^1$/,'1er')+' '+MO[+d.slice(5,7)-1]+(x?'':' '+d.slice(0,4)),pl=(n,t)=>`${n||'aucune'} ${t}${n>1?'s':''}`;
dash.draw('ptitre',el=>{const o=bo();el.textContent=!o?'—':o.vue==='jour'?JS[JD(o.du).getUTCDay()].replace(/^./,c=>c.toUpperCase())+' '+dl(o.du):`${o.vue==='semaine'?'Semaine du':'Du'} ${dl(o.du,o.du.slice(0,4)===o.au.slice(0,4))} au ${dl(o.au)}`});
dash.draw('pphrase',el=>{const o=bo();if(!o||!ok('jours','courses')){el.textContent='—';return}
  const J=dash.data('jours').data.filter(j=>j.date>=o.du&&j.date<=o.au),N=J.filter(j=>j.heures!=null&&j.stress_nuit!=null),C=dash.data('courses').data.filter(c=>c.date>=o.du&&c.date<=o.au),km=d3.sum(C,c=>c.km),T=[];
  if(o.du>o.fin){el.textContent=`Tes données s'arrêtent au ${dl(o.fin)}. Cette période se remplira avec ton prochain export.`;return}
  if(o.vue==='jour'){const n=N[0];T.push(n?`Nuit ${n.stress_nuit>=35?'agitée':n.heures<7?'courte mais calme':'bonne'} : ${hm(n.heures)} de sommeil, coucher à ${hm(n.coucher%24)}, stress ${nb(n.stress_nuit)}${n.stress_soir!=null?` (${nb(n.stress_soir)} avant le coucher)`:''}${n.fc_nuit!=null?`, cœur à ${nb(n.fc_nuit)} bpm`:''}.`:'Nuit non mesurée.');
    T.push(C.length?C.map(c=>`Course de ${nb(c.km,1)} km à ${al(c.allure)} /km${c.fc!=null?`, ${nb(c.fc)} bpm de moyenne`:''}.`).join(' '):'Pas de course.')}
  else{const a=N.filter(n=>n.stress_nuit>=35).length,k=N.filter(n=>n.stress_nuit<35&&n.heures<7).length;T.push(N.length?`${pl(N.length,'nuit')} mesurée${N.length>1?'s':''} sur ${o.jours} : ${pl(N.length-a-k,'bonne')}, ${pl(k,'courte')} et ${pl(a,'agitée')}.`:'Aucune nuit mesurée.');T.push(C.length?`${pl(C.length,'course')}, ${nb(km,1)} km au total.`:'Aucune course.');if(o.au>o.fin)T.push(`Période incomplète : les données s'arrêtent au ${dl(o.fin)}.`)}
  el.textContent=T.join(' ')});
dash.draw('ptuiles',el=>{const g=dash.data('fiche'),R=(g.status==='ok'?g.data:[]).filter(r=>r.tendance!==undefined&&r.valeur!=='—');if(!R.length){el.replaceChildren('Aucune mesure à comparer.');return}if(!el.querySelector('div'))el.replaceChildren();
  const D=d3.select(el).selectAll('div').data(R,r=>r.indicateur).join(e=>{const d=e.append('div');d.append('span').attr('class','n');d.append('strong');d.append('span').attr('class','h');d.append('span').attr('class','v');return d}).order();
  D.select('.n').text(r=>r.indicateur);D.select('strong').text(r=>r.valeur);D.select('.h').text(r=>'Habitude : '+r.moyenne);D.select('span:last-child').attr('class',r=>r.tendance==='Mieux'?'ok':r.tendance==='Moins bien'?'ko':'na').text(r=>r.tendance||'Pas de comparaison')});
dash.draw('pnuits',el=>cadre(el,['mois','jours','bornes'],230,'Heures de sommeil par nuit sur la période choisie',(s,w,on)=>{
  const {R,sem,o}=serie(),V=R.filter(r=>r.heures!=null),h=230,g=34;if(!V.length){s.append('text').attr('x',w/2).attr('y',h/2).attr('text-anchor','middle').text('Aucune nuit mesurée');return}
  const x=d3.scaleBand(R.map(r=>r.date),[g,w]).padding(.2),y=d3.scaleLinear([0,Math.max(9,d3.max(V,r=>r.heures))],[h-26,18]),B=x.bandwidth();
  for(const t of [0,3,6,9]){s.append('line').attr('x1',g).attr('x2',w).attr('y1',y(t)).attr('y2',y(t)).style('stroke','var(--cds-chart-grid)');s.append('text').attr('x',g-6).attr('y',y(t)+4).attr('text-anchor','end').text(t+' h')}
  etq(R,w,o).forEach((t,i)=>s.append('text').attr('x',x(R[i].date)+B/2).attr('y',h-6).attr('text-anchor','middle').text(t));
  const b=on(s.append('g').selectAll('rect').data(V).join('rect').attr('x',r=>x(r.date)).attr('width',B).attr('y',r=>y(r.heures)).attr('height',r=>y(0)-y(r.heures)).style('fill',r=>sem?dash.colors[0]:r.stress_nuit>=35?'var(--color-bad)':r.heures<7?'var(--color-warn)':'var(--color-ok)').style('opacity',r=>o.vue==='jour'&&r.date!==o.du?.4:1),r=>`${quand(r,sem)}\n${hm(r.heures)} de sommeil${sem?' en moyenne\n'+pl(r.agit,'nuit agitée').replace(/nuit agitées/,'nuits agitées'):`\nCoucher ${hm(r.coucher%24)} · stress ${r.stress_nuit==null?'—':nb(r.stress_nuit)}`}`);
  if(!sem)b.style('cursor','pointer').on('click',(e,r)=>voirJour(r.date));
  if(B>=44&&!sem)s.append('g').selectAll('text').data(V).join('text').attr('x',r=>x(r.date)+B/2).attr('y',r=>y(r.heures)-6).attr('text-anchor','middle').style('fill','var(--color-fg)').text(r=>hm(r.heures));
  s.append('line').attr('x1',g).attr('x2',w).attr('y1',y(7)).attr('y2',y(7)).style('stroke','var(--color-fg)').attr('stroke-dasharray','4 4').style('pointer-events','none');
}));
dash.draw('pcourses',el=>{const g=dash.data('sorties'),R=g.status==='ok'?g.data:[];d3.select(el).selectAll('li').data(R.length?R.map(r=>`${jr(r.date)} : ${r.km} à ${r.allure}, ${r.fc}, ${r.sous150} du temps sous 150 bpm`):['Aucune course sur cette période.']).join('li').text(t=>t)});
dash.draw('pjournal',el=>{const o=bo(),g=dash.data('journal'),R=o&&g.status==='ok'&&!coffreFerme?carnet().filter(r=>r.id>=dec(o.du,-1)&&r.id<=o.au).sort((a,b)=>a.id<b.id?1:-1).slice(0,31):[];d3.select(el).selectAll('li').data(R.length?R.map(ligneJ):[coffreFerme?'Journal verrouillé.':'Aucune soirée notée.']).join('li').text(t=>t)});

/* Soirée et nuit */
dash.calc('soirs',{inputs:['jours','bornes'],title:'Nuits selon la soirée',description:'Nuits des 12 mois jusqu’à la période affichée, classées selon le stress moyen des 3 heures avant le coucher.',fn:(jours,bornes)=>{
  const o=bornes[0];if(!o)return [];const a=new Date(Date.parse(o.au+'T00:00:00Z')-364*864e5).toISOString().slice(0,10),V=jours.filter(j=>j.date>=a&&j.date<=o.au&&j.stress_soir!=null&&j.stress_nuit!=null);
  return [['Jusqu’à 40',0,40],['De 40 à 60',40,60],['Plus de 60',60,101]].map(([t,x,y])=>{const G=V.filter(j=>j.stress_soir>x&&j.stress_soir<=y),n=G.length,g=G.filter(j=>j.stress_nuit>=35).length;return {tranche:t,nuits:n,agitees:g,part:n?Math.round(100*g/n):0,heures:n?Math.round(G.reduce((s,j)=>s+j.heures,0)/n*100)/100:null}})}});
dash.draw('sphrase',el=>{if(!ok('mois')){el.textContent='—';return}const T=dash.data('mois').data,c=cur(),p=T[T.indexOf(c)-1];el.textContent=c.stress_soir==null?`Pas assez de soirées mesurées en ${nm(c.mois)}.`:`En ${nm(c.mois)}, ton stress avant le coucher est de ${nb(c.stress_soir)} en moyenne${p&&p.stress_soir!=null?`, contre ${nb(p.stress_soir)} le mois d’avant`:''}.`});
dash.draw('soirs',el=>cadre(el,['soirs'],170,'Part de nuits agitées selon le stress avant le coucher',(s,w,on)=>{
  const R=dash.data('soirs').data,h=170,y=d3.scaleBand(R.map(r=>r.tranche),[0,h]).padding(.32),x0=92,B=y.bandwidth(),x=d3.scaleLinear([0,Math.max(10,d3.max(R,r=>r.part)||0)],[x0,w-140]);
  for(const r of R){s.append('text').attr('x',x0-10).attr('y',y(r.tranche)+B/2+4).attr('text-anchor','end').text(r.tranche);s.append('text').attr('x',x(r.part)+8).attr('y',y(r.tranche)+B/2+4).style('fill','var(--color-fg)').text(r.nuits?`${r.agitees} sur ${r.nuits} (${r.part} %)`:'aucune nuit')}
  on(s.append('g').selectAll('rect').data(R).join('rect').attr('x',x0).attr('width',r=>Math.max(2,x(r.part)-x0)).attr('y',r=>y(r.tranche)).attr('height',B).style('fill','var(--color-bad)'),r=>`${r.tranche} avant le coucher\n${r.agitees} nuits agitées sur ${r.nuits}${r.heures==null?'':'\n'+hm(r.heures)+' de sommeil en moyenne'}`);
}));
dash.calc('descente',{inputs:['courbes','jours','bornes'],title:'Stress heure par heure la nuit',description:'Moyenne par heure de sommeil : nuits calmes et agitées des 12 derniers mois, et nuits de la période affichée.',fn:(courbes,jours,bornes)=>{
  const o=bornes[0];if(!o)return [];const a=new Date(Date.parse(o.au+'T00:00:00Z')-364*864e5).toISOString().slice(0,10),N=new Map(jours.map(j=>[j.date,j.stress_nuit])),V=courbes.filter(c=>c.date>=a&&c.date<=o.au&&N.get(c.date)!=null),P=courbes.filter(c=>c.date>=o.du&&c.date<=o.au),mini=o.vue==='jour'?1:Math.min(3,P.length);
  const m=(G,k,n)=>{const v=G.map(c=>c[k]).filter(x=>x!=null);return v.length&&v.length>=n?Math.round(v.reduce((x,y)=>x+y,0)/v.length*10)/10:null},C=V.filter(c=>N.get(c.date)<35),A=V.filter(c=>N.get(c.date)>=35);
  return [1,2,3,4,5,6,7,8].map(i=>({heure:i,calme:m(C,'h'+i,5),agitee:m(A,'h'+i,5),periode:m(P,'h'+i,mini),nuits:P.length}))}});
dash.draw('descente',el=>cadre(el,['descente'],220,'Stress moyen par heure de sommeil : nuits calmes, nuits agitées et période affichée',(s,w,on)=>{
  const R=dash.data('descente').data,h=220,K=[['calme','var(--color-ok)',2],['agitee','var(--color-bad)',2],['periode','var(--color-fg)',3]],T=R.flatMap(r=>K.map(k=>r[k[0]])).filter(v=>v!=null);if(!T.length){s.append('text').attr('x',w/2).attr('y',h/2).attr('text-anchor','middle').text('Aucune nuit mesurée');return}
  const x=d3.scalePoint(R.map(r=>r.heure),[44,w-16]),y=d3.scaleLinear([0,Math.max(60,d3.max(T))],[h-44,10]);
  for(const t of y.ticks(4)){s.append('line').attr('x1',32).attr('x2',w).attr('y1',y(t)).attr('y2',y(t)).style('stroke','var(--cds-chart-grid)');s.append('text').attr('x',26).attr('y',y(t)+4).attr('text-anchor','end').text(t)}
  for(const r of R)s.append('text').attr('x',x(r.heure)).attr('y',h-26).attr('text-anchor','middle').text(r.heure);s.append('text').attr('x',w).attr('y',h-6).attr('text-anchor','end').text('Heure de sommeil');
  for(const [k,c,e] of K){s.append('path').attr('d',d3.line().defined(r=>r[k]!=null).x(r=>x(r.heure)).y(r=>y(r[k]))(R)).style('fill','none').style('stroke',c).style('stroke-width',e);if(k==='periode')s.append('g').selectAll('circle').data(R.filter(r=>r[k]!=null)).join('circle').attr('cx',r=>x(r.heure)).attr('cy',r=>y(r[k])).attr('r',4).style('fill',c)}
  const B=(w-60)/7,v=q=>q==null?'—':nb(q);on(s.append('g').selectAll('rect').data(R).join('rect').attr('x',r=>x(r.heure)-B/2).attr('width',B).attr('y',0).attr('height',h-40).style('fill','transparent'),r=>`Heure ${r.heure}\nAffiché ${v(r.periode)}\nNuits calmes ${v(r.calme)}\nNuits agitées ${v(r.agitee)}`);
}));
/* Kilomètre par kilomètre */
const course=()=>{const g=dash.data('sorties'),R=g.status==='ok'?g.data:[];return R.find(r=>r.id===dash.params().course)||R[R.length-1]};
dash.draw('choixcourse',el=>{const g=dash.data('sorties'),R=g.status==='ok'?g.data:[];el.replaceChildren(...[...R].reverse().map(r=>new Option(`${jr(r.date)} : ${r.km} à ${r.allure}`,r.id)));const c=course();if(c)el.value=c.id;el.onchange=()=>dash.setParams({course:el.value})});
const kmC=()=>{const c=course();return c&&ok('kilometres')?dash.data('kilometres').data.filter(k=>k.id===c.id):[]};
dash.draw('kphrase',el=>{const c=course(),K=kmC().filter(k=>k.metres>=900);if(!c||K.length<3){el.textContent='Pas de détail pour cette course.';return}const d=K[K.length-1],m=d3.mean(K.slice(0,-1),k=>k.allure),e=Math.round((m-d.allure)*60);
  el.textContent=`${c.sous150} du temps sous 150 bpm. ${e>=10?`Tu finis plus vite : dernier kilomètre complet en ${al(d.allure)}, soit ${e} secondes de moins que la moyenne des autres.`:e<=-10?`Tu ralentis à la fin : dernier kilomètre complet en ${al(d.allure)}, soit ${-e} secondes de plus que la moyenne des autres.`:'Allure régulière jusqu’au bout.'}`});
dash.draw('kms',el=>cadre(el,['kilometres','sorties'],230,'Cœur moyen et temps pour chaque kilomètre de la course choisie',(s,w,on)=>{
  const K=kmC(),h=230,g=36;if(!K.length){s.append('text').attr('x',w/2).attr('y',h/2).attr('text-anchor','middle').text('Pas de détail pour cette course');return}
  const x=d3.scaleBand(K.map(k=>k.km),[g,w]).padding(.16),y=d3.scaleLinear([Math.min(110,d3.min(K,k=>k.fc)-5),Math.max(180,d3.max(K,k=>k.fc))],[h-24,24]),B=x.bandwidth(),q=Math.ceil(K.length/(w<560?10:24));
  for(const t of [120,150,180]){s.append('line').attr('x1',g).attr('x2',w).attr('y1',y(t)).attr('y2',y(t)).style('stroke','var(--cds-chart-grid)');s.append('text').attr('x',g-6).attr('y',y(t)+4).attr('text-anchor','end').text(t)}
  on(s.append('g').selectAll('rect').data(K).join('rect').attr('x',k=>x(k.km)).attr('width',B).attr('y',k=>y(k.fc)).attr('height',k=>h-24-y(k.fc)).style('fill',k=>k.fc<=150?'var(--color-ok)':k.fc<=160?'var(--color-warn)':'var(--color-bad)'),k=>`Kilomètre ${k.km}${k.metres<900?` (${k.metres} m)`:''}\n${al(k.allure)} /km\n${k.fc} bpm`);
  K.forEach((k,i)=>{if(i%q===0)s.append('text').attr('x',x(k.km)+B/2).attr('y',h-6).attr('text-anchor','middle').text(k.km);if(B>=34)s.append('text').attr('x',x(k.km)+B/2).attr('y',y(k.fc)-6).attr('text-anchor','middle').style('fill','var(--color-fg)').text(al(k.allure))});
}));
dash.onData(()=>{const g=dash.data('sorties'),v=g.status==='ok'&&!g.data.length;document.querySelectorAll('.s [data-km]').forEach(e=>{e.hidden=v})});

/* Habitudes */
const HB=[{k:'meditation',nom:'Méditation',obj:4},{k:'etirements',nom:'Étirements',obj:3},{k:'renfo',nom:'Renforcement',obj:2},{k:'minuit',nom:'Coucher avant minuit',obj:6}];let hs=0;
const habT=()=>{const g=dash.data('habitudes'),R=g.status==='ok'?g.data:[];return [...HB.map(h=>{const r=R.find(x=>x.id===h.k)||{};return {...h,obj:r.obj||h.obj,masque:r.masque===true}}),...R.filter(r=>r.perso===true).map(r=>({k:'h_'+r.id,doc:r.id,nom:String(r.nom||''),obj:r.obj||3,perso:true}))]},habA=()=>habT().filter(h=>!h.masque);
let nuitsM=null,nuitsR=null;const coucherDe=d=>{const J=dash.data('jours').data;if(nuitsR!==J){nuitsR=J;nuitsM=new Map(J.filter(j=>j.coucher!=null).map(j=>[j.date,j.coucher]))}return nuitsM.get(dec(d,1))};
const respD=()=>{const g=dash.data('respirations');return new Set((g.status==='ok'?g.data:[]).map(r=>r.date))};
const etat=(h,d)=>{if(h.k==='minuit'){const c=coucherDe(d);if(c!=null)return {fait:c<24,mesure:true}}if(h.k==='meditation'&&respD().has(d))return {fait:true,mesure:true};return {fait:ligneBase(d)[h.k]===true,mesure:false}};
const lundi=n=>{const J=auj();return dec(J,-((JD(J).getUTCDay()+6)%7)+7*n)},nbS=(h,l)=>d3.range(7).filter(i=>etat(h,dec(l,i)).fait).length;
const serieH=h=>{let n=0,l=lundi(0);if(nbS(h,l)>=h.obj)n++;for(let i=1;i<200&&nbS(h,lundi(-i))>=h.obj;i++)n++;return n};
dash.draw('hsem',el=>{const l=lundi(hs);el.textContent=hs===0?'Cette semaine':`Semaine du ${dl(l,true)} au ${dl(dec(l,6))}`});
dash.draw('hjours',el=>{const l=lundi(hs),J=auj();d3.select(el).selectAll('tr').data([0]).join('tr').selectAll('th').data(['',...d3.range(7).map(i=>dec(l,i))]).join('th').attr('class',d=>d===J?'auj':null).text(d=>d===''?'Habitude':'LMMJVSD'[(JD(d).getUTCDay()+6)%7]+' '+(+d.slice(8)))});
dash.draw('hgrille',el=>{if(!ok('jours')){el.replaceChildren();return}const l=lundi(hs),J=auj(),D=d3.range(7).map(i=>dec(l,i));
  const T=d3.select(el).selectAll('tr').data(habA(),h=>h.k).join(e=>{const t=e.append('tr');const n=t.append('td').attr('class','n');n.append('span');n.append('small');for(let i=0;i<7;i++)t.append('td').attr('class','c').append('button').attr('type','button').text('✓');return t}).order();
  T.select('.n span').text(h=>h.nom);
  T.each(function(h){const n=nbS(h,l),s=hs===0?serieH(h):0;d3.select(this).select('.n small').classed('ok',n>=h.obj).text(`${n}/${h.obj}${s>1?` · ${s} sem.`:''}`);
    d3.select(this).selectAll('.c button').data(D).each(function(d){const e=etat(h,d);d3.select(this).attr('aria-pressed',String(e.fait)).attr('class',e.mesure?(e.fait?'mes':'mes non'):null).attr('aria-label',`${h.nom}, ${JS[JD(d).getUTCDay()]} ${jr(d)}${e.mesure?', mesuré par la montre':''}`).property('disabled',d>J||e.mesure)
      .on('click',async()=>{const v=!etat(h,d).fait,p=ecrisJ(d,{[h.k]:v});dash.draw('hgrille');let bon=true;try{await p}catch{bon=false}document.querySelectorAll('#h-rate').forEach(x=>{x.hidden=bon});dash.draw('hgrille')})})})});
document.querySelectorAll('.s [data-hs]').forEach(b=>b.addEventListener('click',()=>{hs=Math.min(0,hs+ +b.dataset.hs);['hsem','hjours','hgrille'].forEach(n=>dash.draw(n));document.querySelectorAll('.s [data-hs="1"]').forEach(x=>{x.disabled=hs===0})}));
document.querySelectorAll('.s [data-hs="1"]').forEach(x=>{x.disabled=true});
const ecrisH=async(id,r)=>{let bon=true;try{await (await perso('habitudes',id)).set(r)}catch{bon=false}document.querySelectorAll('#h-rate').forEach(x=>{x.hidden=bon});return bon};
dash.draw('hliste',el=>{const L=d3.select(el).selectAll('div').data(habT(),h=>h.k).join(e=>{const d=e.append('div').attr('class','hl');d.append('span');d.append('select').attr('class','dash-select');d.append('button').attr('type','button').attr('class','bt b2');return d}).order();
  L.select('span').text(h=>h.nom+(h.masque?' (retirée)':''));
  L.select('select').attr('aria-label',h=>'Objectif : '+h.nom).each(function(h){if(!this.options.length)this.replaceChildren(...d3.range(1,8).map(n=>new Option(n===7?'Tous les jours':`${n} fois par semaine`,n)));this.value=h.obj}).on('change',(e,h)=>ecrisH(h.doc||h.k,h.perso?{perso:true,nom:h.nom,obj:+e.target.value}:{obj:+e.target.value,masque:h.masque}));
  L.select('button').text(h=>h.masque?'Remettre':'Retirer').on('click',async(e,h)=>{if(!h.perso){ecrisH(h.k,{obj:h.obj,masque:!h.masque});return}let bon=true;try{await (await perso('habitudes',h.doc)).delete()}catch{bon=false}document.querySelectorAll('#h-rate').forEach(x=>{x.hidden=bon})})});
document.querySelectorAll('#h-plus').forEach(b=>b.addEventListener('click',async()=>{const n=q('#h-nom'),v=n?.value.trim();if(!v)return;b.disabled=true;if(await ecrisH('p'+Date.now().toString(36),{perso:true,nom:v,obj:+(q('#h-obj')?.value||3)}))n.value='';b.disabled=false}));
dash.draw('bhab',el=>{const o=bo();if(!o||!ok('jours')){el.replaceChildren();return}const J=auj(),z0=o.vue==='mois'?dec(dec(o.du.slice(0,8)+'28',5).slice(0,8)+'01',-1):o.au,z=z0>J?J:z0,K=carnet();
  const R=habA().map(h=>{const D=[];for(let d=o.du;d<=z;d=dec(d,1))D.push(d);if(h.k==='minuit'){const M=D.filter(d=>etat(h,d).mesure||etat(h,d).fait),f=M.filter(d=>etat(h,d).fait).length;return M.length?`${h.nom} : ${f} soir${f>1?'s':''} sur ${M.length} connus`:null}
    const p=K.filter(r=>r[h.k]===true).map(r=>r.id).sort()[0],A=p?D.filter(d=>d>=p):[];if(!A.length)return null;const f=A.filter(d=>etat(h,d).fait).length,c=Math.max(1,Math.round(h.obj*A.length/7));return o.vue==='jour'?`${h.nom} : ${f?'fait':'pas fait'}`:`${h.nom} : ${f} fois, pour un objectif de ${c}`}).filter(Boolean);
  d3.select(el).selectAll('li').data(R.length?R:['Aucune habitude cochée sur cette période.']).join('li').text(t=>t)});
dash.onData(()=>{const g=dash.data('effets');if(g.status!=='ok')return;const v=!g.data.some(r=>r.soirs!=='0');document.querySelectorAll('#effets-vide').forEach(e=>{e.hidden=!v});document.querySelectorAll('#effets-tab').forEach(e=>{e.hidden=v})});

/* Respiration */
dash.draw('rphrase',el=>{const g=dash.data('respirations');if(g.status!=='ok'){el.textContent='—';return}const V=g.data.filter(r=>r.avant!=null&&r.apres!=null),n=g.data.length;
  el.textContent=!n?'Aucune séance enregistrée par ta montre pour l’instant.':V.length<5?`${pl(n,'séance')} enregistrée${n>1?'s':''} par ta montre. Il en faut 5 pour calculer une moyenne qui veut dire quelque chose.`:`Sur ${V.length} séances, ton stress passe en moyenne de ${nb(d3.mean(V,r=>r.avant))} avant à ${nb(d3.mean(V,r=>r.apres))} après.`});
dash.draw('resp',el=>{const g=dash.data('respirations'),R=(g.status==='ok'?[...g.data]:[]).reverse().slice(0,8);d3.select(el).selectAll('tr').data(R,r=>r.id).join('tr').attr('data-key',r=>r.id).selectAll('td').data(r=>[`${jr(r.id.slice(0,10))} ${r.id.slice(0,4)}, ${+r.id.slice(11,13)} h ${r.id.slice(14,16)}`,`${nb(r.minutes)} min`,r.avant==null?'—':nb(r.avant),r.apres==null?'—':nb(r.apres)]).join('td').text(t=>t)});
dash.onData(()=>{const g=dash.data('respirations');document.querySelectorAll('#tab-resp').forEach(e=>{e.hidden=!(g.status==='ok'&&g.data.length)})});

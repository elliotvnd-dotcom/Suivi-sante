/* Moins d'informations à la fois : le Journal et le Coach se lisent par parties, comme le Bilan. Le style d'origine garde tout sur une page. */
const VUES={intime:'page',programme:'semaine'},DEPART={...VUES},TZONE={blocs:'semaine',carnet:'semaine'};
function vues(){const on=essentiel();document.querySelector('#programme>.t-zone').dataset.v=TZONE[document.documentElement.dataset.style]||'programme';
  for(const t in VUES){document.querySelectorAll(`#${t} [data-v]`).forEach(e=>e.classList.toggle('hors',on&&!e.dataset.v.split(' ').includes(VUES[t])));document.querySelectorAll(`[data-vers=${t}]`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.eV===VUES[t]))}
  if(on)iq('#e-g-objectif').open=true}
function remiseV(t){if(DEPART[t]){VUES[t]=t==='programme'&&!monBut().valide?'objectif':DEPART[t];vues()}}
let premV=true;dash.onData(()=>{if(premV&&ok('plan')){premV=false;remiseV('programme')}});
/* Affiche la partie qui contient un bloc */
function vaVue(e){if(!essentiel())return;const x=e.closest('[data-v]'),t=x&&x.closest('#programme')?'programme':'intime';if(!x||x.dataset.v.split(' ').includes(VUES[t]))return;VUES[t]=x.dataset.v.split(' ')[0];vues();dash.redessine()}
document.querySelectorAll('[data-vers]').forEach(b=>b.addEventListener('click',()=>{VUES[b.dataset.vers]=b.dataset.eV;vues();dash.redessine()}));
/* Renforcement : mercredi et vendredi, jusqu'à onze jours avant la course. La coche est la même que celle des habitudes. */
const finR=()=>plus(lundiD(choix()?.date||'2027-04-18'),-5);
function renfoS(S){const l=S[0].debut,n=S[0].sem;if(S.some(p=>p.type==='Course'))return [];return joursR(S).map((j,i)=>({id:'renfo-'+l+'-'+i,type:'Renfo',i,debut:l,sem:n,date:plus(l,j),quand:jourM(plus(l,j)),titre:'Renforcement',km:0})).filter(r=>r.date<=finR())}
const faitR=l=>d3.range(7).map(i=>plus(l,i)).filter(d=>ligneBase(d).renfo===true);
/* Une séance faite avant vendredi compte pour mercredi, sauf si celle de mercredi est déjà prise */
const placeR=l=>{const S=[null,null];for(const d of faitR(l)){const i=ecartJ(d,l)<=3?0:1;S[S[i]?1-i:i]??=d}return S};
async function cocheR(p,fait){const D=faitR(p.debut),S=placeR(p.debut),J=auj();let bon=true;try{if(!fait){if(S[p.i])await ecrisJ(S[p.i],{renfo:false})}else{const d=p.date<=J&&!D.includes(p.date)?p.date:J;await ecrisJ(d,{renfo:true})}}catch{bon=false}document.querySelectorAll('.s [data-erreur]').forEach(e=>{e.hidden=bon});dash.draw('seances')}
/* À quoi sert chaque séance, en une phrase */
const butS=p=>p.type==='Renfo'?'Rend tes jambes plus solides, surtout pour les descentes.':p.pour&&p.type!=='Course'?'Pour : '+p.pour:p.type==='Course'?'Le jour que tu prépares.':p.type==='Repos'?'Laisse ton corps récupérer.':p.type==='Côtes'?'Muscle tes jambes pour les montées et les descentes.':p.type==='Allure soutenue'?'T’apprend à courir plus vite sans t’essouffler.':p.type==='Sortie longue'?(p.bloc?'T’apprend à tenir ton effort de course déjà fatigué.':'Habitue ton corps à durer, sans te vider.'):/accélérations/.test(p.detail||'')?'Construit ton endurance et garde tes jambes vives.':'Construit ton endurance en te laissant récupérer.';
const dureeS=m=>{const x=Math.round(m/5)*5;return x<60?x+'\u00a0min':Math.floor(x/60)+'\u00a0h'+(x%60?'\u00a0'+String(x%60).padStart(2,'0'):'')};
/* Une séance : l'essentiel visible, sa consigne s'ouvre en touchant la ligne. Seul le rond coche. */
const pleinS=new Set();
function seaCourt(L,F){const MM=mesurees(),al=baseF(principale().debut).al;L.each(function(p){const R=p.type==='Renfo',l=d3.select(this).classed('court',true).classed('jour-c',p.type==='Course').classed('renfo',R),t=l.select('span'),o=pleinS.has(p.id),S=R?placeR(p.debut):null,fait=R?!!S[p.i]:F.has(p.id),c=!R&&fait&&MM.get(p.id),q=(p.quand||jourC(p.date).split(' ')[0]).replace(/^(\S+?)(,?)( .*)?$/,(m,a,v,r)=>`${a} ${+p.date.slice(8)}${r?', '+r.trim():''}`);
  if(t.select('em').empty()){t.insert('em','small');t.insert('i','small').attr('class','faits');t.insert('i','small').attr('class','pq')}if(l.select('.voir').empty()){l.append('button').attr('type','button').attr('class','voir');l.append('div').attr('class','rx')}
  l.select('input').property('checked',fait).property('disabled',R&&!fait&&p.date>auj()&&(faitR(p.debut).includes(auj())||p.i===1&&!S[0])).attr('aria-label',`${q}, ${p.titre}`).on('change',ev=>R?cocheR(p,ev.target.checked):coche(p.id,ev.target.checked));
  t.select('b').text(q);t.select('em').text(R?'Renforcement':p.type==='Course'?p.titre:p.type==='Repos'?'Repos':c?`Fait : ${al2(c.allure)}${c.fc==null?'':', '+nb(c.fc)+'\u00a0bpm'}`:allure(p)+(p.bpm?', '+p.bpm.replace(/ bpm/,'\u00a0bpm'):''));
  const X=R?['25 à 30\u00a0min',`${RENFO[monBut().materiel].length} exercices`]:p.type==='Repos'||!p.km?[]:c?[dureeS(c.minutes),`Effort ${effortF(c)}/10`,`Charge ${nb(chargeF(c))}`]:[`≈ ${dureeS(minF(p,al))}`,`Effort ${p.r??cibleF(p)}/10`,`Charge ${nb(prevuF(p,al))}`,...(p.dplus?[nb(p.dplus)+'\u00a0m de montée']:[])];
  t.select('.faits').selectAll('u').data(X).join('u').text(x=>x);t.select('.pq').text(R&&p.i?'':(p.prevu?`Déplacée, prévue ${jourM(p.prevu).toLowerCase()}. `:'')+(p.retour?p.retour+'. ':'')+butS(p));t.select('small').attr('data-pour',null).property('hidden',!o||R).text(p.detail||'');
  const x=l.select('.rx').property('hidden',!o||!R&&!bougeD(p)).node();x.replaceChildren();if(o&&!R&&bougeD(p)){const b=elt('button','lien','Déplacer cette séance');b.type='button';b.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();ouvreD(p.id)});x.append(b)}if(o&&R){const u=elt('ul','');u.append(...RENFO[monBut().materiel].map(e=>elt('li','',e.replace(/ ([:×])/g,'\u00a0$1'))));const b=elt('button','lien','Ajouter à ma charge');b.type='button';b.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();const d=S[p.i]||(p.date<=auj()?p.date:auj());iq('#f-type').value='Renforcement';iq('#f-date').value=d;iq('#f-min').value=30;deplie('#f-ok').scrollIntoView({block:'center'});dash.redessine()});
    x.append(u,elt('p','',(p.sem<=2?'Ces deux premières semaines : 2 séries au lieu de 3, sans sauts. ':'')+(p.i?'Allège les jambes si elles sont lourdes. ':'')+'Garde 2 répétitions en réserve. Une douleur vive : arrête l’exercice.'),b)}
  l.select('.k').text(R?'':p.km?(c?nb(c.km,1):kmP(p.km))+'\u00a0km':'');const bascule=()=>{o?pleinS.delete(p.id):pleinS.add(p.id);dash.draw('seances')};
  l.select('.voir').attr('aria-expanded',o).attr('aria-label',`Consigne : ${q}`).on('click',null);l.on('click',ev=>{if(ev.target.tagName==='INPUT')return;ev.preventDefault();if(!ev.target.closest('.rx'))bascule()})})}
const al2=a=>al(a)+'\u00a0/km';
/* Le message du coach, seulement quand il y a quelque chose à changer */
const alerteC=()=>{if(!ok('courses')||!toutesC().length)return null;const X=etatF(),n=X.F.length,t=X.F.filter(x=>x.trop).length;return X.tropF?['Tes jours faciles sont trop durs',`${t} sur ${n} en 6 semaines. Ralentis franchement, marche si besoin : aller trop vite ces jours-là fatigue sans faire progresser.`]:X.contrH?['Prends un jour de repos de plus','Tu dépasses de loin ce que tu as déjà encaissé sans souci. Reprends ensuite par une sortie courte et facile.']:X.prevu&&X.S.charge>X.prevu*1.25?['N’ajoute rien cette semaine','Tu es nettement au-dessus de la charge prévue.']:null};
dash.onData(()=>{iq('#e-alerte').hidden=!alerteC();iq('#e-charge').hidden=!(ok('courses','plan')&&toutesC().length&&etatF().prevu)});
dash.draw('ealerte',el=>{const a=alerteC();el.replaceChildren();if(a)el.append(elt('b','',a[0]),elt('p','',a[1]))});
/* La charge de la semaine, à côté des séances qui la font */
dash.draw('echarge',el=>{el.replaceChildren();if(!ok('courses','plan')||!toutesC().length)return;const X=etatF(),q=X.S.charge/X.prevu,h=X.six?X.prevu/X.six:null,t=elt('div','tete'),g=elt('span','jauge'),i=elt('i','');if(!X.prevu)return;t.append(elt('h2','','Charge de la semaine'),elt('span','mu',`${nb(X.S.charge)} sur ${nb(X.prevu)}`));i.style.width=Math.min(100,100*q)+'%';g.append(i);
  el.append(t,g,elt('p','',q>1.25?'Tu es au-dessus du prévu : n’ajoute rien.':h==null?'Elle monte à chaque séance.':h<.9?`Semaine plus légère que ton habitude (${nb(X.six)}).`:h>1.1?`Semaine plus chargée que ton habitude (${nb(X.six)}) : dors bien.`:`Semaine dans ton habitude (${nb(X.six)}).`))});
/* Bilan : le choix semaine, jour ou période reste rangé tant qu'on lit un mois */
iq('#e-per').addEventListener('click',()=>{const o=iq('#choix-periode').classList.toggle('per');iq('#e-per').setAttribute('aria-expanded',o)});
dash.onData(()=>{const m=(bo()?.vue||'mois')==='mois',c=iq('#choix-periode');c.classList.toggle('mois',m);if(!m){c.classList.remove('per');iq('#e-per').setAttribute('aria-expanded',false)}});
vues();

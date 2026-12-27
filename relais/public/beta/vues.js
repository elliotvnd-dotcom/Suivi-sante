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
/* Une séance tient en deux lignes, sa consigne s'ouvre à la demande */
const pleinS=new Set();
function seaCourt(L,F){const MM=mesurees();L.each(function(p){const l=d3.select(this).classed('court',true).classed('jour-c',p.type==='Course'),t=l.select('span'),o=pleinS.has(p.id),c=F.has(p.id)&&MM.get(p.id),q=p.quand||jourC(p.date);
  if(t.select('em').empty())t.insert('em','small');if(l.select('.voir').empty())l.append('button').attr('type','button').attr('class','voir');
  l.select('input').property('checked',F.has(p.id)).attr('aria-label',`${q}, ${p.titre}`);t.select('b').text(q);t.select('em').text(p.type==='Course'?p.titre:p.type==='Repos'?'Repos':c?`${nb(c.km,1)} km, ${al(c.allure)} /km${c.fc==null?'':', '+nb(c.fc)+' bpm'}`:allure(p)+(p.bpm?', '+p.bpm.replace(/ bpm/,'\u00a0bpm'):''));
  t.select('small').attr('data-pour',p.pour&&p.type!=='Course'?'Pour : '+p.pour:null).property('hidden',!o).text(`${jourC(p.date)}${p.dplus?`, ${nb(p.dplus)} m de montée`:''}${p.type==='Repos'?'':`, effort visé ${p.r??cibleF(p)} sur 10`}. ${p.detail}`);
  l.select('.k').text(p.km?kmP(p.km)+'\u00a0km':'');l.select('.voir').attr('aria-expanded',o).attr('aria-label',`Consigne : ${q}`).on('click',ev=>{ev.preventDefault();o?pleinS.delete(p.id):pleinS.add(p.id);dash.draw('seances')})})}
/* Le message du coach, seulement quand il y a quelque chose à changer */
const alerteC=()=>{if(!ok('courses')||!toutesC().length)return '';const X=etatF();return X.tropF?'Tes jours faciles sont trop durs':X.contrH?'Prends un jour de repos de plus':X.prevu&&X.S.charge>X.prevu*1.25?'N’ajoute rien cette semaine':''};
dash.onData(()=>{iq('#e-alerte').hidden=!alerteC()});
dash.draw('ealerte',el=>{const a=elt('span','');a.append(elt('small','','À corriger'),elt('b','',alerteC()));el.replaceChildren(a,elt('strong','','›'))});
iq('#e-alerte').addEventListener('click',()=>{deplie('#p-charge');scrollTo(0,0)});
/* Bilan : le choix semaine, jour ou période reste rangé tant qu'on lit un mois */
iq('#e-per').addEventListener('click',()=>{const o=iq('#choix-periode').classList.toggle('per');iq('#e-per').setAttribute('aria-expanded',o)});
dash.onData(()=>{const m=(bo()?.vue||'mois')==='mois',c=iq('#choix-periode');c.classList.toggle('mois',m);if(!m){c.classList.remove('per');iq('#e-per').setAttribute('aria-expanded',false)}});
vues();

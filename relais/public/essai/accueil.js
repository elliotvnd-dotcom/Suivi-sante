/* Accueil : l'essentiel du jour, chaque carte ouvre la page concernée */
const aligne=(cl,L)=>{const g=elt('span',cl);for(const [t,v] of L){const d=elt('span','');d.append(elt('b','',v),elt('small','',t));g.append(d)}return g},entete=(t,b)=>{const e=elt('span','');e.append(elt('small','',t),elt('b','',b));return e},versJ=c=>{ouvre('intime',true);const e=iq(c);if(e)vaVue(e);if(e)scrollTo(0,Math.max(0,e.getBoundingClientRect().top+scrollY-16))};
/* Dernière nuit connue : le jugement ne porte que sur la nuit qui vient de finir */
const nuitA=()=>{const J=auj();return ok('jours')?dash.data('jours').data.filter(j=>j.heures!=null&&j.date<=J).at(-1):null};
function avisNuit(j){const f=j.heures<6||j.stress_nuit>=35||(j.batterie!=null&&j.batterie<40),b=j.heures>=7&&!(j.stress_nuit>=35)&&(j.batterie==null||j.batterie>=60);return f?'Récupération faible : reste facile aujourd’hui':b?'Bonne récupération':'Récupération moyenne : écoute tes sensations'}
dash.draw('anuit',el=>{const j=nuitA();el.replaceChildren();if(!j)return;const frais=j.date===auj();
  if(essentiel()){const h=hm(j.heures);el.append(entete(frais?'Ta nuit':'Nuit de '+jourC(j.date).toLowerCase(),frais?`${h}, ${avisNuit(j).split(' : ')[0].toLowerCase()}`:h+(j.score==null?'':`, score ${nb(j.score)}`)),elt('strong','','›'));return}
  el.append(entete(frais?'Ta nuit':'Dernière nuit connue',frais?avisNuit(j):jourC(j.date)),aligne('q4',[['Sommeil',Math.floor(Math.round(j.heures*60)/60)+'h'+String(Math.round(j.heures*60)%60).padStart(2,'0')],...(appleS()?[]:[['Score',j.score==null?'—':nb(j.score)],['Body Battery',j.batterie==null?'—':nb(j.batterie)]]),['Cœur repos',j.fc_repos==null?'—':nb(j.fc_repos)]]))});
iq('#a-nuit').addEventListener('click',()=>{const j=nuitA();if(j)voirJour(j.date)});
dash.draw('ahab',el=>{const L=habA(),J=auj(),n=L.filter(h=>etat(h,J).fait).length;const a=entete('Habitudes',L.length?`${n} sur ${L.length}`:'Aucune'),g=elt('span','jauge'),i=elt('i','');i.style.width=(L.length?100*n/L.length:0)+'%';g.append(i);a.append(g);el.replaceChildren(a)});
iq('#a-hab').addEventListener('click',()=>versJ('#habitudes'));
dash.draw('ajour',el=>{const p=coffreFerme?null:pages().find(x=>x.id===auj());el.replaceChildren(entete('Journal',coffreFerme?'Verrouillé':p?(p.note?NOTES[p.note]:'Page écrite'):'Noter ma journée'))});
iq('#a-jour').addEventListener('click',()=>versJ(coffreFerme?'#i-verrou':'#i-carte'));
/* Semaine du programme */
const semA=()=>{if(!ok('plan'))return null;const J=auj(),P=dash.data('plan').data,S=P.filter(p=>J>=p.debut&&J<plus(p.debut,7));return S.length?S:P[0].debut>J?{avant:P[0].debut}:null};
dash.draw('asem',el=>{const S=semA();el.replaceChildren();if(!S)return;if(S.avant){el.append(entete('Programme '+nomC(),'Départ '+jourC(S.avant).toLowerCase()));return}
  const F=faites(),R=S.filter(p=>p.type!=='Repos'&&!p.facultatif),d=S[0].debut,km=toutesC().filter(c=>c.date>=d&&c.date<plus(d,7)).reduce((a,c)=>a+c.km,0),N=ok('jours')?dash.data('jours').data.filter(j=>j.date>=d&&j.date<plus(d,7)&&j.heures!=null):[],n=R.filter(p=>reelle(p,F,toutesC())).length;
  const g=elt('span','jauge'),i=elt('i','');i.style.width=Math.min(100,100*n/Math.max(1,R.length))+'%';g.append(i);el.append(entete('Cette semaine',`Semaine ${S[0].sem} du programme`),g,aligne('q3',[['Séances',`${n} / ${R.length}`],['Km courus',`${nb(km)} / ${nb(R.reduce((a,p)=>a+p.km,0))}`],['Sommeil moyen',N.length?hm(moyC(N,j=>j.heures)):'—']]))});
iq('#a-sem').addEventListener('click',()=>ouvre('programme',true));
iq('#p-fait').addEventListener('click',()=>{const p=proch();if(p)coche(p.id,true)});
dash.onData(()=>{iq('#a-nuit').hidden=!nuitA();iq('#a-sem').hidden=!semA();const p=ok('plan')&&proch();iq('#p-fait').hidden=!(p&&p.date===auj()&&p.type!=='Repos');if(onglet==='semaine')iq('#titre').textContent=TITRES.semaine});

/* Temps de référence du NTMF 42 km. Source : classements ITRA 2024 à 2026, arrivants seulement. Statistiques globales, sans aucun nom. */
const REF={an:['2024','2025','2026'],n:4869,
  temps:[['Arrivants','1540','1638','1691'],['Moyenne','5:11:13','5:14:06','5:09:02'],['Médiane','5:11:21','5:11:56','5:07:54'],['Hommes, moyenne','5:05:00','5:08:20','5:03:32'],['Femmes, moyenne','5:37:10','5:38:25','5:31:16'],['Vainqueur','3:02:17','3:08:01','3:00:00'],['Dernier','7:45:37','8:02:48','7:38:30']],
  pct:[[5,'3:57:17','3:56:59','3:59:02','3:55:17'],[10,'4:12:29','4:10:14','4:15:12','4:11:54'],[20,'4:32:12','4:32:09','4:35:46','4:30:29'],[30,'4:45:41','4:46:29','4:48:22','4:43:17'],[40,'4:58:10','4:58:28','5:00:29','4:55:57'],[50,'5:10:29','5:11:21','5:11:56','5:07:54'],[60,'5:21:36','5:21:00','5:24:58','5:18:34'],[70,'5:33:35','5:31:29','5:36:06','5:32:45'],[80,'5:49:05','5:48:59','5:51:26','5:47:10'],[90,'6:11:39','6:12:24','6:16:17','6:05:42'],[95,'6:32:06','6:31:29','6:35:48','6:27:01']],
  part:[[210,1],[240,6],[270,18.6],[300,41.4],[330,66.9],[360,86.2],[390,94.4],[420,98.5]]};
const minR=t=>t.split(':').reduce((a,x,i)=>a+x/60**i*60,0),hmin=m=>{const x=Math.round(m);return Math.floor(x/60)+'\u00a0h\u00a0'+String(x%60).padStart(2,'0')};
/* Part des arrivants des 3 éditions plus rapides qu'un temps, en lisant entre les points connus des deux tableaux */
const PTS=[[minR('3:00:00'),0],...REF.pct.map(p=>[minR(p[1]),p[0]]),...REF.part,[minR('8:02:48'),100]].sort((a,b)=>a[0]-b[0]);
const devant=m=>{if(m<=PTS[0][0])return 0;for(let i=1;i<PTS.length;i++)if(m<=PTS[i][0]){const [a,b]=[PTS[i-1],PTS[i]];return a[1]+(b[1]-a[1])*(m-a[0])/(b[0]-a[0])}return 100};
dash.draw('r-temps',el=>el.replaceChildren(...REF.temps.map(l=>{const r=elt('tr','');l.forEach((x,i)=>r.append(elt('td','',i&&l[0]==='Arrivants'?nb(x):x)));return r})));
dash.draw('r-pct',el=>{const B=butDe(monBut());let ici=-1;if(B?.min)ici=REF.pct.findIndex(p=>B.min<=minR(p[1]));el.replaceChildren(...REF.pct.map((l,i)=>{const r=elt('tr',i===ici?'ici':'');l.forEach((x,k)=>r.append(elt('td','',k?x:x+' %')));return r}))});
dash.draw('r-part',el=>{const B=butDe(monBut());el.replaceChildren();for(const [m,p] of REF.part){const b=elt('span','rb'),i=elt('i','');i.style.width=p+'%';b.append(i);el.append(elt('span','',hmin(m)),b,elt('span','',nb(p,1)+' %'))}});
dash.draw('r-but',el=>{const b=monBut(),B=butDe(b);el.replaceChildren();if(!B?.min){el.append(elt('p','mu','Entre un temps ci-dessus pour voir l’allure et ta place parmi les arrivants.'));return}
  const g=elt('div','cg deux'),d=100-devant(B.min);for(const [t,v] of [['Allure moyenne',al(B.min/distB(b))+' /km'],['Coureurs devancés','environ '+nb(d)+' %']]){const x=elt('div','');x.append(elt('small','',t),elt('b','',v));g.append(x)}el.append(g)});

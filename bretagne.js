/* Courses 2027 de Bretagne : Côtes-d’Armor, Finistère et Morbihan. Relevé le 28 décembre 2026 auprès des pages d’inscription et de quatre calendriers publics (running.life, RunRun, Finishers, u-Trail). Même format que catalogue.js.
   Date confirmée : lue sur la page d’inscription 2027. Date annoncée : donnée par un calendrier. Date estimée : même week-end que l’édition 2026. */
const BRETAGNE=`
2027-01-02|c|Les Foulées de Plaintel|Plaintel|22|U|6.6,9.9||k:les-foulees-de-plaintel-2027/running-course-a-pied/1791529197608-1
2027-01-03|a|La Résilience Run - Plouzané|Plouzané|29|R|11||v:la-resilience-run-plouzane
2027-01-05|e|La Galoupadenn des Timouns|Guingamp|22|T|8:120,12||r:la-galoupadenn-des-timouns-2027
2027-01-09|a|Entre Chien et Loup|Le Cloître-Saint-Thégonnec|29|T|9:200@9,15:340|9 €|v:entre-chien-et-loup
2027-01-09|a|La Folle Nétéi|Hillion|22|T|9:120,15||r:la-folle-netei
2027-01-09|c|Noz Trail du Nouvel An - Cléguer|Cléguer|56|T|11||k:noz-trail-du-nouvel-an-2027/running-course-a-pied/1776796331243-4
2027-01-09|c|Rurban Noz Trail de Daoulas|Daoulas|29|U|5,10||k:3eme-rurban-noz-trail-de-daoulas-2027/running-course-a-pied/1475354249825-14
2027-01-10|c|Trail de Merdrignac|Merdrignac|22|T|8.5||k:trail-de-merdrignac--2027/running-course-a-pied/1794869128142-1
2027-01-16|a|ITX - In'Trail Xperience|Quimper|29|T|8||r:itx-in-trail-xperience-2027
2027-01-16|c|La Pote'Trail - Lamballe|Lamballe-Armor|22|T|7:80,14,24||k:la-potetrail-2027/running-course-a-pied/1572987998880-7
2027-01-16|c|Snow Trail by UTMA|Commana|29|T|5:150,10:320,26:650||k:snow-trail-by-utma-2027/running-course-a-pied/1748916984787-3
2027-01-17|a|Les Foulées de la Baie de Guissény|Guissény|29|R|10||v:les-foulees-de-la-baie-de-guisseny
2027-01-17|c|Trail de la Pierre Fendue|Le Sourn|56|T|12,23:700||k:trail-de-la-pierre-fendue-2027/running-course-a-pied/1474596215398-11
2027-01-23|c|Allirun&Saveurs|Allineuc|22|T|6:100,12||k:allirun--saveurs-2027/running-course-a-pied/1761263015190-2
2027-01-23|c|Trail Nocturne de Graces|Grâces|22|T|10@5|5 €|k:trail-nocturne-de-graces-2027/running-course-a-pied/1756078590644-4
2027-01-24|c|Foulées de Saint-Divy|Saint-Divy|29|R|10||k:foulees-de-saint-divy-2027/running-course-a-pied/1498032670269-17
2027-01-24|c|Les Foulées Douarnenistes|Douarnenez|29|R|10.2||k:les-foulees-douarnenistes-2027/running-course-a-pied/1472928746592-11
2027-01-24|a|Tro Pleskob|Plescop|56|T|10||v:tro-pleskob
2027-01-29|c|Au Clair De Plum|Plumaudan|22|T|6@9,10@11,15@13|9 à 13 €|k:au-clair-de-plum-2027/running-course-a-pied-marche-nordique/1480312185305-17
2027-01-31|c|Trail de Guip'|Guipavas|29|T|12:270,31,39||k:trail-de-guip-2027/running-course-a-pied/1628977837201-7
2027-01-31|c|Trail de l'Ankou|Ploumilliau|22|T|7.5:100,14:300||k:trail-de-lankou-2027/running-course-a-pied/1795639835155-1
2027-01-31|c|Trail des Pirates|Lanester|56|T|9:180@10,17:440@14|10 à 14 €|k:trail-des-pirates-challenge-bro-an-oriant-2027/running-course-a-pied/1637397469806-12
2027-02-06|c|Trail Glazig|Plourhan|22|T|5:90,9:120,12:120,19:300,30:500,56:1050||k:trail-glazig-2027/running-course-a-pied/1352933103191-17
2027-02-07|c|Foulées Landernéennes - Challenge de l'Elorn|Landerneau|29|R|5:40@12,10:80|12 €|k:foulees-landerneennes-challenge-de-lelorn-2027/running-course-a-pied/1577693427059-8
2027-02-07|c|La Course au Large|Fouesnant|29|T|13:40||k:la-course-au-large-2027/course-a-pied-running/1497390259945-11
2027-02-07|c|Les Foulées Freinétiques|Brest|29|T|5:35@6.8,10:90@12|6,80 à 12 €|k:les-foulees-freinetiques-2-2027/running-course-a-pied/1774985245741-2
2027-02-07|c|Trail de Trévarez|Châteauneuf-du-Faou|29|T|5,6@5.8,10,15:325,16:400@10,31:800@18.2|5,80 à 18,20 €|k:19eme-trail-de-trevarez-2027/running-course-a-pied/1511225561595-9
2027-02-07|c|Trail de la Ria et de l’Océan|Plouhinec|56|T|8.5:43@9,13,23|9 €|v:trail-de-la-ria-et-de-locean
2027-02-07|c|Trail les Nathurialaises|Saint-Thuriau|56|T|10@11,16@13,26|11 à 13 €|k:trail-les-nathurialaises-2027/running-course-a-pied/1478020464777-22
2027-02-11|a|Les Foulées Vertes - Vannes|Vannes|56|R|||v:les-foulees-vertes-vannes
2027-02-14|c|10Kmper|Quimper|29|R|5,10||k:10kmper-2027/course-a-pied-running/jceb_1377094791298-14
2027-02-14|c|Gacolor Race|Pontivy|56|R|5@7.5|7,50 €|k:gacolor-2027/running-course-a-pied-marche-nordique/1792705989472-1
2027-02-14|a|La Morlaisienne|Morlaix|29|T|7.5,15||r:la-morlaisienne-2027
2027-02-14|c|Quintin-Ploufragan|Ploufragan|22|R|7.5,16||k:quintin-ploufragan-2027/running-course-a-pied/1460775591049-36
2027-02-14|c|Semi-Marathon du Pays de Lorient|Calan|56|R|10,21.1||k:10-km-et-semi-marathon-rrunning-pays-de-lorient-2027/running-course-a-pied/1776796331243-3
2027-02-14|a|Séné Color Race|Séné|56|R|5||v:sene-color-race
2027-02-14|e|Trail de Saint-Alouarn|Guengat|29|T|5:120,14:210||r:trail-de-saint-alouarn-2027
2027-02-14|c|Trail du Mont Bel-Air|Trébry|22|T|8@15.2,15@20.2,26|15,20 à 20,20 €|k:trail-du-mont-bel-air-2027/running-course-a-pied/1573480568503-9
2027-02-14|c|Trail la Foulée des Peintres|Pont-Aven|29|T|7@7,10@10|7 à 10 €|k:trail-la-foulee-des-peintres-2027/course-a-pied-running/1777880501775-2
2027-02-18|e|Les Boucles du Steir|Quimper|29|T|10||r:les-boucles-du-steir-2027
2027-02-20|c|Les Nocturnes du Pain Chaud|Lanfains|22|T|9:200@13,18:450|13 €|k:les-nocturnes-du-pain-chaud-2027/running-course-a-pied/1476755844632-11
2027-02-21|c|Courses du Lac - Bourg-Blanc|Bourg-Blanc|29|T|9.5@11,17@14.2|11 à 14,20 €|k:courses-du-lac-2027/running-course-a-pied/1667426464878-5
2027-02-21|c|La Guengataise|Guengat|29|T|8@9,10,15:300@13|9 à 13 €|k:la-guengataise-2027/running-course-a-pied/1482479888423-11
2027-02-21|a|Pondi Urban Trail|Pontivy|56|U|6,12,16||v:pondi-urban-trail
2027-02-21|c|Semi-Marathon du Finistère|Camaret-sur-Mer|29|R|3,10:54,21.1:165||v:semi-marathon-du-finistere
2027-02-21|c|Trail des Petits Sardiniers|Trédrez-Locquémeau|22|T|8,17@9|9 €|k:trail-des-petits-sardiniers-2027/course-a-pied-running/1795152505270-1
2027-02-27|e|Semi Marathon de Ploermel|Ploërmel|56|R|21.1:157||v:semi-marathon-de-ploermel|Sources en désaccord : 20 février ou 27 février.
2027-02-27|e|Trail Rostrenen|Rostrenen|22|T|9.5@17,18|17 €|v:trail-rostrenen
2027-02-28|a|Foulées - Les Champs-Géraux|Les Champs-Géraux|22|T|5:33,10,12:99||v:course-nature-du-brice
2027-02-28|c|Trail de Spézet|Spézet|29|T|5,6:100,10,15:300,24:480||k:trail-de-spezet-2027/running-course-a-pied/1764440627430-2
2027-02-28|c|Ultra Tour des Côtes d'Armor|Lannion|22|T|4,11.5,20,33,55,67,81,100||k:ultra-tour-des-cotes-darmor-2027/running-course-a-pied/1536975359188-25
2027-03-06|a|10km du Bord de Mer - Damgan|Damgan|56|R|5,10||v:10km-du-bord-de-mer-damgan
2027-03-06|e|Backyard de Keraudy|Ploumilliau|22|T|7||v:backyard-de-keraudy
2027-03-06|e|Course Open Championnats de France de Cross Country|Carhaix-Plouguer|29|T|5.7||v:course-open-championnats-de-france-de-cross-country
2027-03-06|c|Montert'Run|Montertelot|56|T|6@7,12@10|7 à 10 €|k:montertrun-2027/running-course-a-pied/1794970115959-1
2027-03-06|e|Trail Urbain de Guerlédan|Guerlédan|22|U|10||v:trail-urbain-de-guerledan
2027-03-06|c|Trail du Bro Reoz - Rieux|Rieux|56|T|9:170,15:270,21.1:400,30:600||k:trail-du-bro-reoz-56-rieux-2027/running-course-a-pied/1478424292546-10
2027-03-07|e|30 km d'Arradon|Arradon|56|T|5:50,15:195,30:380||v:les-30-km-darradon|Sources en désaccord : 28 février ou 7 mars.
2027-03-07|c|Carnac Atlantik Run|Carnac|56|R|10:45@15,21.1|15 €|v:carnac-atlantik-run
2027-03-07|c|Corrida de Saint Renan|Saint-Renan|29|R|5,10||k:corrida-de-saint-renan-2027/running-course-a-pied/1756594943754-2
2027-03-07|c|La Koala Run|Le Relecq-Kerhuon|29|T|5,10,15||k:la-koala-run-2027/running-course-a-pied/1575452440402-8
2027-03-07|c|La Run Elles|Pontivy|56|R|5,10||k:la-run-elles-2027/running-course-a-pied/1794563308291-1
2027-03-07|a|Marche et Course Solidaire QuimpEndo|Quimper|29|R|5,10||v:marche-et-course-solidaire-quimpendo
2027-03-07|c|Roz Kastellin|Châteaulin|29|T|7,11,16||k:roz-kastellin-2027/running-course-a-pied/1764051038374-2
2027-03-07|c|Run à l'Orient|Lorient|56|U|5@8,10@14.5,21.1|8 à 14,50 €|k:run-a-lorient-2027/running-course-a-pied/1398800411241-25
2027-03-07|c|Saint E Trail|Saint-Évarzec|29|T|9,17||k:saint-e-trail-2027/running-course-a-pied/1472852825424-12
2027-03-07|c|Trail de Caudan|Caudan|56|T|8@10,16@13|10 à 13 €|k:trail-de-caudan-chemins-de-traverse-et-chemins-buissonniers-2027/running-course-a-pied/1479765681679-10
2027-03-07|e|Trail du Bois Joli|Tréméreuc|22|T|16.8||v:trail-du-bois-joli|Sources en désaccord : 28 février ou 7 mars.
2027-03-07|c|Trail du Cap - Pointe du Raz|Cléden-Cap-Sizun|29|T|15:232,30:579,50:970||k:trail-du-cap-pointe-du-raz-2027/course-a-pied-running/1540877566210-11
2027-03-07|a|À Fond dans l'Ic|Lantic|22|T|5:75,12:215||v:a-fond-dans-lic
2027-03-13|c|Apollo Trail|Bohal|56|T|10:220,15:330,23:450,33:650||k:apollo-trail-2027/running-course-a-pied/1588202295637-6
2027-03-13|e|Carna'trail|Coëtmieux|22|T|6,12||v:carnatrail
2027-03-13|a|Corrida de Bréhand|Bréhand|22|R|5@8,10@12|8 à 12 €|v:corrida-de-brehand
2027-03-14|c|DZ Urban Trail|Douarnenez|29|U|10,21.1:350@13|13 €|k:dz-urban-trail-2027/running-course-a-pied/1631562700618-11
2027-03-14|c|Foulées briochines|Saint-Brieuc|22|T|10:77@11|11 €|k:foulees-briochines-2027-52eme-edition/running-course-a-pied/1735335581929-3
2027-03-14|c|La Moussterlinoise|Fouesnant|29|T|10.1:33||k:la-moussterlinoise-2027/running-course-a-pied/1700974888300-4
2027-03-14|c|Roc'han Tour|Rohan|56|T|8,14||k:rochan-tour-2027/running-course-a-pied/1746901406112-2
2027-03-14|e|Tik'elles Run|Saint-Vincent-sur-Oust|56|T|5:55,11:109||v:tikelles-run
2027-03-14|c|Trail Vilin|Lampaul-Guimiliau|29|T|10,21.1||k:trail-vilin-2027/running-course-a-pied/1754366465353-2
2027-03-14|e|Trail de Pleyber-Christ|Pleyber-Christ|29|T|8.5:175,23:670||v:trail-de-pleyber-christ
2027-03-14|c|Trail des Moulins|Plouvien|29|T|8@6,15@8,21.1@15|6 à 15 €|k:trail-des-moulins-2027/running-course-a-pied-marche-nordique/1758263891228-2
2027-03-14|e|Trail du viaduc|Trégrom|22|T|8,16||r:trail-du-viaduc-2027
2027-03-14|c|Trégunc en Baskets|Trégunc|29|R|5,10||k:tregunc-en-baskets-2027/running-course-a-pied/1764986866519-2
2027-03-14|c|Vann'Eco Tour|Vannes|56|T|10||k:vanneco-tour-2027/running-course-a-pied/1479863836617-6
2027-03-20|c|Course Nature du Valais|Saint-Brieuc|22|T|6,12.5:300||k:course-nature-du-valais-4eme-edition-2027/running-course-a-pied/1687207399659-4
2027-03-21|a|Breizh Asia - Course Loisirs et Marche Pour la Conservation|Trégomeur|22|R|5,10||v:breizh-asia-course-loisirs-et-marche-pour-la-conservation
2027-03-21|e|Foulées de Plougoumelen|Plougoumelen|56|T|9,16||v:foulees-de-plougoumelen
2027-03-21|c|Pop'In Trail|Questembert|56|T|8,17||k:popin-trail-2027/running-course-a-pied/1794204767454-1
2027-03-21|c|Semi-Marathon Locronan Quimper|Quimper|29|R|5,10:43,21.1:89||k:semi-marathon-locronan-plogonnec-quimper-2027/running-course-a-pied/1475657277689-16
2027-03-21|c|Thérèse Fait son Trail|Plouzévédé|29|T|5@5,10:150@8,20:360@11|5 à 11 €|k:therese-fait-son-trail-2027/running-course-a-pied/1762056472581-2
2027-03-21|c|Trail de Lorette - Le Quillio|Le Quillio|22|T|7:170@11,14:400@14.2,21:650|11 à 14,20 €|k:trail-de-lorette-2027/running-course-a-pied/1670899933015-5
2027-03-21|c|Trail de la Flora|Saint-Alban|22|T|9:180,13:260,25:550||k:trail-de-la-flora-2027/course-a-pied-running/1483067403115-9
2027-03-21|c|Trail des Cerises - Plouégat-Guérand|Plouégat-Guérand|29|T|18||k:trail-des-cerises-2027/running-course-a-pied/1478005046276-11
2027-03-21|c|Trail du Bois de Trémelin|Inzinzac-Lochrist|56|T|8.5:100,16.5:400||k:trail-du-bois-de-tremelin-challenge-bro-an-oriant-2027/course-a-pied-running/1478592497101-11
2027-03-21|a|Trail la Lampaulaise|Lampaul-Plouarzel|29|T|9:150,16:300,27:500||v:trail-la-lampaulaise
2027-03-21|a|Vannes Urban Trail|Vannes|56|U|8,13,20||v:vannes-urban-trail
2027-03-22|c|La Henvicoise|Henvic|29|T|9.5,17||f:la-henvicoise
2027-03-23|e|Color Run IAE Brest|Brest|29|R|5||r:color-run-iae-brest-2027
2027-03-26|a|Brest Urban Trail|Brest|29|U|7,10,15:250,20,40:500,60||v:brest-urban-trail
2027-03-27|c|Le FCLP Fait son Trail|Plounévez-Lochrist|29|T|9.5@16.2,16|16,20 €|k:le-fclp-fait-son-trail-2027/running-course-a-pied/1792021478853-1
2027-03-27|c|Les Boucles Mauves|Perros-Guirec|22|T|22.1||k:les-boucles-mauves-2027/course-a-pied-running/1733522247052-3
2027-03-27|a|Semi-Marathon La Judocéenne|Saint-Judoce|22|R|21.1||v:semi-marathon-la-judoceenne
2027-03-27|e|Soli'Run|Lanester|56|R|||v:solirun
2027-03-27|c|Trail de la Forêt de Camors|Camors|56|T|7.5,14:235,24:430||k:trail-de-la-foret-de-camors-56400-2027/running-course-a-pied-trail-marche-nordique/1471379362162-21
2027-03-27|c|Trail du Gouessant 15K|Andel|22|T|9:250@10,15:350@16.2|10 à 16,20 €|k:trail-du-gouessant-2027/running-course-a-pied/1768010973646-2
2027-03-27|c|Trail du Kreiz Breizh|Pontivy|56|T|10:200,18:350,28:1000,42.2:1200,66:2000,100:3500||k:tkb-trail-du-kreiz-breizh-2027/running-course-a-pied/1477908279468-12
2027-03-27|c|Trail entre Mer et Terre|Ploemeur|56|T|5@5.8,10@11,18@19.2|5,80 à 19,20 €|k:trail-entre-mer-et-terre-2027/running-course-a-pied/1729481588698-3
2027-03-28|c|Corrida de Pâques - Ploërmel|Ploërmel|56|R|10||k:corrida-de-paques-2027/running-course-a-pied/1775768534041-2
2027-03-28|e|Course et marche contre la violence faite aux femmes|Damgan|56|R|5,10||r:course-et-marche-contre-la-violence-faite-aux-femmes-2027
2027-03-28|a|La Trévousienne|Trévou-Tréguignec|22|R|5,10||r:la-trevousienne
2027-03-28|a|Rando et Trail École Sainte Marguerite de Saint-Guyomard|Saint-Guyomard|56|T|8:25@5,12:50@7,20:300@9|5 à 9 €|v:rando-et-trail-ecole-sainte-marguerite-de-saint-guyomard
2027-03-28|c|Trail La Trace - Trégunc|Trégunc|29|T|11:200,27:450,65:1200||k:trail-la-trace-2027/running-course-a-pied/1674092775837-6
2027-03-28|e|Trail des 2 Chapelles 18K|Bignan|56|T|8,13,18||v:trail-des-2-chapelles-18k
2027-03-28|c|Trail solidaire de Saint-Donan|Saint-Donan|22|T|7,12,18||k:trail-solidaire-de-saint-donan-2027/running-course-a-pied/1480050388644-13
2027-03-28|e|Yffi'Color|Yffiniac|22|R|5||v:yfficolor
2027-03-29|a|La Galopette du Trieux|Pleudaniel|22|T|10:150,18:270||r:la-galopette-du-trieux-2027
2027-03-29|c|Les Foulées Iodées d'An Arvor|Larmor-Plage|56|T|8,15@11|11 €|k:les-foulees-iodees-dan-arvor-2027/running-course-a-pied/1736056005202-3
2027-03-29|e|Trail du Bono|Le Bono|56|T|9,15.4||v:trail-du-bono
2027-04-02|c|Verda Trail|Berric|56|T|8:150,10:200,19:370,35:650||k:la-verda-trail-de-berric-2027/course-a-pied-running/1417677835604-14
2027-04-03|c|La Solidaire de Brest|Le Relecq-Kerhuon|29|R|5,7,10,21.1,42.2||v:la-solidaire-de-brest
2027-04-03|c|Semi-Marathon et 10 km de la Vallée de l’Oust|Malestroit|56|R|10,21.1||k:semi-marathon-et-10-km-de-la-vallee-de-loust-2027/running-course-a-pied/1639627357579-9
2027-04-03|a|Ti Trail - Guer|Guer|56|T|9:231@12,14:310@15,24:600@20|12 à 20 €|v:ti-trail-guer
2027-04-03|c|Trail de l'Aber Wrac'h|Le Folgoët|29|T|9:240,15:250,21:600,30:800,42:950,60:1200||k:trail-de-laber-wrach-2027/running-course-a-pied/1440013577697-14
2027-04-04|c|Ar Meilhou Glaz Trail Kemper|Quimper|29|T|8,16||k:ar-meilhou-glaz-trail-kemper-2027/running-course-a-pied/1470183506201-13
2027-04-04|c|Concarn'coeur|Concarneau|29|U|4.5,9.5||k:concarncur-2027/running-course-a-pied/1766526641993-2
2027-04-04|a|Corrida Landerneau|Landerneau|29|R|5,10||v:corrida-landerneau
2027-04-04|e|Courir Pour Guerir - Penmarc'h|Penmarc'h|29|R|5,10||v:courir-pour-guerir-penmarch
2027-04-04|c|La Bas la Laita|Guidel|56|T|9@12,18|12 €|k:la-bas-la-laita-38eme-edition-2027/running-course-a-pied/1488158037969-13
2027-04-04|a|La Pâqu'Run de Coëtquen|Saint-Hélen|22|T|8||v:la-paqurun-de-coetquen
2027-04-04|e|Sur les Traces du Loup - Ploubezre|Ploubezre|22|T|10,15||v:sur-les-traces-du-loup-ploubezre
2027-04-04|c|Trail Coeur Morbihan|Locminé|56|T|8,12,20,34,56||k:trail-coeur-morbihan-2027/running-course-a-pied/1794877762768-1
2027-04-04|e|Trail des Brioch'|Saint-Brieuc|22|T|6.5,8,19||v:trail-des-brioch-saint-brieuc
2027-04-10|a|Bourgad'Trail|Mauron|56|U|9:100@8,18:200@10|8 à 10 €|v:bourgadtrail
2027-04-10|e|In'Trail Xperience|Quimper|29|T|8||v:intrail-xperience
2027-04-10|e|La Champion'evet|Kerlaz|29|T|8@6,12@6|6 €|v:la-championevet
2027-04-10|e|La Saint Politaine|Saint-Pol-de-Léon|29|R|5@10,10@14|10 à 14 €|v:la-saint-politaine
2027-04-10|e|Trail de La Chapelle-Neuve 12K|La Chapelle-Neuve|56|T|12:137||v:trail-de-la-chapelle-neuve-12k
2027-04-10|c|Trail des Ajoncs - Malguénac|Malguénac|56|T|9:200,15:400,25:700,45:1150||k:trail-des-ajoncs-malguenac-2027/running-course-a-pied/1480997015259-11
2027-04-10|c|Trail des Ecureuils de Kergrist|Kergrist-Moëlou|22|T|7@8,14@14,24@24|8 à 24 €|k:trail-des-ecureuils-de-kergrist-2027/running-course-a-pied/1729587843870-4
2027-04-10|e|Trail des Petites Bobines Gabéricoises|Ergué-Gabéric|29|T|10:180,15:250||v:trail-des-petites-bobines-gabericoises
2027-04-11|e|Entre Dunes et Bouchots|Hillion|22|T|9:106,14:222,27:720,40:832||r:entre-dunes-et-bouchots-2027
2027-04-11|a|Entre Lande et Océan|Quiberon|56|T|10:50,20:95||v:entre-lande-et-ocean
2027-04-11|e|Kelan Trail|Calan|56|T|9@13,18|13 €|v:kelan-trail
2027-04-11|c|La Boucle de la Forge|Confort-Meilars|29|T|12@9|9 €|k:course--marche-nature-la-boucle-de-la-forge-2027/running-course-a-pied/1794003470195-1
2027-04-11|c|La Diagonale du Four|Porspoder|29|T|10,18,34||k:la-diagonale-du-four-2027/running-course-a-pied/1575452541791-9
2027-04-11|e|La Foulée Verte - Ploudaniel|Ploudaniel|29|T|5,10||v:la-foulee-verte-ploudaniel
2027-04-11|c|Les Foulées du Guerno|Le Guerno|56|T|6,10@12|12 €|k:les-foulees-du-guerno-2027/running-course-a-pied/1792032750023-1
2027-04-11|e|Les Foulées vers l'Or|Pénestin|56|T|8.2@12,18.3@16.2|12 à 16,20 €|v:les-foulees-vers-lor
2027-04-11|c|Rando-Trail APE Plounévezel|Plounévézel|29|T|12,18||k:rando-trail-ape-plounevezel-2027/running-course-a-pied/1708414852030-5
2027-04-11|e|Trail Plonevez Porzay|Plonévez-Porzay|29|T|13:178,23:364||v:trail-plonevez-porzay
2027-04-11|c|Trail de Kerellon|Plouénan|29|T|10:180,15:320||k:trail-de-kerellon-2027/running-course-a-pied/1795228792950-1
2027-04-11|c|Trail de l'Aven - Challenge Armor Argoat|Melgven|29|T|8@9,13@11,23@15.2|9 à 15,20 €|k:trail-de-laven-challenge-armor-argoat-2027/running-course-a-pied/1495048339189-19
2027-04-11|a|Trail de la Grand'ville - Bringolo|Bringolo|22|T|10:150,20:600||r:trail-de-la-grand-ville
2027-04-16|c|Les Boucles de Lanvollon|Lanvollon|22|R|||k:les-boucles-de-lanvollon-2027/running-course-a-pied/1794281014999-1
2027-04-16|e|Tiken : le Before|Saint-Vincent-sur-Oust|56|R|||v:tiken-le-before
2027-04-17|e|Les Foulées Evrannaises|Évran|22|R|5,10:19||v:les-foulees-evrannaises
2027-04-17|a|Tiken Trail|Saint-Vincent-sur-Oust|56|T|5,9,14,22,30,56||v:tiken-trail
2027-04-17|c|Urban Trail de la Cité - UTCM|Moncontour|22|U|5,10||k:urban-trail-de-la-cite-de-moncontour-utcm-2027/running-course-a-pied/1733699290291-3
2027-04-18|c|Breizh Oxygène Trail|Plounéventer|29|T|6.5@9,10.5:220@11,21:520|9 à 11 €|k:breizh-oxygene-trail-2027/running-course-a-pied/1635982842080-6
2027-04-18|e|La Myoley|Hôpital-Camfrout|29|R|5.5||v:la-myoley
2027-04-18|e|Run&Save|Saint-Avé|56|T|6,10||v:runsave
2027-04-18|e|Trail d'Avaugour|Saint-Péver|22|T|9:78@9,14:163@12,27:339@15|9 à 15 €|v:trail-davaugour
2027-04-18|e|Trail de Gouesnac'h|Gouesnach|29|T|8,13,17,21.1||v:trail-de-gouesnach
2027-04-18|a|Trail du Moulin de la Mer|Matignon|22|T|10:171@5,19:335@10|5 à 10 €|v:trail-du-moulin-de-la-mer
2027-04-21|e|Fresnaye Trail|Matignon|22|T|10,12.5,17,38||r:fresnaye-trail-2027
2027-04-23|c|Boucle Infinie O2 l'Air|Plourivo|22|T|||k:boucle-infinie-o2-lair-2027/running-course-a-pied/1643237107171-3
2027-04-23|c|Landes & Bruyères Cap d'Erquy - Cap Fréhel|Erquy|22|T|7,15,27,34,60,80,100||k:landes--bruyeres-cap-derquy-cap-frehel-2027/running-course-a-pied-marche-nordique/1571797478057-10
2027-04-23|c|Ultra Trail des Monts d'Arrée|Commana|29|T|9:300,15:360,25:600,45:1200,65:1862||k:ultra-trail-des-monts-darree-utma-2027/running-course-a-pied/1748916984787-4
2027-04-24|a|Bretagne Ultra Trail|Le Pouldu|29|T|29:400,59:1300,112||v:bretagne-ultra-trail-challenge-armor-argoat
2027-04-24|e|Color Race - Ploemeur|Ploemeur|56|R|8||v:color-race-ploemeur
2027-04-24|a|Color Race La Marocaine|Ploemeur|56|R|4||r:color-race-la-marocaine-2027
2027-04-24|e|Course Nature de Landehen|Landéhen|22|T|9@10,15@14,21.1|10 à 14 €|v:course-nature-de-landehen
2027-04-24|c|Damgan Backyard Ultra|Damgan|56|T|||k:damgan-backyard-ultra-2027/running-course-a-pied/1789500954052-1
2027-04-24|e|La Boucle du Phare|Sibiril|29|T|10||v:la-boucle-du-phare
2027-04-25|c|Foulées de Plomeur|Plomeur|29|R|4.9,8,9.9||k:36eme-foulees-de-plomeur-2027/running-course-a-pied/1470808373553-11
2027-04-25|c|Gwened'Avantur|Vannes|56|T|8:80,13:190,14,24:490||k:gwenedavantur-2027/running-course-a-pied-marche-nordique/1479177961393-14
2027-04-25|e|La Camilienne|Carantec|29|T|8,18||v:la-camilienne
2027-04-25|e|Les Foulées du Riant|Riantec|56|T|10,18||v:les-foulees-du-riant
2027-04-25|c|Melec Trail|Plumelec|56|T|8.5:160@13,16:330@15,26:660|13 à 15 €|k:melec-trail-2027/running-course-a-pied/1712530634629-5
2027-04-25|e|T3M Tous en Mouvement|Morlaix|29|R|8,14,60,90||v:t3m-tous-en-mouvement
2027-04-25|c|Trail Team du Pélem - TTP|Saint-Nicolas-du-Pélem|22|T|9:190,14:370,28:800||k:trail-team-du-pelem-ttp-2027/running-course-a-pied/1554299681639-9
2027-04-25|c|Trail de Plouguin|Plouguin|29|T|8@12,14@14.2,24|12 à 14,20 €|k:trail-de-plouguin-8eme-edition-2027/running-course-a-pied/1481329263531-10
2027-04-25|c|Trail de la Micheline|Saint-Barnabé|22|T|6,12,21.1||k:trail-de-la-micheline-2027/running-course-a-pied/1481476307794-15
2027-04-25|a|Trail du Bout de la Rade|Logonna-Daoulas|29|T|8:170@10,15:340@17|10 à 17 €|v:trail-du-bout-de-la-rade
2027-04-25|a|Un Souffle pour la Muco|Belle-Isle-en-Terre|22|T|4,9,10:121,14,15:204,20,25:447,30,40,50,65,130||u:1072-un-souffle-pour-la-muco
2027-04-25|e|Urban Trail des Sapeurs-Pompiers de Pluvigner|Pluvigner|56|U|8||v:urban-trail-des-sapeurs-pompiers-de-pluvigner
2027-04-30|e|Trail du Drennec|Le Drennec|29|T|12||v:trail-du-drennec
2027-04-30|e|Trail du Ter|Ploemeur|56|T|9:140,17:300||v:trail-du-ter
2027-05-01|c|Corrid'Arc-en-Ciel|Plerneuf|22|R|5,10||k:corridarc-en-ciel-2027/running-course-a-pied/1795729006396-1
2027-05-01|e|Elle et Lui - Quimper|Quimper|29|T|5,10||v:elle-et-lui-quimper
2027-05-01|c|La Backyard de la Presqu'ile|Pénestin|56|T|||k:la-backyard-de-la-presquile-2027/running-course-a-pied/1788834191739-1
2027-05-01|a|La Boharsienne|Bohars|29|T|5,10,11,20||v:la-boharsienne
2027-05-01|c|La Brieg Backyard|Briec|29|T|||k:la-brieg-backyard-2027/running-course-a-pied/1793322715929-1
2027-05-01|e|Mucorelais|Plouzané|29|R|||v:mucorelais
2027-05-01|e|Trail de Sainte Marie - Ploemel|Ploemel|56|T|10@13,21.1@17.2|13 à 17,20 €|v:trail-de-sainte-marie-ploemel
2027-05-01|c|Trail de la Salamandre Pouldergat|Pouldergat|29|T|11,19,27||k:trail-de-la-salamandre-2027/course-a-pied-running/1705098784610-4
2027-05-01|e|Trail des Abers|Le Drennec|29|T|12,45,70,90||r:trail-des-abers-2027
2027-05-01|c|Trail des Landes du Loup|Cournon|56|T|8:190@7,14:225@9,26:600@12,42:800@16|7 à 16 €|k:trail-des-landes-du-loup-2027/running-course-a-pied/1472863352649-20
2027-05-01|a|Trail du Vieux Bourg|Le Vieux-Bourg|22|T|6.5,13.5,21.5||r:trail-du-vieux-bourg
2027-05-02|e|Challenge Loïc Riou 8K|Taulé|29|R|8||v:challenge-loic-riou-8k
2027-05-02|a|Roc'h and run|Nivillac|56|T|10||r:roc-h-run-2027
2027-05-02|e|Trail de l'Elorn|La Roche-Maurice|29|T|11:200,25:500||v:trail-de-lelorn
2027-05-05|c|Courons dans le Bois|Plédran|22|T|5@5.8,9.9@15.2|5,80 à 15,20 €|k:courons-dans-le-bois-2027/running-course-a-pied/1663749929985-10
2027-05-06|e|Arguerace|Plancoët|22|T|8:250@12,17:300@14|12 à 14 €|v:arguerace
2027-05-06|c|Endurance Trail des Corsaires|Plévenon|22|T|170||v:endurance-trail-des-corsaires
2027-05-06|e|RunnerBreizh Tour|Meucon|56|T|14,15||v:runnerbreizh-tour
2027-05-06|c|Trail la Presqu'ilienne Crozon- St Hernot|Crozon|29|T|12:243,26:614||k:trail-la-presquilienne-2027/running-course-a-pied/1485325915060-9
2027-05-06|e|Trail L'éco-Lié|Plouguenast-Langast|22|T|10:205||v:trail-nature-leco-lie
2027-05-06|a|Trail de Saint Maudez|Quemper-Guézennec|22|T|10:200,21:222||r:trail-de-saint-maudez
2027-05-06|e|Trail du Nivot|Lopérec|29|T|5,10,20||v:trail-du-nivot
2027-05-07|a|La Traversée de la Baie de Saint-Brieuc|Saint-Brieuc|22|T|9,15,20,30,43||v:traversee-de-la-baie
2027-05-08|a|Backyard de Locastel|Inzinzac-Lochrist|56|T|||v:backyard-de-locastel
2027-05-08|e|Le Trail de La Nizonette|Pont-Aven|29|T|7,15||v:le-trail-de-la-nizonette
2027-05-08|e|Les Bosses de Broons|Broons|22|T|6.4@6.8,12.6:138@11,20|6,80 à 11 €|v:les-bosses-de-broons
2027-05-08|e|Trail de Pen Mur|Le Guerno|56|T|7@7,18@16|7 à 16 €|v:trail-de-pen-mur
2027-05-08|e|Trail de l'Adn|Gueltas|56|T|10:120@11,15:220@13,22:250@15|11 à 15 €|v:trail-de-ladn
2027-05-09|e|Course nature Plouézoc'h|Plouezoc'h|29|T|8,17.4||v:course-nature-plouezoch
2027-05-09|a|La Plougastell|Plougastel-Daoulas|29|T|8,14||r:plougastell
2027-05-09|e|Les 20 km du Ruban Bleu|Fréhel|22|T|10:145,20:340||r:les-20-km-du-ruban-bleu-2027
2027-05-09|e|Les Boucles de Lorette|Pouldreuzic|29|T|7,13||v:les-boucles-de-lorette
2027-05-09|c|Trail du Brandifout|Bubry|56|T|8,13,24||k:bubry-trail-du-brandifout-challenge-armor-argoat-2027/running-course-a-pied/1515471093360-9
2027-05-09|e|Trail du Guillec|Plougoulm|29|T|9,16||v:trail-du-guillec
2027-05-09|e|Trail et Marche Nordique des 3 Clochers|Plumergat|56|T|10,18||v:trail-des-3-clochers-plumergat
2027-05-09|e|Trail la Neved|Plogonnec|29|T|||v:trail-la-neved
2027-05-09|e|Ultra Marin Golfe Tour de Larmor-Baden|Larmor-Baden|56|T|10||r:ultra-marin-golfe-tour-de-larmor-baden-2027
2027-05-09|a|Wings for Life - Concarneau|Concarneau|29|R|||v:wings-for-life-concarneau
2027-05-15|e|Le Gois de Ker Bellec|Telgruc-sur-Mer|29|T|9||v:le-gois-de-ker-bellec
2027-05-15|e|Rando/Trail Kergloff|Kergloff|29|T|5,10,15,20@6|6 €|v:randotrail-kergloff
2027-05-15|c|Trail de Guerlédan|Guerlédan|22|T|11:250,13:450,16:500,26:800,30:1000,35:1100,72:2700||k:trail-de-guerledan-2027/course-a-pied-running/1701485071110-4
2027-05-16|a|La Groisillonne|Groix|56|T|5@12,10@14,18.6:212@20|12 à 20 €|v:la-groisillonne
2027-05-16|c|Trail de la Maison du Loup|Trédion|56|T|8.5:160,14:320,30:600||k:trail-de-la-maison-du-loup-2027/running-course-a-pied/1642544827988-6
2027-05-16|c|Trail des Embruns|Trébeurden|22|T|5,11@3,20@11|3 à 11 €|k:trail-des-embruns-2027/running-course-a-pied/1766983865076-2
2027-05-16|a|Trail des Ébihens|Saint-Jacut-de-la-Mer|22|T|20:50||r:trail-des-ebihens-2027
2027-05-17|e|Color Run Les Champs-Geraux|Les Champs-Géraux|22|R|10||v:color-run-les-champs-geraux
2027-05-17|a|Trail de Saint Antoine|Hennebont|56|T|10:200,18:250||u:1566-foulees-de-saint-antoine
2027-05-22|e|Foulées Lamballaises|Lamballe-Armor|22|T|5:20,10:45||v:foulees-lamballaises
2027-05-22|c|Les 10h de Kervéatoux|Plouarzel|29|T|||k:10h-de-kerveatoux-2027/running-course-a-pied/1793843545848-1
2027-05-22|e|Tomatotrail|Poullan-sur-Mer|29|T|10@10,18@14.2|10 à 14,20 €|v:tomatotrail
2027-05-22|a|Tour de l'Île d'Arz|Île-d'Arz|56|T|10:80||v:tour-de-lile-darz
2027-05-22|a|Trail du Lac - Taupont|Taupont|56|T|8:150,15:295,26:490,56||v:trail-du-lac-taupont
2027-05-23|e|Courses Natures de Séné|Séné|56|T|7:20,15,21:60||v:courses-natures-de-sene
2027-05-23|a|La Course du Train-Patates - Plabennec|Plabennec|29|R|15,16||v:la-course-du-train-patates-plabennec
2027-05-23|a|La Napoleonienne|Pontivy|56|T|17,31,40,55||v:la-napoleonienne
2027-05-23|e|La Randorade|Le Faou|29|T|12||v:trail-de-la-randorade
2027-05-23|c|Moëlan Sur Trail|Moëlan-sur-Mer|29|T|10,16,45:700||k:moelan-sur-trail--9-km--15-km--45-km-solo-ou-duo-2027/running-course-a-pied/1482355349198-10
2027-05-23|a|Sainte Anne Color Race|Sainte-Anne-d'Auray|56|R|6||v:sainte-anne-color-race
2027-05-23|c|Trail de Kériolet|Concarneau|29|T|5,13@12,23@13|12 à 13 €|k:trail-de-keriolet-2027/running-course-a-pied/1516332895860-12
2027-05-23|c|Trail des Rives du Blavet|Hennebont|56|T|9:200,16:400,30:750||k:trail-des-rives-du-blavet-2027/running-course-a-pied/1476152242590-13
2027-05-28|e|Trail de Lennon|Lennon|29|T|6.1:80,12.5:160,21.5:270||v:trail-de-lennon
2027-05-29|e|A l'Assaut du Fort du Dellec|Plouzané|29|T|11,26||v:a-lassaut-du-fort-du-dellec
2027-05-29|e|Color Race Guidel|Guidel|56|R|5,7,10||v:color-race-guidel
2027-05-29|e|Défi & Foulées de la Forteresse de Largoët|Elven|56|R|12:120@10|10 €|v:defi-de-la-forteresse-de-largoet
2027-05-29|a|Le Défi Vall'Rance Caulnes|Guitté|22|T|9.4:260,92||v:le-defi-vallrance-caulnes
2027-05-29|e|Le Défi du Scorff|Pont-Scorff|56|T|8.3:100,17.5:200||v:le-defi-du-scorff
2027-05-29|e|Le Pardon Du Trail|Landévennec|29|T|67||v:le-pardon-du-trail
2027-05-29|a|Trail des Garciaux|Saint-Perreux|56|T|7:5,15:150,30||v:trail-des-garciaux
2027-05-29|e|Trail des Karotez (TDK)|Plérin|22|T|15||v:trail-des-karotez-tdk
2027-05-29|e|Vally Velum - Guingamp Trail|Guingamp|22|U|5@5.8,10@11|5,80 à 11 €|v:vally-velum-guingamp-trail
2027-05-30|e|Arg'Hunau Trail|Plédéliac|22|T|10@19.2,20:300|19,20 €|v:arghunau-trail
2027-05-30|e|La Cap Iroise|Ploudalmézeau|29|T|10,18||v:la-cap-iroise
2027-05-30|e|La Jouanaise en Vue|Saint-Jouan-de-l'Isle|22|T|6.5:80@6,10:150@9,15:465@12|6 à 12 €|v:la-jouanaise-en-vue
2027-05-30|a|Le Trail du Menez Bré|Louargat|22|T|9,17:220||r:trail-du-menez-bre
2027-05-30|c|Marathon Loudéac-Pontivy|Loudéac|22|R|10@7.8,21.1,42.2|7,80 €|k:marathon-loudeac-pontivy-2027/running-course-a-pied/1526881753360-10
2027-05-30|a|Trail Au Fil de l'Aff Beignon|Beignon|56|T|10:230,22.7:468@10|10 €|v:trail-au-fil-de-laff-beignon
2027-05-30|e|Trail des Kaos|Saint-Julien|22|T|7:240,14,25:750||v:trail-des-kaos
2027-05-30|c|Trail en Guirec|Perros-Guirec|22|T|10,25:510||k:trail-en-guirec-2027/running-course-a-pied/1696301742328-6
2027-06-04|a|Mon coeur, ma vie, mon soleil|Plélan-le-Petit|22|T|8.5,13||r:mon-coeur-ma-vie-mon-soleil-2027
2027-06-04|e|Trail des Mousses - La Chapelle-Neuve|La Chapelle-Neuve|56|T|14@14.2,25@16.2|14,20 à 16,20 €|v:trail-des-mousses-25k
2027-06-05|e|3 Heures du Bois Bernard|Lesneven|29|T|||v:3-heures-du-bois-bernard
2027-06-05|e|6 Heures Running - Plouër-sur-Rance|Plouër-sur-Rance|22|T|||v:6-heures-running-plouer-sur-rance
2027-06-05|a|Corrida de Lannion|Lannion|22|R|5@10,10@14|10 à 14 €|r:corrida-de-lannion-2027
2027-06-05|e|La Pascal Monchoix|Plaine-Haute|22|T|10.5||v:la-pascal-monchoix
2027-06-05|e|Relais de l'Hippodrome|Lesneven|29|R|30||r:relais-de-l-hippodrome
2027-06-05|c|Ruzbou'trail - Plougasnou|Plougasnou|29|T|8.5:230@13,17.5:570|13 €|k:ruzboutrail-2027/running-course-a-pied/1486387694041-11
2027-06-05|e|Trail du Pouldu|Clohars-Carnoët|29|T|13@18.2,24|18,20 €|v:trail-du-pouldu
2027-06-06|c|Backyard Plurien les Arrête|Plurien|22|T|||k:backyard-plurien-les-arrete-2027/running-course-a-pied/1795206189486-1
2027-06-06|e|Courses du Pays Glazik|Briec|29|T|13||v:course-du-pays-glazik
2027-06-06|e|Foulées Nature Pommeret|Pommeret|22|T|9,14@10|10 €|v:foulees-nature-pommeret
2027-06-06|e|La Kemperloise|Quimperlé|29|T|10||v:la-kemperloise
2027-06-06|e|La Plorecoise|Plorec-sur-Arguenon|22|T|8:135@9,16:300@13,26:560@18.2|9 à 18,20 €|v:la-plorecoise
2027-06-06|e|Loc'O'Motiv|Locminé|56|R|6,9,12||v:locomotiv
2027-06-06|a|Trail d'Auray|Auray|56|U|10:100,15:300@16,29:560@18,45|16 à 18 €|v:trail-dauray
2027-06-06|e|Trail de la Penzé|Guiclan|29|T|12@12,25|12 €|v:trail-de-la-penze-guiclan
2027-06-06|c|Trail des Montagnes Noires - Saint-Thois|Saint-Thois|29|T|10||k:trail-des-montagnes-noires-2027/running-course-a-pied/1790994309008-1
2027-06-06|e|Trail du Léon|Plougourvest|29|T|9,17||v:trail-du-leon
2027-06-06|e|Tro Saint Hernin|Saint-Hernin|29|T|6,8,13,23||v:tro-saint-hernin
2027-06-06|e|Un Contre-Temps pour le vivant|Le Guerno|56|T|10:80||v:un-contre-temps-pour-le-vivant
2027-06-09|e|Tro Ker Roc'h|La Roche-Jaudy|22|T|8,13||r:tro-ker-roc-h-2027
2027-06-11|e|After Work Sportif et Solidaire - Guer|Guer|56|R|7,10||v:after-work-sportif-et-solidaire-guer
2027-06-12|e|Course Nature du Loc'h|Guidel|56|T|10:102,16:152||v:course-nature-du-loch
2027-06-12|c|Entre Terre et Golfe|Theix-Noyalo|56|T|10,26||k:entre-terre-et-golfe-2027/running-course-a-pied/1484537973734-9
2027-06-12|e|Grosse Gourmande de Groix|Groix|56|T|10.8||v:la-grosse-gourmande-de-groix
2027-06-12|a|HDB Trail Challenge|Quessoy|22|T|15.5||r:hdb-trail-challenge
2027-06-12|e|La Pam|Plouay|56|R|||v:la-pam
2027-06-12|c|La Trace sans Fin de la Sarre|Guern|56|T|||k:la-trace-sans-fin-de-la-sarre-56-2027/running-course-a-pied/1485062856121-13
2027-06-12|c|Les Amoureux de Trézien|Plouarzel|29|T|8||k:les-amoureux-de-trezien-2027/running-course-a-pied/1486451331024-11
2027-06-12|c|Trail de l'Odet|Ergué-Gabéric|29|T|5:40,13:350,27:700,53:1100||k:22eme-trail-de-lodet-challenge-armor-argoat-2027/running-course-a-pied/1517384121920-10
2027-06-12|e|Trail des 3 Rivières - Taupont|Taupont|56|T|10@16.2,18|16,20 €|v:trail-des-3-rivieres-taupont
2027-06-12|e|Trail pour Lucas|Pencran|29|T|8,19||v:trail-pour-lucas
2027-06-13|c|LTB La Ty Bonheur|Plougonvelin|29|T|10:153,21:253||k:ltb-la-ty-bonheur-2027/running-course-a-pied/1795146662202-1
2027-06-13|e|La Foulée des héros|Milizac-Guipronvel|29|T|6,9,12,21.1||v:la-foulee-des-heros
2027-06-13|e|Les Foulées de Baye|Baye|29|R|12||v:les-foulees-de-baye
2027-06-13|e|Trail Dardoup|Plonévez-du-Faou|29|T|8:120,13:255,22:550||v:trail-dardoup
2027-06-15|e|6 Heures des Korrigans|Meslan|56|T|||r:6-heures-des-korrigans-2027
2027-06-18|c|Corrida de Langueux|Langueux|22|T|5,10,13,20:281||v:corrida-de-langueux
2027-06-19|e|Course Nature la Lucien le Mouel|La Motte|22|T|5@6,10@9,18@12|6 à 12 €|v:course-nature-la-lucien-le-mouel
2027-06-19|e|Estiv' Relais de 4H|Rédené|29|R|||v:estiv-relais-de-4h
2027-06-19|e|Foulées de Coray|Coray|29|T|5,10||v:foulees-de-coray
2027-06-19|e|La Gourunzik|Gourin|56|R|5,10||v:la-gourunzik
2027-06-19|c|La Ronde des Manoirs|Férel|56|T|12@13|13 €|r:la-ronde-des-manoirs
2027-06-19|a|Trail du Maquis Saint Marcel|Saint-Marcel|56|T|9,17:335,28:500||v:trail-du-maquis-saint-marcel
2027-06-20|e|Color Race|Mellac|29|R|3,6||f:color-race
2027-06-20|a|Color Race - Mellac|Mellac|29|R|3,6||r:color-race-mellac
2027-06-20|e|Course la Ridot|Brest|29|R|5,10,15||v:course-la-ridot
2027-06-20|a|Foulées d'Erdeven|Erdeven|56|R|10:19@20,21.1|20 €|r:foulees-d-erdeven
2027-06-20|a|Le Cabri - Pont-l'Abbé|Pont-l'Abbé|29|T|9:60,18:120||r:le-cabri-2027
2027-06-20|c|Les Foulées Arzonnaises|Arzon|56|T|15||k:les-foulees-arzonnaises-2027/running-course-a-pied/1764641952029-2
2027-06-20|c|S'ty Trail - Saint-Yvi|Saint-Yvi|29|T|5,13,24||k:6eme-sty-trail-saint-yvi--challenge-armor-argoat--2027/running-course-a-pied/1630172428307-6
2027-06-20|a|Sur les Traces de Duguesclin|Dinan|22|T|8:122,12:185@7,25:544@13|7 à 13 €|r:sur-les-traces-de-duguesclin
2027-06-20|e|Thérèse Trail|Lilia|29|T|11@12,17@16|12 à 16 €|v:therese-trail
2027-06-20|e|Tous en Piste|Ploeren|56|R|6||v:tous-en-piste
2027-06-20|e|Trail des Châteaux - Tonquédec (22)|Tonquédec|22|T|9.9:150,18:400||v:trail-des-chateaux-tonquedec-22
2027-06-20|a|Trail des Remparts Vannes|Vannes|56|U|8,15||v:trail-des-remparts-vannes
2027-06-23|c|L'Ultra Marin|Vannes|56|T|13,29:150,34:200,60:500,70:500,100:800,175:1430||k:kinetik-ultra-marin-2027/running-course-a-pied-marche-nordique/1605741692033-7
2027-06-26|e|Bégard en Cavale|Bégard|22|R|5@11,9.9|11 €|v:begard-en-cavale
2027-06-26|a|Solidarité PLB Muco|Callac|22|R|||v:solidarite-plb-muco
2027-06-27|c|La Transléonarde|Guissény|29|T|14,21.1,42.2||k:la-transleonarde-2027/running-course-a-pied/1474660297541-13
2027-06-27|e|Les Foulées de Rando Nature|Trélévern|22|T|8:106,16:190||v:les-foulees-de-rando-nature-trevou-treguignec
2027-06-27|a|Marathon du Finistère - La Transleonarde|Plouescat|29|R|14:32,21.1,42.2:132||r:marathon-du-finistere-la-transleonarde-2027
2027-06-27|e|Trail de la Forêt de Loudéac|Loudéac|22|T|10,18||v:trail-de-la-foret-de-loudeac
2027-06-29|e|Le Josselin Crugel|Cruguel|56|T|10||r:le-josselin-crugel-2027
2027-07-03|a|24H Trail de Bretagne|Le Faouët|56|T|6:220||r:24h-trail-de-bretagne-2027
2027-07-03|e|Sloug Run|Pleubian|22|R|8||v:sloug-run
2027-07-03|c|Trail Breizh Reder Tredias|Trédias|22|T|7,12:350,18:600||k:tbr----trail-breizh-reder-2027/running-course-a-pied/1483436366560-15
2027-07-03|e|Trail de l'Enfer|Plouguiel|22|T|10,19||v:trail-de-lenfer
2027-07-03|e|Trail du Bout du Monde|Plouzané|29|T|11,20:390,37:700,57:900||v:trail-du-bout-du-monde
2027-07-04|c|Corrida de Pontivy|Pontivy|56|R|5@11,10|11 €|k:la-corrida-de-pontivy-2027/running-course-a-pied/1718231947073-3
2027-07-04|e|Rando Trail de la Ville D'ys|Kerlaz|29|T|9,20||v:rando-trail-de-la-ville-dys
2027-07-04|e|Tour de l'Ile de Batz|Île-de-Batz|29|R|10.5,21.1||v:tour-de-lile-de-batz
2027-07-04|e|Trail de l'Ic|Pordic|22|T|10:334,20:609||v:trail-de-lic-pordic
2027-07-04|e|Trail des Duos - Saint-Bihy|Saint-Bihy|22|T|9||v:trail-des-duos-saint-bihy
2027-07-07|e|Brevelaise|Saint-Jean-Brévelay|56|T|6||r:brevelaise-2027
2027-07-09|e|Péder'trail|Pédernec|22|T|6.6,13.2@5|5 €|v:pedertrail
2027-07-11|a|Trail Plouaret Vieux Marché|Plouaret|22|T|8.5,18||r:trail-du-st-ethurien
2027-07-11|e|Trail de Sérent|Sérent|56|T|9:120,17:320||r:trail-de-serent-2027
2027-07-12|e|10 Km de la Forêt Fouesnant|La Forêt-Fouesnant|29|R|5,10@12|12 €|v:10-km-de-la-foret-fouesnant
2027-07-12|e|La Course des 2 Rivières - Lanester (56)|Lanester|56|T|10||v:la-course-des-2-rivieres-lanester-56
2027-07-14|e|Courir Sur la Digue|Pléneuf-Val-André|22|R|5,10||v:courir-sur-la-digue
2027-07-14|e|La Saint Martinoise|Morlaix|29|R|5,10||v:la-saint-martinoise
2027-07-14|e|Trail Kalonad Landudal - Challenge Armor Argoat|Landudal|29|T|5@5,14@12,24@16|5 à 16 €|v:trail-kalonad-landudal-challenge-armor-argoat
2027-07-14|e|Trail de Caden|Caden|56|T|8@10,14@12|10 à 12 €|v:trail-de-caden
2027-07-17|e|Course Nature des Diables|Cléguer|56|T|10,15||v:course-nature-des-diables
2027-07-18|e|Chronowest Running Marathon|Caulnes|22|R|42.2||v:chronowest-running-marathon
2027-07-18|e|Run Aventure Saint-Brieuc Half Ekiden|Saint-Brieuc|22|R|21.1||v:run-aventure-saint-brieuc-half-ekiden
2027-07-24|c|Le Grand Roseau|Plougastel-Daoulas|29|T|7@15.2,15@15.2|15,20 €|k:le-grand-roseau-2027/running-course-a-pied/1669420255564-5
2027-07-24|e|Red Eo Trail de Guerlesquin|Guerlesquin|29|T|7.5:190,16:600,29:920||v:red-eo-trail-de-guerlesquin
2027-07-25|e|20 km de la Côte de Granit Rose|Trébeurden|22|R|6.5,10,20||v:les-20km-de-la-cote-de-granit-rose
2027-07-25|e|Grand Prix des 3 Ormes|Landudec|29|T|5.3,8.3||v:grand-prix-des-3-ormes
2027-07-25|a|Les Foulées du Large Quiberon|Quiberon|56|T|5,10||v:les-foulees-du-large
2027-07-25|a|Trail Locunolois Challenge Armor Argoat|Locunolé|29|T|24:150@13|13 €|r:trail-locunolois
2027-07-25|e|Trail du Geant|Campénéac|56|T|9@9,14@11,21.1@13|9 à 13 €|v:trail-du-geant
2027-07-31|e|Backyard Ultra Saint-Jude|Ploemeur|56|T|||v:backyard-ultra-saint-jude
2027-07-31|e|SNSM: La Course des Sauveteurs en Mer|Guilvinec|29|R|12||v:snsm-la-course-des-sauveteurs-en-mer
2027-08-01|e|Circuit des Sangliers|Huelgoat|29|T|5,11,26||r:circuit-des-sangliers-2027
2027-08-01|a|Course de la Mer - Ploubazlanec|Ploubazlanec|22|T|24:500||v:course-de-la-mer-ploubazlanec
2027-08-01|e|Johanna's Color Run|Erdeven|56|R|5.5||v:johannas-color-run
2027-08-01|e|Les Foulées Stéphanoises|Saint-Abraham|56|R|5,10||v:les-foulees-stephanoises
2027-08-01|e|Marathon St Andre des Eaux 22630|Saint-André-des-Eaux|22|R|42.2||v:marathon-st-andre-des-eaux-22630
2027-08-01|e|Penvenan Color|Penvénan|22|R|5||v:penvenan-color
2027-08-05|e|Courses Nature de Brillac|Sarzeau|56|T|8,15||v:courses-natures-de-brillac
2027-08-07|e|Course Nature des Dunes - Plouhinec|Plouhinec|56|T|8@11,13@14.2|11 à 14,20 €|v:course-nature-des-dunes-plouhinec
2027-08-07|e|Trail de la Rigole d'Hilvern|Allineuc|22|T|7,13,19||v:trail-de-la-rigole-dhilvern
2027-08-08|e|Foulees des Langoustines|Locmiquélic|56|T|9@12,16.1@14.2|12 à 14,20 €|v:foulees-des-langoustines
2027-08-13|e|Pont l'Abbé Urban Trail|Pont-l'Abbé|29|U|5@5.8,10@13|5,80 à 13 €|v:pont-labbe-urban-trail
2027-08-14|e|Foulées de Billiers|Billiers|56|T|10:60||v:foulees-de-billiers
2027-08-14|e|La Ronde de Kérity|Paimpol|22|T|5,10,21||v:la-ronde-de-kerity
2027-08-14|e|Les Foulées de Brasparts|Brasparts|29|T|11,21.1||v:les-foulees-de-brasparts
2027-08-14|e|Trail du Quiloury|Penguily|22|T|6,13,23||v:trail-du-quiloury
2027-08-15|e|L'Arvor Saintpolitaine|Saint-Pol-de-Léon|29|T|10@14,14|14 €|v:larvor-saintpolitaine
2027-08-21|e|La Baldi'Rose|Baud|56|R|6.5||v:la-baldirose
2027-08-21|a|Marathon des Étoiles de la Baie|Plomeur|29|R|42.2||r:les-etoiles-de-la-baie
2027-08-21|e|Montée du Phare d'Eckmühl|Penmarc'h|29|U|||v:montee-du-phare-deckmuhl
2027-08-21|a|Trail de l'Algue|Pleubian|22|T|8,14,28||r:trail-de-l-algue
2027-08-22|e|Foulées Meslannaises|Meslan|56|R|10||v:foulees-natures-meslannaise
2027-08-22|e|La Montée du Ménez Hom|Argol|29|T|12||v:la-montee-du-menez-hom|Sources en désaccord : 15 août ou 22 août.
2027-08-22|e|Randonnée Pédestre et Course Nature - Limerzel|Limerzel|56|T|9,12,14,18||v:randonnee-pedestre-et-course-nature-limerzel
2027-08-22|e|Run in Séné Nature|Séné|56|T|5:35@6,12:107@12,21.1:152@16,30:210@20|6 à 20 €|v:run-in-sene-nature
2027-08-22|e|Trails de la Montagne - Inzinzac-Lochrist|Inzinzac-Lochrist|56|T|9:118,16:331,24:524||v:trails-de-la-montagne-inzinzac-lochrist
2027-08-27|e|Urban Trail - Plouay|Plouay|56|U|8||v:urban-trail-plouay
2027-08-28|e|La Biskoulenn|Guipavas|29|T|8.7:165,15:240,17.7||v:la-biskoulenn
2027-08-28|e|La Trez Bellec Aventures|Telgruc-sur-Mer|29|T|8,15,30||v:la-trez-bellec-aventures
2027-08-28|a|Plouf'Trail|Saint-Hervé|22|T|11,19||r:plouf-trail
2027-08-28|e|Plouf'Trail de la Maxi Gouët|Ploufragan|22|T|11:110@15.2,19:350|15,20 €|v:plouftrail-de-la-maxi-gouet
2027-08-28|e|Trail de Saint-Philibert|Trégunc|29|T|12||v:trail-de-saint-philibert
2027-08-28|e|Trail des Potians|Saint-Jean-la-Poterie|56|T|9:180,14:320,21.1:550,35:1100||v:trail-des-potians
2027-08-28|e|Virée au Domaine de Nounours|Le Cambout|22|T|6,6.7,14.8||v:viree-au-domaine-de-nounours
2027-08-29|e|Course Libre Rêves de Marmouz|Treffiagat|29|R|8||v:course-libre-reves-de-marmouz
2027-08-29|e|Foulées O2 l'air|Plourivo|22|R|10,22||r:foulees-o2-l-air-2027
2027-08-29|e|Le Gouruntrail|Gourin|56|T|10,17,26||v:le-gouruntrail
2027-08-29|e|Les Foulées d'Alexis|Quimper|29|T|10||v:les-foulees-dalexis
2027-08-29|e|Trail du Saint-Émilion|Loguivy-Plougras|22|T|9@7,16@11|7 à 11 €|v:trail-du-saint-emilion
2027-09-03|a|Foulées d'Emeric et Anthony|Vildé-Guingalan|22|R|||v:foulees-demeric-et-anthony
2027-09-04|e|Foulées Châteaulinoises|Châteaulin|29|R|10||v:foulees-chateaulinoises
2027-09-04|e|Foulées Kernévelloises|Rosporden|29|T|9.9||v:foulees-kernevelloises
2027-09-04|c|La Corrid'Oeuf|Saint-Agathon|22|R|9.9||k:la-corridoeuf-2027/running-course-a-pied/1689804697914-8
2027-09-04|e|Le Trail du Graal|Néant-sur-Yvel|56|T|9,18@8|8 €|v:le-trail-du-graal
2027-09-04|e|Les Courses de la Fête des Pommiers - Languidic|Languidic|56|R|5:44@8,10:140@12|8 à 12 €|v:les-courses-de-la-fete-des-pommiers-languidic
2027-09-04|c|Trail de la Vallée de l'Urne|Trégueux|22|T|10:100,18:250,28:400||k:trail-de-la-vallee-de-lurne-2027/running-course-a-pied/1663749929985-11
2027-09-04|e|Trail de la Vallée du Bois Riou|Trévou-Tréguignec|22|T|8,13||v:trail-de-la-vallee-du-bois-riou
2027-09-05|e|Course du Coeur - Guémené-sur-Scorff|Guémené-sur-Scorff|56|R|5||v:course-du-coeur-guemene-sur-scorff
2027-09-05|e|Foulées de Menfouest|Quimper|29|R|5.2,10.4||v:foulees-de-menfouest
2027-09-05|e|L'Armor Trail Santec|Santec|29|T|8@10,15@10,20@10|10 €|v:larmor-trail-santec
2027-09-05|c|La Garenne Run|Ploudalmézeau|29|T|10:70@17,20:230|17 €|k:la-garenne-run-2027/running-course-a-pied/1770367848413-1
2027-09-05|e|La Santez Helen|Sainte-Hélène|56|T|9@14,19|14 €|v:la-santez-helen
2027-09-05|e|La Voie de l'Humanité|Saint-Brieuc|22|R|6,9,12,42.2||v:la-voie-de-lhumanite
2027-09-05|e|Les Boucles de Saint-Thonan - Challenge de L'Elorn|Saint-Thonan|29|R|5,10||v:les-boucles-de-saint-thonan-challenge-de-lelorn
2027-09-05|e|Marche-Trail En Avant Eloane|Goudelin|22|T|10||v:marche-trail-en-avant-eloane
2027-09-05|e|Oyster Trail|Saint-Philibert|56|T|9.5:56||v:oyster-trail
2027-09-05|e|Sur les Traces des Moulins de Plonéour|Plonéour-Lanvern|29|T|13@10|10 €|v:du-toul-dour-aux-moulins-de-ploneour
2027-09-05|e|Trail de Gestel|Gestel|56|T|8.5,16||v:trail-de-gestel
2027-09-05|e|Trail de l'École Ste Thérèse|Sulniac|56|T|5,10||v:trail-de-lecole-ste-therese
2027-09-05|e|Trail du Leguer|Pluzunet|22|T|11@4,18@8|4 à 8 €|v:trail-du-leguer
2027-09-09|e|L'échappée en Cornouaille|Trégunc|29|T|13,26,53||r:l-echappee-en-cornouaille-2027
2027-09-11|a|Auray-Vannes|Vannes|56|R|5,10,21.1||v:auray-vannes
2027-09-11|e|Corrida Nature du Souffle|Le Sourn|56|R|5,12||v:corrida-nature-du-souffle
2027-09-11|e|Course Nature Entre Terre et Mer - Ambon|Ambon|56|T|10.5,15||v:course-nature-entre-terre-et-mer-ambon
2027-09-11|e|La Boucle des Remparts|Dinan|22|T|||v:la-boucle-des-remparts
2027-09-11|e|Les Relais de l'Espoir|Louannec|22|T|12.6||v:les-relais-de-lespoir
2027-09-11|e|Prevel Xtrem Challenge|Primelin|29|T|49||v:prevel-xtrem-challenge
2027-09-11|e|Relais du Loup|Saint-Thégonnec Loc-Eguiner|29|R|||v:relais-du-loup
2027-09-11|e|Trail Begaon|Béganne|56|T|8:150,15.5:360||v:trail-begaon
2027-09-12|a|Brest Running Tour|Brest|29|R|5,10,21||r:brest-running-tour-2027
2027-09-12|e|Color Race Cléguer|Cléguer|56|R|7||v:color-race-cleguer
2027-09-12|e|Rando Marche Trail Botou Koat Meslan|Meslan|56|T|5,8,13,16,21.1||v:rando-marche-trail-botou-koat-meslan
2027-09-12|e|Trail de la Grande Marée|Landéda|29|T|12||v:trail-de-la-grande-maree
2027-09-12|e|Trail des 2 Rivieres|Bégard|22|T|8,14||v:trail-des-2-rivieres
2027-09-12|e|Trail des Mines - Trémuson|Trémuson|22|T|8:150,15,24:615||v:trail-des-mines-tremuson
2027-09-15|e|Marathon Perros-Guirec Paimpol|Paimpol|22|R|10,42.2:569||r:marathon-perros-guirec-paimpol-2027
2027-09-17|a|Grand Raid du Finistère|Telgruc-sur-Mer|29|T|18:300,56:1200,92:2100,173:3550||v:grand-raid-du-finistere
2027-09-17|e|Les N'auctambules du Ruet|Aucaleuc|22|T|||v:les-nauctambules-du-ruet
2027-09-18|a|50 Nuances des Grées|Malansac|56|T|13:350,14:350,19,27:650||u:2451-50-nuances-des-grees
2027-09-18|e|Belle-Île en Trail|Le Palais|56|T|11:150,19:216,32:800,45:1000,81:2000||v:belle-ile-en-trail
2027-09-18|a|Belle-Île en Trail Face B|Le Palais|56|T|16,36,67,80,200||v:belle-ile-en-trail-face-b
2027-09-18|e|Happy Urban Trail|Baud|56|U|9@7.8,14@13|7,80 à 13 €|v:happy-urban-trail
2027-09-18|e|Trail du Lac - Guerlédan|Guerlédan|22|T|8,15,25,35||v:trail-du-lac-guerledan
2027-09-18|e|Trail du Rodo Tremeloir|Pordic|22|T|9:230@10,14:450@13,23|10 à 13 €|v:trail-du-rodo-tremeloir
2027-09-19|e|Courir pour la Vie Cléder Bord de Mer|Cléder|29|R|||v:courir-pour-la-vie-cleder-bord-de-mer
2027-09-19|e|La Plou'run Trail|Plourin|29|T|13,21.1||v:la-plourun-trail
2027-09-19|e|Les Bosses de Lanvaux|Pluvigner|56|T|12,24||v:les-bosses-de-lanvaux
2027-09-19|c|Les Foulées Bleues - Concarneau|Concarneau|29|T|7@12,13@13|12 à 13 €|k:les-foulees-bleues-2027/running-course-a-pied/1470269509816-12
2027-09-19|e|Les Sacrées Foulées Lannilis|Lannilis|29|R|12||v:les-sacrees-foulees-lannilis
2027-09-19|e|Seraph Color Run|Auray|56|R|5||v:seraph-color-run
2027-09-19|e|Team Rider Tattoo Trail|Plobannalec|29|T|8,12||v:team-rider-tattoo-trail
2027-09-19|e|Trail Carreucois|Saint-Carreuc|22|T|8:200,14:200||v:trail-carreucois
2027-09-19|c|Trail de l'Estran|Trévou-Tréguignec|22|T|8@6,12@6,14.1:20@12,32.1:121@25|6 à 25 €|v:trail-de-lestran
2027-09-19|e|Trail du Camp de Cé|Le Folgoët|29|T|10.5:72,18:229||v:trail-du-camp-de-ce
2027-09-24|a|Hors Trace|Vannes|56|R|5:36,10:56,20:100,42.2:244||v:marathon-de-vannes
2027-09-25|e|Défi du Jerzual|Dinan|22|T|5.5,5.9,11||v:defi-du-jerzual
2027-09-25|e|L'AFF'ter Trail|La Gacilly|56|T|9:130,15:260,26:480||v:laffter-trail
2027-09-25|e|La Fraise Ultra|Plougastel-Daoulas|29|T|||v:la-fraise-ultra
2027-09-25|e|Trail des Pantouflards|Plougonver|22|T|8,15||v:trail-des-pantouflards
2027-09-26|e|Automne Rose - Landéda|Landéda|29|T|7,12,21.1||v:automne-rose-landeda
2027-09-26|e|La Mahalonaise|Mahalon|29|T|8,14,21.1||v:la-mahalonaise
2027-09-26|e|La Virade de l'Espoir de Plomelin|Plomelin|29|T|4.6,6,8.8,10.5,12.8||v:la-virade-de-lespoir-de-plomelin
2027-09-26|a|Odysséa Brest|Brest|29|R|5,10||v:odyssea-brest
2027-09-26|e|Trail Brandanais|Saint-Brandan|22|T|8:93@9,12,13:170@12,21.1:290@14.2|9 à 14,20 €|v:trail-brandanais
2027-09-26|e|Trail De La Mignonne|Saint-Urbain|29|T|7.5:150,14,28||v:trail-de-la-mignonne
2027-09-26|e|Trails de Plouay|Plouay|56|T|8:150,16:385,25:780||v:trails-de-plouay
2027-09-28|e|Marathon Bleu|Plougonvelin|29|R|10,21.1,42.2||r:marathon-bleu-2027
2027-09-28|e|Ultra Vilain Trail|La Roche-Bernard|56|T|15:300,35,80:2000||r:ultra-vilain-trail-2027
2027-10-01|e|Ultra Trail de la Baie du Kernic|Plouescat|29|T|9,15,25,65||v:trail-de-la-baie-du-kernic
2027-10-02|a|Défi des Ponts du Morbihan|La Roche-Bernard|56|T|7:300||v:defi-des-ponts-du-morbihan
2027-10-02|e|Festi'trail Pom&musette|Plestan|22|T|5,10,15||v:festitrail-pommusette
2027-10-02|e|Octobre Rose - Plélauff|Plélauff|22|T|||v:octobre-rose-plelauff
2027-10-02|e|Trail des Kaolins|Quessoy|22|T|10,20||v:trail-des-kaolins
2027-10-02|e|Trail entre Menhirs et Chaos|Gomené|22|T|7:250,15:450||v:trail-entre-menhirs-et-chaos
2027-10-03|e|Course Nature Octobre Rose - Languenan|Languenan|22|T|||v:course-nature-octobre-rose-languenan
2027-10-03|e|Foulées de Kerozer|Saint-Avé|56|T|5,15:300,25:600||v:foulees-de-kerozer
2027-10-03|e|Kewenn Trail|Quéven|56|T|8,18,28||v:kewenn-trail
2027-10-03|a|La Trego'rose|Tréguier|22|T|||v:la-tregorose
2027-10-03|e|Les Lutins en Rose|Hanvec|29|T|6,11,20||v:les-lutins-en-rose
2027-10-03|e|Trail & Marche La Forest-Landerneau|La Forest-Landerneau|29|U|10,18||v:trail-marche-la-forest-landerneau
2027-10-03|e|Trail de Graces|Grâces|22|T|8@8|8 €|v:trail-de-graces
2027-10-03|e|Trail des Cartables|Carhaix-Plouguer|29|T|8@7,16@9|7 à 9 €|v:trail-des-cartables
2027-10-03|e|Trail des Myrtilles|Carnoët|22|T|10:320,20:550,34:840||v:trail-des-myrtilles
2027-10-03|a|Tro Enez Veur|Pleumeur-Bodou|22|R|3.2,10||v:tro-enez-veur
2027-10-08|e|La Vannetaise|Vannes|56|R|6||v:la-vannetaise
2027-10-09|e|Le 10K'arnag|Carnac|56|R|10||v:le-10karnag
2027-10-09|e|Le Kermithon|Matignon|22|T|10:175,21||v:le-kermithon
2027-10-09|e|Les Foulées Réguinoises|Réguiny|56|T|7@9,14@11|9 à 11 €|v:les-foulees-reguinoises
2027-10-09|e|Locqué Noz Trail|Locquénolé|29|T|9,16||r:locque-noz-trail-2027
2027-10-09|e|Trail de Coatloc'h|Scaër|29|T|8,14,24||v:tro-coatloch
2027-10-09|e|Trail de la Ria d'Etel|Nostang|56|T|6,15,17,25||v:trail-de-la-ria-detel
2027-10-09|e|Treustel Rose|Île-Tudy|29|T|5,7,9,12||v:treustel-rose
2027-10-10|e|Course M'ys Rose|Douarnenez|29|R|10||v:course-mys-rose
2027-10-10|a|La Leclerc Gouesnou|Gouesnou|29|R|5,10||v:la-leclerc-gouesnou
2027-10-10|e|Les Foulées Roses de Scaër|Scaër|29|T|6,8,10,14||v:les-foulees-roses-de-scaer
2027-10-10|e|Les petites foulées de la baie|Locquénolé|29|R|5@11,10@13|11 à 13 €|v:les-petites-foulees-de-la-baie
2027-10-10|e|Trail Nature Trémévenois|Tréméven|29|T|10:300,17:550||v:trail-nature-tremevenois
2027-10-10|e|Trail de la Patate - Ploeuc-L'Hermitage|Plœuc-L'Hermitage|22|T|3,8:206@7.8,14:300@10,21:500@13|7,80 à 13 €|v:trail-des-moulins-ploeuc-sur-lie
2027-10-10|e|Trail de la Vallée de la Sarre|Guern|56|T|10:250,15:410,21.1:650,42.2:1500||v:trail-de-la-vallee-de-la-sarre
2027-10-10|e|Trail du Yar|Trémel|22|T|10:190,17:330||v:trail-du-yar
2027-10-14|e|La Diagonale du Fou - 24h du Jerzual|Dinan|22|U|||v:la-diagonale-du-fou-24h-du-jerzual
2027-10-14|e|P'tit Run Girly Octobre Rose|Lannion|22|R|7||v:ptit-run-girly-octobre-rose
2027-10-16|e|Kastell Trail de Plomelin|Plomelin|29|T|13,23||v:kastell-trail-de-plomelin
2027-10-16|e|La Flori'noz|Saint-Alban|22|T|5,8,10,14||v:la-florinoz
2027-10-16|e|Le Dernier Homme Debout - Bretagne|Bohal|56|T|||v:le-dernier-homme-debout-bretagne
2027-10-16|e|Les Marcels à Plescop|Plescop|56|T|8||v:les-marcels-a-plescop
2027-10-16|e|Trail Hanté|Tréflaouénan|29|T|4.5||v:trail-hante
2027-10-16|e|Trail de Bobital|Bobital|22|T|7,15,30||v:trail-advevan-bobital
2027-10-16|e|Trail des Galochous|Péaule|56|T|7@7,13@13|7 à 13 €|v:trail-des-galochous
2027-10-16|e|Trails de la Vallée du Scorff|Cléguer|56|T|7.5:130,11:300,23:600,51:1400||v:trails-de-la-vallee-du-scorff
2027-10-16|c|Tro Park Tour|Le Tour-du-Parc|56|T|7@7,12@12|7 à 12 €|k:tro-park-tour-2027/running-course-a-pied/1703796032765-4
2027-10-16|a|Ultra Tour de la Ria d'Étel|Locoal-Mendon|56|T|33,80||v:ultra-tour-de-la-ria-detel
2027-10-17|e|Course et marche La Josselinaise des femmes|Josselin|56|R|6||v:course-et-marche-la-josselinaise-des-femmes
2027-10-17|e|Course-Marche Octobre Rose - Mellac|Mellac|29|R|||v:course-marche-octobre-rose-mellac
2027-10-17|e|La Pencranaise Trail|Pencran|29|T|8,13,20||v:la-pencranaise-trail
2027-10-17|e|La Pontivyenne|Pontivy|56|T|7||v:la-pontivyenne
2027-10-17|e|La Run'Ploum|Ploumoguer|29|T|5,10.5,20,30||v:la-runploum
2027-10-17|a|Les Foulées de la Petite Mer|Riantec|56|T|10:30||v:les-foulees-de-la-petite-mer-riantec
2027-10-17|e|Lou Anne|Pleumeur-Bodou|22|T|11,60,61,70,80,90||v:lou-anne
2027-10-17|e|Trail Le Foeil|Le Fœil|22|T|8,10,15,22||v:noz-trail-le-foeil
2027-10-17|e|Trail de Buhulien|Lannion|22|T|8,16||v:trail-de-buhulien
2027-10-19|e|Corsa Tour - Plérin|Plérin|22|R|8||v:corsa-tour-plerin
2027-10-23|e|Foulées d'Automne|Hillion|22|T|12,23||v:foulees-dautomne-saint-rene
2027-10-23|e|Trail Nocturne d'Halloween - Saint-Divy (29)|Saint-Divy|29|T|10,30||v:trail-nocturne-dhalloween-saint-divy-29
2027-10-23|e|Trail Relais des Chapelles 56|Cléguer|56|T|6,25,75||v:trail-relais-des-chapelles-56
2027-10-23|a|Trail Urbain Lamballe Armor|Lamballe-Armor|22|U|||v:trail-urbain-lamballe-armor
2027-10-23|e|Trail des Chapelles - Plestin-les-Grèves|Plestin-les-Grèves|22|T|10,17:400,25:500||v:trail-des-chapelles-plestin-les-greves
2027-10-23|e|Trail des Sorciers|Loyat|56|T|9,14,24||v:trail-des-sorciers
2027-10-24|e|Corrida de Landivisiau|Landivisiau|29|R|5,10||r:corrida-de-landivisiau-2027
2027-10-24|e|Land’en Roz|Landaul|56|R|8||v:landen-roz
2027-10-24|e|Trail Un Sourire dans les Baskets|Saint-Péver|22|T|10:260,21.5:350||v:trail-du-bois-davaugour
2027-10-24|e|Trail de Pleyben|Pleyben|29|T|5:70,15:300,44:900||v:trail-de-pleyben
2027-10-24|e|Trail des Saveurs|Grand-Champ|56|T|9:106,12:122||v:trail-des-saveurs
2027-10-29|e|Infinity Trail Camaret-sur-Mer|Roscanvel|29|T|||v:infinity-trail-camaret-sur-mer
2027-10-30|e|Kelan O'Lantern - Les Boucles d'Halloween|Calan|56|T|||v:kelan-olantern-les-boucles-dhalloween
2027-10-30|e|Kemper Urban Noz Trail|Quimper|29|U|15||v:kemper-urban-noz-trail
2027-10-30|e|Les Foulées Hantées du Quillio|Le Quillio|22|U|5@5.8,10@11|5,80 à 11 €|v:les-foulees-hantees-du-quillio
2027-10-30|e|Trail Nocturne - La Casse-Pattes de l'Enfer|La Roche Jaune|22|U|5.5,11||v:trail-nocturne-la-casse-pattes-de-lenfer
2027-10-30|e|Trail des Jambes|Allaire|56|T|9:103,12:138,17:250,25:557||r:trail-des-jambes-2027
2027-10-31|e|Banaleg Trail|Bannalec|29|T|8:150@9,15|9 €|v:banaleg-trail
2027-10-31|e|Color Run - Plancoët|Plancoët|22|R|5||v:color-run-plancoet
2027-10-31|e|Trail de la Baie de Quiberon|Quiberon|56|T|11,21,45||r:trail-de-la-baie-de-quiberon-2027
2027-11-04|e|Foulées Pluguffanaises|Pluguffan|29|T|21||r:foulees-pluguffanaises-2027
2027-11-05|e|Breizh Backyard Odyssee|Ploemeur|56|T|||v:breizh-backyard-odyssee
2027-11-07|e|Endorun Coeur de Bretagne au Faouët|Le Faouët|56|T|7,12||v:endorun-coeur-de-bretagne-au-faouet
2027-11-07|e|La Course de l'Ours|Tréguier|22|T|13:215||v:la-course-de-lours
2027-11-07|e|Trail de Brec'h|Brech|56|T|9.5:150,16:250,24:440||v:trail-de-brech
2027-11-09|e|Semi-marathon de Plouguin|Plouguin|29|R|5,10||v:semi-marathon-et-10km-de-plouguin
2027-11-11|e|Trail Tro Bro Melrant (TTBM)|Melrand|56|T|8.5:250,15:450,28:780,45:1350,65:1600||v:trail-tro-bro-melrant-ttbm
2027-11-11|a|Trail de Plaintel|Plaintel|22|T|6.5:110,12:270,25:730,42.2:1100||v:trail-de-plaintel
2027-11-13|e|Dans les Pas de Clément|Cavan|22|T|12:75||v:dans-les-pas-de-clement
2027-11-13|e|La Corrida de l'Espoir|Loudéac|22|R|5,10||v:la-corrida-de-lespoir
2027-11-13|e|La Foetadenn|Saint-Brieuc|22|T|7:100,13:400,22:750||v:ar-foetadenn
2027-11-13|e|Noz Trail Grand Champ|Grand-Champ|56|T|13,25||v:noz-trail-grand-champ
2027-11-13|e|Plougastel Noz Trail|Plougastel-Daoulas|29|T|10:136,16:316@10|10 €|v:plougastel-noz-trail
2027-11-13|e|Trail des 3 Rivières|Le Mené|22|T|9,16||v:trail-3-rivieres
2027-11-14|e|Plogastrail|Plogastel-Saint-Germain|29|T|5:150@6.8,12:300@11,22|6,80 à 11 €|v:trail-plogastrail
2027-11-14|e|Saint-Pol-Morlaix|Morlaix|29|R|22||v:saint-pol-morlaix
2027-11-18|e|Aperun Movember - Lannion|Le Rusquet|22|R|9||v:aperun-movember-lannion
2027-11-19|e|La Quévert Luisante|Quévert|22|T|9@9,12@11|9 à 11 €|v:la-quevert-luisante
2027-11-19|e|Trail des Animaux de Lumière|Pont-Scorff|56|T|11||v:trail-des-animaux-de-lumiere
2027-11-20|e|Breizh Zombie Run|Ambon|56|T|||v:breizh-zombie-run
2027-11-20|e|Gisèle Run|Questembert|56|R|||v:gisele-run
2027-11-20|e|Henantrail|Hénanbihen|22|T|8.5,16,26||v:trail-nocturne-henanbihen
2027-11-20|e|Mélar Noz Trail|Plouzélambre|22|T|8:150,14:250||v:melar-noz-trail
2027-11-20|e|Testing et Reco du Menestrail|Moncontour|22|T|12||v:testing-et-reco-du-menestrail
2027-11-20|e|Trail de la Vallée des Seigneurs|Saint-Renan|29|T|12,13,24,37,42.2||v:trail-de-la-vallee-des-seigneurs
2027-11-21|e|La Course des Mariannes|Crozon|29|R|8||r:la-course-des-mariannes-2027
2027-11-21|e|La K'impériale|Quimper|29|T|6,9,13||v:la-kimperiale
2027-11-21|e|Pluguff'an Trail|Pluguffan|29|T|6@8,14@11|8 à 11 €|v:pluguffan-trail
2027-11-21|e|Trail de Saint-Nolff|Saint-Nolff|56|T|8:150,15:400,28:550||v:trail-de-saint-nolff
2027-11-21|e|Trail de la Vallée des Moulins Lanhouarneau|Lanhouarneau|29|T|4,8,12@14.2|14,20 €|v:trail-de-la-vallee-des-moulins-lanhouarneau
2027-11-21|e|Écotrail des Châteaux|Quintin|22|T|10:170,20:350||v:ecotrail-des-chateaux
2027-11-27|e|Corrida de Paimpol|Paimpol|22|R|5@10,9.9@12|10 à 12 €|v:corrida-de-paimpol
2027-11-27|e|Foulées Roxédoises|Val d'Oust|56|T|9,11.7,13||v:foulees-roxedoises
2027-11-27|e|Lauzach by Night|Lauzach|56|T|8,15||v:lauzach-by-night
2027-11-27|e|Noz Trail des Lutins|Huelgoat|29|T|6.5,10,12,22.5||v:noz-trail-des-lutins
2027-11-28|e|Hopithon|Hôpital-Camfrout|29|T|7:130,13:250,20:400||v:hopithon
2027-11-28|e|Kerpape Noz Trail|Ploemeur|56|T|8,15||r:kerpape-noz-trail-2027
2027-11-28|e|Les Foulées du Pont du Bonhomme|Kervignac|56|R|10||v:les-foulees-du-pont-du-bonhomme
2027-11-28|c|Marathon de l'Élorn|Landerneau|29|R|||f:marathon-de-l-elorn
2027-11-28|e|Trail de Pontivy|Pontivy|56|T|7,11,19||v:trail-de-pontivy
2027-11-28|e|Trail de Runan|Runan|22|T|7@8,12@10|8 à 10 €|v:trail-de-runan
2027-11-28|e|Trail de la Vallée du Goëlo|Ploufragan|22|T|9||v:trail-de-la-vallee-du-goelo
2027-11-28|e|Trail du Haut Pays Bigouden|Pouldreuzic|29|T|12,24||v:trail-du-haut-pays-bigouden
2027-11-28|e|Trail du Loperhethon|Loperhet|29|T|9:104,16,25:404||v:trail-du-loperhethon
2027-11-28|e|Trail du Telethon - Plonévez-Porzay|Plonévez-Porzay|29|T|5,10||v:trail-du-telethon-plonevez-porzay
2027-11-30|e|Foulées Muzillacaises|Muzillac|56|R|10||r:foulees-muzillacaises-2027
2027-11-30|e|Trail des Collines Bleues|Châteaulin|29|T|8,14:400||r:trail-des-collines-bleues-2027
2027-12-03|e|Treffléthon|Treffléan|56|T|11||v:trefflethon
2027-12-04|e|Corrida de Lanvollon|Lanvollon|22|T|9.9||v:corrida-de-lanvollon
2027-12-04|e|Courons/Marchons pour le Téléthon - Saint-Jean-la-Poterie|Saint-Jean-la-Poterie|56|T|7,10||v:couronsmarchons-pour-le-telethon-saint-jean-la-poterie
2027-12-04|e|Les Ribines de l'Aber Ildut|Plouarzel|29|T|8,15,24||v:les-ribines-de-laber-ildut
2027-12-04|e|Menestrail|Moncontour|22|T|7,14,24,34,54||v:menestrail
2027-12-04|a|Ploeren Endurance|Ploeren|56|R|||v:24h-12h-6h-de-ploeren
2027-12-04|e|Trail du Téléthon - Rédéné|Rédené|29|T|8.1,15.7||v:foulees-redenoises
2027-12-04|e|Téléthon - Hent Melen|Quimper|29|R|7.5:104||v:telethon-hent-melen
2027-12-04|e|Téléthon Endurance - Languidic|Languidic|56|R|7||v:telethon-defirun-languidic
2027-12-05|e|Cross de l'Iroise Athlétisme|Lampaul-Plouarzel|29|T|5.2,5.7||v:cross-de-liroise-athletisme
2027-12-05|e|La Résilience Run - Guipavas|Guipavas|29|R|11||v:la-resilience-run-guipavas
2027-12-05|a|Le Défi de Kervallon|Brest|29|T|5,10||v:le-defi-de-kervallon
2027-12-05|e|Trail Urbain de Lannion|Lannion|22|U|5@8,10@11|8 à 11 €|v:trail-urbain-de-lannion
2027-12-05|e|Trail et Marche Nordique du Haras National d'Hennebont|Hennebont|56|T|7.7:97,12:211,15:299||v:trail-du-haras-national-dhennebont
2027-12-10|e|Corrida de Noël - Auray|Auray|56|R|8||v:corrida-de-noel-auray
2027-12-10|e|Kerzou'trail|Landivisiau|29|U|5,10||v:kerzoutrail
2027-12-10|e|Père Noz Trail|Plougastel-Daoulas|29|T|||v:pere-noz-trail
2027-12-11|e|Corrida Quintinaise|Quintin|22|R|5,9.9||v:corrida-quintinaise
2027-12-11|e|Course aux Dahus|Le Mené|22|T|8,15||v:course-aux-dahus-saint-gilles-du-mene
2027-12-11|e|Korrida de Lesneven|Lesneven|29|T|7.5||v:korrida-de-lesneven-concours-du-meilleur-deguisement
2027-12-11|e|La Sale Caractère|Josselin|56|U|12||v:la-sale-caractere
2027-12-11|e|Noz Caval'cade|Brest|29|T|15:153||v:noz-cavalcade
2027-12-11|e|Trail des lucioles|Glomel|22|T|6:34,10:77,15:110||v:trail-des-lucioles
2027-12-12|e|Cross du Corniguel|Quimper|29|T|5.9||v:cross-du-corniguel
2027-12-12|e|Les Foulées Questembertoises|Questembert|56|R|10||v:les-foulees-questembertoises
2027-12-12|e|Les Foulées de Noël de St Edern - Plouédern|Plouédern|29|T|8:69,12,14:116||v:les-foulees-de-noel-de-st-edern-plouedern
2027-12-12|e|Randonnée & Trail de Noël - Pleucadeuc|Pleucadeuc|56|T|10,18||v:randonnee-trail-de-noel-pleucadeuc
2027-12-12|e|Sep'arty|Tréguier|22|T|10||r:sep-arty-2027
2027-12-12|e|Trail de Noel - Quimper|Quimper|29|T|6,16||v:trail-de-noel-quimper
2027-12-18|e|Corrida de Morlaix|Morlaix|29|R|9.5||v:corrida-de-morlaix
2027-12-18|e|Courses Festives de Noël - Caden|Caden|56|R|7||v:courses-festives-de-noel-caden
2027-12-18|e|Foulées de Noël - La Motte|La Motte|22|R|8||v:foulees-de-noel-la-motte
2027-12-18|e|La Didermen|Santec|29|T|||v:la-didermen
2027-12-18|e|Nocturne de la Vallée Verte|Jugon-les-Lacs|22|T|6.6,11.7||v:nocturne-de-la-vallee-verte
2027-12-18|e|Rando Trail de Noel - Plédran|Plédran|22|T|8,15||v:rando-trail-de-noel-pledran
2027-12-19|e|Corrida de Plouarzel|Plouarzel|29|R|5,10||v:corrida-de-plouarzel
2027-12-19|e|Trail entre Landes et Justice|Saint-Jean-Brévelay|56|T|11:250,18:500,30:1000||v:trail-entre-landes-et-justice
2027-12-25|e|Les 12 Heures de Beffou|Loguivy-Plougras|22|T|84||v:les-12-heures-de-beffou
2027-12-26|e|Corrida Vannetaise|Vannes|56|R|8.4||v:corrida-vannetaise
2027-12-26|e|La Corrida de Quimper|Quimper|29|R|6,9.2||v:la-corrida-de-quimper`;

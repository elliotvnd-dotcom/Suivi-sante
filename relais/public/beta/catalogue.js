/* Catalogue des courses 2027 des Hauts-de-France. Relevé le 26 décembre 2026 auprès des organisateurs, des plateformes d'inscription et de calendriers publics.
   Une ligne : date | statut (c confirmée, a annoncée, e estimée ou sources en désaccord) | nom | ville | département | type (T trail, R route, U urbain) | formats km:D+@prix | prix de l'événement | lien | résumé | ajoutée le (AAAA-MM-JJ, seulement pour une course ajoutée lors d'une mise à jour : elle porte « Nouveau » pendant 30 jours)
   Liens abrégés : a: inscription Adeorun, r: fiche RunRun, l: fiche lille.run, v: fiche running.life, m: fiche Miles Republic */
const CATALOGUE=`
2027-01-09|c|Cross Detox|Le Portel|62|T|3,5,10|8 à 11 €|a:cross-detox
2027-01-09|c|Le 13 de Blaincourt|Blaincourt-lès-Précy|60|T|7:220,13:400|11 €|a:le-13-de-blaincourt
2027-01-09|a|Les Foulées de Mons-Boubert|Mons-Boubert|80|R|3,10
2027-01-10|c|Cross de l'Épiphanie|Colembert|62|T|5.5:80@9,8:140@9|6 à 10 €|a:cross-de-lepiphanie
2027-01-10|a|AMP Trail de Saint-Fuscien|Saint-Fuscien|80|T|8:65@8,16:90@10,24:285@12|8 à 12 €|r:amp-trail-de-saint-fuscien-2027
2027-01-16|a|Sur les Traces de Vauban|Gravelines|59|T|10:100@16,15:130@21,25:200@31|16 à 31 €|https://www.surlestracesdevauban.fr/|Trail autour des fortifications de Gravelines. Première manche du Challenge Nord Évasion 2027. Prix valables jusqu'au 8 janvier, puis 20, 25 et 35 €.
2027-01-16|a|Trail de la Glissoire|Avion|62|T|8:110@8,16:220@16|8 à 16 €|r:trail-de-la-glissoire
2027-01-17|c|Trail des 2 Baies (D2B)|Le Touquet-Paris-Plage|62|T|11.5:70,23.5:150,39.5:350|dès 16 €|m:trail-des-2-baies-d2b-753|Trail d'hiver au départ du Touquet, entre plages, dunes et forêt. Départs à 8 h pour le 39,5 km, 10 h pour le 23,5 km et 11 h 30 pour le 11,5 km.
2027-01-23|e|Étampes Trolls|Étampes-sur-Marne|02|T|10:280,20:650|dès 10 €|r:etampes-trolls-2027
2027-01-23|a|Tamp'Trolls|Nesles-la-Montagne|02|T|13.8:400
2027-01-24|c|Trail du Château de Pierrefonds|Pierrefonds|60|T|13:290,27:600|22 à 31 €|a:trail-pierrefonds|Trail en forêt au pied du château. Inscriptions sur liste d'attente au moment du relevé.
2027-01-24|e|Trail des Zèbres|Fouquières-lès-Lens|62|T|10:100@10,15@13,20:200@16||r:trail-des-zebres-2027
2027-01-24|a|Le Trail des Lapins|Labeuvrière|62|T|7:150@10,13:300@15,19:450@20|10 à 20 €|m:le-trail-des-lapins-15140|Les trois formats étaient complets au moment du relevé.
2027-01-24|a|Trail des Moines de Fourmies|Fourmies|59|T|7.5@8,11,15:137@12|dès 8 €|m:trail-des-moines-15307
2027-01-30|c|Trail des Lucioles|Aizy-Jouy|02|T|10:250|11 €|a:trail-des-lucioles|Affiché complet au moment du relevé.
2027-01-30|a|Trail du Renard Givré|Cottenchy|80|T|10:180@12,20:400@22|12 à 22 €|m:trail-du-renard-givre-18117
2027-01-31|e|10 km du Ravensberg|Bailleul|59|T|10:110@12|12 €|m:10-km-du-ravensberg-846|Le 10 km est annoncé complet. Les sources donnent le 30 ou le 31 janvier.
2027-01-31|a|Trail du Plateau de Grévillers|Grévillers|62|T|8.8:100@10,19:200@15||r:trail-du-plateau-de-grevillers-2027
2027-01-31|a|Trail du Caillou|Saint-Waast|59|T|13:112@13,23:330@16,32:415@21||m:trail-du-caillou-969|Certains calendriers donnent encore le 7 février à Sebourg.
2027-01-31|a|La CapSolid'Erre|Doullens|80|T|8:70@18,17:200@20|18 à 20 €|m:la-capsoliderre-18116
2027-02-06|c|La Nuit du Clermontrail|Clermont|60|T|10:250,20:500|11 à 23 €|a:clermontrail|Trail de nuit, à la lampe frontale.
2027-02-07|c|6 Miles de Pont-de-Briques|Saint-Étienne-au-Mont|62|R|3,10@9|10 €|a:6-miles-de-pont-de-briques
2027-02-07|a|Les Foulées Méaultoises|Méaulte|80|R|5@8,10@10|8 à 10 €|m:les-foulees-meaultoises-943
2027-02-07|a|Arena Terril Trail|Noyelles-sous-Lens|62|T|7.5:120@7,14.2:200@10|7 à 10 €|m:arena-terril-trail-15249|Les deux formats étaient complets au moment du relevé.
2027-02-07|a|Crapahute des bas champs|Herlies|59|T|10.5:35||m:crapahute-des-bas-champs-13018|Trail à Herlies, sur 10,5 km. Montée estimée d’après un tracé GPS trouvé en ligne.
2027-02-07|a|La Rincette|Ennevelin|59|T|10:50@15,15:50@20|15 à 20 €|m:la-rincette-18614
2027-02-14|a|Cassel, montagne d'un jour|Cassel|59|T|15.3:483@14|14 €|l:cassel-montagne-d-un-jour-2027|Des montées répétées du mont Cassel : un des 15 km les plus vallonnés du Nord. Bon entraînement aux côtes.
2027-02-14|c|La Valentine|Compiègne|60|T|6@12,12@15|9 à 17 €|a:la-valentine
2027-02-20|c|Course du Fort de Petite-Synthe|Dunkerque|59|R|5@8,10@8|9 à 11 €|a:course-du-fort-de-petite-synthe
2027-02-21|c|Trail du Blanc Pignon|La Calotterie|62|T|10:200,15:280,30:600|2 à 17 €|a:trail-du-blanc-pignon2027
2027-02-21|c|Course des Deux Vallées|Le Plessis-Brion|60|T|8@8|2 à 9 €|a:course-des-deux-vallees
2027-02-21|a|La Route du Sourire|Lestrem|62|T|5.1@8,10.9:15@10,30:80@16|8 à 16 €|m:la-route-du-sourire-862
2027-02-28|c|10 km de Morcourt|Morcourt|02|R|5,10|4 à 11 €|a:10-km-de-morcourt|Course sur route au label régional bronze.
2027-03-06|c|Trail des Gladiateurs|Clairoix|60|T|10:250@12,20:850@17|8 à 27 €|a:trail-des-gladiateurs
2027-03-07|c|Trail du Val Joly|Eppe-Sauvage|59|T|10:130@15,18:310@19,26:460@24,35:560@29|5 à 25 €|https://trailvaljoly.com|Trail en Avesnois, autour du lac du ValJoly. Barrière de 2 h 50 au 20e km sur le 35 km.
2027-03-07|c|Fleurbaix j'y cours|Fleurbaix|62|R|10,16,21.1|env. 15 €|https://fleurbaixjycoursjymarche.com|10 km au label argent, qualificatif pour les championnats de France, semi au label bronze. Le 16 km est un trail.
2027-03-07|c|Les Foulées Guînoises|Guînes|62|R|5@7,10@14|8 à 16 €|a:les-foulees-guinoises
2027-03-07|a|Cottenchy Trail|Cottenchy|80|T|13.2:160,17.2:200,29.2:530|dès 13 €|r:cottenchy-trail-2027
2027-03-07|a|Urban Trail Wallers-Arenberg|Wallers|59|U|10:30@10||r:urban-trail-wallers-arenberg-2027|Trail urbain à Wallers, sur 10 km. Montée estimée d’après un tracé GPS trouvé en ligne.
2027-03-13|c|Foulées Nocturnes de la Saint-Patrick|Clairmarais|62|T|6:38,9,12:90,21:162,27|10 à 33 €|a:lesfouleesnocturnes|Course de nuit près de Saint-Omer, sur le thème de la Saint-Patrick.
2027-03-13|c|Les 10 du Fliers|Rang-du-Fliers|62|R|5,10|7 à 8 €|a:les-10-du-fliers
2027-03-14|c|Semi et Trails de la Terre des 2 Caps|Marquise|62|T|12,21.1:237@16,31:446@26|14 à 29 €|a:semi-marathon-et-trails-de-la-terre-des-2-caps|Dans l'arrière-pays des caps Gris-Nez et Blanc-Nez. Le 21,1 km est un semi, les autres formats sont des trails.
2027-03-14|c|Trail Les Foulées Incendiaires|Hucqueliers|62|T|6:110@12,13:275@18,18:430@24|4 à 26 €|a:trail-les-foulees-incendiaires|Trail à Hucqueliers, avec 3 formats de 6 à 18 km. Montée estimée d’après un tracé GPS trouvé en ligne.
2027-03-14|c|Foulées du Stadium|Grande-Synthe|59|R|5,10|jusqu'à 10 €|a:foulees-du-stadium
2027-03-14|c|La Jaux-Viale|Jaux|60|T|5:120,9:160|8 à 12 €|a:jaux-viale
2027-03-14|a|Semi-Marathon de Villers|Villers-Saint-Frambourg|60|R|10,21.1||v:semi-marathon-de-villers
2027-03-14|a|Semi de la Coulée Verte|Salouël|80|R|10.6,21.1@21|dès 21 €|m:semi-marathon-de-la-coulee-verte-4502
2027-03-14|c|Trail des Mineurs|Grenay|62|T|11:120@13,16:350@18,21:450@20|13 à 20 €|m:trail-des-mineurs-1176|Trail de terrils à Grenay. Les 11 et 21 km étaient complets et le 16 km fermé au moment du relevé.
2027-03-14|e|Foulée Liesse Marle|Liesse-Notre-Dame|02|R|5@11,21.1@17||r:foulee-liesse-marle-2027
2027-03-14|e|L'Ultra Selle Pied|Conty|80|T|6:60@6,12:90@9,22:310@16,36:460@25,50:720@30,75:1050@50|6 à 50 €|m:ultra-selle-pied-15248|Les sources donnent le 14 ou le 28 mars. Formats complets ou fermés au moment du relevé.
2027-03-14|a|Foulées de la Saint-Patrick|Verquin|62|T|6:50@6,10:90@10,19@17|6 à 17 €|m:les-foulees-de-la-saint-patrick-954
2027-03-14|a|La P'tite Vadrouille|Agnetz|60|T|12:300,19:520@19,38:1150@28|dès 19 €|m:la-ptite-vadrouille-4582
2027-03-20|c|Trail des Culottes Courtes|Montcavrel|62|T|8.5:150,18.5:350,28.5:600|4 à 23 €|a:trail-des-culottes-courtes
2027-03-20|a|Urban Trail de Lille|Lille|59|U|5@15,8@18,10:100@20|15 à 20 €|m:urban-trail-de-lille-6199|Parcours urbain dans Lille.
2027-03-20|a|Trail de la Lune Bleue|Ailly-sur-Noye|80|T|10:200@13,17:350@19,25:500@29|13 à 29 €|m:trail-de-la-lune-bleue-4540|Départs entre 19 h 45 et 20 h 15. Formats complets au moment du relevé.
2027-03-20|e|Les Foulées des Rencontres Brayonnes|Flavacourt|60|R|5,12,15||v:les-foulees-des-rencontres-brayonnes
2027-03-21|c|Marathon Calais XXL|Calais|62|R|10@15,21.1@30,42.2@50|15 à 50 €|a:marathon-calais-xxl|Marathon entre le cap Blanc-Nez et le front de mer de Calais. Départs à 8 h (marathon), 9 h (10 km) et 10 h (semi). Frais de service en plus.
2027-03-21|c|Courir à Merville (La Mervilleuse)|Merville|59|R|5@7,10@10,21.1:10@16|7 à 16 €|m:la-mervilleuse-2616
2027-03-21|c|Trail Évasion en Pays de Lumbres|Seninghem|62|T|10:160@9,15:250@12,23:400@16,34:600@19|4 à 21 €|a:trail-evasion-de-seninghem
2027-03-21|c|Trail des Aigles|Gouvieux|60|T|9:10@11,15:130@18|12 à 20 €|a:trail-des-aigles
2027-03-21|a|Trail des Terrils du 11/19|Loos-en-Gohelle|62|T|11:250@9,19:500@11|9 à 11 €|m:le-trail-des-foulees-des-ecoles-6135|Au pied des terrils jumeaux, les plus hauts du bassin minier.
2027-03-21|e|Marathon La Fortifiée|Parfondeval|02|T|42.2:500@35|35 €|m:la-fortifiee-4403
2027-03-21|a|Printanières de Saultain|Saultain|59|R|5@6,10@7,20|dès 6 €|m:les-printanieres-de-saultain-1069
2027-03-21|a|Escape Run|Douai|59|U|14||v:escape-run-douai
2027-03-21|e|Trail des P'tites Lucioles|Saint-Germain-la-Poterie|60|T|12:250@12,17:350||r:trail-des-p-tites-lucioles-2027
2027-03-21|a|Trail des Givrés|Lapugnoy|62|T|12:180@12,21,28|dès 12 €|m:trail-des-givres-4295
2027-03-27|c|La F-Day Run|Saint-Martin-Boulogne|62|R|5,10|jusqu'à 11 €|a:la-fday-run
2027-03-27|a|Trail La Dimontoise|Dimont|59|T|11:240@10,20:360@15,28:480@18|10 à 18 €|m:trail-la-dimontoise-18616
2027-03-27|a|Trail de la Transylvestre|Eppe-Sauvage|59|T|7:129,10:213,20:383|dès 10 €|v:trail-de-la-transylvestre
2027-03-27|a|Bier Run|Douvrin|62|R|7:15,14|dès 7 €|r:bier-run-2027|Course sur route à Douvrin, avec 2 formats de 7 et 14 km. Montée estimée d’après un tracé GPS trouvé en ligne.
2027-03-27|e|Urban Trail d'Amiens|Amiens|80|U|10@12||v:urban-trail-damiens|Les sources donnent le 6 ou le 27 mars.
2027-03-28|c|Défi Trails Lillois|Lille|59|T|8:90@17,15:90@23,30:240@28,45:290@38|13 à 38 €|https://seven-lille.com|Trois jours de courses, du 26 au 28 mars. L'Extrême Lillois du dimanche est roulant, avec peu de dénivelé. Des nocturnes de 12 et 23 km ont lieu le vendredi. Les prix baissent si tu t'inscris avant le 31 décembre.
2027-03-28|c|Les Foulées Impériales|Compiègne|60|R|10|20 €|a:foulees-imperiales
2027-03-28|c|Trail du Pays de Samer|Samer|62|T|10@8,17@15,22@20|9 à 22 €|a:trail-du-pays-de-samer
2027-03-28|c|Sur les Traces de David|Valhuon|62|T|10,20|dès 7 €|r:sur-les-traces-de-david-2027
2027-03-28|a|Alternative Watten-Cassel|Watten|59|R|21.1:285@23||r:alternative-watten-cassel-2027
2027-03-28|a|Trail de Rejet-de-Beaulieu|Rejet-de-Beaulieu|59|T|5@5,10@10,15@10,25:100@12|5 à 12 €|m:trail-de-rejet-de-beaulieu-18335
2027-03-28|a|Daq'trail|Quelmes|62|T|13:100,19:200,29:338,35:400,47|dès 4 €|m:daq-trail-6028
2027-04-02|c|Urban Trail de Neufchâtel-Hardelot|Neufchâtel-Hardelot|62|U|10@15|17 €|a:urban-trail-de-neufchatel-hardelot
2027-04-03|c|Trail des Épeutnaerts|Moringhem|62|T|11.4:165,20.8:335|11 à 17 €|a:trail-des-epeutnaerts
2027-04-03|c|Soli'Trail Picard|Pontpoint|60|T|7,13:212,21:355|8 à 23 €|a:solitrailpicard
2027-04-03|a|Lap's Trail Festival|Vieux-Moulin|60|T|8:181@12,12:269@17||m:lapstrail-8768
2027-04-03|a|Trail des Coteaux de l'Aa|Wavrans-sur-l'Aa|62|T|7.3:100@6,10.9:349,12.2:155@6,15:411@20|dès 6 €|m:trail-des-coteaux-ce-l-aa-17881
2027-04-04|c|Trail des Braves|Vimy|62|T|12:202,23:405@20,42:587@38|dès 20 € (23 km)|https://www.traildesbraves.fr/|Trail autour de Vimy et de ses lieux de mémoire. Environ 3 600 dossards sur trois formats.
2027-04-04|c|La Senlis'Oise|Senlis|60|T|5:28,10:50,20:100|5 à 25 €|a:la-senlisoise
2027-04-04|c|Semi-Marathon du Carnaval|Dunkerque|59|R|10@11.34,21.1@19.74|11 à 20 €|a:semi-marathon-du-carnaval|Semi à 9 h 15 et 10 km à 9 h 45, à Dunkerque.
2027-04-04|c|La Flines Équipe|Flines-lez-Raches|59|R|5@10.29,10@13.44,21.1@23.9|10 à 24 €|a:la-flines-equipe|Semi au label bronze, avec des formules en duo.
2027-04-04|c|Trail de la Vallée de la Course|Bezinghem|62|T|5:150,12,25|4 à 19 €|a:trail-de-bezinghem
2027-04-04|a|Foulées Nature de Roncq|Roncq|59|R|5@6,10@12,21.1@15|6 à 15 €|m:les-foulees-nature-4828
2027-04-04|e|Citarun|Lille|59|R|5,10||r:citarun-2027
2027-04-04|a|Trail la Rigol'hard|Billy-Berclau|62|T|10:100@8,16:170@14,24:200@22|8 à 22 €|m:trail-la-rigolhard-4822
2027-04-04|e|Couv'run|Couvron-et-Aumencourt|02|T|9,15:150,27:350,43:800|dès 1 €|r:couv-run-2027
2027-04-09|a|Course contre le Cancer Cheer Up EDHEC|Lille|59|R|5@5,10@6,15@7||r:course-contre-le-cancer-cheer-up-edhec-2027|Course caritative.
2027-04-10|c|Trail des Moines|Les Rues-des-Vignes|59|T|7:100@12,14:200@21,25:300@30,42@40|12 à 40 €|m:trail-des-moines-de-labbaye-de-vaucelles-9245|Au départ de l'abbaye de Vaucelles, dans le Cambrésis. Manche du Challenge Nord Évasion. Les 7, 14 et 42 km étaient complets et le 25 km fermé au moment du relevé.
2027-04-10|a|Lille de Départ|Lille|59|R|5@9,10@13||r:lille-de-depart
2027-04-11|c|Trail de la Ligne Rouge|Thiescourt|60|T|10:190@12,21:440@21,43:920@38,101:1360@75|13 à 78 €|a:trail-ligne-rouge|Sur l'ancienne ligne de front de 14-18. Certains calendriers donnent encore le 16 mai : la date retenue est celle de la page d'inscription.
2027-04-11|c|Trail de l'Ail Fumé|Arleux|59|T|8:50,13,23:100|8 à 17 €|a:trail-de-lail-fume
2027-04-11|a|Courir pour le Plaisir|Saint-Quentin|02|R|5:10@8,21.1:30|dès 8 €|m:courir-pour-le-plaisir-4804
2027-04-11|a|Trail de la Vallée de la Thure|Cousolre|59|T|12.5:326@12,16:396@16,30:551@30,42:851@42|12 à 42 €|m:trail-de-la-vallee-de-la-thure-993
2027-04-11|a|Les Foulées Argentées|Bondues|59|R|6@8,10@10||r:les-foulees-argentees-2027
2027-04-11|a|Le Trail des Zikos|Airaines|80|T|12:120@10,20:250@15|10 à 15 €|m:trail-des-zikos-18080
2027-04-11|a|Trail des Anguillères|Frise|80|T|5@10,14:138@15,27:314@20,42:422@25|10 à 25 €|m:trail-des-anguilleres-4550|Au bord des étangs de la Haute Somme. Un autre calendrier donne le 28 mars.
2027-04-11|a|Trail de la Fontaine Saint-Pierre|Salency|60|T|7:100@8,14:400@14,22:600@18
2027-04-12|e|Urban Trail de Caudry|Caudry|59|U|13.5@20||r:urban-trail-de-caudry-2027
2027-04-17|a|Trail Enguerrand|Coucy-le-Château-Auffrique|02|T|10@9,16:340@15,30:620@24|9 à 24 €|m:trail-enguerrand-7574
2027-04-17|a|Trail du Chardon|Angres|62|T|8:120@8,19:300@17,29:500@26,45:900@39|8 à 39 €|m:trail-du-chardon-6791|Les 8, 19 et 29 km étaient complets au moment du relevé.
2027-04-18|c|Nord Trail Monts de Flandres (NTMF)|Saint-Jans-Cappel|59|T|13:300@26,25:540@37,30:730@42,42:1040@55,59:1210@62,80:1570@80,115:2385@105|26 à 105 €|https://www.nordtrailmontsdeflandres.com|Le grand rendez-vous du trail dans les monts de Flandres. Départ du 42 km à 10 h, barrière à 18 h 30. La course a été avancée du 25 au 18 avril : certaines pages, dont le règlement, affichent encore l'ancienne date.
2027-04-24|c|La Douze, Géants du Nord|Givenchy-en-Gohelle|62|T||90 €|l:la-douze-geants-du-nord-2027|Course de 12 heures, sur des boucles de 5,5 km (85 m de montée) à 19,2 km (330 m).
2027-04-24|c|Trail de la Montagne de Gury|Gury|60|T|12:200|7 à 14 €|a:rando-montagne-de-gury-12km
2027-04-24|a|La Sarrazine|Tournehem-sur-la-Hem|62|T|12:240@8,21.1:350@14||v:la-sarrazine
2027-04-25|c|Marathon de la Mer|Boulogne-sur-Mer|62|R|10:50@18,21.1:200@28,42.2:365@48|18 à 48 €|m:marathon-de-la-mer-17205|Marathon vallonné sur la Côte d’Opale, au départ de Boulogne-sur-Mer. Les trois courses partent à 9 h.
2027-04-25|a|Les Foulées Hesdinoises|Hesdin|62|R|5@10,10@15,21.1@25||r:les-foulees-hesdinoises
2027-04-25|a|La Course du Sucre|Boiry-Becquerelle|62|R|5.8@9,10@11,21.1@13|9 à 13 €|m:les-foulees-berlaquines-4860
2027-04-25|c|Ham'n tes baskets|Ham-en-Artois|62|T|5,10@6||l:ham-n-tes-baskets-2027
2027-04-25|c|L'Appel de la Forêt|Vieux-Moulin|60|T|25|14 €|a:lappel-de-la-foret
2027-04-25|e|La Course des 2 Stades|Villeneuve-d'Ascq|59|R|6@14,10@18||r:la-course-des-2-stades-domitys-2027
2027-04-25|a|Course nature de Blacourt|Blacourt|60|T|12:150@12,22:270@18,42:800@28|12 à 28 €|m:course-nature-17116
2027-04-30|a|Les Foulées Billysiennes|Billy-Montigny|62|R|5@8,10@12|8 à 12 €|m:10-km-de-billy-montigny-1344
2027-05-01|c|20 km de Maroilles|Maroilles|59|R|20:135@17|17 €|https://www.20km-maroilles.com/|La grande classique du 1er mai en Avesnois, avec près de 5 000 coureurs. Parcours vallonné, avec une côte connue au 16e km.
2027-05-01|a|La Belle Évasion Flamande|Bailleul|59|T|7,14:150|dès 6 €|m:la-belle-evasion-flamande-14097|Au pied des monts de Flandres.
2027-05-02|a|Trail des Creuttes|Mons-en-Laonnois|02|T|8:300,17:530@15||r:trail-des-creuttes-2027
2027-05-02|a|Trail des 2 Monts|Fleurines|60|T|11:133@10,22:400@15,30:600@17||m:trail-des-2-monts-4694
2027-05-05|a|Les 100 km de Steenwerck|Steenwerck|59|R|18@25,35@25,100@30|25 à 30 €|m:100-km-a-pied-de-steenwerck-1218|Course mythique de grand fond, courue autour de l'Ascension.
2027-05-06|a|Oxyg'Hem|Hem|59|R|5@6,10@12||r:oxyg-hem-2027
2027-05-06|e|Les Boucles de Gayant|Douai|59|R|5@6,10@10||r:les-boucles-de-gayant
2027-05-06|e|Boucles Éperlecquoises|Éperlecques|62|R|5:55,10:110|env. 5 €|r:boucles-eperlecquoises-2027
2027-05-06|a|Trail de l'Abondin|Vailly-sur-Aisne|02|T|9,15:500@13|dès 13 €|m:trail-de-l-abondin-1318
2027-05-09|c|La Route du Louvre|Lens|62|R|5@10,10@15,42.2:80@50|10 à 50 €|https://in.njuko.com/laroutedulouvre2027|Marathon plat de Seclin au musée du Louvre-Lens, départ à 9 h 30. Le 10 km et le 5 km partent de Lens. Ces prix sont valables jusqu'au 31 décembre 2026.
2027-05-13|a|Semi des Beaux Jours|Compiègne|60|R|21.1:70@21||m:semi-des-beaux-jours-17130
2027-05-14|a|Urban Trail de Calais|Calais|62|U|10@15||r:urban-trail-de-calais
2027-05-15|c|Trail des Pyramides Noires|Oignies|62|T|10:105@15,23:270@25,46:540@45,60:980@60,90@90,125:1800@125|15 à 125 €|https://trail-des-pyramides-noires.adeorun.com/inscription|Trail de terril en terril dans le bassin minier. Les 23, 46 et 125 km en solo étaient déjà complets au moment du relevé. Le dénivelé du 60 km varie de 650 à 1 000 m selon les sources.
2027-05-16|c|Les Foulées Grusonnoises|Gruson|59|R|5,10@10,21.1@18||v:foulees-grusonnoises
2027-05-16|a|Jogging des Aulnes|Aulnoye-Aymeries|59|R|5@9,10,15||r:jogging-des-aulnes
2027-05-17|e|Jogging des Fraises|Verlinghem|59|R|10@13|13 €|m:jogging-des-fraises-1625
2027-05-22|a|Trail des Fous Gères|Auchel|62|T|6@8,12:220@12,18:300@16|8 à 16 €|m:run-and-bike-et-trail-tout-terrain-13591
2027-05-23|a|Trail de la Fraise|Lecelles|59|T|6@7,10:100@10,15:150@13,25:260@15|7 à 15 €|m:trail-de-la-fraise-1286|Manche du Challenge Nord Évasion.
2027-05-23|a|Foulée Jean-Claude Mokrowiecki|Bouchain|59|R|7,14||r:foulee-jean-claude-mokrowiecki-2027
2027-05-23|a|Foulées Vertes de Téteghem|Téteghem-Coudekerque-Village|59|R|5@6,10@8||r:foulees-vertes-de-teteghem-2027
2027-05-23|a|Les Foulées Vertes de Mérignies|Mérignies|59|R|5@9,10@12|9 à 12 €|m:foulees-merignisiennes-12862
2027-05-23|e|Rota'scarpe|Arras|62|R|6,10||r:rota-scarpe-2027
2027-05-23|a|Trail des Tortues|Saint-Just-en-Chaussée|60|T|7.5,10.3:148@12,15:239@18||m:trail-des-tortues-9287
2027-05-23|e|Trail du Liger|Saint-Aubin-Rivière|80|T|11:250@12,22:600@23,33:1000@33|12 à 33 €|m:trail-du-liger-1896|Les sources donnent le 23 ou le 30 mai.
2027-05-23|a|Foulées de Bondues|Bondues|59|R|5:10@8,10@13|8 à 13 €|m:les-foulees-de-bondues-1243
2027-05-29|e|Semi-barathon de la Pévèle|Mons-en-Pévèle|59|T|10,20:130|dès 35 €|l:semi-barathon-de-la-pevele-2027|Course festive avec des étapes gourmandes. Montée estimée d’après un tracé GPS trouvé en ligne.
2027-05-29|a|Run in Soissons|Soissons|02|R|5@5,10@5|5 €|m:run-in-soissons-1249
2027-05-30|e|Audo'Marathon|Saint-Omer|62|R|21.1,42.2|dès 25 €|m:audomarathon-211kms-17418|Date très incertaine : une source donne le 11 avril, une autre annonce mai sans jour. L’édition 2026 a eu lieu le 31 mai.
2027-05-30|e|Semi-Marathon de Phalempin|Phalempin|59|R|21.1|dès 19 €|m:semi-marathon-de-phalempin-1651|Un des plus grands semis du Nord, presque plat, départ à 9 h 20. Les sources donnent le 30 mai ou le mois de juin.
2027-05-30|a|5 et 10 km de Boulogne-sur-Mer|Boulogne-sur-Mer|62|R|5@7,10@11|7 à 11 €|m:les-5-km-et-10-km-de-boulogne-sur-mer-8952
2027-05-30|a|Trail du Château de Verneuil|Verneuil-en-Halatte|60|T|5:80@7,15:240@14,30:750@18|7 à 18 €|m:trail-du-chateau-de-verneuil-1323|La fiche d'inscription donne 610 ou 750 m de montée pour le 30 km.
2027-05-30|e|Les Courses du Moulin|Templeuve-en-Pévèle|59|R|5@8,10@10||r:les-courses-du-moulin-2027
2027-06-05|e|Fores'Trail|Guînes|62|T|13:167@15,23:353@25,34:445@30,43:611@40||m:forestrail-1944
2027-06-05|e|Course de la Citadelle de Lille|Lille|59|R|5@12,10@16||r:course-de-la-citadelle-de-lille-2027
2027-06-05|a|Foulées de l'Ardente|Vineuil-Saint-Firmin|60|T|5:25,11:68@14,18:97@18||m:foulees-de-lardente-5394
2027-06-05|e|Les Foulées de la Rue|Beauvais|60|R|4.9@10,9.9@15||r:les-foulees-de-la-rue
2027-06-06|a|Marathon des Gueules Noires|Wallers|59|R|10.5,21.1,42.2@60|dès 60 €|m:marathon-des-gueules-noires-15220|Marathon dans le pays minier, avec des formules en relais.
2027-06-06|a|Lumbres Trail X-perience|Lumbres|62|T|10:150,20:350,30:700||m:lumbres-trail-x-perience-16582
2027-06-06|a|Odysséa Villeneuve d'Ascq|Villeneuve-d'Ascq|59|R|5,10|env. 14 €|r:odyssea-villeneuve-d-ascq|Course caritative contre le cancer du sein.
2027-06-06|a|Foulées Marie-Anne Cattiaux|Escaudœuvres|59|R|7.25@5,13@7||m:foulees-marie-anne-cattiaux-10209
2027-06-06|a|Tous en Piste à Capinghem|Capinghem|59|R|5@8,10@12|8 à 12 €|m:tous-en-piste-15481
2027-06-06|a|Trail des Tirailleurs|Chavignon|02|T|9:250@10,19:400@20|10 à 20 €|m:trail-des-tirailleurs-15242|Les deux formats étaient complets au moment du relevé.
2027-06-06|a|La Pontponnienne|Pontpoint|60|R|5:28@10,10:52@13,21.1:170@18||m:la-pontponnienne-13856
2027-06-06|a|Les Foulées de Guise|Guise|02|R|8:80@8,12:100@10,22:200@12|8 à 12 €|m:les-foulees-de-guise-1743
2027-06-06|e|10 km du Bord de l'Aisne|Guignicourt|02|R|5@5,10@10||r:10-km-du-bord-de-l-aisne-2027
2027-06-12|a|Ultra Trail de Wissant|Wissant|62|T|21:300@45,42:600@55,63:900@60||r:ultra-trail-de-wissant-2027|Trail sur la Côte d'Opale, au départ de Wissant, entre les deux caps. Boucle de 7 km et 100 m de montée environ, en équipe de trois.
2027-06-12|c|Foulées des Tours de Mont-Saint-Éloi|Mont-Saint-Éloi|62|T|8:120@9,16:210@11,24:360@18|9 à 18 €|m:foulees-des-tours-de-mont-saint-eloi-1819
2027-06-12|a|L'Xaltante|Villeneuve-d'Ascq|59|T|5:70@7,10:70@12||m:xaltante-9117
2027-06-12|a|MT3B|Morbecque|59|T|10:165@15,21:315@20||m:mt3b-morbecque-trail-des-3-bois-15232
2027-06-13|e|Les 10 km de l'Hexagone|Wasquehal|59|R|5@6,10@12||r:les-10-km-de-l-hexagone-2027
2027-06-13|a|Trail de Saint-Michel|Saint-Michel|02|T|8,16:120
2027-06-19|e|Les 10 km de Grand-Fayt|Grand-Fayt|59|R|10@6|6 €|m:les-10-km-de-grand-fayt-2171
2027-06-20|c|Trail de la Montagnarde|Ablain-Saint-Nazaire|62|T|9:197,16:320,25:360,30:650@25|10 à 25 €|m:trail-de-la-montagnarde-5274|Dans les collines de l'Artois, près de Notre-Dame-de-Lorette.
2027-06-20|a|7 Vallées'race|Hesdin|62|T|10:150@13,15:250@18,21:450@26,42:800@40||r:7-vallees-race
2027-06-20|a|Trail de la Petite Sensée|Lambres-lez-Douai|59|T|7:10@8,11:20@10,21:20@14||m:trail-de-la-petite-sensee-1783
2027-06-20|a|Foulées des Bruyères|Fère-en-Tardenois|02|T|9:152@8,16:152@11|8 à 11 €|m:foulees-des-bruyeres-2839
2027-06-20|a|Trail du Bois des Côtes|Bailleval|60|T|10:350@10,17:500@17,27:1000,32,43:1468@32|dès 10 €|m:trail-du-bois-des-cotes-2149
2027-06-26|c|Canadian Race|Vimy|62|T|5:93@12,11.5:115@17,21:226@22|12 à 22 €|m:canadian-race-1753
2027-06-27|c|Stolat Polonia Run|Oignies|62|T|5@9,15:23@15||m:sto-lat-polonia-run-2024
2027-06-27|a|Foulées de la Vallée de la Lys|Frelinghien|59|R|5@8,10@12|8 à 12 €|m:les-foulees-de-la-vallee-de-la-lys-1628
2027-06-27|e|Courir la Jules Verne|Amiens|80|R|5@8,10@12|8 à 12 €|m:courir-la-jules-verne-1247
2027-06-29|e|Trail des Évoissons|Guizancourt|80|T|13:400@15,23:650@20,40:1200@27,80:2000@55|15 à 55 €|m:trail-des-evoissons-1881
2027-06-29|e|Le TOP de La Ferté-Milon|La Ferté-Milon|02|T|6,11,22@30,37||r:le-top-prixtel-ferte-milon-2027
2027-07-03|c|Course entre Mer et Forêt|Le Touquet-Paris-Plage|62|R|10@18,21.1@25|18 à 25 €|https://fr.milesrepublic.com/event/la-course-entre-mer-et-foret-2112|10 km à 16 h et semi à 17 h, sur une boucle plate et rapide entre la digue et la forêt. Le semi fait deux tours.
2027-07-03|a|Ultrabaie|Saint-Valery-sur-Somme|80|T|12.8:20@29,20@29,34@39,74:500@59,240:1200|dès 29 €|m:ultrabaie-9140|Trail en baie de Somme et le long de la côte picarde, vers Ault et Mers-les-Bains.
2027-07-03|a|Foulées Maingeoises|Maing|59|R|5@4,10@5||r:foulees-maingeoises
2027-07-04|e|Foulées Valdéricourtiennes|Vaudricourt|62|T|9:50,19:200||m:foulees-valdericourtiennes-10546
2027-07-04|a|La Pauléenne|Pouilly|60|R|5:61@7,10:119@12||m:la-pauleenne-16631
2027-07-04|a|Trail des Sources de la Somme|Morcourt|02|T|10.4:138,19:217||m:trail-des-sources-de-la-somme-2164
2027-07-09|e|Arena Trail|Liévin|62|T|8:230,15:340,22:460@18||m:arena-trail-2239
2027-07-11|a|La Panoramique du Mont des Cats|Godewaersvelde|59|T|7:130,15.1:300,21.4:370|dès 5 €|r:la-panoramique-du-mont-des-cats-2027|Sur les pentes du mont des Cats, le même terrain que le NTMF. Manche du Challenge Nord Évasion.
2027-07-11|e|La Montinette|Arquèves|80|T|5:45@9,10:85@13,21:188@19.2||r:la-montinette-2027
2027-07-14|e|Les Foulées Fretinoises|Fretin|59|R|5@10,10@13||r:les-foulees-fretinoises-2027
2027-07-24|e|L'Orignaquoise|Origny-Sainte-Benoite|02|R|10:9||m:l-orignaquoise-2299
2027-08-21|a|Trail des Argales|Rieulay|59|T|9:110@10,15:110@15||m:trail-des-argales-6206|Autour du terril des Argales. Manche du Challenge Nord Évasion.
2027-08-21|e|Les Foulées Fressinoises|Fressin|62|T|7:110@6,10:150@8||r:les-foulees-fressinoises-2027
2027-08-29|e|10 km d'Arras|Arras|62|R|5@12,10||r:10-km-d-arras
2027-08-29|a|Trail des Aventuriers|Belleu|02|T|8.5:200@10,14:300@14,22:550@18||r:trail-des-aventuriers
2027-08-29|a|Les Pavés Verts du Château|Cysoing|59|T|5:5,10:55,21.1:65|||Trail à Cysoing, avec 3 formats de 5 à 21,1 km. Montée estimée d’après un tracé GPS trouvé en ligne.
2027-08-29|a|La Course des 2 Clochers|Colleret|59|R|5@8,10:170@10,21.1:300@17||m:course-des-2-clochers-8346
2027-09-04|c|Le Semis du Houblon|Arques|62|R|12:40@26,21.1:80||m:les-semis-du-houblon-2926
2027-09-04|e|La Laura Run|Forest-l'Abbaye|80|T|6,8:40@10,11:85@10||m:la-laura-run-2664
2027-09-05|e|La Transbaie|Saint-Valery-sur-Somme|80|T|17:30@38|38 €|https://www.transbaie.com|Traversée de la baie de Somme à marée basse, dans le sable, l'eau et la vase. 6 500 dossards. L'organisation annonce la date 2027 le 7 février.
2027-09-05|e|Festu la Course|Festubert|62|R|6@7,10@11,21.1@18||r:festu-la-course
2027-09-05|e|Trail de Saint-Gobain|Saint-Gobain|02|T|10:100@12,16:300@18,35:700@36||m:trail-de-la-foret-de-saint-gobain-2916
2027-09-05|e|La Morienvaloise|Morienval|60|T|7:150@8,12:200@14,21:200@20||m:la-morienvaloise-7589
2027-09-11|c|Running Games|Rieulay|59|T||75 €|l:running-games-2027|Course de 12 heures, sur des boucles de 4 km (45 m de montée) et 6 km (60 m).
2027-09-11|c|Trail Côte d'Opale, formats du samedi|Wimereux|62|T|10:132@27,13:154@30,21:261@36|27 à 42 €|https://www.trailcotedopale.com|Les formats courts de l'événement, l'après-midi. Dénivelés et premiers tarifs de l'édition 2026, ceux de 2027 ne sont pas publiés.
2027-09-12|a|Foulées Ludopital|Roubaix|59|R|10@12|12 €|m:les-foulees-ludopital-2784|Course caritative pour les enfants hospitalisés.
2027-09-12|c|Trail Côte d'Opale, formats du dimanche|Wimereux|62|T|25:233@38,42:831@57,62:893@73,110:1770@125|38 à 145 €|https://www.trailcotedopale.com|Falaises, dunes et plages entre les caps Gris-Nez et Blanc-Nez. L'événement phare de la région, avec environ 7 000 coureurs. Départ du 42 km à 7 h en 2026. Dénivelés et premiers tarifs de 2026, ceux de 2027 ne sont pas publiés.
2027-09-12|a|Entre Dunes et Mer|Leffrinckoucke|59|T|11.4:40,18:60@20,35:100@30,42||m:entre-dunes-et-mer-2837|Trail dans les dunes de Flandre. Manche du Challenge Nord Évasion.
2027-09-12|e|Trail des Îles|Hénin-Beaumont|62|T|5:30@8,13,22|8 à 21 €|r:trail-des-iles
2027-09-12|e|Trail des Beaux-Monts|Compiègne|60|T|5@5,15:300@15,27:600@20,42:1450@35|5 à 35 €|r:trail-des-beaux-monts-2027|Trail en forêt de Compiègne.
2027-09-12|e|Courses du Pays du Coquelicot|Albert|80|R|5,10,21.1@16.2||r:courses-du-pays-du-coquelicot
2027-09-12|e|Trail de la Bataille d'Abbeville|Abbeville|80|T|12.5:170@12,18.3:270@17,31:440@28||m:sur-les-traces-de-la-bataille-dabbeville-17254
2027-09-12|e|Trail Holnon|Holnon|02|T|9:180,19:250|dès 7 €|m:trail-holnon-9264
2027-09-12|e|10 km d'Hirson|Hirson|02|R|10:66@10||m:10-km-dhirson-6758
2027-09-12|e|Les Foulées de la Bêtise|Thun-Saint-Martin|59|R|5@8,10@10||r:les-foulees-de-la-betise
2027-09-12|c|NœuXtreme Trail|Nœux-les-Mines|62|T|12:280@12,25:400@18|12 à 18 €|m:noeuxtreme-4276|Trail de terrils, avec des montées raides. Départs à 9 h pour le 25 km et 10 h pour le 12 km.
2027-09-12|a|Semi-Marathon du Val d'Ancre|Albert|80|R|19,21.1|dès 12 €|m:semi-marathon-du-val-dancre-16685
2027-09-18|e|La Gallo-Romaine|Caply|60|T|8.2:113,15.4:477,21:780|jusqu'à 15 €|m:la-gallo-romaine-2893
2027-09-18|e|La Ronde Picarde Running|Eaucourt-sur-Somme|80|R|4.5@19,9@25||r:la-ronde-picarde-running-2027
2027-09-18|e|Trail de la Pyramidale|Wingles|62|T|10:110,12:110,16:160,21:220,30:300|dès 10 €|m:trail-de-la-pyramidale-3014|Trail roulant, départ l'après-midi, avec un 12 km nocturne.
2027-09-19|a|Trail des Pipi Malo|Douchy-les-Mines|59|T|15:100,32:200|dès 8 €|https://biloutetrail.fr/trail-des-pipi-malo/|Manche du Challenge Nord Évasion.
2027-09-19|e|Semi-Marathon de Marcq-en-Barœul|Marcq-en-Barœul|59|R|5@10,7@10,21.1@20||r:semi-marathon-de-marcq-en-bar-ul-2027
2027-09-19|e|L'Orrygeoise|Orry-la-Ville|60|T|9.9:20@14,21:85@24,42.2:396@43||m:lorrygeoise-2775
2027-09-19|e|NeuroRun|Lille|59|R|5.5,11|22 €|r:neurorun-lille-2027
2027-09-19|e|Course Solidaire Jozette|Villeneuve-d'Ascq|59|R|5,10||r:course-et-marche-solidaire-jozette-2027
2027-09-19|e|Les Foulées Lieu-Saint-Amandinoises|Lieu-Saint-Amand|59|R|6.7@5,11.1@6||r:les-foulees-lieu-saint-amandinoises
2027-09-25|e|Trail des 3 Forts|Le Portel|62|T|10:150,15:250,22:400,30:650,42:700,56:700|dès 24 €|r:trail-des-3-forts-2027
2027-09-25|e|Flo'WeRun|Lille|59|R|5,10|7 €|r:flo-werun-2027
2027-09-26|a|La Course des Terrils|Raismes|59|T|10:120@15,16:210@20,25:260@25,45:430@35|15 à 35 €|r:course-des-terrils-2027|Forêt de Raismes et terrils du Valenciennois. Courses les 25 et 26 septembre. Manche du Challenge Nord Évasion. Prix et dénivelés de 2026, ceux de 2027 ne sont pas publiés.
2027-09-26|a|Marathon Bière Flandre Festival|Bergues|59|R|13@30,21.1@42,42.2@72||r:marathon-biere-flandre-festival-2027|Marathon festif autour de Bergues.
2027-09-26|e|Trail des Pierres Sacrées|Larbroye|60|T|9.5:200@7,11:300@12,14:300,21:400@20||m:trail-des-pierres-sacrees-8640
2027-09-26|e|La Course des Deux Châteaux|Compiègne|60|T|11:75@16,17:112@18||r:la-course-des-deux-chateaux-2027|Une course de ville à ville par la forêt, entre deux châteaux.
2027-09-26|e|Les Foulées Beaurinoises|Beaurains|62|R|5@10,10@12||r:les-foulees-beaurinoises-2027
2027-09-26|e|En perdre Allennes|Allennes-les-Marais|59|R|5,10,12||r:en-perdre-allennes-2027
2027-10-03|a|Trail des 3 Monts|Saint-Sylvestre-Cappel|59|T|11:60@13,21:250@23,40:700@40|13 à 40 €|m:trail-des-3-monts-3531|Dans les monts de Flandres, sur un terrain proche du NTMF.
2027-10-03|e|Le Pink Trail|Divion|62|T|7:100@12,14:220@17,21:330@26||l:le-pink-trail-2027
2027-10-03|e|Hesdin Rose|Hesdin|62|R|5,10||r:hesdin-rose-2027
2027-10-03|e|Transquar de Beauvais|Beauvais|60|R|5,10,21.1|dès 2 €|r:transquar-de-beauvais-2027
2027-10-04|e|La Neuvilloise|La Neuville-sur-Ressons|60|T|5:128,10:240,15:300|dès 12 €|r:la-neuvilloise-2027
2027-10-05|e|Foulées Bleues|Saint-Martin-Boulogne|62|R|5@8,10@10||r:foulees-bleues-2027
2027-10-09|e|100 km de la Somme et Marathon d'Amiens|Amiens|80|R|21.1,42.2,100|dès 31 €|r:100-km-de-la-somme-et-marathon-d-amiens-metropole-2027
2027-10-09|e|Trail Rose de Dourges|Dourges|62|T|7:120,13:350|4 à 17 €|https://trailrose.fr
2027-10-10|e|10 km et Semi-Marathon de Marchiennes|Marchiennes|59|R|10,21.1|dès 11 €|r:10-km-et-semi-marathon-de-marchiennes-2027
2027-10-10|e|Foulées Gouysiennes|Gouy-sous-Bellonne|62|R|10:65,20:90||r:foulees-gouysiennes-2027
2027-10-10|e|Trail de la Foulerie|Chaumont-en-Vexin|60|T|7:135@10,12:240@15,24:418@20||r:trail-de-la-foulerie-2027
2027-10-17|e|Marathon et Semi de Lille|Lille|59|R|21.1:20,42.2|30 à 75 €|https://runrun.fr/runs/run-in-lille-2027|Parcours plats et rapides dans Lille. Le marathon est revenu en 2026 après 31 ans. En 2026, il coûtait de 60 à 75 € et le semi de 30 à 35 €. Plusieurs calendriers donnent le 17 octobre, sans annonce officielle retrouvée.
2027-10-17|e|Trail des Crac's|Conty|80|T|15:300,25:500,35:700,42:800|dès 5 €|r:trail-des-crac-s
2027-10-17|e|La 14-18|Thiescourt|60|T|11@29||r:la-14-18-2027
2027-10-17|e|La Ronde de Saint-Jans|Saint-Jans-Cappel|59|T|10:180@10,22:530@19,24:1000@25||m:la-ronde-de-st-jans-3399|Au départ du village du NTMF.
2027-10-19|e|Foulées de la Bellonnie|Gouy-sous-Bellonne|62|R|10,23||r:foulees-de-la-bellonnie-2027
2027-10-23|a|Artémis Trail Festival|Godewaersvelde|59|T|13:350@15,25:670@25,42:1000@40|15 à 40 € (2026)|m:artemis-trail-festival-12521|Trail de nuit dans les monts de Flandres, sur un terrain proche du NTMF. Prix, dénivelés et formats de 2026. Pour 2027, seul le 13 km est annoncé.
2027-10-23|e|Urban Trail de Condé-sur-l'Escaut|Condé-sur-l'Escaut|59|U|10@10||r:urban-trail-de-conde-sur-l-escaut-2027
2027-10-23|e|Trail du Calvaire|Urcel|02|T|12:250@11||m:le-noct-trail-du-calvaire-6219
2027-10-24|e|Course de la Citadelle|Wormhout|59|R|5@6,10@6,21.1@8||r:course-de-la-citadelle
2027-10-24|e|Les Collines Festéoliennes|Festieux|02|T|5,8,10:150@8,15@12||r:les-collines-festeolienes-2027
2027-10-30|e|La Lilloise|Lille|59|R|5,10|8 à 12 €|r:la-lilloise-2027
2027-11-01|e|Grand Trail Nocturne des Hauts-de-France|Liévin|62|T|28:400@18,36:550@20,61:800@32||m:grand-trail-nocturne-des-hauts-de-france-15269|Trail de nuit dans le bassin minier.
2027-11-07|e|Monts et Merveilles|Boeschepe|59|T|7.5,11.3:244@11||l:monts-et-merveilles-2027|Petit trail dans les monts de Flandres.
2027-11-09|e|Les Foulées Bleues d'Amiens|Amiens|80|R|5@8,10@10||r:les-foulees-bleues-decathlon-2027
2027-11-11|e|Les Boucles Saint-Quentinoises|Saint-Quentin|02|R|5@7,10@10|7 à 10 €|m:boucles-saint-quentinoises-3695
2027-11-12|e|Urban Trail de Dunkerque|Dunkerque|59|U|10@14||r:urban-trail-dunkerque
2027-11-13|e|Forestrail de Phalempin|Phalempin|59|T|10:150@18,21:300@24||m:forestrail-de-phalempin-17821
2027-11-13|e|Trail nocturne de la Montagne de Gury|Gury|60|T|12:180@13||r:trail-nocturne-de-la-montagne-de-gury-2027
2027-11-14|c|La Pévèle Trail|Fretin|59|T|18:50@20,33:100@26|20 à 26 €|https://biloutetrail.fr/pevele-trail/|Trail dans la Pévèle, aux portes de Lille. Un 11 km nocturne a lieu le samedi 13. Manche du Challenge Nord Évasion.
2027-11-14|e|Trail des Mingeux de Maguettes|Givenchy-en-Gohelle|62|T|9.5:150,17:250,25:400@18|dès 18 €|m:trail-des-mingeux-de-maguettes-8597
2027-11-19|e|Course nocturne de la Citadelle|Lille|59|R|5@17,10@17||r:courses-nocturne-citadelle-de-lille-2027
2027-11-20|e|Cassel Urban Trail|Cassel|59|U|12:500@24||m:cassel-urban-trail-6181
2027-11-20|e|Trail des Lutins|Bussus-Bussuel|80|T|12:121@10,18.5:171@15||m:trail-des-lutins-16790
2027-11-27|e|Trail nocturne de la Saint-Nicolas|Hénin-Beaumont|62|T|5:50@9,11:200@14,18.5:350@20,25:650@30||r:trail-nocturne-de-la-saint-nicolas-2027
2027-11-27|e|Urban Trail de Boulogne-sur-Mer|Boulogne-sur-Mer|62|U|8:100@21,14:190@24,21:300@27||m:boulogne-sur-mer-urban-trail-cote-dopale-6818
2027-11-27|e|Trail de Senlis|Senlis|60|T|10:150@14,15:150@18,29:280@28||m:trail-de-senlis-7420
2027-11-28|a|Course Nature du Val de Marque|Hem|59|T|7.7:31@10,13:50@15,25.2:85@22,42.2:96@40|10 à 40 € (2026)|m:course-nature-du-val-de-marque-6176|Parcours presque plat le long de la Marque. Prix et dénivelés de 2026, ceux de 2027 ne sont pas publiés. Dernière manche du Challenge Nord Évasion 2027.
2027-11-28|e|Trail du Chemin des Dames|Chamouille|02|T|12:300,27:600|dès 20 €|m:trail-du-chemin-des-dames-9340|Date estimée d'après l'édition 2026, courue les 28 et 29 novembre. Le 12 km existe aussi de nuit, le samedi.
2027-12-04|e|La Nocturne de Noël|Bonningues-lès-Calais|62|T|8.2:320@8,15.4:790@16||https://www.trailnocturnedenoel.fr/
2027-12-04|e|Le Trail des Rochers|Nogent-sur-Oise|60|T|10@10,15:450@18,30:640@25||r:le-trail-des-rochers-2027
2027-12-05|e|Trail Urbain de la Sainte-Barbe|Lens|62|U|10:40@12||r:trail-urbain-de-la-sainte-barbe
2027-12-05|e|Foulées du Père Noël|Dunkerque|59|R|5@9,10@9||r:foulees-du-pere-noel-a-malo
2027-12-08|e|Corrida de Noël|Saint-Just-en-Chaussée|60|R|5@10,10@12||r:corrida-de-noel-de-saint-just-en-chaussee-2027
2027-12-18|e|La 1418 Noctrail|Noyon|60|T|10:270@11,16:360@17,24:620@24|11 à 24 €|r:la-1418-noctrail-2027|Trail de nuit, départ à 19 h. Prix et dénivelés de l'édition 2026.
2027-12-18|e|Trail nocturne des Remparts|Vervins|02|T|8@10,12:250@12||r:trail-nocturne-des-remparts-de-vervins-2027
2027-12-19|e|Course de Noël des Moulins|Steenvoorde|59|R|12@15,21.1@23||l:course-de-noel-des-moulins-2027`;
/* Une région : ses départements et la date de sa dernière vérification. Pour en ajouter une : un fichier de courses comme bretagne.js, une ligne ici, une carte dans carte.js. */
const REGIONS={hdf:{nom:'Hauts-de-France',des:'des Hauts-de-France',deps:{'59':'Nord','62':'Pas-de-Calais','80':'Somme','60':'Oise','02':'Aisne'},verifie:'28 décembre 2026'},bre:{nom:'Bretagne',des:'de Bretagne',deps:{'22':'Côtes-d’Armor','29':'Finistère','56':'Morbihan'},verifie:'28 décembre 2026'}};
const DEPS=Object.fromEntries(Object.values(REGIONS).flatMap(r=>Object.entries(r.deps))),regionDe=dep=>Object.keys(REGIONS).find(k=>dep in REGIONS[k].deps),DANS={'59':'le Nord','62':'le Pas-de-Calais','80':'la Somme','60':'l’Oise','02':'l’Aisne','22':'les Côtes-d’Armor','29':'le Finistère','56':'le Morbihan'},TYPES={T:'Trail',R:'Route',U:'Trail urbain'};
const LIENS={a:s=>[`https://${s}.adeorun.com/`,'Inscription en ligne'],r:s=>['https://runrun.fr/runs/'+s,'Fiche de la course sur RunRun'],l:s=>['https://lille.run/courses/'+s,'Fiche de la course sur lille.run'],v:s=>['https://running.life/fr/evenement/'+s,'Fiche de la course sur running.life'],m:s=>['https://fr.milesrepublic.com/event/'+s,'Fiche et inscription sur Miles Republic'],u:s=>['https://www2.u-trail.com/agenda/courses/'+s+'/','Fiche de la course sur u-Trail'],f:s=>['https://www.finishers.com/course/'+s,'Fiche de la course sur Finishers'],k:s=>['https://www.klikego.com/inscription/'+s,'Inscription en ligne']};
const lienDe=l=>{if(!l)return null;const m=l.match(/^([arlvmufk]):(.+)$/);return m?LIENS[m[1]](m[2]):[l,/challenge-nord-evasion/.test(l)?'Calendrier du Challenge Nord Évasion':/biloutetrail|runrun/.test(l)?'Fiche de la course':/adeorun|njuko|milesrepublic/.test(l)?'Inscription en ligne':'Site officiel']};
const sansA=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').toLowerCase(),slugC=s=>sansA(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const RACES=(CATALOGUE.trim()+'\n'+BRETAGNE.trim()).split('\n').map(l=>{const [date,statut,nom,ville,dep,type,F,prix,lien,resume,ajout]=l.split('|');return {id:slugC(nom+' '+ville),ajout:ajout?.trim()||'',date,statut,nom,ville,dep,type,prix,lien:lienDe(lien),resume,formats:F?F.split(',').map(f=>{const [,km,d,,p]=f.match(/^([\d.]+)(?::(\d+))?(@([\d.]+))?$/);return {km:+km,dplus:d?+d:null,prix:p?+p:null}}):[]}}).sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
const ID_NTMF='nord-trail-monts-de-flandres-ntmf-saint-jans-cappel';
/* Temps d'arrivée publiés, par course et format. p : [part des arrivants en %, temps]. Rien n'est estimé : une case vide veut dire qu'aucun chiffre fiable n'a été trouvé. */
const TEMPS={
  'marathon-et-semi-de-lille-lille/21.1':{an:[['2025','','1:00:11'],['2026','12 260','1:00:23']],p:[[1,'1:11:42'],[5,'1:21:41'],[10,'1:29:00'],[25,'1:42:55'],[50,'1:58:08'],[75,'2:13:49'],[90,'2:26:29']],sur:'l’édition 2026',src:'Miles Republic (2026), Dicodusport (2025)',manque:'Répartition trouvée pour 2026 seulement.'},
  'marathon-et-semi-de-lille-lille/42.2':{an:[['2026','15 683','2:07:52']],p:[[1,'2:43:43'],[5,'2:59:58'],[10,'3:13:22'],[25,'3:36:05'],[50,'4:01:19'],[75,'4:31:36'],[90,'5:00:11']],sur:'l’édition 2026',src:'Miles Republic',manque:'Le marathon n’est revenu qu’en 2026 : il n’y a pas d’éditions 2024 et 2025.'},
  'semi-marathon-de-phalempin-phalempin/21.1':{an:[['2025','3 446','1:05:36'],['2026','3 786','1:04:47']],p:[[10,'1:35:47'],[25,'1:46:40'],[50,'1:59:23'],[75,'2:14:14'],[90,'2:26:07']],sur:'l’édition 2025',src:'classement officiel 2025, Miles Republic',manque:'En 2026, la moitié des coureurs a fini en moins de 2:04:02 et 90 % en moins de 2:29:52. Les temps de 2024 ne sont pas publiés.'},
  '20-km-de-maroilles-maroilles/20':{an:[['2024','3 351','1:01:33'],['2025','4 545','1:01:50'],['2026','4 871','']],p:[[9.9,'1:39:14'],[24.2,'1:53:28'],[50.6,'2:12:20'],[74.8,'2:28:38'],[90.2,'2:44:28']],sur:'l’édition 2025, courue par forte chaleur',src:'classement officiel 2025, RunTrail (2024), ASG Gauchy (2024 à 2026)',manque:'Répartition trouvée pour 2025 seulement.'},
  'oxyg-hem-hem/10':{an:[['2025','1 380','29:08']],p:[[10,'42:51'],[25,'48:11'],[50,'54:33'],[75,'1:01:21'],[90,'1:08:18']],sur:'l’édition 2025',src:'classement officiel 2025',manque:'Les éditions 2024 et 2026 n’ont pas été trouvées.'},
  'trail-de-la-pyramidale-wingles/21':{an:[['2025','111','1:47:31'],['2026','127','1:28:40']],p:[[1,'1:32:12'],[5,'1:41:17'],[10,'1:50:05'],[25,'2:03:56'],[50,'2:17:59'],[75,'2:34:50'],[90,'2:52:08']],sur:'l’édition 2026',src:'Miles Republic',manque:'En 2025, la moitié des coureurs avait fini en moins de 2:35:28. L’édition 2024 n’a pas été trouvée.'},
  'la-route-du-louvre-lens/42.2':{an:[['2024','','2:09:22'],['2025','','2:08:53'],['2026','1 790','2:09:31']],p:[[50,'4:08:00'],[72.6,'4:31:54']],sur:'l’édition 2026',src:'MapMyLife, Kikourou, Allmarathon, World Athletics',manque:'Répartition trouvée pour 2026 seulement.'},
  'marathon-calais-xxl-calais/42.2':{an:[['2026','598','']],p:[[50,'4:25:00']],sur:'l’édition 2026, courue fin juin',src:'MapMyLife',manque:'Seul le temps médian est publié, à la minute près.'},
  'audo-marathon-saint-omer/42.2':{an:[['2026','138','']],p:[[50,'4:06:00']],sur:'l’édition 2026',src:'MapMyLife',manque:'Seul le temps médian est publié, à la minute près.'},
  '100-km-de-la-somme-et-marathon-d-amiens-amiens/42.2':{an:[['2026','295','']],p:[[50,'4:13:00']],sur:'l’édition 2026',src:'MapMyLife',manque:'Seul le temps médian est publié, à la minute près.'},
  'marathon-la-fortifiee-parfondeval/42.2':{an:[['2026','142','']],p:[[50,'4:11:00']],sur:'l’édition 2026',src:'MapMyLife',manque:'Seul le temps médian est publié, à la minute près.'},
  'trail-cote-d-opale-formats-du-dimanche-wimereux/42':{an:[['2024','812','3:01:19'],['2025','896','3:03:12'],['2026','1 071','3:01:51']],src:'UTMB Index',manque:'La répartition des temps n’est pas publiée librement.'},
  'trail-cote-d-opale-formats-du-dimanche-wimereux/62':{an:[['2026','','4:34:41']],src:'Trails de France',manque:'La répartition des temps n’est pas publiée librement.'},
  'trail-des-2-baies-d2b-le-touquet-paris-plage/23.5':{an:[['2026','1 227','']],src:'UTMB Index',manque:'Seul le nombre d’arrivants est publié librement.'},
  'trail-des-pyramides-noires-oignies/46':{an:[['2024','','3:30:02'],['2025','374','3:23:39'],['2026','','3:30:31']],p:[[35.6,'5:35:06'],[51.9,'5:54:08'],[64.2,'6:08:33']],sur:'l’édition 2025',src:'ITRA (2025), UTMB Index (2024), Sports Infos Nord de France (2026)',manque:'Répartition trouvée pour 2025 seulement. Les sources se contredisent sur le nombre d’arrivants de 2024.'},
  'trail-des-pyramides-noires-oignies/23':{an:[['2025','583','1:38:14'],['2026','','1:31:36']],src:'ITRA (2025, sur 22 km), Sports Infos Nord de France (2026)',manque:'La répartition des temps n’est pas publiée librement.'}};

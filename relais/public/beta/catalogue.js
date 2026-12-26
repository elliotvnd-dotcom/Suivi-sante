/* Catalogue des courses 2027 des Hauts-de-France. Relevé le 26 décembre 2026 auprès des organisateurs, des plateformes d'inscription et de calendriers publics.
   Une ligne : date | statut (c confirmée, a annoncée, e estimée ou sources en désaccord) | nom | ville | département | type (T trail, R route, U urbain) | formats km:D+@prix | prix de l'événement | lien | résumé
   Liens abrégés : a: inscription Adeorun, r: fiche RunRun, l: fiche lille.run, v: fiche running.life */
const VERIFIE='26 décembre 2026',CATALOGUE=`
2027-01-09|c|Cross Detox|Le Portel|62|T|3,5,10|8 à 11 €|a:cross-detox
2027-01-09|c|Le 13 de Blaincourt|Blaincourt-lès-Précy|60|T|7,13|11 €|a:le-13-de-blaincourt
2027-01-09|a|Les Foulées de Mons-Boubert|Mons-Boubert|80|R|3,10||
2027-01-10|c|Cross de l'Épiphanie|Colembert|62|T|5.5,8|6 à 10 €|a:cross-de-lepiphanie
2027-01-10|a|AMP Trail de Saint-Fuscien|Saint-Fuscien|80|T|8,16,24|dès 5 €|r:amp-trail-de-saint-fuscien-2027
2027-01-16|a|Sur les Traces de Vauban|Gravelines|59|T|10,15,25|dès 12 €|https://biloutetrail.fr/sur-les-traces-de-vauban/|Trail autour des fortifications de Gravelines. Première manche du Challenge Nord Évasion 2027.
2027-01-16|a|Trail de la Glissoire|Avion|62|T|8,16||r:trail-de-la-glissoire
2027-01-17|a|Trail des 2 Baies (D2B)|Le Touquet-Paris-Plage|62|T|11.5,23.5,39.5|dès 16 €|r:trail-des-2-baies-2027|Trail d'hiver au départ du Touquet. Les sites donnent entre 37,5 et 39,5 km pour le grand format.
2027-01-23|a|Étampes Trolls|Étampes-sur-Marne|02|T|10,20||r:etampes-trolls-2027
2027-01-24|c|Trail du Château de Pierrefonds|Pierrefonds|60|T|13,27:600|22 à 31 €|a:trail-pierrefonds|Trail en forêt au pied du château. Inscriptions sur liste d'attente au moment du relevé.
2027-01-24|e|Trail des Zèbres|Fouquières-lès-Lens|62|T|10,15,20:200||r:trail-des-zebres-2027
2027-01-24|e|Le Trail des Lapins|Labeuvrière|62|T|7,13,19||l:le-trail-des-lapins-2027
2027-01-30|c|Trail des Lucioles|Aizy-Jouy|02|T|10|11 €|a:trail-des-lucioles|Affiché complet au moment du relevé.
2027-01-31|e|10 km du Ravensberg|Bailleul|59|T|10||r:10-km-du-ravensberg|Le 10 km est annoncé complet. Les sources donnent le 30 ou le 31 janvier.
2027-01-31|a|Trail du Plateau de Grévillers|Grévillers|62|T|8.8,19||r:trail-du-plateau-de-grevillers-2027
2027-02-06|c|La Nuit du Clermontrail|Clermont|60|T|10,20|11 à 23 €|a:clermontrail|Trail de nuit, à la lampe frontale.
2027-02-07|c|6 Miles de Pont-de-Briques|Saint-Étienne-au-Mont|62|R|3,10|10 €|a:6-miles-de-pont-de-briques
2027-02-07|e|Trail du Caillou|Sebourg|59|T|13,23,30||r:trail-du-caillou-2027|Les sources donnent le 31 janvier ou le 7 février.
2027-02-07|a|Les Foulées Méaultoises|Méaulte|80|R|5,10||
2027-02-14|a|Cassel, montagne d'un jour|Cassel|59|T|15:490||l:cassel-montagne-d-un-jour-2027|Des montées répétées du mont Cassel : un des 15 km les plus vallonnés du Nord. Bon entraînement aux côtes.
2027-02-14|c|La Valentine|Compiègne|60|T|6,12|9 à 17 €|a:la-valentine
2027-02-20|c|Course du Fort de Petite-Synthe|Dunkerque|59|T|5,10|9 à 11 €|a:course-du-fort-de-petite-synthe
2027-02-21|c|Trail du Blanc Pignon|La Calotterie|62|T|10,15,30|2 à 17 €|a:trail-du-blanc-pignon2027
2027-02-21|c|Course des Deux Vallées|Le Plessis-Brion|60|T|8|2 à 9 €|a:course-des-deux-vallees
2027-02-21|e|La Route du Sourire|Lestrem|62|T|5.1,10.9,30||r:la-route-du-sourire
2027-02-28|c|10 km de Morcourt|Morcourt|02|R|5,10|4 à 11 €|a:10-km-de-morcourt|Course sur route au label régional bronze.
2027-03-06|c|Trail des Gladiateurs|Clairoix|60|T|10,20|8 à 27 €|a:trail-des-gladiateurs
2027-03-07|c|Trail du Val Joly|Eppe-Sauvage|59|T|10:130,18:340,26:460,35:560|5 à 25 €|https://trailvaljoly.com|Trail en Avesnois, autour du lac du ValJoly. Barrière de 2 h 50 au 20e km sur le 35 km. Tarifs détaillés 2027 pas encore publiés au moment du relevé.
2027-03-07|c|Fleurbaix j'y cours|Fleurbaix|62|R|10,16,21.1||https://fleurbaixjycoursjymarche.com|10 km au label argent, qualificatif pour les championnats de France, semi au label bronze. Le 16 km est un trail.
2027-03-07|c|Les Foulées Guînoises|Guînes|62|R|5,10|8 à 16 €|a:les-foulees-guinoises
2027-03-07|a|Cottenchy Trail|Cottenchy|80|T|13.2,17.2,29.2||r:cottenchy-trail-2027
2027-03-07|a|Urban Trail Wallers-Arenberg|Wallers|59|U|10||r:urban-trail-wallers-arenberg-2027
2027-03-13|c|Foulées Nocturnes de la Saint-Patrick|Clairmarais|62|T|6,9,12,20,27|10 à 33 €|a:lesfouleesnocturnes|Course de nuit près de Saint-Omer, sur le thème de la Saint-Patrick.
2027-03-13|c|Les 10 du Fliers|Rang-du-Fliers|62|R|5,10|7 à 8 €|a:les-10-du-fliers
2027-03-14|c|Semi et Trails de la Terre des 2 Caps|Marquise|62|T|12,21.1,31|14 à 29 €|a:semi-marathon-et-trails-de-la-terre-des-2-caps|Dans l'arrière-pays des caps Gris-Nez et Blanc-Nez. Le 21,1 km est un semi, les autres formats sont des trails.
2027-03-14|c|Trail Les Foulées Incendiaires|Hucqueliers|62|T|6,13,18|4 à 26 €|a:trail-les-foulees-incendiaires
2027-03-14|c|Foulées du Stadium|Grande-Synthe|59|R|5,10|jusqu'à 10 €|a:foulees-du-stadium
2027-03-14|c|La Jaux-Viale|Jaux|60|T|5,9|8 à 12 €|a:jaux-viale
2027-03-14|a|Semi-Marathon de Villers|Villers-Saint-Frambourg|60|R|10,21.1||v:semi-marathon-de-villers
2027-03-14|a|Semi de la Coulée Verte|Salouël|80|R|10.6,21.1||v:semi-marathon-de-la-coulee-verte
2027-03-14|e|Trail des Mineurs|Grenay|62|T|11,16,21||l:trail-des-mineurs-2027
2027-03-14|e|Foulée Liesse Marle|Liesse-Notre-Dame|02|R|5,21.1||r:foulee-liesse-marle-2027
2027-03-20|c|Trail des Culottes Courtes|Montcavrel|62|T|8.5,18.5,28.5|4 à 23 €|a:trail-des-culottes-courtes
2027-03-20|e|Urban Trail de Lille|Lille|59|U|5,10||v:urban-trail-de-lille|Parcours urbain dans Lille. Les sources donnent mars ou novembre.
2027-03-20|a|Trail de la Lune Bleue|Ailly-sur-Noye|80|T|10,21||r:trail-de-la-bete
2027-03-20|e|Les Foulées des Rencontres Brayonnes|Flavacourt|60|R|5,12,15||v:les-foulees-des-rencontres-brayonnes
2027-03-21|c|Marathon Calais XXL|Calais|62|R|10,21.1,42.2|17 à 53 €|a:marathon-calais-xxl|Marathon entre le cap Blanc-Nez et le front de mer de Calais.
2027-03-21|c|Courir à Merville (La Mervilleuse)|Merville|59|R|5,10,21.1||r:courir-a-merville-2027
2027-03-21|c|Trail Évasion en Pays de Lumbres|Seninghem|62|T|10,15,23,34|4 à 21 €|a:trail-evasion-de-seninghem
2027-03-21|c|Trail des Aigles|Gouvieux|60|T|9,15:120|12 à 20 €|a:trail-des-aigles
2027-03-21|a|Trail des Terrils du 11/19|Loos-en-Gohelle|62|T|11,19||v:trail-des-foulees-des-ecoles-loos-en-gohelle|Au pied des terrils jumeaux, les plus hauts du bassin minier.
2027-03-21|e|Marathon La Fortifiée|Parfondeval|02|T|42.2||r:marathon-la-fortifiee-2027
2027-03-21|a|Printanières de Saultain|Saultain|59|R|5,10,20||r:printanieres-de-saultain-2027
2027-03-21|a|Escape Run|Douai|59|U|14||v:escape-run-douai
2027-03-21|e|Trail des P'tites Lucioles|Saint-Germain-la-Poterie|60|T|12,17:350||r:trail-des-p-tites-lucioles-2027
2027-03-27|c|La F-Day Run|Saint-Martin-Boulogne|62|R|5,10|jusqu'à 11 €|a:la-fday-run
2027-03-27|a|Trail La Dimontoise|Dimont|59|T|11,20,28||v:trail-la-dimontoise
2027-03-27|a|Trail de la Transylvestre|Eppe-Sauvage|59|T|7,10,20||v:trail-de-la-transylvestre
2027-03-27|a|Bier Run|Douvrin|62|T|7,14||r:bier-run-2027
2027-03-27|e|Urban Trail d'Amiens|Amiens|80|U|10||v:urban-trail-damiens|Les sources donnent le 6 ou le 27 mars.
2027-03-28|c|Défi Trails Lillois|Lille|59|T|8:90@17,15:90@23,30:240@28,45:290@38|13 à 38 €|https://seven-lille.com|Trois jours de courses, du 26 au 28 mars. L'Extrême Lillois du dimanche est roulant, avec peu de dénivelé. Des nocturnes de 12 et 23 km ont lieu le vendredi. Les prix baissent si tu t'inscris avant le 31 décembre.
2027-03-28|c|Les Foulées Impériales|Compiègne|60|R|10|20 €|a:foulees-imperiales
2027-03-28|c|Trail du Pays de Samer|Samer|62|T|10,17,22|9 à 22 €|a:trail-du-pays-de-samer
2027-03-28|c|Sur les Traces de David|Valhuon|62|T|10,20||r:sur-les-traces-de-david-2027
2027-03-28|a|Alternative Watten-Cassel|Watten|59|R|21.1||r:alternative-watten-cassel-2027
2027-03-28|a|L'Ultra Selle Pied|Conty|80|T|12,22,42,50||r:l-ultra-selle-pied-2027
2027-03-28|a|Trail de Rejet-de-Beaulieu|Rejet-de-Beaulieu|59|T|5,10,15,25||v:trail-de-rejet-de-beaulieu
2027-04-02|c|Urban Trail de Neufchâtel-Hardelot|Neufchâtel-Hardelot|62|U|10|17 €|a:urban-trail-de-neufchatel-hardelot
2027-04-03|c|Trail des Épeutnaerts|Moringhem|62|T|11.4,20.8|11 à 17 €|a:trail-des-epeutnaerts
2027-04-03|c|Soli'Trail Picard|Pontpoint|60|T|7,13,21|8 à 23 €|a:solitrailpicard
2027-04-03|a|Lap's Trail Festival|Vieux-Moulin|60|T|8,12||r:lap-s-trail-festival-ltf-2027
2027-04-04|c|Trail des Braves|Vimy|62|T|12:202,23:405,42:587||l:trail-des-braves-2027|Trail autour de Vimy et de ses lieux de mémoire. Environ 3 600 dossards sur trois formats.
2027-04-04|c|La Senlis'Oise|Senlis|60|T|5,10,20|5 à 25 €|a:la-senlisoise
2027-04-04|c|Semi-Marathon du Carnaval|Dunkerque|59|R|10@11.34,21.1@19.74|11 à 20 €|a:semi-marathon-du-carnaval|Semi à 9 h 15 et 10 km à 9 h 45, à Dunkerque.
2027-04-04|c|La Flines Équipe|Flines-lez-Raches|59|R|5@10.29,10@13.44,21.1@23.9|10 à 24 €|a:la-flines-equipe|Semi au label bronze, avec des formules en duo.
2027-04-04|c|Trail de la Vallée de la Course|Bezinghem|62|T|5,12,25|4 à 19 €|a:trail-de-bezinghem
2027-04-04|e|Foulées Nature de Roncq|Roncq|59|R|5,10,21.1||r:foulees-nature-2027
2027-04-04|e|Citarun|Lille|59|R|5,10||r:citarun-2027
2027-04-04|e|Trail la Rigol'hard|Billy-Berclau|62|T|10,16,24||l:trail-la-rigol-hard-2027
2027-04-04|e|Couv'run|Couvron-et-Aumencourt|02|T|9,15,27,43||r:couv-run-2027
2027-04-09|a|Course contre le Cancer Cheer Up EDHEC|Lille|59|R|5,10,15||r:course-contre-le-cancer-cheer-up-edhec-2027|Course caritative.
2027-04-10|a|Trail des Moines|Les Rues-des-Vignes|59|T|14,25,42||https://biloutetrail.fr/challenge-nord-evasion/|Au départ de l'abbaye de Vaucelles, dans le Cambrésis. Manche du Challenge Nord Évasion.
2027-04-10|a|Lille de Départ|Lille|59|R|5,10||r:lille-de-depart
2027-04-11|c|Trail de la Ligne Rouge|Thiescourt|60|T|10,21,43,101|13 à 78 €|a:trail-ligne-rouge|Sur l'ancienne ligne de front de 14-18. Certains calendriers donnent encore le 16 mai : la date retenue est celle de la page d'inscription.
2027-04-11|c|Trail de l'Ail Fumé|Arleux|59|T|8,13,23|8 à 17 €|a:trail-de-lail-fume
2027-04-11|a|Audo'Marathon|Saint-Omer|62|R|21.1,42.2||v:audomarathon-saint-omer
2027-04-11|a|Courir pour le Plaisir|Saint-Quentin|02|R|5,15||r:courir-pour-le-plaisir-a-saint-quentin-2027
2027-04-11|a|Trail de la Vallée de la Thure|Cousolre|59|T|10,16,27||r:trail-de-la-vallee-de-la-thure-2027
2027-04-11|a|Les Foulées Argentées|Bondues|59|R|6,10||r:les-foulees-argentees-2027
2027-04-11|a|Le Trail des Zikos|Airaines|80|T|12,20||r:le-trail-des-zikos-2027
2027-04-11|e|Trail des Anguillères|Frise|80|T|5,14,27,42||r:trail-des-anguilleres-2027|Les sources donnent le 28 mars ou le 11 avril.
2027-04-11|a|Trail de la Fontaine Saint-Pierre|Salency|60|T|7,14,22||
2027-04-12|e|Urban Trail de Caudry|Caudry|59|U|13.5||r:urban-trail-de-caudry-2027
2027-04-17|e|Trail Enguerrand|Coucy-le-Château-Auffrique|02|T|9,15,24||r:trail-enguerrand-2027
2027-04-18|c|Nord Trail Monts de Flandres (NTMF)|Saint-Jans-Cappel|59|T|13:300@26,25:540@37,30:730@42,42:1040@55,59:1210@62,80:1570@80,115:2385@105|26 à 105 €|https://www.nordtrailmontsdeflandres.com|Le grand rendez-vous du trail dans les monts de Flandres. Départ du 42 km à 10 h, barrière à 18 h 30. La course a été avancée du 25 au 18 avril : certaines pages, dont le règlement, affichent encore l'ancienne date.
2027-04-24|c|La Douze, Géants du Nord|Givenchy-en-Gohelle|62|T|||l:la-douze-geants-du-nord-2027|Course de 12 heures, sur des boucles de 5 à 20 km.
2027-04-24|c|Trail de la Montagne de Gury|Gury|60|T|12|7 à 14 €|a:rando-montagne-de-gury-12km
2027-04-24|a|La Sarrazine|Tournehem-sur-la-Hem|62|T|12,21.1||v:la-sarrazine
2027-04-25|a|Marathon de la Mer|Boulogne-sur-Mer|62|R|10,21.1,42.2||r:marathon-de-la-mer|Marathon, semi et 10 km sur la Côte d'Opale, au départ de Boulogne-sur-Mer.
2027-04-25|a|Les Foulées Hesdinoises|Hesdin|62|R|5,10,21.1||r:les-foulees-hesdinoises
2027-04-25|a|La Course du Sucre|Boiry-Becquerelle|62|R|5,10,21.1||v:course-du-sucre
2027-04-25|c|Ham'n tes baskets|Ham-en-Artois|62|T|5,10||l:ham-n-tes-baskets-2027
2027-04-25|c|L'Appel de la Forêt|Vieux-Moulin|60|T|25|14 €|a:lappel-de-la-foret
2027-04-25|e|La Course des 2 Stades|Villeneuve-d'Ascq|59|R|6,10||r:la-course-des-2-stades-domitys-2027
2027-04-25|a|Course nature de Blacourt|Blacourt|60|T||dès 8 €|
2027-04-30|a|Les Foulées Billysiennes|Billy-Montigny|62|R|5,10||r:les-foulees-billysiennes
2027-05-01|a|20 km de Maroilles|Maroilles|59|R|20||r:20-km-de-maroilles|Classique du 1er mai en Avesnois.
2027-05-02|a|Trail des Creuttes|Mons-en-Laonnois|02|T|8,17||r:trail-des-creuttes-2027
2027-05-02|a|Trail des 2 Monts|Fleurines|60|T|||
2027-05-05|a|Les 100 km de Steenwerck|Steenwerck|59|R|18,34,100||r:les-100-km-de-steenwerck-2027|Course mythique de grand fond, courue autour de l'Ascension.
2027-05-06|a|Oxyg'Hem|Hem|59|R|5,10||r:oxyg-hem-2027
2027-05-06|e|Les Boucles de Gayant|Douai|59|R|5,10||r:les-boucles-de-gayant
2027-05-06|e|Boucles Éperlecquoises|Éperlecques|62|R|5,10||r:boucles-eperlecquoises-2027
2027-05-09|c|La Route du Louvre|Lens|62|R|5@10,10@15,42.2:80@50|10 à 50 €|https://in.njuko.com/laroutedulouvre2027|Marathon plat de Seclin au musée du Louvre-Lens, départ à 9 h 30. Le 10 km et le 5 km partent de Lens. Ces prix sont valables jusqu'au 31 décembre 2026.
2027-05-13|a|Semi des Beaux Jours|Compiègne|60|R|21.1||v:semi-des-beaux-jours
2027-05-14|a|Urban Trail de Calais|Calais|62|U|10||r:urban-trail-de-calais
2027-05-15|c|Trail des Pyramides Noires|Oignies|62|T|10:105@15,23:270,46:540,60:980@60,90@90,125:1800|15 à 125 €|https://trail-des-pyramides-noires.adeorun.com/inscription|Trail de terril en terril dans le bassin minier. Les 23, 46 et 125 km en solo étaient déjà complets au moment du relevé. Le dénivelé du 60 km varie de 650 à 1 000 m selon les sources.
2027-05-15|e|Trail de l'Abondin|Vailly-sur-Aisne|02|T|8.5,15,27.5||r:trail-de-l-abondin-2027
2027-05-16|c|Les Foulées Grusonnoises|Gruson|59|R|5,10,21.1||v:foulees-grusonnoises
2027-05-16|a|Jogging des Aulnes|Aulnoye-Aymeries|59|R|5,10,15||r:jogging-des-aulnes
2027-05-17|e|Jogging des Fraises|Verlinghem|59|R|5,10||r:jogging-des-fraises
2027-05-23|a|Trail de la Fraise|Lecelles|59|T|10,15,25||r:trail-de-la-fraise-2027|Manche du Challenge Nord Évasion.
2027-05-23|a|Foulée Jean-Claude Mokrowiecki|Bouchain|59|R|7,14||r:foulee-jean-claude-mokrowiecki-2027
2027-05-23|a|Foulées Vertes de Téteghem|Téteghem-Coudekerque-Village|59|R|5,10||r:foulees-vertes-de-teteghem-2027
2027-05-23|a|Les Foulées Vertes de Mérignies|Mérignies|59|R|5,10||r:les-foulees-vertes-de-merignies-2027
2027-05-23|e|Rota'scarpe|Arras|62|R|6,10||r:rota-scarpe-2027
2027-05-23|a|Trail des Tortues|Saint-Just-en-Chaussée|60|T|||
2027-05-29|a|Semi-barathon de la Pévèle|Mons-en-Pévèle|59|T|10,20||l:semi-barathon-de-la-pevele-2027|Course festive avec des étapes gourmandes.
2027-05-29|e|Run in Soissons|Soissons|02|R|5,10||r:run-in-soissons
2027-05-30|e|Semi-Marathon de Phalempin|Phalempin|59|R|21.1||r:semi-marathon-de-phalempin-2027|Les sources donnent le 30 mai ou le 20 juin.
2027-05-30|a|5 et 10 km de Boulogne-sur-Mer|Boulogne-sur-Mer|62|R|5,10||r:5-10-km-de-boulogne-sur-mer
2027-05-30|a|Trail du Liger|Saint-Aubin-Rivière|80|T|11,22,33||r:trail-du-liger
2027-05-30|e|Trail du Château de Verneuil|Verneuil-en-Halatte|60|T|5,15,30||r:trail-du-chateau-de-verneuil-2027
2027-05-30|e|Foulées de Bondues|Bondues|59|R|10||r:foulees-de-bondues
2027-05-30|e|Les Courses du Moulin|Templeuve-en-Pévèle|59|R|5,10||r:les-courses-du-moulin-2027
2027-06-05|e|Fores'Trail|Guînes|62|T|13,24,30||r:fores-trail-2027
2027-06-05|e|Course de la Citadelle de Lille|Lille|59|R|5,10||r:course-de-la-citadelle-de-lille-2027
2027-06-05|e|Le Trail des Hobbits|La Comté|62|T|21,30,42,62,80||l:le-trail-des-hobbits-2027
2027-06-05|e|Foulées de l'Ardente|Vineuil-Saint-Firmin|60|T|5,10,15||r:foulees-de-l-ardente-2027
2027-06-05|e|Les Foulées de la Rue|Beauvais|60|R|4.9,9.9||r:les-foulees-de-la-rue
2027-06-06|e|Marathon des Gueules Noires|Wallers|59|R|10.5,21.1,42.2||v:marathon-des-gueules-noires|Marathon dans le pays minier, avec des formules en relais. Les sources donnent le 6 ou le 27 juin.
2027-06-06|a|Lumbres Trail X-perience|Lumbres|62|T|11,23,34||r:nat-run-lumbroise
2027-06-06|a|Odysséa Villeneuve d'Ascq|Villeneuve-d'Ascq|59|R|5,10||r:odyssea-villeneuve-d-ascq|Course caritative contre le cancer du sein.
2027-06-06|a|Foulées Marie-Anne Cattiaux|Escaudœuvres|59|R|5,10||r:foulees-marie-anne-cattiaux
2027-06-06|a|Tous en Piste à Capinghem|Capinghem|59|R|5,10||r:tous-en-piste-a-capinghem-2027
2027-06-06|a|Trail des Tirailleurs|Chavignon|02|T|15||r:trail-des-tirailleurs-2027
2027-06-06|a|La Pontponnienne|Pontpoint|60|R|5,10,21.1||v:la-pontponnienne
2027-06-06|e|Les Foulées de Guise|Guise|02|R|8,12,16||r:les-foulees-de-guise-au-familistere-godin
2027-06-06|e|10 km du Bord de l'Aisne|Guignicourt|02|R|5,10||r:10-km-du-bord-de-l-aisne-2027
2027-06-12|a|Ultra Trail de Wissant|Wissant|62|T|21,42,63||r:ultra-trail-de-wissant-2027|Trail sur la Côte d'Opale, au départ de Wissant, entre les deux caps.
2027-06-12|c|Foulées des Tours de Mont-Saint-Éloi|Mont-Saint-Éloi|62|T|8,16,24||r:foulees-des-tours-de-mont-saint-eloi
2027-06-12|a|L'Xaltante|Villeneuve-d'Ascq|59|T|5,10:70||r:l-xaltante-2027
2027-06-12|a|MT3B|Morbecque|59|T|10,21||r:mt3b-morbecque-2027
2027-06-13|e|Les 10 km de l'Hexagone|Wasquehal|59|R|5,10||r:les-10-km-de-l-hexagone-2027
2027-06-13|a|Trail de Saint-Michel|Saint-Michel|02|T|8,16:120||
2027-06-19|e|Les 10 km de Grand-Fayt|Grand-Fayt|59|R|10||r:les-10km-de-grand-fayt
2027-06-20|c|Trail de la Montagnarde|Ablain-Saint-Nazaire|62|T|9,16,25||r:trail-de-la-montagnarde-2027|Dans les collines de l'Artois, près de Notre-Dame-de-Lorette.
2027-06-20|a|7 Vallées'race|Hesdin|62|T|10,15||r:7-vallees-race
2027-06-20|a|Trail de la Petite Sensée|Lambres-lez-Douai|59|T|7,11,21||r:trail-de-la-petite-sensee-2026
2027-06-20|a|Foulées des Bruyères|Fère-en-Tardenois|02|T|9,16||r:foulees-des-bruyeres
2027-06-27|c|Stolat Polonia Run|Oignies|62|T|5,15||r:polonia-run-2027
2027-06-27|e|Foulées de la Vallée de la Lys|Frelinghien|59|R|5,10||r:foulees-de-la-vallee-de-la-lys
2027-06-27|e|Courir la Jules Verne|Amiens|80|R|5,10||r:courir-la-jules-verne-2027
2027-06-29|e|Trail des Évoissons|Guizancourt|80|T|22,35,55||r:trail-des-evoissons-2027
2027-06-29|e|Le TOP de La Ferté-Milon|La Ferté-Milon|02|T|6,11,22,37||r:le-top-prixtel-ferte-milon-2027
2027-07-03|c|Course entre Mer et Forêt|Le Touquet-Paris-Plage|62|R|10@18,21.1@25|18 à 25 €|https://fr.milesrepublic.com/event/la-course-entre-mer-et-foret-2112|10 km à 16 h et semi à 17 h, sur une boucle plate et rapide entre la digue et la forêt. Le semi fait deux tours.
2027-07-03|a|Ultrabaie|Saint-Valery-sur-Somme|80|T|12.8,19,34,70,240||r:ultrabaie|Trail en baie de Somme et le long de la côte picarde, vers Ault et Mers-les-Bains.
2027-07-03|a|Foulées Maingeoises|Maing|59|R|5,10||r:foulees-maingeoises
2027-07-04|e|Foulées Valdéricourtiennes|Vaudricourt|62|T|9,19||r:foulees-valdericourtiennes
2027-07-04|a|La Pauléenne|Pouilly|60|R|5,10||r:la-pauleenne-2027
2027-07-05|e|Trail des Sources de la Somme|Morcourt|02|T|10.3,19||r:trail-des-sources-de-la-somme
2027-07-09|e|Arena Trail|Liévin|62|T|8,15,22||r:arena-trail-2027
2027-07-11|a|La Panoramique du Mont des Cats|Godewaersvelde|59|T|7,15,21||r:la-panoramique-du-mont-des-cats-2027|Sur les pentes du mont des Cats, le même terrain que le NTMF. Manche du Challenge Nord Évasion.
2027-07-11|e|La Montinette|Arquèves|80|T|5,10,21||r:la-montinette-2027
2027-07-14|e|Les Foulées Fretinoises|Fretin|59|R|5,10||r:les-foulees-fretinoises-2027
2027-07-24|e|L'Orignaquoise|Origny-Sainte-Benoite|02|R|10||r:l-orignaquoise
2027-08-21|a|Trail des Argales|Rieulay|59|T|10,16||l:trail-des-argales-2027|Autour du terril des Argales. Manche du Challenge Nord Évasion.
2027-08-21|e|Les Foulées Fressinoises|Fressin|62|T|7,10||r:les-foulees-fressinoises-2027
2027-08-29|e|10 km d'Arras|Arras|62|R|5,10||r:10-km-d-arras
2027-08-29|a|Trail des Aventuriers|Belleu|02|T|8.5,14,22||r:trail-des-aventuriers
2027-08-29|a|Les Pavés Verts du Château|Cysoing|59|T|5,10,21.1||
2027-08-29|a|La Course des 2 Clochers|Colleret|59|R|5,10,21.1||
2027-09-04|c|Le Semis du Houblon|Arques|62|R|12,21.1||r:le-semis-du-houblon-2027
2027-09-04|e|La Laura Run|Forest-l'Abbaye|80|T|11||r:la-laura-run-2027
2027-09-05|e|La Transbaie|Saint-Valery-sur-Somme|80|T|17@38|38 €|https://www.transbaie.com|Traversée de la baie de Somme à marée basse, dans le sable, l'eau et la vase. 6 500 dossards. L'organisation annonce la date 2027 le 7 février.
2027-09-05|e|Festu la Course|Festubert|62|R|6,10,21.1||r:festu-la-course
2027-09-05|e|Trail de Saint-Gobain|Saint-Gobain|02|T|10,17,27||r:trail-de-saint-gobain-2027
2027-09-05|e|La Morienvaloise|Morienval|60|T|7,12,21||r:la-morienvaloise
2027-09-05|e|Foulées Ludopital|Roubaix|59|R|10||r:29eme-edition-des-foulees-ludopital-2027|Course caritative pour les enfants hospitalisés.
2027-09-11|c|Running Games|Rieulay|59|T|||l:running-games-2027|Course de 12 heures, sur des boucles de 4 et 6 km.
2027-09-11|c|Trail Côte d'Opale, formats du samedi|Wimereux|62|T|10:132@27,13:154@30,21:261@36|27 à 42 €|https://www.trailcotedopale.com|Les formats courts de l'événement, l'après-midi. Dénivelés et premiers tarifs de l'édition 2026, ceux de 2027 ne sont pas publiés.
2027-09-11|e|Canadian Race|Vimy|62|T|5,11.3,21||r:canadian-race
2027-09-12|c|Trail Côte d'Opale, formats du dimanche|Wimereux|62|T|25:233@38,42:831@57,62:893@73,110:1770@125|38 à 145 €|https://www.trailcotedopale.com|Falaises, dunes et plages entre les caps Gris-Nez et Blanc-Nez. L'événement phare de la région, avec environ 7 000 coureurs. Départ du 42 km à 7 h en 2026. Dénivelés et premiers tarifs de 2026, ceux de 2027 ne sont pas publiés.
2027-09-12|a|Entre Dunes et Mer|Leffrinckoucke|59|T|11,18,42||https://biloutetrail.fr/challenge-nord-evasion/|Trail dans les dunes de Flandre. Manche du Challenge Nord Évasion.
2027-09-12|e|Trail des Îles|Hénin-Beaumont|62|T|5,13,22||r:trail-des-iles
2027-09-12|e|Trail des Beaux-Monts|Compiègne|60|T|5,15,27,42:200||r:trail-des-beaux-monts-2027|Trail en forêt de Compiègne.
2027-09-12|e|Courses du Pays du Coquelicot|Albert|80|R|5,10,21.1||r:courses-du-pays-du-coquelicot
2027-09-12|e|Trail de la Bataille d'Abbeville|Abbeville|80|T|12.5,17.5||r:trail-de-la-bataille-d-abbeville-2027
2027-09-12|e|Trail Holnon|Holnon|02|T|9,18||r:trail-holnon
2027-09-12|e|10 km d'Hirson|Hirson|02|R|10||r:10-km-d-hirson
2027-09-12|e|Les Foulées de la Bêtise|Thun-Saint-Martin|59|R|5,10||r:les-foulees-de-la-betise
2027-09-18|e|La Gallo-Romaine|Caply|60|T|8,14,21||r:la-gallo-romaine
2027-09-18|e|La Ronde Picarde Running|Eaucourt-sur-Somme|80|R|4.5,9||r:la-ronde-picarde-running-2027
2027-09-19|a|Trail des Pipi Malo|Douchy-les-Mines|59|T|15,32||https://biloutetrail.fr/trail-des-pipi-malo/|Manche du Challenge Nord Évasion.
2027-09-19|e|Semi-Marathon de Marcq-en-Barœul|Marcq-en-Barœul|59|R|5,7,21.1||r:semi-marathon-de-marcq-en-bar-ul-2027
2027-09-19|e|L'Orrygeoise|Orry-la-Ville|60|T|10,21,42.2||r:l-orrygeoise-2027
2027-09-19|e|NeuroRun|Lille|59|R|5.5,11||r:neurorun-lille-2027
2027-09-19|e|Course Solidaire Jozette|Villeneuve-d'Ascq|59|R|5,10||r:course-et-marche-solidaire-jozette-2027
2027-09-19|e|Les Foulées Lieu-Saint-Amandinoises|Lieu-Saint-Amand|59|R|11.1||r:les-foulees-lieu-saint-amandinoises
2027-09-25|e|Trail des 3 Forts|Le Portel|62|T|10,20,30,42||r:trail-des-3-forts-2027
2027-09-25|e|Flo'WeRun|Lille|59|R|5,10||r:flo-werun-2027
2027-09-26|a|La Course des Terrils|Raismes|59|T|10,16,25,45||r:course-des-terrils-2027|Forêt de Raismes et terrils du Valenciennois. Courses les 25 et 26 septembre. Manche du Challenge Nord Évasion.
2027-09-26|a|Marathon Bière Flandre Festival|Bergues|59|R|13,21.1,42.2||r:marathon-biere-flandre-festival-2027|Marathon festif autour de Bergues.
2027-09-26|e|Trail de la Contrebandière|Raismes|59|T|55||r:trail-de-la-contrebandiere-2027
2027-09-26|e|Trail des Pierres Sacrées|Labroye|62|T|9.5,15,21||r:trail-des-pierres-sacrees-2027
2027-09-26|e|La Course des Deux Châteaux|Compiègne|60|T|11,17||r:la-course-des-deux-chateaux-2027|Une course de ville à ville par la forêt, entre deux châteaux.
2027-09-26|e|Les Foulées Beaurinoises|Beaurains|62|R|5,10||r:les-foulees-beaurinoises-2027
2027-09-26|e|En perdre Allennes|Allennes-les-Marais|59|R|5,10,12||r:en-perdre-allennes-2027
2027-10-03|e|Trail des 3 Monts|Saint-Sylvestre-Cappel|59|T|9,20||r:le-trail-des-3-monts-2027|Dans les monts de Flandres, sur un terrain proche du NTMF.
2027-10-03|e|Le Pink Trail|Divion|62|T|7,14,21||l:le-pink-trail-2027
2027-10-03|e|Hesdin Rose|Hesdin|62|R|5,10||r:hesdin-rose-2027
2027-10-03|e|Transquar de Beauvais|Beauvais|60|R|5,10,21.1||r:transquar-de-beauvais-2027
2027-10-04|e|La Neuvilloise|La Neuville-sur-Ressons|60|T|5,10,15||r:la-neuvilloise-2027
2027-10-05|e|Foulées Bleues|Saint-Martin-Boulogne|62|R|5,10||r:foulees-bleues-2027
2027-10-09|e|100 km de la Somme et Marathon d'Amiens|Amiens|80|R|21.1,42.2,100||r:100-km-de-la-somme-et-marathon-d-amiens-metropole-2027
2027-10-09|e|Trail Rose de Dourges|Dourges|62|T|7,13||r:trail-rose-de-dourges-2027
2027-10-10|e|10 km et Semi-Marathon de Marchiennes|Marchiennes|59|R|10,21.1||r:10-km-et-semi-marathon-de-marchiennes-2027
2027-10-10|e|Foulées Gouysiennes|Gouy-sous-Bellonne|62|R|10,20||r:foulees-gouysiennes-2027
2027-10-10|e|Trail de la Foulerie|Chaumont-en-Vexin|60|T|7,12,24||r:trail-de-la-foulerie-2027
2027-10-17|e|Marathon et Semi de Lille|Lille|59|R|21.1:20,42.2|30 à 75 €|https://runrun.fr/runs/run-in-lille-2027|Parcours plats et rapides dans Lille. Le marathon est revenu en 2026 après 31 ans. En 2026, il coûtait de 60 à 75 € et le semi de 30 à 35 €. Plusieurs calendriers donnent le 17 octobre, sans annonce officielle retrouvée.
2027-10-17|e|Trail des Crac's|Conty|80|T|14,25,35||r:trail-des-crac-s
2027-10-17|e|La 14-18|Thiescourt|60|T|11||r:la-14-18-2027
2027-10-17|e|La Ronde de Saint-Jans|Saint-Jans-Cappel|59|T|9,21||l:la-ronde-de-st-jans-2027|Au départ du village du NTMF.
2027-10-19|e|Foulées de la Bellonnie|Gouy-sous-Bellonne|62|R|10,23||r:foulees-de-la-bellonnie-2027
2027-10-23|a|Artémis Trail Festival|Godewaersvelde|59|T|13,25,42||r:artemis-trail-festival-2027|Trail dans les monts de Flandres. Seul le 13 km est confirmé, le grand format reste à préciser.
2027-10-23|e|Urban Trail de Condé-sur-l'Escaut|Condé-sur-l'Escaut|59|U|10||r:urban-trail-de-conde-sur-l-escaut-2027
2027-10-23|e|Trail du Calvaire|Urcel|02|T|12||r:trail-du-calvaire-2027
2027-10-24|e|Course de la Citadelle|Wormhout|59|R|5,10,21.1||r:course-de-la-citadelle
2027-10-24|e|Les Collines Festéoliennes|Festieux|02|T|5,8,10,15||r:les-collines-festeolienes-2027
2027-10-30|e|La Lilloise|Lille|59|R|5,10||r:la-lilloise-2027
2027-11-01|e|Grand Trail Nocturne des Hauts-de-France|Liévin|62|T|16,26,33,61||r:grand-trail-nocturne-des-hauts-de-france-gtn-2027|Trail de nuit dans le bassin minier.
2027-11-07|e|Monts et Merveilles|Boeschepe|59|T|7.5,11.3||l:monts-et-merveilles-2027|Petit trail dans les monts de Flandres.
2027-11-09|e|Les Foulées Bleues d'Amiens|Amiens|80|R|5,10||r:les-foulees-bleues-decathlon-2027
2027-11-11|e|Les Boucles Saint-Quentinoises|Saint-Quentin|02|R|5,10||r:les-boucles-saint-quentinoise-2027
2027-11-12|e|Urban Trail de Dunkerque|Dunkerque|59|U|10||r:urban-trail-dunkerque
2027-11-13|e|Forestrail de Phalempin|Phalempin|59|T|10,21||r:forestrail-de-phalempin-2027
2027-11-13|e|Trail nocturne de la Montagne de Gury|Gury|60|T|12||r:trail-nocturne-de-la-montagne-de-gury-2027
2027-11-14|c|La Pévèle Trail|Fretin|59|T|18,33||https://biloutetrail.fr/pevele-trail/|Trail dans la Pévèle, aux portes de Lille. Un 11 km nocturne a lieu le samedi 13. Manche du Challenge Nord Évasion.
2027-11-14|e|Trail des Mingeux de Maguettes|Givenchy-en-Gohelle|62|T|8.5,17.5,25||l:trail-des-mingeux-de-maguettes-2027
2027-11-19|e|Course nocturne de la Citadelle|Lille|59|R|5,10||r:courses-nocturne-citadelle-de-lille-2027
2027-11-20|e|Cassel Urban Trail|Cassel|59|U|12||r:cassel-urban-trail-2027
2027-11-20|e|Trail des Lutins|Bussus-Bussuel|80|T|12.5,18.5||r:trail-des-lutins-2027
2027-11-27|e|Trail nocturne de la Saint-Nicolas|Hénin-Beaumont|62|T|5,11,18.5,25||r:trail-nocturne-de-la-saint-nicolas-2027
2027-11-27|e|Urban Trail de Boulogne-sur-Mer|Boulogne-sur-Mer|62|U|8,14,21||r:boulogne-sur-mer-urban-trail-cote-d-opale-2027
2027-11-27|e|Trail de Senlis|Senlis|60|T|10,15,29||r:trail-de-senlis-2027
2027-11-28|a|Course Nature du Val de Marque|Hem|59|T|13,25,42||https://biloutetrail.fr/course-nature-du-val-de-marque/|Dernière manche du Challenge Nord Évasion 2027.
2027-12-04|e|La Nocturne de Noël|Bonningues-lès-Calais|62|T|8.2,15.4||r:la-nocturne-de-noel-2027
2027-12-04|e|Trail du Chemin des Dames|Chamouille|02|T|12,25||r:trail-du-chemin-des-dames-2027
2027-12-04|e|Le Trail des Rochers|Nogent-sur-Oise|60|T|10,15,30||r:le-trail-des-rochers-2027
2027-12-05|e|Trail Urbain de la Sainte-Barbe|Lens|62|U|10||r:trail-urbain-de-la-sainte-barbe
2027-12-05|e|Foulées du Père Noël|Dunkerque|59|R|5,10||r:foulees-du-pere-noel-a-malo
2027-12-08|e|Corrida de Noël|Saint-Just-en-Chaussée|60|R|5,10||r:corrida-de-noel-de-saint-just-en-chaussee-2027
2027-12-18|e|La 1418 Noctrail|Noyon|60|T|10,16,24||r:la-1418-noctrail-2027
2027-12-18|e|Trail nocturne des Remparts|Vervins|02|T|8,12||r:trail-nocturne-des-remparts-de-vervins-2027
2027-12-19|e|Course de Noël des Moulins|Steenvoorde|59|R|12,21.1||l:course-de-noel-des-moulins-2027`;
const DEPS={'59':'Nord','62':'Pas-de-Calais','80':'Somme','60':'Oise','02':'Aisne'},TYPES={T:'Trail',R:'Route',U:'Trail urbain'};
const LIENS={a:s=>[`https://${s}.adeorun.com/`,'Inscription en ligne'],r:s=>['https://runrun.fr/runs/'+s,'Fiche de la course sur RunRun'],l:s=>['https://lille.run/courses/'+s,'Fiche de la course sur lille.run'],v:s=>['https://running.life/fr/evenement/'+s,'Fiche de la course sur running.life']};
const lienDe=l=>{if(!l)return null;const m=l.match(/^([arlv]):(.+)$/);return m?LIENS[m[1]](m[2]):[l,/challenge-nord-evasion/.test(l)?'Calendrier du Challenge Nord Évasion':/biloutetrail|runrun/.test(l)?'Fiche de la course':/adeorun|njuko|milesrepublic/.test(l)?'Inscription en ligne':'Site officiel']};
const sansA=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').toLowerCase(),slugC=s=>sansA(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const RACES=CATALOGUE.trim().split('\n').map(l=>{const [date,statut,nom,ville,dep,type,F,prix,lien,resume]=l.split('|');return {id:slugC(nom+' '+ville),date,statut,nom,ville,dep,type,prix,lien:lienDe(lien),resume,formats:F?F.split(',').map(f=>{const [,km,d,,p]=f.match(/^([\d.]+)(?::(\d+))?(@([\d.]+))?$/);return {km:+km,dplus:d?+d:null,prix:p?+p:null}}):[]}});
const ID_NTMF='nord-trail-monts-de-flandres-ntmf-saint-jans-cappel';
/* Temps d'arrivée publiés, par course et format. p : [part des arrivants en %, temps]. Rien n'est estimé : une case vide veut dire qu'aucun chiffre fiable n'a été trouvé. */
const TEMPS={
  'marathon-et-semi-de-lille-lille/21.1':{an:[['2025','','1:00:11'],['2026','12 260','1:00:23']],p:[[10,'1:29:00'],[50,'1:58:08'],[90,'2:26:29']],sur:'l’édition 2026',src:'The Finisher App (2026), Dicodusport (2025)',manque:'Répartition trouvée pour 2026 seulement. Le nombre d’arrivants varie un peu selon les sites.'},
  'marathon-et-semi-de-lille-lille/42.2':{an:[['2026','','2:07:52']],src:'Dicodusport',manque:'Le marathon n’est revenu qu’en 2026 : il n’y a pas d’éditions 2024 et 2025.'},
  'la-route-du-louvre-lens/42.2':{an:[['2024','','2:09:22'],['2025','','2:08:53'],['2026','1 790','2:09:31']],p:[[50,'4:08:00'],[72.6,'4:31:54']],sur:'l’édition 2026',src:'MapMyLife, Kikourou, Allmarathon, World Athletics',manque:'Répartition trouvée pour 2026 seulement.'},
  'trail-cote-d-opale-formats-du-dimanche-wimereux/42':{an:[['2024','812','3:01:19'],['2025','896','3:03:12'],['2026','','3:01:51']],src:'UTMB Index (2024, 2025), Trails de France (2026)',manque:'La répartition des temps n’est pas publiée librement.'},
  'trail-des-pyramides-noires-oignies/46':{an:[['2024','','3:30:02'],['2025','374','3:23:39'],['2026','','3:30:31']],p:[[35.6,'5:35:06'],[51.9,'5:54:08'],[64.2,'6:08:33']],sur:'l’édition 2025',src:'ITRA (2025), UTMB Index (2024), Sports Infos Nord de France (2026)',manque:'Répartition trouvée pour 2025 seulement. Les sources se contredisent sur le nombre d’arrivants de 2024.'}};

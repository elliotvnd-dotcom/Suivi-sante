# Suivi santé et activité

Application web installable (PWA) : sommeil, course, habitudes et programme NTMF. Aucune étape de compilation.

- Les données sont importées depuis un fichier `.json` et restent dans le navigateur du téléphone (IndexedDB). **Ne jamais ajouter ce fichier au dépôt.**
- `moteur.js` : stockage, import et sauvegarde. `ecrans.js` : calculs et graphiques. `reglages.js` : réglages et installation. `sw.js` : mode hors ligne.
- `connexion.js` : mise à jour par la clé personnelle Garmin. `relais/` : petit relais sans mémoire à déployer sur Vercel (dossier racine `relais`), utilisé seulement si le navigateur ne peut pas joindre Garmin.
- `activites.js` : activités ponctuelles (pompes, gainage, vélo…) et leur effet sur la charge, le renforcement et les courses.
- `nouveautes.js` : numéro de version lisible et liste des nouveautés, montrée une fois après une mise à jour. À chaque publication, ajouter une entrée en haut de la liste.
- À chaque modification, changer `VERSION` dans `sw.js` : l'application se met alors à jour seule à l'ouverture suivante avec internet.

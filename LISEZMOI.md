# Vérificateur des cartes en ligne

Parcourt toutes les cartes de dofusretroforever.com et note les bugs. Il lit les fichiers publics du site : ni compte, ni personnage, ni connexion du jeu.

1. `python -I telecharger.py` : copie les cartes (environ 4 min la première fois, 40 fichiers par seconde au plus). `--maj` après une mise à jour du site.
2. `node verifier.mjs` : parcourt les cartes hors ligne avec le moteur du client, écrit `rapport/rapport.html`, `bugs.csv` et `bugs.json` (quelques secondes). `--carte 7411` pour une seule.
3. `python -I telecharger.py --tuiles` (facultatif, 2 min) : vérifie que chaque image utilisée existe, puis relancer l'étape 2.

`tests-en-jeu.csv` : résultats des essais faits en jeu ; le vérificateur les reprend dans le rapport. `python -I fiche.py` en tire `FICHE-sorties-mortes.md` et `sorties-mortes.csv` pour l'équipe. À revider quand l'équipe a corrigé, puis retester.

`reference-retro.json` : sorties et images de Retro classique, en second avis. L'outil marche sans, avec moins de tri.

Non testé : case d'arrivée des téléportations, intérieurs (le site ne publie que les sorties entre cartes extérieures), monstres, PNJ, règles du serveur.

Si le script affiche « ATTENTION », le code du client a changé : revoir la lecture de `client.js` au début de `verifier.mjs`.

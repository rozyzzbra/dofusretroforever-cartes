# Bugs de cartes sur dofusretroforever.com

Contrôle de 9 235 cartes du jeu, puis essais en jeu le 22/12/2026 (données du site : version f8b8256670).

**Ces bugs sont trouvés, pas encore corrigés.** Les fiches disent quoi corriger.

**Le résumé en une page : [BILAN.md](BILAN.md).**

**Avant d’appliquer une correction, lire [A-VERIFIER-AVANT.md](A-VERIFIER-AVANT.md)** : les contrôles à faire sur vos propres données pour ne pas ajouter d’erreurs.

| Résultat | Sorties |
|---|---|
| Mortes : on va sur la case et rien ne se passe | 92 |
| Mènent à la mauvaise carte (« Amakna passé » au lieu du village) | 2 |
| Même défaut dans les données, pas essayées en jeu | 10 |

- [FICHE-sorties-mortes.md](FICHE-sorties-mortes.md) : 90 sorties mortes et les 10 non essayées, avec la carte, la case, la destination et la ligne à ajouter
- [FICHE-carte-4-0.md](FICHE-carte-4-0.md) : les 4 sorties autour du village d'Amakna (4,0)
- [sorties-mortes.csv](sorties-mortes.csv) : la première liste, pour un tableur
- [rapport/rapport.html](rapport/rapport.html) : tout le rapport, à télécharger puis ouvrir dans un navigateur. Les anomalies autres que ces sorties n'ont pas été essayées en jeu.

## Intérieurs (maisons, grottes, donjons)

4 200 intérieurs contrôlés hors ligne, 39 essayés en jeu le 22/12/2026, sur Kelav (PvP). Les maisons et les grottes à rocher ont aussi été vues sur Hakef (PvM).

- 5 cartes où le joueur reste coincé : 4 (-9,-12), 4080 (-8,-41), 4175 (-3,-45), 6928 (7,1) et 6949 (-2,-8)
- 6 grottes fermées par un rocher coulissant qui ne s'ouvre jamais, sur Kelav comme sur Hakef : (-2,-6), (-2,2), (-2,12), (-6,5), (-6,24) et (10,-24)
- Cause trouvée pour la plupart des sorties mortes : une case de type 1 est refusée en fin de trajet, alors que Retro l'accepte (13 essais sur 13). 35 sorties sur 29 cartes sont de ce type.
- [sorties-interieurs-a-corriger.json](sorties-interieurs-a-corriger.json) ([CSV](sorties-interieurs-a-corriger.csv)) : **correction prête pour 25 sorties bloquées**, dont les 5 cartes où le joueur reste coincé. `node appliquer-sorties.mjs <dossier cells>` fait un essai, `--ecrire` applique. Simulé avec le moteur du site, pas encore essayé en jeu.
- [INTERIEURS-A-TESTER.md](INTERIEURS-A-TESTER.md) : résultats en jeu, correction proposée et liste des cartes à vérifier. Les groupes A à I sont des pistes, pas essayées en jeu sauf mention.
- [tests-interieurs-en-jeu.csv](tests-interieurs-en-jeu.csv), [interieurs-a-tester.csv](interieurs-a-tester.csv), [interieurs-classement.csv](interieurs-classement.csv) : les mêmes données pour un tableur

## PNJ

Noms, images et textes des PNJ comparés à Retro, puis essais en jeu sur Hakef, à Astrub seulement.

- Dans certains dialogues, les accents sont remplacés par des « ? ». Exemple : Tourist (6,-22).
- Cause : tous les textes contenant un guillemet `"` manquent dans `dialogs.json` (92 dialogues et 21 réponses). Le serveur envoie alors sa copie, où les accents des dialogues sont perdus.
- **Correction prête** : [pnj-textes-a-ajouter.json](pnj-textes-a-ajouter.json) contient tous ces textes, à ajouter à `dialogs.json` (même format). Pas encore essayée en jeu.
- [FICHE-PNJ.md](FICHE-PNJ.md) : cause dans la conversion, PNJ touchés et résultats en jeu
- [pnj-textes-manquants.csv](pnj-textes-manquants.csv) : la liste complète, pour un tableur

## Objets, quêtes et sorts

- [FICHE-TEXTES.md](FICHE-TEXTES.md) : aucun autre texte à guillemets perdu trouvé. Sorts contrôlés en entier, objets par échantillon en jeu, quêtes dans le code du client.

## Monstres

- [FICHE-MONSTRES.md](FICHE-MONSTRES.md) : les 826 monstres du bestiaire comparés à Retro. 285 archimonstres à 0 d’initiative, quelques monstres sans sort, sans vie ou incapables d’attaquer. Lu dans l’encyclopédie, aucun combat fait.
- [monstres-a-corriger.json](monstres-a-corriger.json) ([CSV](monstres-a-corriger.csv)) : valeurs de remplacement, tirées de Retro 1.50.
- [monstres-ecarts.csv](monstres-ecarts.csv) : les autres différences, peut-être voulues.

## Objets, panoplies et recettes

- [FICHE-OBJETS.md](FICHE-OBJETS.md) : 47 objets avec une mauvaise image, potions de protection en double, recettes dont un ingrédient semble introuvable. Vu en partie dans l’encyclopédie, aucune fabrication testée.
- [objets-a-corriger.json](objets-a-corriger.json) ([CSV](objets-a-corriger.csv)) : numéros d’image de remplacement, tirés de Retro 1.39.
- [objets-sans-image.csv](objets-sans-image.csv) : 461 autres objets sans image.
- [recettes-bloquees.csv](recettes-bloquees.csv) : 118 ingrédients à vérifier. Ce sont des questions, pas des corrections.

## À savoir

Les destinations des sorties viennent de Retro classique : à relire si une zone a été changée exprès.

L'outil est expliqué dans [LISEZMOI.md](LISEZMOI.md) (Python et Node, rien à installer d'autre).

# Bug : la carte (4,0) du village d'Amakna (carte 6) n'est plus accessible par ses voisines

Testé en jeu le 22/12/2026 sur dofusretroforever.com (données du site : version f8b8256670).

## Ce qui se passe

| Depuis | Case de sortie | Résultat en jeu | Attendu (Retro classique) |
|---|---|---|---|
| 7 (4,-1), sud | 454 | arrive sur 8271 « Amakna passé » | carte 6, case 48 |
| 51 (4,1), nord | 34 | arrive sur 8271 ; clic au bord de l'écran : rien | carte 6, case 440 |
| 49 (3,0), est | 405 | rien, on reste sur la carte | carte 6, case 378 |
| 54 (5,0), ouest | 160 | rien, on reste sur la carte | carte 6, case 158 |

Sur 8271 : l'est mène à 54 et le sud à 51. Le nord (case 33) et l'ouest (case 392) ne font rien.

L'id 8271 est déduit du nom et des coordonnées affichés : c'est la seule carte « Amakna passé » en (4,0).

## À corriger

1. Serveur : faire mener ces quatre sorties à la carte 6, avec les cases d'arrivée du tableau.
2. `converted/world/index.json` : ajouter les sorties manquantes, au format [case, dx, dy, destination] :
   - carte 7 : `[454, 0, 1, 6]`
   - carte 51 : `[34, 0, -1, 6]`
   - carte 49 : `[405, 1, 0, 6]`
   - carte 54 : `[160, -1, 0, 6]`
3. Vérifier s'il faut garder les sorties de 8271 vers 54 et 51.

Les sorties de la carte 6 vers ses voisines (33 -> 7, 173 -> 54, 392 -> 49, 455 -> 51) sont déjà dans l'index. Elles n'ont pas été testées, faute de pouvoir y entrer.

## Pour vérifier après correction

Entrer en (4,0) depuis les quatre côtés : le jeu doit afficher « Amakna (Le village) », puis chaque bord doit ramener à la voisine.

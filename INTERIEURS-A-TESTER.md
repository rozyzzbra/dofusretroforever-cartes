# Intérieurs à vérifier

Contrôle hors ligne du 22/12/2026 (données du site : version f8b8256670). Essais en jeu sur une vingtaine de cartes le même jour : voir plus bas.

Comparaison avec les cartes, portes et téléportations de Retro (serveur StarLoco local) et le moteur de déplacement du client.

| Groupe | Quoi | Cartes |
|---|---|---|
| A | Cases mélangées, alors que la carte est saine dans Retro | 59 |
| B | Cases mélangées sur le site, et aussi dans ma copie Retro | 14 |
| C | Cases bizarres, identiques à ma copie Retro : à regarder à l’œil | 15 |
| D | Cases différentes de Retro, sans mélange net : peut-être voulu | 26 |
| E | Fichier de mauvaise taille | 2 |
| F | Sortie ou arrivée connue, mais posée sur une case bloquée | 53 |
| G | On arrive et on ne peut pas rejoindre la sortie connue, ou l’inverse | 4 |
| H | Grottes et donjons avec une entrée connue mais aucune sortie connue | 42 |
| I | Maisons sans sortie connue dans mes données | 205 |

Groupe A : la version du site diffère de Retro, où ces cartes sont saines (clients 1.39 et 1.50). La cause est inconnue, peut-être une autre version du fichier.
Groupes F à I : l’information vient de la base StarLoco locale, qui a ses propres erreurs. Ce sont des pistes. Si la carte est identique à Retro, le défaut n’est pas propre au site.
Non mesurable pour le mélange : 411 intérieurs qui ont une image de fond.

## Classement des intérieurs

4200 cartes : 2119 maison, 1272 grotte ou autre, 540 inconnue, 269 donjon. 750 n’ont ni entrée ni sortie connue : peut-être inutilisées. Détail par carte dans `interieurs-classement.csv`.

## Résultats en jeu (22/12/2026)

Tous ces essais ont été faits sur **Kelav (PvP)**. Les cartes sont les mêmes sur Hakef, mais certains mécanismes peuvent y être différents. Les maisons et les six grottes à rocher ont été revues sur Hakef le même jour ; le reste, non.

### Pièges confirmés : on entre et on ne peut plus sortir (seul `.astrub` débloque)

- **4 (-9,-12)** : la sortie (case 436) est refusée. La grotte jumelle, carte 5, a une deuxième sortie sur la marche (case 422) qui marche : il suffit sans doute de l’ajouter ici.
- **4080 (-8,-41)** : l’échelle de sortie (case 127) est refusée.
- **4175 (-3,-45)** : on arrive en dehors de la salle et on ne peut plus bouger.
- **6928 (7,1)**, sous-sol du temple Eniripsa : les deux échelles (cases 110 et 108 vers 752) sont refusées.
- **6949 (-2,-8)**, fond du temple Sacrieur : la sortie (case 198 vers 2064) est refusée.

### Passages bloqués : la suite est inaccessible

- 92 (1,-2), auberge : le passage vers les chambres (case 241 vers 7786) est refusé.
- 160 (4,-1), moulin : l’échelle vers l’étage (case 283 vers 161) est refusée.
- 6248 (-34,-58) : l’escalier « Entrer » vers 6250 ne fait rien.
- 2032 (4,1), sous-sol de la bibliothèque : le passage (case 177 vers 2027) ne fait rien. Il y a cinq dalles au sol : c’est peut-être un mécanisme à part.

### Grottes fermées par un rocher coulissant : aucune ne s’ouvre

Six grottes essayées sur Kelav puis sur Hakef : fermées partout. Dans Retro, le rocher (objet 6550) glisse pour laisser entrer ; sur le site il ne bouge jamais.

- 2017 (-2,-6) et 8540 (10,-24) : marcher sur la case qui doit ouvrir le rocher (736 case 260, 8538 case 88) ne fait rien.
- 2024 (-2,12) et 2034 (-6,24) : il y a une dalle sur la carte, elle ne fait rien non plus.
- 2033 (-2,2) et 8269 (-6,5) : l’entrée ne répond pas.

**Correction proposée** : programmer l’ouverture du rocher, ou laisser l’entrée toujours ouverte.

### Le soleil ne marche pas, mais la case à côté fait sortir

- 92 (1,-2), 160 (4,-1), 117 (2,1), 5 (-11,-16), 757 (-3,-6) : le joueur clique le soleil et rien ne se passe.

### Entrées qui ne s’ouvrent pas

- 4081, depuis (-15,-48) case 286 : rien, alors que Retro a un passage à cet endroit.
- 747, depuis (10,11) case 169 : rien. C’est la clairière de Brouce Boulgour : peut-être voulu.
- 10206, depuis (-35,-54) : la plaque ne fait rien.
- Maisons 11812, 11813, 11819 (Bonta) et 1797 (8,-3) : « Entrer » ne fait rien, aucun message. 11813 est saine : ce n’est donc pas dû au mélange des cases. Toutes les maisons passent par ce même menu : elles sont sans doute toutes fermées sur Kelav.
- **Sur Hakef, le système des maisons répond** : 9 maisons d’Astrub regardées sur 5 cartes, toutes à vendre entre 2 et 6 millions de kamas. « Acheter » est proposé et « Entrer » reste grisé tant que la maison n’a pas de propriétaire. Pas essayé : acheter, entrer, ressortir.

Entrées suspectes d’après le calcul, pas essayées : 1937 et 1938 (17,25), 1966 et 1967 (13,27), 8253 (25,-21), 10853 (-21,-5).

### Tout marche

- 7551 (5,-18) : entrée, escalier, retour et sortie.
- 1665 (4,1), bibliothèque : entrée, étage, sous-sol et sortie.
- 8489 et 8490 (5,20), maison pandawa : entrée, passages et sortie.
- 10209 (-23,31), égouts de Brâkmar : entrée et sortie.
- 752 (7,1) et 2063, 2062, 2064 (-2,-8), temples : on entre et on avance (la sortie n’a pas été essayée).

Le détail est dans `tests-interieurs-en-jeu.csv`.

### Cause commune

Toutes les sorties sur une case de type 1 essayées en jeu ont été refusées : 13 sur 13, sur 9 cartes (4, 5, 92, 117, 160, 757, 4080, 6928, 6949), sans compter le passage de 2032. Dans les mêmes salles, les sorties de type 2 ou 4 essayées ont toutes marché.

Dans le client Retro, une case de type 1 est autorisée quand c’est la dernière du trajet (`Pathfinding.as`). Le moteur du site la refuse. Dehors, l’index du site a en plus une liste de portes, mais elle ne suffirait pas ici : le client n’ouvre une porte que si la case est déjà marchable, et une case de type 1 ne l’est pas.

**Correction prête** : `sorties-interieurs-a-corriger.json` (et `.csv`) passe 25 sorties du type 1 au type 2, celui des sorties qui marchent. Un seul caractère change par sortie, dans `converted/world/cells/<carte>.txt`. Le script `appliquer-sorties.mjs` le fait (essai sans écrire par défaut). Simulé avec le moteur du site : ces 25 sorties deviennent atteignables, aucune ne l’était avant. **Pas encore essayé en jeu** : si le serveur a sa propre copie des cartes, il faut y faire le même changement, et il doit connaître la destination (colonnes `vers` et `arrivee`, tirées de Retro).

Les 10 autres (2017, 2018, 2027, 2028, 2029, 2032, 2033, 2034, 8269, 10352) restent inaccessibles même en type 2 : d’autres cases bloquent le passage (rocher ou mécanisme pour certaines). Elles ne sont pas dans le fichier. Sur 4081, 4175 (case 390) et 4176, le joueur arrive sur la case de sortie : il doit s’écarter puis revenir, et le serveur ne doit pas déclencher la sortie à l’arrivée.

35 sorties intérieures sont de ce type, sur 29 cartes. Sur 9 cartes, toutes les sorties connues le sont : 4, 161, 4080, 4081, 4175, 4176, 6928, 6949, 7786.

Parmi elles : 4, 4080, 4175, 6928 et 6949 sont vérifiées ; 161, 4176 et 7786 sont hors d’atteinte tant que le passage qui y mène est bloqué ; l’entrée de 4081 ne s’ouvre pas.

Autres cartes concernées : 5, 92, 117, 160, 747, 757, 1619, 1798, 2017, 2018, 2027, 2028, 2029, 2032, 2033, 2034, 6168, 7551, 8269, 10352.

## A. Cases mélangées, alors que la carte est saine dans Retro

| Carte | Position | Nom | Entrée | Identique à Retro | Détail |
|---|---|---|---|---|---|
| 12223 | (0,0) | grotte ou autre | 12227 (0,0) case 303 | non | arrivée case 210 bloquée / 112 cases de la pièce bloquées, 206 ouvertes en trop |
| 11819 | (-36,-54) | Grande maison de Bonta | 9268 (-36,-54) case 366 ou 11820 (-36,-54) case 121 | non | arrivée case 143 bloquée / arrivée case 234 bloquée / sortie case 132 vers 11820 bloquée / sortie case 244 vers 9268 bloquée / 47 cases de la pièce bloquées, 147 ouvertes en trop |
| 11288 | (-56,12) | Petite Maison Hakam | 11223 (-56,12) case 210 | non | arrivée case 353 bloquée / 32 cases de la pièce bloquées, 234 ouvertes en trop |
| 11820 | (-36,-54) | Grande maison de Bonta | 11819 (-36,-54) case 132 ou 11821 (-36,-54) case 190 | non | sortie case 121 vers 11819 bloquée / sortie case 223 vers 11821 bloquée / 29 cases de la pièce bloquées, 82 ouvertes en trop |
| 11811 | (-37,-54) | Moyenne maison de Bonta | 11810 (-37,-54) case 95 | non | arrivée case 70 bloquée / sortie case 63 vers 11810 bloquée / 25 cases de la pièce bloquées, 100 ouvertes en trop |
| 11812 | (-36,-55) | Petite maison de Bonta | 8759 (-36,-55) case 243 | non | sortie case 152 vers 8759 bloquée / 14 cases de la pièce bloquées, 53 ouvertes en trop |
| 11257 | (-55,4) | inconnue | inconnue | non | 217 cases de la pièce bloquées, 355 ouvertes en trop |
| 11006 | (-54,5) | Luxueuse Maison D'éleveur | 10622 (-54,5) case 431 | non | 127 cases de la pièce bloquées, 246 ouvertes en trop |
| 10995 | (-56,5) | Luxueuse Maison D'éleveur | inconnue | non | 109 cases de la pièce bloquées, 271 ouvertes en trop |
| 11021 | (-55,6) | Luxueuse Maison D'éleveur | 10609 (-55,6) case 422 | non | 109 cases de la pièce bloquées, 215 ouvertes en trop |
| 11007 | (-57,6) | Luxueuse Maison D'éleveur | inconnue | non | 100 cases de la pièce bloquées, 160 ouvertes en trop |
| 10969 | (0,0) | inconnue | inconnue | non | 98 cases de la pièce bloquées, 190 ouvertes en trop |
| 10934 | (0,0) | inconnue | inconnue | non | 96 cases de la pièce bloquées, 152 ouvertes en trop |
| 10968 | (0,0) | inconnue | inconnue | non | 96 cases de la pièce bloquées, 232 ouvertes en trop |
| 11038 | (-55,7) | Gigantesque Maison D'éleveur | 10601 (-55,7) case 448 | non | 86 cases de la pièce bloquées, 201 ouvertes en trop |
| 11019 | (-55,6) | Luxueuse Maison D'éleveur | inconnue | non | 81 cases de la pièce bloquées, 202 ouvertes en trop |
| 10893 | (-46,15) | Grande Paillote | 10650 (-46,15) case 183 | non | 79 cases de la pièce bloquées, 212 ouvertes en trop |
| 10984 | (0,0) | inconnue | inconnue | non | 79 cases de la pièce bloquées, 200 ouvertes en trop |
| 11391 | (-49,14) | Grande Maison Hakam | inconnue | non | 78 cases de la pièce bloquées, 215 ouvertes en trop |
| 11130 | (-47,22) | Grande Paillote | 10745 (-47,22) case 296 | non | 77 cases de la pièce bloquées, 209 ouvertes en trop |
| 10864 | (-47,22) | Moyenne Paillote | 10745 (-47,22) case 227 | non | 73 cases de la pièce bloquées, 303 ouvertes en trop |
| 11375 | (-49,12) | Grande Maison Hakam | inconnue | non | 65 cases de la pièce bloquées, 236 ouvertes en trop |
| 11027 | (-57,7) | Gigantesque Maison D'éleveur | inconnue | non | 64 cases de la pièce bloquées, 228 ouvertes en trop |
| 11326 | (-57,15) | Grande Maison Hakam | inconnue | non | 63 cases de la pièce bloquées, 227 ouvertes en trop |
| 10907 | (-46,19) | Moyenne Paillote | 10641 (-46,19) case 216 | non | 62 cases de la pièce bloquées, 295 ouvertes en trop |
| 11396 | (-49,15) | Grande Maison Hakam | inconnue | non | 61 cases de la pièce bloquées, 199 ouvertes en trop |
| 11431 | (-54,20) | Moyenne Maison Hakam | inconnue | non | 59 cases de la pièce bloquées, 249 ouvertes en trop |
| 11306 | (-54,13) | Moyenne Maison Hakam | inconnue | non | 49 cases de la pièce bloquées, 201 ouvertes en trop |
| 11272 | (-57,11) | Moyenne Maison Hakam | 11227 (-57,11) case 298 | non | 42 cases de la pièce bloquées, 206 ouvertes en trop |
| 11452 | (-57,18) | Petite Maison Hakam | 11207 (-57,18) case 245 | non | 42 cases de la pièce bloquées, 268 ouvertes en trop |
| 11456 | (-57,17) | Moyenne Maison Hakam | 11209 (-57,17) case 321 | non | 41 cases de la pièce bloquées, 229 ouvertes en trop |
| 11497 | (-52,19) | Grande Maison Hakam | inconnue | non | 40 cases de la pièce bloquées, 139 ouvertes en trop |
| 11448 | (-57,18) | Moyenne Maison Hakam | 11207 (-57,18) case 224 | non | 37 cases de la pièce bloquées, 227 ouvertes en trop |
| 11489 | (-52,20) | Petite Maison Hakam | 11143 (-52,20) case 135 | non | 37 cases de la pièce bloquées, 272 ouvertes en trop |
| 11407 | (-51,15) | Grande Maison Hakam | inconnue | non | 35 cases de la pièce bloquées, 118 ouvertes en trop |
| 11446 | (-57,18) | Petite Maison Hakam | 11207 (-57,18) case 444 | non | 35 cases de la pièce bloquées, 249 ouvertes en trop |
| 11530 | (-49,17) | Petite Maison Hakam | 11162 (-49,17) case 238 | non | 33 cases de la pièce bloquées, 231 ouvertes en trop |
| 11284 | (-57,11) | Petite Maison Hakam | 11225 (-57,11) case 458 | non | 32 cases de la pièce bloquées, 230 ouvertes en trop |
| 10866 | (-48,21) | Petite Paillote | 10635 (-48,21) case 301 | non | 31 cases de la pièce bloquées, 383 ouvertes en trop |
| 11305 | (-54,13) | Petite Maison Hakam | 11219 (-54,13) case 268 | non | 31 cases de la pièce bloquées, 224 ouvertes en trop |
| 11377 | (-49,12) | Petite Maison Hakam | 11179 (-49,12) case 371 | non | 30 cases de la pièce bloquées, 252 ouvertes en trop |
| 11469 | (-52,22) | Petite Maison Hakam | 11150 (-52,22) case 370 | non | 30 cases de la pièce bloquées, 198 ouvertes en trop |
| 11436 | (-54,19) | Petite Maison Hakam | 11195 (-54,19) case 357 | non | 29 cases de la pièce bloquées, 212 ouvertes en trop |
| 11261 | (-51,9) | inconnue | inconnue | non | 26 cases de la pièce bloquées, 345 ouvertes en trop |
| 11481 | (-52,21) | Petite Maison Hakam | 11146 (-52,21) case 134 | non | 24 cases de la pièce bloquées, 187 ouvertes en trop |
| 11670 | (-26,36) | Grande maison de Brâkmar | inconnue | non | 22 cases de la pièce bloquées, 58 ouvertes en trop |
| 11738 | (-23,41) | Moyenne maison de Brâkmar  | inconnue | non | 21 cases de la pièce bloquées, 57 ouvertes en trop |
| 11669 | (-26,36) | Grande maison de Brâkmar | inconnue | non | 15 cases de la pièce bloquées, 66 ouvertes en trop |
| 11637 | (-28,38) | Moyenne maison de Brâkmar  | 4591 (-28,38) case 193 | non | 14 cases de la pièce bloquées, 30 ouvertes en trop |
| 11705 | (-25,39) | Moyenne maison de Brâkmar  | inconnue | non | 13 cases de la pièce bloquées, 44 ouvertes en trop |
| 10110 | (-3,24) | grotte ou autre | inconnue | non | 11 cases de la pièce bloquées, 71 ouvertes en trop |
| 11610 | (-29,38) | Petite maison de Brâkmar | 8756 (-29,38) case 723 | non | 8 cases de la pièce bloquées, 29 ouvertes en trop |
| 11871 | (-20,34) | Grande maison de Brâkmar | 5311 (-20,34) case 217 | non | 8 cases de la pièce bloquées, 31 ouvertes en trop |
| 12065 | (32,6) | grotte ou autre | 1715 (32,6) case 198 | non | 5 cases de la pièce bloquées, 19 ouvertes en trop |
| 11617 | (-30,38) | Moyenne maison de Brâkmar  | 11616 (-30,38) case 117 | non | 4 cases de la pièce bloquées, 17 ouvertes en trop |
| 11726 | (-24,37) | Petite maison de Brâkmar | 11725 (-24,37) case 89 | non | 2 cases de la pièce bloquées, 9 ouvertes en trop |
| 11988 | (-1,-4) | inconnue | inconnue | non | 1 cases de la pièce bloquées, 257 ouvertes en trop |
| 12048 | (-18,38) | inconnue | inconnue | non | 1 cases de la pièce bloquées, 31 ouvertes en trop |
| 12086 | (1,32) | inconnue | inconnue | non | 0 cases de la pièce bloquées, 202 ouvertes en trop |

## B. Cases mélangées sur le site, et aussi dans ma copie Retro

| Carte | Position | Nom | Entrée | Identique à Retro | Détail |
|---|---|---|---|---|---|
| 11710 | (-25,40) | Moyenne maison de Brâkmar  | 5295 (-25,40) case 347 | non | arrivée case 177 bloquée / 44 cases de la pièce bloquées, 12 ouvertes en trop |
| 11689 | (-25,36) | Grande maison de Brâkmar | 4609 (-25,36) case 581 | non | arrivée case 189 bloquée / 26 cases de la pièce bloquées, 5 ouvertes en trop |
| 11850 | (-36,-51) | Petite maison de Bonta | 9277 (-36,-51) case 243 | non | arrivée case 145 bloquée / 15 cases de la pièce bloquées, 3 ouvertes en trop |
| 11782 | (-38,-56) | Petite maison de Bonta | 8745 (-38,-56) case 743 | non | arrivée case 145 bloquée / 11 cases de la pièce bloquées, 1 ouvertes en trop |
| 11608 | (-29,38) | Gigantesque maison de Brâkmar | inconnue | non | 36 cases de la pièce bloquées, 9 ouvertes en trop |
| 11645 | (-28,36) | Grande maison de Brâkmar  | 11644 (-28,36) case 147 | non | 26 cases de la pièce bloquées, 10 ouvertes en trop |
| 11635 | (-31,38) | Grande maison de Brâkmar | inconnue | non | 25 cases de la pièce bloquées, 6 ouvertes en trop |
| 11745 | (-22,41) | Moyenne maison de Brâkmar  | 11744 (-22,41) case 117 | non | 21 cases de la pièce bloquées, 3 ouvertes en trop |
| 11780 | (-36,-57) | Grande maison de Bonta | inconnue | non | 16 cases de la pièce bloquées, 7 ouvertes en trop |
| 11667 | (-26,41) | Grande maison de Brâkmar  | inconnue | non | 13 cases de la pièce bloquées, 5 ouvertes en trop |
| 11672 | (-26,36) | Gigantesque maison de Brâkmar | inconnue | non | 7 cases de la pièce bloquées, 2 ouvertes en trop |
| 11841 | (-35,-52) | Grande maison de Bonta | inconnue | non | 7 cases de la pièce bloquées, 5 ouvertes en trop |
| 11800 | (-38,-55) | Petite maison de Bonta | 8757 (-38,-55) case 123 | non | 5 cases de la pièce bloquées, 2 ouvertes en trop |
| 11773 | (-37,-58) | Moyenne maison de Bonta | inconnue | non | 4 cases de la pièce bloquées, 4 ouvertes en trop |

## C. Cases bizarres, identiques à ma copie Retro : à regarder à l’œil

| Carte | Position | Nom | Entrée | Identique à Retro | Détail |
|---|---|---|---|---|---|
| 11840 | (-35,-52) | Grande maison de Bonta | 9295 (-35,-52) case 187 | oui | arrivée case 234 bloquée / copie Retro : identique ; 134 cases vides marchables |
| 11851 | (-36,-51) | Grande maison de Bonta | 9277 (-36,-51) case 366 | oui | arrivée case 234 bloquée / copie Retro : identique ; 91 cases vides marchables |
| 11867 | (-25,-56) | Petite maison de Bonta | 4335 (-25,-56) case 112 | oui | arrivée case 145 bloquée / copie Retro : identique ; 95 cases vides marchables |
| 7705 | (0,0) | inconnue | inconnue | oui | copie Retro : identique ; 54 cases vides marchables |
| 10980 | (0,0) | inconnue | inconnue | oui | copie Retro : identique ; 201 cases vides marchables |
| 11464 | (-56,17) | Grande Maison Hakam | 11213 (-56,17) case 198 | oui | copie Retro : identique ; 204 cases vides marchables |
| 11472 | (-52,22) | Grande Maison Hakam | 11150 (-52,22) case 208 | oui | copie Retro : identique ; 226 cases vides marchables |
| 11474 | (-52,22) | Moyenne Maison Hakam | 11150 (-52,22) case 154 | oui | copie Retro : identique ; 188 cases vides marchables |
| 11632 | (-31,38) | Grande maison de Brâkmar | inconnue | oui | copie Retro : identique ; 100 cases vides marchables |
| 11742 | (-22,41) | inconnue | inconnue | oui | copie Retro : identique ; 27 cases vides marchables |
| 11786 | (-37,-56) | Moyenne maison de Bonta | inconnue | oui | copie Retro : identique ; 65 cases vides marchables |
| 12020 | (-27,-28) | inconnue | inconnue | oui | copie Retro : identique ; 254 cases vides marchables |
| 12079 | (-28,40) | inconnue | inconnue | oui | copie Retro : identique ; 59 cases vides marchables |
| 12119 | (35,8) | inconnue | inconnue | oui | copie Retro : identique ; 30 cases vides marchables |
| 12154 | (-51,-85) | inconnue | inconnue | oui | copie Retro : identique ; 201 cases vides marchables |

## D. Cases différentes de Retro, sans mélange net : peut-être voulu

| Carte | Position | Nom | Entrée | Identique à Retro | Détail |
|---|---|---|---|---|---|
| 11937 | (-13,33) | grotte ou autre | 11936 (-13,33) | non | sortie case 335 vers 11935 bloquée / 59 cases de la pièce bloquées, 67 ouvertes en trop |
| 11938 | (-13,33) | grotte ou autre | inconnue | non | arrivée case 457 bloquée / 44 cases de la pièce bloquées, 65 ouvertes en trop |
| 11936 | (-13,33) | grotte ou autre | 11935 (-13,33) case 66 ou 11935 (-13,33) case 216 | non | sortie case 335 vers 11935 bloquée / 42 cases de la pièce bloquées, 32 ouvertes en trop |
| 11935 | (-13,33) | grotte ou autre | 11934 (-13,33) case 123 ou 11934 (-13,33) case 228 | non | sortie case 454 vers 11934 bloquée / 7 cases de la pièce bloquées, 9 ouvertes en trop |
| 8489 | (5,20) | grotte ou autre | 8207 (5,20) case 386 ou 8490 (5,20) case 223 | non | sortie case 424 vers 8207 bloquée / sortie case 439 vers 8207 bloquée / 0 cases de la pièce bloquées, 78 ouvertes en trop |
| 12257 | (-13,-47) | inconnue | inconnue | non | 273 cases de la pièce bloquées, 0 ouvertes en trop |
| 11942 | (-13,33) | Donjon Fungus - Sortie | inconnue | non | 114 cases de la pièce bloquées, 34 ouvertes en trop |
| 12099 | (1,16) | inconnue | inconnue | non | 82 cases de la pièce bloquées, 109 ouvertes en trop |
| 11932 | (-13,33) | Donjon Fungus - Salle 2 | 11931 (-13,33) | non | 32 cases de la pièce bloquées, 39 ouvertes en trop |
| 8295 | (19,-22) | Donjon des Bulbes - Salle 2 | 8291 (19,-22) | non | 14 cases de la pièce bloquées, 11 ouvertes en trop |
| 11933 | (-13,33) | Donjon Fungus - Salle 3 | 11932 (-13,33) | non | 10 cases de la pièce bloquées, 10 ouvertes en trop |
| 12153 | (-52,-85) | inconnue | inconnue | non | 10 cases de la pièce bloquées, 0 ouvertes en trop |
| 6256 | (-19,25) | inconnue | inconnue | non | 8 cases de la pièce bloquées, 89 ouvertes en trop |
| 1558 | (0,3) | grotte ou autre | 724 (0,3) case 192 | non | 6 cases de la pièce bloquées, 7 ouvertes en trop |
| 13000 | (-28,-6) | inconnue | inconnue | non | 5 cases de la pièce bloquées, 202 ouvertes en trop |
| 6255 | (-19,25) | inconnue | inconnue | non | 2 cases de la pièce bloquées, 52 ouvertes en trop |
| 6254 | (-19,25) | inconnue | inconnue | non | 1 cases de la pièce bloquées, 46 ouvertes en trop |
| 6697 | (-26,35) | grotte ou autre | 6695 (-26,35) case 410 ou 6696 (-26,35) case 415 | non | 1 cases de la pièce bloquées, 26 ouvertes en trop |
| 1489 | (-2,0) | inconnue | inconnue | non | 0 cases de la pièce bloquées, 15 ouvertes en trop |
| 1621 | (8,11) | Petite maison près du lac | 568 (8,11) case 198 | non | 0 cases de la pièce bloquées, 12 ouvertes en trop |
| 1775 | (25,-7) | inconnue | inconnue | non | 0 cases de la pièce bloquées, 31 ouvertes en trop |
| 6259 | (-23,38) | inconnue | inconnue | non | 0 cases de la pièce bloquées, 257 ouvertes en trop |
| 6270 | (-23,38) | inconnue | inconnue | non | 0 cases de la pièce bloquées, 257 ouvertes en trop |
| 6696 | (-26,35) | grotte ou autre | 6697 (-26,35) case 162 ou 8472 (-26,35) case 208 | non | 0 cases de la pièce bloquées, 25 ouvertes en trop |
| 6804 | (-24,37) | grotte ou autre | 6803 (-25,37) case 57 ou 6805 (-23,37) case 363 | non | 0 cases de la pièce bloquées, 21 ouvertes en trop |
| 12265 | (-20,-34) | inconnue | inconnue | non | 0 cases de la pièce bloquées, 268 ouvertes en trop |

## E. Fichier de mauvaise taille

| Carte | Position | Nom | Entrée | Identique à Retro | Détail |
|---|---|---|---|---|---|
| 1 | (0,0) | grotte ou autre | 1772 (29,-18) case 169 ou 1772 (29,-18) case 184 | pas de copie | fichier de mauvaise taille |
| 7787 | (0,0) | inconnue | inconnue | pas de copie | fichier de mauvaise taille |

## F. Sortie ou arrivée connue, mais posée sur une case bloquée

| Carte | Position | Nom | Entrée | Identique à Retro | Détail |
|---|---|---|---|---|---|
| 4 | (-9,-12) | grotte ou autre | 2147 (-9,-12) case 155 | oui | case 436 vers 2147 |
| 92 | (1,-2) | grotte ou autre | 35 (1,-2) case 354 ou 7786 (1,-2) case 163 | oui | case 241 vers 7786 |
| 160 | (4,-1) | grotte ou autre | 7 (4,-1) case 299 ou 161 (4,-1) case 268 | oui | case 283 vers 161 |
| 161 | (4,-1) | grotte ou autre | 160 (4,-1) case 283 | oui | case 268 vers 160 |
| 747 | (10,11) | grotte ou autre | 565 (10,11) case 169 ou 1037 (10,11) case 409 | oui | case 436, 421 vers 565 |
| 1619 | (11,-1) | Maison de MAX-LoL | 185 (11,-1) case 241 ou 1620 (11,-1) case 227 | oui | case 215 vers 2015 |
| 1798 | (8,-3) | Grande Maison Coque du port | 1797 (8,-3) case 180 ou 1799 (8,-3) case 228 | oui | case 228 vers 1799 |
| 2015 | (11,-1) | de la cave de MAX-LoL | 1619 (11,-1) case 215 ou 2016 (11,-1) case 342 | oui | case 223 vers 2016 |
| 2017 | (-2,-6) | grotte ou autre | 736 (-2,-6) case 209 ou 2018 (-2,-6) case 372 | oui | case 177 vers 2018 |
| 2018 | (-2,-6) | grotte ou autre | 2017 (-2,-6) case 177 ou 2025 (-2,-6) case 387 | oui | case 251 vers 2025 |
| 2027 | (4,1) | grotte ou autre | 2032 (4,1) case 177 ou 2032 (4,1) case 192 | oui | case 266, 251 vers 2037 |
| 2028 | (-2,2) | grotte ou autre | 2033 (-2,2) case 177 ou 2038 (-2,2) case 387 | oui | case 251 vers 2038 |
| 2029 | (-6,24) | grotte ou autre | 2034 (-6,24) case 177 ou 2039 (-6,24) case 387 | oui | case 251 vers 2039 |
| 2032 | (4,1) | grotte ou autre | 1665 (4,1) case 358 ou 2027 (4,1) case 372 | oui | case 192, 177 vers 2027 |
| 2033 | (-2,2) | grotte ou autre | 925 (-2,2) case 75 ou 925 (-2,2) case 389 | oui | case 177 vers 2028 |
| 2034 | (-6,24) | grotte ou autre | 1213 (-6,24) case 394 ou 1213 (-6,24) case 409 | oui | case 177 vers 2029 |
| 4080 | (-8,-41) | grotte ou autre | 3490 (-8,-41) case 270 | non | case 127 vers 3490 |
| 4081 | (-15,-48) | grotte ou autre | 3204 (-15,-48) case 286 | oui | arrivée case 178 depuis 3204 case 286 / case 178 vers 3204 |
| 4175 | (-3,-45) | grotte ou autre | 4113 (-3,-45) case 285 ou 4176 (-3,-44) case 407 | pas de copie | arrivée case 390 depuis 4113 case 285 / case 190 vers 4176 / case 390 vers 4113 |
| 4176 | (-3,-44) | grotte ou autre | 4175 (-3,-45) case 190 | pas de copie | arrivée case 407 depuis 4175 case 190 / case 407 vers 4175 |
| 6168 | (-23,38) | grotte ou autre | 6169 (-23,38) case 156 ou 6167 (-23,38) case 302 | oui | case 65 vers 11857 |
| 6248 | (-34,-58) | grotte ou autre | 4252 (-34,-58) case 279 | oui | case 183 vers 6250 |
| 6692 | (-2,-7) | grotte ou autre | 6709 (-2,-8) | oui | case 52, 172 vers 6710 |
| 6904 | (-2,-10) | grotte ou autre | inconnue | oui | case 52 vers 6722 / case 172 vers 6902 |
| 6928 | (7,1) | grotte ou autre | 752 (7,1) case 150 ou 752 (7,1) case 154 | oui | case 110, 108 vers 752 |
| 6949 | (-2,-8) | grotte ou autre | 2064 (-2,-8) case 367 | oui | case 198 vers 2064 |
| 7526 | (-20,10) | Donjon du Bworker - Salle 13 | 7534 (-20,10) case 162 ou 7525 (-20,10) | non | arrivée case 433 depuis 7525 |
| 7786 | (1,-2) | grotte ou autre | 7792 (1,-2) case 144 ou 7789 (1,-2) case 144 | oui | case 163 vers 92 / case 165 vers 7788 / case 210 vers 7789 / case 255 vers 7790 / case 300 vers 7791 / case 345 vers 7792 |
| 8269 | (-6,5) | grotte ou autre | 1663 (-6,5) case 138 ou 7288 (-6,5) case 401 | oui | case 177 vers 7288 |
| 8279 | (28,-52) | Donjon des Firefoux - Salle 1 | 8338 (28,-52) case 73 | oui | arrivée case 100 depuis 8338 case 73 / case 86 vers 8338 |
| 8529 | (10,-24) | grotte ou autre | 8540 (10,-24) case 177 ou 8539 (10,-24) case 387 | oui | case 235 vers 8539 |
| 8958 | (-16,8) | Donjon du Koulosse - Salle 10 | 8957 (-16,8) case 21 ou 8961 (-16,8) case 218 | oui | case 260 vers 8961 |
| 8960 | (-16,8) | grotte ou autre | 8961 (-16,8) case 22 ou 8959 (-16,8) case 260 | oui | arrivée case 260 depuis 8959 case 260 |
| 9648 | (-24,1) | Donjon des Canidés - Salle 6 | 9647 (-24,1) | oui | arrivée case 145 depuis script Canidae.lua |
| 9777 | (1,26) | grotte ou autre | 9776 (1,26) case 108 ou 9776 (1,26) case 111 | oui | arrivée case 111 depuis 9776 case 111 / arrivée case 201 depuis 9776 case 201 / arrivée case 353 depuis 9776 case 353 |
| 10142 | (6,-9) | Donjon Wabbit - Salle 2 | inconnue | oui | arrivée case 433 depuis script AmaknaCastleRat.lua |
| 10144 | (6,-9) | grotte ou autre | 10143 (6,-9) | oui | arrivée case 433 depuis script AmaknaCastleRat.lua |
| 10146 | (6,-9) | grotte ou autre | 10145 (6,-9) ou 10141 (6,-9) | oui | arrivée case 433 depuis script AmaknaCastleRat.lua |
| 10147 | (6,-9) | Donjon Wabbit - Salle 3 | 10146 (6,-9) | oui | arrivée case 433 depuis script AmaknaCastleRat.lua |
| 10148 | (6,-9) | Donjon Wabbit - Salle 4 | inconnue | oui | arrivée case 231 depuis script AmaknaCastleRat.lua |
| 10197 | (-26,31) | grotte ou autre | 10196 (-26,31) | oui | arrivée case 450 depuis 10196 |
| 10209 | (-23,30) | grotte ou autre | 4633 (-23,31) case 229 ou 6742 (-23,31) case 175 | oui | arrivée case 248 depuis 6742 case 175 |
| 10352 | (6,5) | grotte ou autre | 10335 (6,5) case 211 | oui | case 98, 84 vers 10359 |
| 10616 | (-57,5) | grotte ou autre | 10606 (-57,6) case 23 ou 10618 (-56,5) case 218 | non | case 411 vers 10991 |
| 11235 | (-55,-4) | Cale de l'Arche d'Otomai - Salle 5 | 11068 (-55,-4) ou 11072 (-55,-4) | oui | arrivée case 427 depuis 11068, 11072 |
| 11518 | (-51,16) | Canopée du Kimbo - Sortie | inconnue | oui | arrivée case 216 depuis script KimboCanopy.lua |
| 11880 | (-25,-17) | Donjon des Blops - Salle 2 | 11879 (-25,-17) | oui | arrivée case 433 depuis script Blops.lua |
| 11883 | (-25,-17) | grotte ou autre | 11882 (-25,-17) | oui | arrivée case 433 depuis script Blops.lua |
| 11884 | (-25,-17) | grotte ou autre | 11883 (-25,-17) | oui | arrivée case 433 depuis script Blops.lua |
| 11886 | (-25,-17) | Donjon des Blops - Salle 5 | 11881 (-25,-17) ou 11885 (-25,-17) | oui | arrivée case 231 depuis script Blops.lua |
| 11937 | (-13,33) | grotte ou autre | 11936 (-13,33) | non | case 335 vers 11935 |
| 11938 | (-13,33) | grotte ou autre | inconnue | non | arrivée case 457 depuis script Fungus.lua |
| 11939 | (-13,33) | grotte ou autre | 11937 (-13,33) ou 11933 (-13,33) | oui | arrivée case 343 depuis 11937 / arrivée case 260 depuis 11938 |

## G. On arrive et on ne peut pas rejoindre la sortie connue, ou l’inverse

| Carte | Position | Nom | Entrée | Identique à Retro | Détail |
|---|---|---|---|---|---|
| 6720 | (-2,-10) | grotte ou autre | 6722 (-2,-11) | oui | case 52 vers 6902, coupée des arrivées (411) / case 67 vers 6902, coupée des arrivées (411) |
| 7288 | (-6,5) | grotte ou autre | 8269 (-6,5) case 177 ou 8254 (-6,5) case 387 | oui | case 251 vers 8254, coupée des arrivées (281, 386) |
| 8357 | (28,-52) | grotte ou autre | 10151 (28,-52) case 311 | oui | en arrivant case 224 (objet 10501) on n’atteint aucune sortie (392) / en arrivant case 268 (script FirefouxBoss.lua) on n’atteint aucune sortie (392) |
| 9842 | (-3,26) | grotte ou autre | 9792 (-3,27) case 31 ou 9831 (-3,25) case 456 | oui | en arrivant case 452 (9792) on n’atteint aucune sortie (20) |

## H. Grottes et donjons avec une entrée connue mais aucune sortie connue

| Carte | Position | Nom | Entrée | Identique à Retro | Détail |
|---|---|---|---|---|---|
| 1776 | (25,-8) | grotte ou autre | inconnue | oui | entrée depuis objet 10461 ; soleils sur la carte : 146, 379 |
| 1780 | (31,-20) | grotte ou autre | 1774 (31,-20) | oui | entrée depuis 1774, script WabbitCastle.lua ; soleils sur la carte : aucun |
| 1795 | (38,-20) | grotte ou autre | 1785 (32,-15) ou 1789 (37,-20) | oui | entrée depuis 1785, 1789, script WabbitDungeon.lua ; soleils sur la carte : aucun |
| 2084 | (2,-34) | Donjon Bouftou - Sortie | 2083 (2,-34) | oui | entrée depuis 2083, script Gobball.lua ; soleils sur la carte : aucun |
| 2119 | (10,15) | Donjon des Squelettes - Sortie | 2112 (10,15) ou 2118 (10,15) | oui | entrée depuis 2112, 2118, script Skeleton.lua ; soleils sur la carte : aucun |
| 6830 | (-9,-7) | grotte ou autre | 6829 (-9,-7) case 350 | oui | entrée depuis 6829 ; soleils sur la carte : 394 |
| 8317 | (32,-38) | Donjon des Kitsounes - Sortie | 8314 (32,-38) | oui | entrée depuis 8314, script Kitsoune.lua ; soleils sur la carte : aucun |
| 8351 | (19,-22) | Donjon des Bulbes - Sortie | 8290 (19,-22) ou 8296 (19,-22) | oui | entrée depuis 8290, 8296, script Bulb.lua ; soleils sur la carte : aucun |
| 8497 | (18,-36) | Repaire des Pandikazes - Sortie | 8331 (18,-36) | oui | entrée depuis 8331, script Pandikazes.lua ; soleils sur la carte : aucun |
| 8978 | (-20,10) | grotte ou autre | 8977 (-20,10) | oui | entrée depuis 8977, script Skeunk.lua ; soleils sur la carte : aucun |
| 9120 | (-9,-14) | grotte ou autre | inconnue | oui | entrée depuis script SoftOak.lua ; soleils sur la carte : aucun |
| 9123 | (-9,-14) | grotte ou autre | inconnue | oui | entrée depuis script SoftOak.lua ; soleils sur la carte : aucun |
| 9126 | (-9,-14) | Donjon du Chêne Mou - Salle 3 | 10153 (-9,-14) | oui | entrée depuis 10153, script SoftOak.lua ; soleils sur la carte : aucun |
| 9527 | (5,6) | grotte ou autre | 9525 (5,6) case 67 | oui | entrée depuis 9525 ; soleils sur la carte : aucun |
| 9716 | (-7,-1) | grotte ou autre | 8984 (-7,-1) ou 8981 (-7,-1) | oui | entrée depuis 8981, 8984, script PetsSanctuary.lua ; soleils sur la carte : aucun |
| 9717 | (-16,8) | Donjon du Koulosse - Sortie | 8965 (-16,8) | oui | entrée depuis 8965, script Koolich.lua ; soleils sur la carte : aucun |
| 9724 | (-16,-59) | Bibliothèque du Maître Corbac - Salle 5 | inconnue | oui | entrée depuis objet 10480 ; soleils sur la carte : aucun |
| 9767 | (-5,10) | Donjon des Bworks - Sortie | 9760 (-5,10) | oui | entrée depuis 9760, script Bwork.lua ; soleils sur la carte : aucun |
| 9877 | (-41,-17) | Labyrinthe du Minotoror - Salle 6 | 9880 (-41,-17) | oui | entrée depuis 9880, script Minotoror.lua ; soleils sur la carte : aucun |
| 9881 | (-41,-17) | grotte ou autre | inconnue | oui | entrée depuis script Minotot.lua ; soleils sur la carte : aucun |
| 10150 | (6,-9) | grotte ou autre | inconnue | oui | entrée depuis script AmaknaCastleRat.lua ; soleils sur la carte : aucun |
| 10165 | (13,-28) | Donjon Ensablé  - Sortie | 10164 (13,-28) | oui | entrée depuis 10164, script Sandy.lua ; soleils sur la carte : aucun |
| 10199 | (-26,31) | Donjon des Rats de Brâkmar - Sortie | 10198 (-26,31) | oui | entrée depuis 10198, script BrakmarRat.lua ; soleils sur la carte : aucun |
| 10206 | (-35,-54) | grotte ou autre | 4250 (-35,-54) case 39 | oui | entrée depuis 4250 ; soleils sur la carte : 182, 324 |
| 10213 | (-35,-59) | Donjon des Rats de Bonta - Sortie | 10212 (-35,-59) | oui | entrée depuis 10212, script BontaRat.lua ; soleils sur la carte : aucun |
| 10235 | (-9,-14) | Donjon des Abraknydes - Sortie | 10234 (-9,-14) | oui | entrée depuis 10234, script Treechnid.lua ; soleils sur la carte : aucun |
| 10257 | (10,-24) | grotte ou autre | 10256 (10,-24) | oui | entrée depuis 10256 ; soleils sur la carte : aucun |
| 10359 | (6,5) | grotte ou autre | 10352 (6,5) case 84 ou 10352 (6,5) case 98 | oui | entrée depuis 10352 ; soleils sur la carte : aucun |
| 10364 | (6,5) | grotte ou autre | 10363 (6,5) | oui | entrée depuis 10363, script Incarnam.lua ; soleils sur la carte : aucun |
| 10800 | (-53,13) | grotte ou autre | 11125 (-52,16) case 442 | oui | entrée depuis 11125 ; soleils sur la carte : aucun |
| 10813 | (-53,20) | Laboratoire du Tynril - Sortie | inconnue | oui | entrée depuis script TynrilLab.lua ; soleils sur la carte : aucun |
| 11073 | (-55,-4) | Cale de l'Arche d'Otomai - Salle 4 | inconnue | oui | entrée depuis script OtomaiArk.lua ; soleils sur la carte : aucun |
| 11084 | (-53,20) | grotte ou autre | inconnue | oui | entrée depuis script TynrilLab.lua ; soleils sur la carte : aucun |
| 11096 | (-60,-9) | Antre du Kralamoure Géant - Salle 2 | inconnue | oui | entrée depuis script LairOfTheGiantKralove.lua ; soleils sur la carte : aucun |
| 11101 | (19,42) | grotte ou autre | 10419 (19,42) | oui | entrée depuis 10419 ; soleils sur la carte : aucun |
| 11518 | (-51,16) | Canopée du Kimbo - Sortie | inconnue | oui | entrée depuis script KimboCanopy.lua ; soleils sur la carte : aucun |
| 11891 | (-25,-17) | grotte ou autre | 11887 (-25,-17) ou 11889 (-25,-17) | oui | entrée depuis 11887, 11888, 11889, 11890 ; soleils sur la carte : aucun |
| 11940 | (-13,33) | Donjon Fungus - Salle 4 | inconnue | oui | entrée depuis script Fungus.lua ; soleils sur la carte : aucun |
| 11966 | (-14,16) | Sanctuaire de Qu'Tan - Salle 2 | inconnue | non | entrée depuis script QuTan.lua ; soleils sur la carte : aucun |
| 11973 | (-21,-29) | Belvédère d'Ilyzaelle - Salle 2 | inconnue | oui | entrée depuis script Ilyzaelle.lua ; soleils sur la carte : aucun |
| 11974 | (-21,-29) | Belvédère d'Ilyzaelle - Salle 4 | inconnue | oui | entrée depuis script Ilyzaelle.lua ; soleils sur la carte : aucun |
| 11975 | (-14,16) | Sanctuaire de Qu'Tan - Salle 6 | inconnue | non | entrée depuis script 1282_Force_Étrange.lua ; soleils sur la carte : aucun |

## I. Maisons sans sortie connue dans mes données

Sans doute surtout un trou dans mes données : la liste est dans le CSV.

## En plus : cartes extérieures très différentes de Retro

Peut-être voulu. À demander à l’équipe.

| Carte | Position | Cases ouvertes en plus | Cases fermées en plus |
|---|---|---|---|
| 10766 | (-51,4) | 132 | 0 |
| 10760 | (-48,10) | 123 | 0 |
| 10765 | (-50,5) | 122 | 0 |
| 10758 | (-47,12) | 116 | 0 |
| 10757 | (-46,13) | 105 | 0 |
| 10761 | (-48,9) | 105 | 0 |
| 10767 | (-51,3) | 81 | 0 |
| 1161 | (20,22) | 41 | 36 |
| 1836 | (32,12) | 27 | 28 |
| 9094 | (-4,-1) | 54 | 0 |
| 930 | (13,2) | 52 | 0 |
| 9093 | (-4,-2) | 52 | 0 |
| 10770 | (-52,0) | 52 | 0 |
| 1808 | (30,10) | 13 | 36 |
| 10676 | (-51,5) | 48 | 0 |
| 52 | (4,2) | 45 | 2 |
| 1842 | (32,12) | 18 | 29 |
| 10764 | (-50,6) | 39 | 0 |
| 10762 | (-49,8) | 33 | 0 |
| 10754 | (-47,11) | 32 | 0 |
| 1800 | (30,8) | 29 | 0 |
| 1843 | (13,0) | 29 | 0 |
| 10780 | (-55,-1) | 25 | 0 |
| 10726 | (-60,3) | 23 | 1 |
| 310 | (-3,14) | 23 | 0 |
| 10763 | (-49,7) | 22 | 1 |
| 3460 | (-9,-32) | 21 | 0 |

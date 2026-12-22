# Objets, panoplies et recettes à vérifier

Contrôle du 22/12/2026 (données du site : version f8b8256670). Les 11 684 objets, 178 panoplies et 2 391 recettes du catalogue sont comparés aux fichiers de langue de Retro 1.39 et 1.50.

Dans l’ensemble c’est très bon : aucun objet présent dans les deux versions ne manque, et les recettes et panoplies d’objets sont celles de la 1.39. Aucune recette ne demande un objet inexistant. Restent surtout des images et des ingrédients sans source.

**Limite** : je lis les données publiques du site. Huit recherches ont été faites dans l’encyclopédie en jeu pour confirmer. Rien n’a été fabriqué ni ramassé.

## À corriger

### 1. 47 objets ont une mauvaise image

Leur numéro d’image vient presque toujours de la 1.50 (sauf les deux potions du point 2, à 0), mais le site n’a que les images de la 1.39. Le fichier demandé n’existe pas, alors le jeu montre une image de remplacement. Vu en jeu : **la Farine Bise est une bûche, le Cuir de Boufton Noir aussi, et les Shigekax Banane, Chocolat et Citron sont des potions**.

Deux solutions : remettre le numéro 1.39 (liste prête dans `objets-a-corriger.json` et `.csv`, chaque fichier d’image existe déjà sur le site), ou ajouter les images de la 1.50.

Touchés : farines, viandes `**` à `****`, Shigekax, bonbons, Sel, Blague de Soufre, Poudre Temporelle, cuirs, 4 parchemins de sort et les deux potions du point 2.

### 2. Potions de protection en double (Ilyzaelle et Qu’Tan)

- Les potions 11700 et 11701 ont le bon nom, la bonne image et leur description, mais **pas de recette**.
- La recette est sur 11540 et 11541, qui n’ont ni image ni description, et des noms sans accent (« entenebre »).

Dans Retro 1.39 et 1.50, l’Alchimiste fabrique bien 11700 et 11701. À vérifier : laquelle protège vraiment dans le combat.

### 3. 461 autres objets sans image

Liste dans `objets-sans-image.csv`.

| Objets | Nombre |
|---|---|
| Toniques | 319 |
| Boucliers d’apparat | 78 |
| Autres, fichier d’image absent | 35 |
| Autres, numéro d’image à 0 | 29 |

Vu en jeu : le Tonique Actio II montre une potion ordinaire. Parmi les autres : Dofus Ovule, Tâcheté, Vinaigrette et Cornu (sans image ni description), 8 runes, La Baguette Huve, Amulette de Kloug, Jeton Kromatique, Gladiaton et Médaille du Gladiatrool.

## À confirmer par l’équipe

### 4. 239 recettes demandent un ingrédient dont je ne trouve pas la source

Ni butin de monstre, ni récolte, ni fabrication, ni vente chez un PNJ. Les ventes viennent d’une base StarLoco modifiée, pas de votre serveur. **Je ne vois pas les récompenses de quête, les échanges, les coffres, les événements ni la boutique** : une partie est donc sans doute normale. Les 118 ingrédients sont dans `recettes-bloquees.csv`, du plus gênant au moins gênant.

| Ingrédient | Recettes | Piste |
|---|---|---|
| Poudre de Créatoune (10715) | 61, toutes les potions d’amélioration de familier | Sur StarLoco, elle tombe sur le Fantôme Willy le Relou (765), qui n’a aucun butin sur le site |
| Bois Ancestral (920) | 11 | Butin de l’Abraknyde Ancestral (173) sur StarLoco. Il manque dans son butin sur le site |
| 25 céréales et poissons rares (Lin Tempête, Blé d’Or, Poisson Igloo…) | 31 | Butin des protecteurs de ressources, 20 monstres (684 à 689 et 726 à 739) absents du bestiaire |
| Plume et Coeur du Maître Corbac, Clakoss, Viande d’Oiseau `****` | 12 | Le Maître Corbac (289) est absent du bestiaire |
| Viandes d’Ange et de Démon | 8 | Les monstres existent, sans ce butin |
| Orbe Fantosmyque (13100) | 7 masques d’Halouine | Sans doute un événement |
| Masque Kanniboule (1088) | 5 | Aucune |
| Sel (284) | 5 | Aucune |
| Fragments et pierres de Dragoeufs | 2 : les clefs du Donjon et du Sanctuaire des Dragoeufs | Cinq des six monstres existent, sans ce butin |

Les butins StarLoco cités ne sont pas les vôtres non plus : ce sont seulement des indices.

### 5. Cinq panoplies sans aucun objet

Givranoplie (141), Panoplie de Rapine (156), de Phong Huss (157), d’Hectaupe (158) et Paniop (159). Leurs objets n’existent pas non plus dans les fichiers de Retro : à cacher si elles apparaissent quelque part.

### 6. Trois recettes sans atelier

- Bonne Pioche (1438) et Mauvaise Pioche (1439) : dans Retro, c’est l’action « Forger une Pioche » (67). Elle n’existe nulle part dans les données du site.
- Fantôme de Gelutin (10597) : dans Retro, c’est l’action « Préparer une viande » (134). Le site a cette action, mais sans cette recette.

## Ce qui est normal

- Les écarts de niveaux, d’effets et de conditions : à chaque fois ou presque, le site a la valeur de l’une des deux versions, 1.39 ou 1.50.
- Les fées d’artifice moyennes et grandes et les potions d’oubli de maîtrise ont une recette sans métier, comme dans Retro.
- Les runes sans butin : elles viennent du brisage.

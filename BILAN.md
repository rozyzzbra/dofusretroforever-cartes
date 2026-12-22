# Bilan des bugs trouvés sur dofusretroforever.com

Recherche du 22/12/2026, sur les données du site version f8b8256670. **Tout tient dans cette page.** Les autres fichiers donnent le détail et les listes complètes.

Les bugs sont trouvés, **pas corrigés**. Aucune correction n’a encore été essayée en jeu. Avant d’en appliquer une, lire [A-VERIFIER-AVANT.md](A-VERIFIER-AVANT.md).

## Par quoi commencer

| Priorité | Bug | Effet pour le joueur | Correction |
|---|---|---|---|
| 1 | 5 intérieurs sans sortie | Il reste coincé | Prête |
| 1 | 92 sorties de cartes mortes, 2 vers la mauvaise carte | Il ne peut pas passer | Lignes à ajouter fournies |
| 2 | Monstres sans vie, sans sort ou à 0 d’initiative | Combats faussés | Valeurs prêtes |
| 2 | 6 grottes fermées par un rocher | Zones inaccessibles | À programmer |
| 3 | Accents remplacés par « ? » chez des PNJ | Textes abîmés | Prête |
| 3 | 47 objets avec une mauvaise image | Il voit un autre objet | Prête |
| 4 | 239 recettes avec un ingrédient sans source connue | Peut-être infaisables | À vérifier par l’équipe |

## 1. Cartes extérieures

9 235 cartes contrôlées, 94 sorties en défaut confirmées en jeu.

- **92 sorties mortes** : on va sur la case et rien ne se passe.
- **Village d’Amakna (4,0), carte 6** : on ne peut plus y entrer depuis ses voisines. Depuis le nord et le sud, on arrive sur « Amakna passé » (8271). Depuis l’est et l’ouest, rien ne se passe.
- 10 autres sorties ont le même défaut dans les données, sans essai en jeu.

À faire : ajouter les sorties sur le serveur et dans `converted/world/index.json`.

Détail : [FICHE-sorties-mortes.md](FICHE-sorties-mortes.md), [FICHE-carte-4-0.md](FICHE-carte-4-0.md), [sorties-mortes.csv](sorties-mortes.csv)

## 2. Intérieurs

4 200 intérieurs contrôlés hors ligne, 39 essayés en jeu.

- **Le joueur reste coincé** dans 5 cartes : 4 (-9,-12), 4080 (-8,-41), 4175 (-3,-45), 6928 (7,1) et 6949 (-2,-8).
- **Cause trouvée** : une case de type 1 est refusée en fin de trajet, alors que Retro l’accepte (13 essais sur 13).
- **Correction prête** pour 25 sorties, dont ces 5 cartes : type 1 changé en type 2. Elle est simulée avec le moteur du site.
- **6 grottes à rocher** ne s’ouvrent jamais : (-2,-6), (-2,2), (-2,12), (-6,5), (-6,24) et (10,-24).
- **59 cartes** ont leurs cases mélangées alors qu’elles sont saines dans Retro. Ce sont surtout des maisons.

Détail : [INTERIEURS-A-TESTER.md](INTERIEURS-A-TESTER.md), [sorties-interieurs-a-corriger.json](sorties-interieurs-a-corriger.json), [appliquer-sorties.mjs](appliquer-sorties.mjs)

## 3. PNJ et textes

- **Accents cassés**, vu en jeu chez Tourist (6,-22) : « printani?re ».
- **Cause** : les textes qui contiennent `"` manquent dans `dialogs.json` (92 dialogues, 21 réponses). Le serveur envoie alors sa copie, sans accents.
- **Correction prête** : ajouter ces textes, puis corriger le convertisseur pour qu’il ne les perde plus.
- Les sorts sont bons. Pour les objets et les quêtes, aucun texte perdu trouvé, mais le contrôle est partiel.

Détail : [FICHE-PNJ.md](FICHE-PNJ.md), [FICHE-TEXTES.md](FICHE-TEXTES.md), [pnj-textes-a-ajouter.json](pnj-textes-a-ajouter.json)

## 4. Monstres

826 monstres comparés à Retro. Lu dans l’encyclopédie, aucun combat fait : si le serveur a d’autres valeurs, seul l’affichage est faux.

- **285 archimonstres et 17 autres monstres** ont 0 d’initiative.
- **Envoyé des Abysses (1219)** : 0 point de vie aux niveaux 230, 240 et 245.
- **Cochon de Farle (603)** : son seul sort coûte 7 PA et il n’en a que 6. Il ne peut pas attaquer.
- **Moumoule (954)** et **gardes de Pandala (507, 509, 511, 513)** : aucun sort, 1 PA et 1 PM.
- **Champodonte (1155)** : son sort Mildiou est au niveau 6, mais ce sort n’en a que 5.

Détail : [FICHE-MONSTRES.md](FICHE-MONSTRES.md), [monstres-a-corriger.json](monstres-a-corriger.json), [monstres-ecarts.csv](monstres-ecarts.csv) (différences peut-être voulues)

## 5. Objets et recettes

11 684 objets, 178 panoplies et 2 391 recettes comparés à Retro. Aucune fabrication testée.

- **47 objets ont une mauvaise image.** Vu en jeu : la Farine Bise est une bûche, le Shigekax Banane une potion.
- **461 autres objets n’ont pas d’image**, dont 319 toniques et 78 boucliers d’apparat.
- **Potions de protection en double** : 11700 et 11701 sont complètes mais sans recette. La recette est sur 11540 et 11541, sans image ni description.
- **239 recettes à vérifier** : je ne trouve pas la source d’un ingrédient. Les plus gênants sont la Poudre de Créatoune (61 recettes) et le Bois Ancestral (11). Une partie est sans doute normale, car je ne vois ni les quêtes, ni les échanges, ni les événements, ni la boutique.
- **3 recettes sans atelier** : Bonne Pioche, Mauvaise Pioche et Fantôme de Gelutin.
- **5 panoplies vides** : 141, 156, 157, 158 et 159.

Détail : [FICHE-OBJETS.md](FICHE-OBJETS.md), [objets-a-corriger.json](objets-a-corriger.json), [objets-sans-image.csv](objets-sans-image.csv), [recettes-bloquees.csv](recettes-bloquees.csv)

## Comment ça a été vérifié

- Les fichiers publics du site sont comparés à Retro 1.39 et 1.50. Une base StarLoco sert d’indice quand Retro ne suffit pas.
- Les cas importants ont été essayés en jeu quand c’était possible, sur Kelav et Hakef.
- La base et le code du serveur n’ont pas été vus. Un écart peut donc être voulu.
- Pas contrôlés : les valeurs des sorts des classes, les quêtes en jeu et les combats.

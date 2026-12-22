# PNJ : audit du 22/12/2026

Fichiers publics du site (version f8b8256670) comparés aux textes officiels de Retro. Vérifié en jeu sur Hakef le même jour, à Astrub seulement. Le site ne publie pas où sont ses PNJ : les lieux donnés ici sont ceux de Retro.

## Bug principal : les accents deviennent des « ? » dans certains dialogues

Vu en jeu : **Tourist (6,-22)** dit « une douce senteur printani?re, et fasse se h?ter la belle saison ».

**Pourquoi** : dans `/converted/dialogs.json`, aucun texte ne contient le caractère `"`. Les 85 dialogues et 8 réponses officiels qui en ont un, dans les numéros comparés, manquent tous.

Les dialogues sans guillemet de la même période (numéros sous 7000) sont tous là, sauf 5. La cause probable est donc la conversion des textes : un `"` au milieu d’une phrase fait sauter toute la ligne.

Quand un texte manque, le serveur envoie sa propre copie. Pour les dialogues, cette copie a perdu ses accents : dans une base StarLoco, la table `npc_questions` a déjà des `?` à la place (74 de ces dialogues). Pour les réponses, la copie est bonne : la réponse 2677 de Nacf Virgil (5,-20) s’affiche correctement.

**Correction proposée** : corriger la lecture des guillemets (`\"`) dans la conversion, puis régénérer `dialogs.json`. Réparer aussi les accents de `npc_questions` dans la base du serveur. La liste complète est dans `pnj-textes-manquants.csv`.

### PNJ touchés connus

| PNJ | Lieu dans Retro | Dialogues ou réponses perdus |
|---|---|---|
| Assistant Shaman (630) | (24,-35) intérieur, carte 8200 | dialogue 2525 |
| Assistant d'Otomaï (119) | (-2,-4), carte 713 | dialogue 387 |
| Bibiblop (1034) | (-25,-17) intérieur, carte 11878 | dialogue 5403 |
| Bolzano Vieilletrasse (117) | (2,5), carte 537 | réponse 308 |
| Bowisse (57) | (5,1) intérieur, carte 1057 | dialogue 408 |
| Capitaine Essacarf (330) | (-33,-57) intérieur, carte 6164 | dialogue 306 |
| Chaferfu (175) | (10,15) intérieur, carte 2119 | dialogue 675, réponse 601, réponse 602 |
| Fleurawa la Marchande (631) | (24,-38), carte 8182 | dialogue 2603 |
| Fwoued (784) | (-5,35) intérieur, carte 9395 | dialogue 3217 |
| Garde Chopynwa (621) | (19,-28), carte 8177 | dialogue 2495 |
| Gasdaure (505) | (6,-19) intérieur, carte 7557 | dialogue 2214 |
| Graham Finame (62) | (6,0) intérieur, carte 1066 | dialogue 604 |
| Grizmine (80) | (2,-1) intérieur, carte 464 | dialogue 134, dialogue 1345 |
| Kara Hibe (161) | (35,5) intérieur, carte 1840 | dialogue 591 |
| Karim Katékit (97) | (10,1), carte 909 | dialogue 306 |
| Krakotte (772) | (-3,-7), carte 749 | dialogue 3162 |
| Nacf Virgil, vendeur de Parchemins (730) | (5,-20), carte 7426 | réponse 2677 |
| Nounou Veauté (809) | (0,0), carte 10114 | dialogue 3362 |
| Rei Nisuc (319) | (-33,-57) intérieur, carte 6161 | dialogue 1272 |
| Stayfun Bonnawa (681) | (23,-35) intérieur, carte 8364 | dialogue 2843 |
| Tavernier Pinchaut (295) | (-27,-50) intérieur, carte 5867 | dialogue 1533, dialogue 1534 |
| Tek Apout (260) | (-26,-58) intérieur, carte 6049 | dialogue 943 |
| Tourist (693) | (6,-22), carte 7440 | dialogue 2879 |

Je n’ai pas pu relier les autres textes perdus à un PNJ : voir le CSV.

## Autres textes manquants (sans guillemet), sans doute remplacés par le serveur

- **Hel Munster (176)**, (-5,-12) : 11 réponses pour apprendre les métiers de mage (2909 à 2912, 2914 à 2916, 2918 à 2921). Peut-être voulu si ces métiers sont gérés autrement.
- **Gelées Royales (374 à 377)**, (11,28) : réponse 1216 « Attaquer toutes les gelées ».
- Dialogues 5447, 5448, 5449 et 5451 (marécages nauséabonds), dialogue 1593.
- Réponses 6769 à 6782 (« Combattre chaque dopeul »).

## Image manquante, à vérifier

- **Force Étrange (1282)** : l’image 9223 n’existe pas sur le site (`/converted/sprites/9223.json` répond 404). Le numéro vient d’un serveur Retro local, il peut être différent sur le site.

## Ce qui est bon

- Noms : les 688 PNJ placés dans Retro classique ont tous un nom sur le site.
- Images : sur 175 apparences utilisées par ces PNJ, 174 existent.
- Aucun accent cassé dans `dialogs.json` lui-même.

Les PNJ plus récents (Frigost et la suite) ne sont pas sur le site : je ne les compte pas comme des bugs.

## Vu en jeu

- **Hakef (PvM)** : 24 PNJ présents sur 9 cartes d’Astrub où Retro en place. Les dialogues d’Unkouy Nak et de Nacf Virgil marchent, et l’hôtel de vente du vendeur paysan s’ouvre. Arone (4,-19) n’a pas été vu : à vérifier, il vient peut-être seulement du serveur local.
- **Kelav (PvP)** : aucun PNJ sur 5 de ces mêmes cartes. C’est sans doute voulu.
- Pas essayés : les autres villes, les donjons et les quêtes.

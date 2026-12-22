# PNJ : audit du 22/12/2026

Fichiers publics du site (version f8b8256670) comparés aux textes de Retro. Vérifié en jeu sur Hakef le même jour, à Astrub seulement. Le site ne publie pas où sont ses PNJ : les lieux donnés ici sont ceux de Retro.

## Bug principal : les accents deviennent des « ? » dans certains dialogues

Vu en jeu : **Tourist (6,-22)** dit « une douce senteur printani?re, et fasse se h?ter la belle saison ».

**Pourquoi** : dans `/converted/dialogs.json`, aucun texte ne contient le caractère `"`. Les 92 dialogues et 21 réponses de Retro qui en ont un manquent tous. Les autres textes sont là, sauf quelques-uns qu’Ankama a retirés de Retro par la suite.

**Cause presque sûre** : dans les fichiers de langue d’Ankama, ces textes sont écrits en morceaux collés, par exemple `D.a[2677] = "Je cherche " + "\"" + " le temps des dragons " + "\"" + " d'Acidrik.";`. Un convertisseur qui attend une seule chaîne saute la ligne. Mon propre lecteur a fait la même erreur et a perdu exactement les mêmes textes. Les autres fichiers de langue (objets, quêtes, sorts) ont peut-être le même problème : pas vérifié.

Quand un texte manque, le serveur envoie sa propre copie. Pour les dialogues, cette copie a perdu ses accents : dans une base StarLoco, la table `npc_questions` a déjà des `?` à la place (au moins 74 de ces dialogues). Pour les réponses, la copie est bonne : la réponse 2677 de Nacf Virgil (5,-20) s’affiche correctement.

### Correction prête

[pnj-textes-a-ajouter.json](pnj-textes-a-ajouter.json) contient tous les textes perdus, au complet, dans le même format que `dialogs.json`. Il suffit d’ajouter ses `questions` et ses `answers` à celles du site : aucun numéro n’existe déjà. Les textes viennent du fichier `dialog_fr_1166`, la version la plus proche de celle du site.

Pour que ça ne revienne pas à la prochaine conversion, il faut aussi que le convertisseur colle les morceaux reliés par `+`. Avec un `dialogs.json` complet, le client n’a plus besoin de la copie du serveur pour ces textes.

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
| Grizmine (80) | (2,-1) intérieur, carte 464 | dialogue 134, dialogue 1345, dialogue 9640, dialogue 9642, dialogue 9643, dialogue 9644, réponse 9639, réponse 9640, réponse 9641 |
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

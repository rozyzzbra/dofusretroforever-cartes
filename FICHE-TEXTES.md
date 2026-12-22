# Objets, quêtes et sorts : textes à guillemets, 22/12/2026

Après le bug des PNJ (voir `FICHE-PNJ.md`), j'ai cherché si d'autres textes contenant le caractère `"` avaient été perdus. Comparaison avec les fichiers de langue de Retro (versions 1156 à 1169 et 1389 à 1403).

**Résultat : aucun autre texte perdu trouvé. Le bug ne touche que `dialogs.json`.**

| Contenu | Textes à guillemets dans Retro | Sur le site | Contrôle |
|---|---|---|---|
| Sorts | 16 | tous présents | complet, `/converted/spells/catalog.json` |
| Objets | 3 noms et 156 descriptions | bons dans les 4 fiches vues | en jeu, par échantillon : Amulette "Dents de Wabbits" (nom), Barbe Grise, Bière d'Amakna, Manganèse (descriptions) |
| Quêtes | 4 descriptions d'étape, aucun titre | le journal n'affiche pas ces descriptions | lecture du client, pas vu en jeu |
| Noms de monstres, PNJ, états, titres, panoplies | aucun | rien à perdre | complet |

## Sorts : le reste est bon aussi

2 121 sorts sur le site. Aucun accent cassé. Les noms et descriptions sont ceux de Retro, sauf les changements faits exprès (Roublard, Dopeul Roublard, Arnaque, Lance azur, Valse).

## Pour plus tard : des numéros de sorts réutilisés par le Roublard

Les sorts du Roublard ont pris des numéros entre 2173 et 2201 qui servaient déjà dans Retro. **Pas de bug visible aujourd'hui** : ces monstres ne sont pas dans le bestiaire du jeu (vérifié le 22/12/2026 sur Hakef). Mais s'ils sont ajoutés un jour avec leurs sorts d'origine, ils lanceraient des sorts de Roublard :

| Monstre (serveur Retro local) | Sort d'origine | Sort du site au même numéro |
|---|---|---|
| Krokille (2795) | 2173 Motivation Naturelle, 2174 Coque Choc | Explobombe, Tornabombe |
| Jissey Pandamme, quête (2673) | 2188 Explosion Soufreuse, 2190 Soin Mineur | Extraction, Mousquet |
| Incarnations du Bworker, du Skeunk et du Maître Corbac (2833 à 2835) | 2187 Brise Temporelle | Roublardise |

Il suffira de leur donner d'autres numéros de sorts à ce moment-là.

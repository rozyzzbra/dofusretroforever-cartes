# À vérifier sur vos données avant d’appliquer

Nos corrections sont préparées **de l’extérieur** : on a lu les fichiers publics du site (version f8b8256670, 22/12/2026) et on les a comparés à Retro 1.39 et 1.50. On ne voit ni votre base, ni votre code serveur, ni ce que vous avez changé exprès. Rien n’est donc à appliquer sans ces contrôles.

## Pour toutes les corrections

- [ ] Faire une copie des données avant.
- [ ] Appliquer sur un serveur de test, jamais directement en ligne.
- [ ] Corriger **la source** (base ou script de conversion). Si `/converted/` est régénéré, une correction faite dans ces fichiers sera perdue.
- [ ] Pour chaque ligne, vérifier que votre valeur actuelle est bien celle indiquée comme valeur du site (« avant », « site », « image_actuelle »). **Si elle est différente, ne pas toucher à la ligne** : vos données ont changé depuis.
- [ ] Demander à l’équipe si l’écart avec Retro est voulu. Dans ce cas, ignorer la ligne.
- [ ] Appliquer un seul sujet à la fois, tester, puis passer au suivant.

## Sorties des cartes extérieures

Fichiers : `FICHE-sorties-mortes.md`, `FICHE-carte-4-0.md`

- [ ] La carte de destination existe et c’est bien celle que vous voulez. Les destinations viennent de Retro classique.
- [ ] La case d’arrivée est marchable et n’est pas elle-même une sortie, sinon le joueur repart aussitôt.
- [ ] La sortie n’a pas été fermée exprès.
- [ ] Les 10 sorties « non essayées » sont testées à la main avant d’être corrigées.
- [ ] En jeu : aller et retour par chaque sortie corrigée.

## Sorties des intérieurs

Fichier : `sorties-interieurs-a-corriger.json` (25 cases, type 1 changé en type 2)

- [ ] Lancer d’abord `node appliquer-sorties.mjs <dossier cells>` sans `--ecrire`. Il doit annoncer 25 à corriger et **0 en erreur**. Une erreur veut dire que votre carte n’est plus la même.
- [ ] Le serveur et le client lisent la même version de la case. Si le serveur a sa propre copie des cartes, la corriger aussi.
- [ ] Le serveur a bien un téléport sur cette case, vers la carte et la case d’arrivée indiquées.
- [ ] En jeu : entrer, sortir, et commencer par les 5 cartes où le joueur reste coincé. Cette correction a été simulée, pas essayée en jeu.

## Textes des PNJ

Fichier : `pnj-textes-a-ajouter.json` (92 dialogues, 21 réponses)

- [ ] **Ajouter seulement les numéros absents** de `dialogs.json`. Ne jamais écraser un texte existant.
- [ ] Chaque numéro correspond au même dialogue chez vous : comparer le début du texte avec celui de votre serveur.
- [ ] Le fichier reste un JSON valide et en UTF-8 après l’ajout (guillemets et accents).
- [ ] Mieux encore : corriger le script de conversion, qui perd les textes contenant `"`.
- [ ] En jeu : parler à Tourist (6,-22) et vérifier les accents.

## Monstres

Fichier : `monstres-a-corriger.json` (1 426 lignes, valeurs de Retro 1.50)

- [ ] Regarder d’abord les valeurs **du serveur**. On a lu l’encyclopédie : si le serveur est bon, seul l’affichage est à corriger.
- [ ] Vous visez bien les valeurs de la 1.50 pour ces monstres. Sinon, garder la liste des monstres mais pas les valeurs.
- [ ] Associer par numéro de monstre **et** par niveau, pas par position dans la liste.
- [ ] Chaque sort ajouté existe chez vous, avec le même numéro, le même effet et ce niveau. Attention aux numéros 2173 à 2201, repris par le Roublard.
- [ ] Un monstre qui reçoit des sorts a aussi assez de PA et une IA qui sait les lancer.
- [ ] En combat : un archimonstre (ordre de jeu), l’Envoyé des Abysses, le Cochon de Farle et la Moumoule.
- [ ] `monstres-ecarts.csv` n’est **pas** une liste de corrections : ce sont des différences, souvent voulues.

## Images des objets

Fichier : `objets-a-corriger.json` (47 objets)

- [ ] Choisir une seule solution : remettre le numéro d’image 1.39, ou ajouter les images 1.50. Pas les deux.
- [ ] Ne changer que le numéro d’image. Le type, le niveau et les effets ne bougent pas.
- [ ] Le numéro d’image ne sert pas ailleurs chez vous (hôtel de vente, boutique, apparence).
- [ ] En jeu : ouvrir la Farine Bise et le Shigekax Banane dans l’encyclopédie et dans l’inventaire.

## Potions de protection (11540, 11541, 11700, 11701)

- [ ] Chercher dans le code du serveur quel numéro protège vraiment contre Ilyzaelle et Qu’Tan.
- [ ] Vérifier si des joueurs possèdent déjà l’une ou l’autre avant d’en supprimer ou d’en remplacer une.
- [ ] Garder une seule recette par potion, sinon elle sera en double.

## Recettes bloquées

Fichier : `recettes-bloquees.csv` (118 ingrédients). **Ce n’est pas une liste de corrections**, seulement des questions.

- [ ] Chercher l’ingrédient dans vos quêtes, échanges, coffres, événements, boutique et butins. On ne voit pas ces sources, donc une partie est déjà bonne.
- [ ] Ne pas recopier les butins cités : ils viennent d’une base StarLoco modifiée. Choisir vous-mêmes le monstre et le taux.
- [ ] Avant d’ajouter un butin, vérifier qu’il ne rend pas un objet rare trop facile à obtenir.

## Ce qui a été testé ou non

| Sujet | Défaut vu en jeu | Correction essayée en jeu |
|---|---|---|
| Sorties extérieures | oui, sauf 10 | non |
| Sorties des intérieurs | en partie, voir `essai_en_jeu` | non, simulée seulement |
| Textes des PNJ | oui, par exemples | non |
| Monstres | 3 fiches de l’encyclopédie, aucun combat | non |
| Images des objets | par exemples, dans l’encyclopédie | non, mais les 47 images existent et ont été regardées |
| Recettes bloquées | 2 ingrédients, dans l’encyclopédie | pas de correction proposée |

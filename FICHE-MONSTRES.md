# Monstres à vérifier

Contrôle du 22/12/2026 (données du site : version f8b8256670). Les 826 monstres du bestiaire (`converted/encyclopedia.json`) sont comparés aux fichiers de langue de Retro : 1.39 pour les niveaux et les résistances, 1.50 pour la vie, les PA, les PM, l’initiative et les sorts.

Dans l’ensemble c’est très bon : tous les monstres ont un nom identique à Retro, une image, une carte où apparaître et une zone. Presque toutes les vies et résistances sont identiques.

**Limite** : je lis la fiche de l’encyclopédie. Trois fiches ont été ouvertes en jeu et montrent bien le défaut (Envoyé des Abysses, Moumoule, Piradain le Pingre). Aucun combat n’a été fait : si le serveur a d’autres valeurs, c’est seulement l’encyclopédie qui est fausse.

## À corriger

Les valeurs de remplacement, niveau par niveau, sont dans `monstres-a-corriger.json` et `.csv` (1426 lignes). Elles viennent de Retro 1.50 : à relire si vous visez une autre version.

### 1. Les 285 archimonstres ont 0 d’initiative

233 l’ont à tous leurs niveaux, les 52 autres à la plupart. Dans Retro ils en ont tous (Piradain le Pingre : 1300 au niveau 80). Avec 0, ils devraient jouer en dernier. Vu l’ampleur, c’est sans doute la colonne qui n’a pas été remplie.

Même défaut sur 17 autres monstres : Kanniboul Archer (211), Kanniboul Jav (213), Kanniboul Sarbak (214), Méga Craqueleur (295), Brumen Tinctorias (464), Qil Bil (481), Rok Gnorok (550), Guerrier Pandikaze (607), Boufcoul (672), Tofuzmo (807), Corbac Apprivoisé (818), Buveur (819), Renarbo (820), Moumoule (954), Abraknyde Sombre Irascible (991), Abrakne Sombre Irascible (992), Milimilou (1001).

### 2. Envoyé des Abysses (1219) : 0 point de vie

Aux niveaux 230, 240 et 245. Retro : 4300, 4900 et 5200. Il lui manque aussi le sort 1228 Poison des Abysses.

### 3. Cochon de Farle (603) et Farlon l’Enfant (2432) : mauvais Suçotement

Ils ont le sort 534, qui coûte 7 PA, au lieu du 591, qui en coûte 4. Le Cochon de Farle n’a que 6 PA et aucun autre sort : **il ne peut jamais attaquer**.

### 4. Moumoule (954) : aucun sort, 1 PA et 1 PM

Présente sur 11 cartes. Retro : 8 PA, 8 PM et le sort 767 Morsure d’Eau.

### 5. Gardes de Pandala (507, 509, 511, 513) : aucun sort, 1 PA et 1 PM

Retro : 10 PA, 3 PM et des sorts. Les gardes jumeaux 504, 508, 510 et 512 sont complets sur le site.

### 6. Champodonte (1155), niveau 162

Son sort 1142 Mildiou est au niveau 6, mais ce sort n’a que 5 niveaux.

## À confirmer par l’équipe

Peut-être voulu, ou d’une autre version de Retro.

- **Dégelée (828)** : niveaux 60 à 68 sur le site, 30 à 34 dans Retro 1.39 et 1.50, avec la même vie.
- **Gelée Bleue (55) et Gelée Menthe (56)** : 9 PA sur le site ; dans Retro 1.50, 4 pour la Bleue et 4 à 8 pour la Menthe. Fort pour des monstres de niveau 5 à 14.
- **Blop Coco, Indigo, Griotte et Reinette (273 à 276)** : il leur manque Cache Biblop (472) et Blopition (475).
- **Javelot de la Fourbasse (217) et de Fourapin le Chaud (2484)** : sort 281 (6 PA) au lieu du 291 (3 PA).
- **Niveaux à part dans une série** : Chafer Archer (291) monte à 96, Tofoune (804) à 70, Tofuzmo (807) à 90.
- **Coffre Malveillant (177)** : plus de sorts et 1 PA, 1 PM. Retro : 5 PA, 4 PM, sorts 51 et 271.
- **Butin vide** alors que leurs jumeaux en ont : Bwork Elémental d’Eau (485) et d’Air (486), Dragodinde Dorée Sauvage (666, 86 cartes), les huit Zoths 1099 à 1104, 1106 et 1107. Source : base StarLoco locale, une piste seulement.

Tous les autres écarts (PA, PM, initiative, sorts, niveaux) sont dans `monstres-ecarts.csv` : 981 lignes, surtout de petites différences.

## Ce qui ressemble à un bug et n’en est pas un

- Une trentaine de monstres ont un sort plus cher que leurs PA (Pandikaze, DragOeufs, Minotot…). C’est pareil dans Retro pour presque tous.
- Quatre sorts ont un niveau 5 vide (471, 474, 475, 523). C’est pareil dans Retro.
- Des monstres n’affichent qu’un ou deux niveaux : l’encyclopédie semble ne montrer que ceux qui apparaissent, et regroupe les niveaux identiques.

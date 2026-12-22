# Bugs de cartes sur dofusretroforever.com

Contrôle de 9 235 cartes du jeu, puis essais en jeu le 22/12/2026 (données du site : version f8b8256670).

**Ces bugs sont trouvés, pas encore corrigés.** Les fiches disent quoi corriger.

| Résultat | Sorties |
|---|---|
| Mortes : on va sur la case et rien ne se passe | 92 |
| Mènent à la mauvaise carte (« Amakna passé » au lieu du village) | 2 |
| Même défaut dans les données, pas essayées en jeu | 10 |

- [FICHE-sorties-mortes.md](FICHE-sorties-mortes.md) : 90 sorties mortes et les 10 non essayées, avec la carte, la case, la destination et la ligne à ajouter
- [FICHE-carte-4-0.md](FICHE-carte-4-0.md) : les 4 sorties autour du village d'Amakna (4,0)
- [sorties-mortes.csv](sorties-mortes.csv) : la première liste, pour un tableur
- [rapport/rapport.html](rapport/rapport.html) : tout le rapport, à télécharger puis ouvrir dans un navigateur. Les anomalies autres que ces sorties n'ont pas été essayées en jeu.

Les destinations viennent de Retro classique : à relire si une zone a été changée exprès.

L'outil est expliqué dans [LISEZMOI.md](LISEZMOI.md) (Python et Node, rien à installer d'autre).

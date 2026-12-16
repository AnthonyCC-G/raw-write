# RawWrite

**[Voir l'application en ligne](https://anthonycc-g.github.io/raw-write/)**

Petite application d'écriture : on rédige sur une feuille A4, les pages se créent toutes seules, et on exporte le résultat en PDF. Tout se passe dans le navigateur, sans serveur ni compte.

![RawWrite, thème sombre](docs/capture.png)

## Fonctionnalités

- Feuille A4 (210 x 297 mm) avec pagination automatique : un bloc de texte qui déborde passe sur la page suivante.
- Trois types de blocs : texte, titre, titre de page. Un titre reste toujours sur la même page que le bloc qui le suit.
- Couleur par bloc et deux styles de feuille, classique (Times) et moderne (Helvetica).
- `Entrée` coupe un bloc en deux, `Retour arrière` au début d'un bloc le fusionne avec le précédent.
- Message et voile rouge quand un bloc atteint sa longueur maximale.
- Export PDF identique à l'écran : le PDF reprend la pagination calculée pour l'affichage.
- Thème clair ou sombre : il suit le réglage du système, puis retient ton choix. La feuille reste blanche dans les deux thèmes, comme le PDF.
- Interface en neumorphisme, avec états de survol, de pression et de focus clavier bien distincts.

## Stack

Angular 21 (composants standalone, signals), TypeScript, CSS pur (variables CSS pour les thèmes), jsPDF pour l'export, Vitest pour les tests.

jsPDF est chargé à la demande, au premier export : le bundle initial passe d'environ 640 kB à 228 kB.

## Lancer le projet

```bash
npm install
ng serve      # http://localhost:4200
ng test       # tests unitaires
ng build      # build de production
```

## Choix de conception

- **Pas de bibliothèque d'édition** : chaque bloc est un simple `textarea`, ce qui garde le code lisible et la pagination maîtrisée.
- **Budget de lignes** plutôt que mesure du DOM : une page compte 38 lignes de 80 caractères, un titre vaut 3 lignes, un titre de page 5. Ces valeurs sont calibrées sur le rendu réel et partagées par l'écran et le PDF.
- **Une seule pagination** : l'écran et l'export PDF utilisent la même fonction `repartirEnPages`, donc ils ne peuvent pas diverger.

## Limites connues

- Le contenu n'est pas sauvegardé : recharger la page le remet à zéro (seul le thème est retenu).
- Longueur maximale par bloc : texte 2 800 caractères, titre 50, titre de page 36.
- L'estimation de la pagination est approximative (80 caractères par ligne en moyenne) : un texte plein de lettres larges peut déborder un peu.
- Le style (police, couleur) s'applique à un bloc entier, pas au mot près : évolution possible.
- Le build affiche trois avertissements `canvg`, `core-js` et `html2canvas` « not ESM », liés à jsPDF et sans conséquence.

## Sécurité

Aucune donnée n'est envoyée nulle part. `npm audit --omit=dev` : found 0 vulnerabilities.
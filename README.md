# E-portfolio M232 · Outils et compétences numériques

Site statique (HTML, CSS, JavaScript pur) : aucune installation, aucune base de données, aucun serveur.
Master TEIP · Pr. Samar Chakhrati · 2026–2027.

## Ce que fait le site
- 8 séances (= les 8 parties du support de cours), chacune avec : compte rendu, **tableau des notions**, **carte mentale interactive**, **réflexion personnelle**, cartes de révision.
- Séances 1 à 5 : rédigées avec date. Séances 6 à 8 : en cours, sans date.
- Profil, compétences, 8 projets, productions et preuves, évolution (avant/maintenant), bilan, références.
- Recherche de notions, mode sombre, impression propre (Ctrl+P → PDF), accessible au clavier.

## Structure du dossier
```
eportfolio-m232/
├── index.html            Page unique (charge les scripts)
├── css/style.css         Thème (variables clair/sombre)
├── js/app.js             Routeur et vues
├── js/mindmap.js         Générateur de cartes mentales (SVG)
├── data/config.js        Identité, mode brouillon, transparence IA
├── data/sessions.js      CONTENU DES 8 SÉANCES (dates, notions, réflexions)
├── data/profile.js       Profil, projets, productions, évolution, bilan
├── data/perso.js         VOS TEXTES PERSONNELS (présentation, réflexions, applications, bilan)
├── data/references.js    Bibliographie APA
├── tools/build_single_file.py   Export en un seul fichier HTML
├── assets/photo.jpg      Votre photo (remplacez le fichier pour la changer)
├── .vscode/              Réglages VS Code
└── PUBLIER.md            Mise en ligne gratuite et partage avec la professeure
```

## Lancer en local avec VS Code
1. Ouvrez le dossier dans **Visual Studio Code** (Fichier → Ouvrir le dossier).
2. Installez l'extension recommandée **Live Server** (VS Code la propose automatiquement).
3. Clic droit sur `index.html` → **Open with Live Server**. Le site s'ouvre et se recharge à chaque sauvegarde.
Sans VS Code : double-clic sur `index.html` suffit (aucun serveur requis).

## Personnaliser (tout se fait dans `data/`)
| Je veux… | Je modifie… |
|---|---|
| Ajouter la **date** d'une séance | `data/sessions.js` → `date: "2026-11-04"` (format AAAA-MM-JJ) |
| Réécrire une réflexion avec mes mots | `data/perso.js` → `sessions` → numéro de séance → `ref` |
| Réécrire une « application » du tableau | `data/perso.js` → `sessions` → `x` (une phrase par notion, dans l'ordre) |
| Ajouter une preuve (lien Drive, capture) | `data/profile.js` → `productions` → champ `p` : `"https://…"` |
| Remplir les « À renseigner » | `data/profile.js` |
| Passer la séance 6 en « terminée » | `statut: "fait"` dans `data/sessions.js` |
| Repérer mes champs à compléter | Ouvrir `index.html?brouillon` (mode relecture) |
| Changer ma photo | Remplacer `assets/photo.jpg` (format portrait, JPG) |

## Intégrité académique (à faire avant la remise)
1. Les textes sont des **reformulations** du support de cours, sans copie : relisez-les et remplacez au moins une phrase par séance par votre vécu réel.
2. Les citations (auteur, année) renvoient au support de cours ; vérifiez chaque référence sur la source originale avant de la reprendre.
3. Déclarez l'usage de l'IA (encadré « Transparence » de l'accueil) **selon la règle de votre module**, et adaptez ou supprimez ce texte si nécessaire.
4. Ouvrez `index.html?brouillon` pour repérer les champs encore à compléter ; le site public n'affiche jamais ces rappels.

## Export en un seul fichier
`python tools/build_single_file.py` → `dist/eportfolio.html` (utile pour l'envoi par e-mail).

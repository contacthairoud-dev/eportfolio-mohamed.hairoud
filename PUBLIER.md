# Publier gratuitement et partager avec la professeure

Trois solutions gratuites. La plus simple pour un étudiant : **GitHub Pages**.

## Option A · GitHub Pages (recommandée)
1. Créez un compte gratuit sur https://github.com.
2. Nouveau dépôt (**New repository**) : nom `eportfolio-m232`, visibilité **Public**.
3. Dans le dossier du projet, ouvrez le terminal de VS Code (Ctrl+ù) :
```bash
git init
git add .
git commit -m "Premier commit : e-portfolio M232"
git branch -M main
git remote add origin https://github.com/VOTRE-NOM/eportfolio-m232.git
git push -u origin main
```
   (Sans Git : sur la page du dépôt, **Add file → Upload files**, glissez tout le contenu du dossier.)
4. Dépôt → **Settings → Pages** → *Build and deployment* : Source **Deploy from a branch**, branche **main**, dossier **/ (root)** → **Save**.
5. Après 1 à 2 minutes, le site est en ligne à : `https://VOTRE-NOM.github.io/eportfolio-m232/`

**Mettre à jour** : modifiez, puis `git add . && git commit -m "Mise à jour" && git push`.

## Option B · Netlify Drop (sans compte Git)
Sur https://app.netlify.com/drop, glissez le dossier `eportfolio-m232`. Un lien public est créé immédiatement.

## Option C · Hébergement de l'université
Demandez à votre professeure si l'ENT ou la plateforme du Master accepte un dossier de site statique ; sinon envoyez le fichier unique `dist/eportfolio.html`.

## Partager avec la professeure
1. **Vérifiez d'abord** : dates renseignées, preuves ajoutées, aucun texte « À renseigner » restant.
2. Envoyez-lui : le **lien public** + (en secours) le **fichier `dist/eportfolio.html`** + un **PDF** (ouvrez le site, Ctrl+P → Enregistrer au format PDF).
3. Joignez le **code source** (dossier compressé ou lien GitHub) : cela montre la démarche d'ingénierie.
4. Si le dépôt doit rester privé, GitHub gratuit permet d'inviter la professeure (Settings → Collaborators) ; Pages en dépôt privé exige toutefois un abonnement payant, préférez alors Netlify Drop.

## Vérifications avant publication
- Ouvrir le lien sur téléphone.
- Tester toutes les pages (Accueil, Profil, Séances, Productions, Évolution, Réviser, Bilan, Références).
- Relire une dernière fois : aucune phrase copiée du support de cours.

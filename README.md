# Réviso · Tout expliqué comme si tu avais 6 ans

Site statique (HTML/CSS/JS, aucun serveur) : un site de révision pour les élèves (et les grands qui réapprennent !) qui explique les leçons avec des mots simples, un prof IA en chat, et qui transforme tes cours en fiches de révision.

## Fonctionnalités

- 💬 **Le Professeur Hibou (IA locale)** : il te demande ta matière, reconnaît ton chapitre (Pythagore, fractions, photosynthèse…) et t'explique tout très simplement — avec un mode « encore plus simple ».
- 📚 **Bibliothèque de leçons** : 8 chapitres expliqués niveau 6 ans (Maths, Sciences, Histoire, Français), filtrables par matière.
- ✨ **Fiche de révision automatique** : colle tes notes ou importe un fichier `.txt` / `.md` → mots-clés, résumé, formule, points-clés et mini-quiz générés automatiquement.
- 🗂️ **Mes fiches** : stockées dans le navigateur (localStorage), avec export `.txt`, suppression et mini-quiz « complète le mot manquant ».
- 100 % hors-ligne : aucune donnée ne quitte le navigateur.

## Lancer en local

```bash
python3 -m http.server 8000
# puis ouvre http://localhost:8000
```

## Déployer sur GitHub Pages

1. `git add . && git commit -m "Site Réviso"`
2. Créer un dépôt sur GitHub (ex. `reviso`).
3. `git remote add origin https://github.com/<ton-user>/<ton-repo>.git`
4. `git push -u origin main`
5. Sur GitHub : Settings → Pages → Source : `Deploy from a branch` → `main` / `/ (root)`
6. Ton site est en ligne à l'adresse `https://<ton-user>.github.io/<ton-repo>/`

## Ajouter une leçon

Ouvre `script.js` et ajoute un objet dans le tableau `KB` :
`{ id, subject ("maths"|"sciences"|"histoire"|"francais"), title, emoji, keywords, blurb, level0, level1, formula, example, points }`
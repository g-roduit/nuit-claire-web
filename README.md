# Nuit claire — Site web statique (NC-73)

Site vitrine, page d'assistance et politique de confidentialité de l'application iOS **Nuit claire** (*Clear Night*).

Ce dépôt public ne contient **aucun code source du jeu** : uniquement les pages HTML/CSS statiques et les ressources visuelles publiques.

## URLs publiques

| Page | URL |
| --- | --- |
| Présentation | `https://nuitclaire.rqg.ch/` |
| Assistance | `https://nuitclaire.rqg.ch/support/` |
| Politique de confidentialité | `https://nuitclaire.rqg.ch/privacy/` |

## Hébergement (GitHub Pages + domaine personnalisé)

1. Activer **GitHub Pages** sur la branche `main` (dossier `/`).
2. Configurer le domaine personnalisé `nuitclaire.rqg.ch` (déjà déclaré dans `CNAME`) avec **Enforce HTTPS**.
3. Créer l'enregistrement DNS suivant sur la zone `rqg.ch` :

```text
nuitclaire  CNAME  g-roduit.github.io.
```

## Mise à jour du lien App Store (NC-74)

Dès que l'URL définitive de l'App Store est connue, remplacer le badge « Bientôt sur l'App Store » dans `index.html` par le lien actif vers la fiche App Store.

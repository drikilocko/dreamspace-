# Dreamspace

Portfolio Nuxt 4 avec un slider WebGL (Three.js) : défilement lissé, inclinaison et reflet qui suivent la souris, ouverture de la carte en plein écran sur la page projet.

## Lancer le site

```bash
npm install
npm run dev        # http://localhost:3000
npm run generate   # site statique dans .output/public
```

## Personnaliser

- **Projets** : `app/data/projects.js`. Ajoute `image: '/images/mon-projet.jpg'` (fichier dans `public/images/`) pour remplacer le dégradé généré.
- **Réglages du mouvement** : `app/composables/useConfig.js` (`MOTION_LERP`, taille des cartes).
- **Email de contact** : variable `NUXT_PUBLIC_CONTACT_EMAIL` dans un fichier `.env`.
- **Sanity (optionnel)** : définis `NUXT_PUBLIC_SANITY_PROJECT_ID` (et `NUXT_PUBLIC_SANITY_DATASET`) pour charger les projets depuis Sanity.

## Navigation dans le slider

Molette, glisser, flèches gauche/droite. Clic sur la carte centrale ou Entrée pour ouvrir le projet.

# Site vitrine + estimateur de devis — Detailing automobile

Site 100 % statique : aucun build, aucun serveur, aucune clé API. Double-cliquez sur `index.html` pour l'ouvrir.

## Modifier `config.js` en 2 minutes

Tout est dans `config.js` — vous n'avez normalement pas à toucher aux autres fichiers.

| À changer | Champ |
|---|---|
| Nom, ville, accroche, titre du hero | `businessName`, `city`, `tagline`, `heroTitle`, `heroSubtitle` |
| Couleur d'accent (boutons, détails) | `accentColor` — ex. `"#C9A24B"` (doré) ou `"#E5322D"` (rouge sportif) |
| WhatsApp / Instagram | `whatsappNumber` (format international **sans** `+` ni espaces, ex. `33612345678`), `instagramHandle` |
| Note Google | `googleRating`, `reviewCount` |
| Adresse et horaires | `address`, `hours` |
| Gabarits de véhicule | `vehicleSizes` : `priceMultiplier` (prix) et `durationFactor` (durée) |
| Prestations | `services` : `basePrice` (prix **citadine**, en €) et `durationMin` (minutes) |
| Options | `options` : prix fixe et durée |
| Avis, points forts, FAQ | `reviews`, `strengths`, `faq` |

**Calcul du prix** : `prix de base × multiplicateur du gabarit + options`, puis fourchette ± `rangePercent` % (10 par défaut), arrondie à `roundTo` €.

Pour un nouveau client : dupliquez le dossier, éditez `config.js`, c'est terminé.

## Mettre le site en ligne gratuitement

- **GitHub Pages** : créez un dépôt, envoyez les 5 fichiers à la racine, puis *Settings → Pages → Deploy from a branch → main / (root)*.
- **Cloudflare Pages** : *Workers & Pages → Create → Pages → Direct Upload*, glissez le dossier. Pas de commande de build.
- **Vercel** : importez le dépôt (ou lancez `vercel` dans le dossier), « Framework Preset : Other », laissez build et output vides.

Domaine personnalisé possible sur les trois (gratuit côté hébergeur, le nom de domaine reste payant).

## Notes

- Seule ressource externe : la police Google Fonts *Manrope*. Hors ligne, le site reste fonctionnel avec la police système.
- Les avis, l'adresse et le numéro WhatsApp fournis sont **fictifs** : remplacez-les par les vrais avant mise en ligne.

# Les Mains de Bargani — Site vitrine

Site vitrine haut de gamme pour l'entreprise de rénovation intérieure
**Les Mains de Bargani**. Direction artistique « dossier d'architecte / studio
de rénovation premium » : palette reprise du logo (bleu marine `#0E2B3B`,
orange `#E44724`), fond blanc cassé, lignes techniques, grilles, annotations
discrètes et beaucoup d'espace blanc.

Objectif principal : **générer des demandes de devis.**

## Aperçu local

Site 100 % statique (HTML / CSS / JS, sans build). Ouvrez `index.html`
directement, ou lancez un petit serveur :

```bash
node server.js        # http://localhost:4173
# ou
python3 -m http.server 4173
```

## Structure

```
index.html      Toutes les sections (header, hero, avant/après, prestations,
                réalisations, processus, à propos, témoignages, contact, footer)
styles.css      Design system complet (couleurs, typo, composants, responsive)
script.js       Interactions (comparateur avant/après, index prestations,
                filtres galerie, lightbox, reveals au scroll, compteurs, formulaire)
logo.png        Logo officiel
images/         Vos photos réelles  →  voir images/README.txt
```

## ✅ Contenus réels déjà intégrés

Récupérés depuis le compte Instagram **@lesmainsdebargani** :
- **Photos réelles** dans `images/` : les 3 avant/après (séjour, cuisine,
  salle de bain) issus de leur visuel de présentation, le chantier
  enduit → peinture, et les interventions plomberie / dégât des eaux.
- **Téléphone** : `06 52 55 85 51` (contact, footer, formulaire).
- **Zone d'intervention** : `Eure (27) & Seine-Maritime (76)`.
- **À propos** : leur visuel de présentation officiel.

## ⚙️ À compléter / confirmer

### 1. Formulaire de devis → WhatsApp
À la soumission, le formulaire ouvre **WhatsApp** sur le `06 52 55 85 51`
avec la demande pré-remplie (la demande arrive directement sur le téléphone,
sans serveur). Le numéro est modifiable via la constante `WHATSAPP` en haut
du bloc formulaire dans `script.js`.
Pour recevoir plutôt par e-mail / CRM : branchez **Formspree / Web3Forms /
Netlify Forms** (procédure commentée dans `script.js`).

### 2. Témoignages
Les 3 avis (`section Témoignages`) sont des exemples neutres : remplacez-les
par de vrais avis clients (nom, type de projet, citation).

### 3. Détails à confirmer
| Élément | Valeur actuelle | Note |
|---|---|---|
| Stat hero « Réponse rapide » | `48 h` | ajustez le délai réel (`data-to` dans `index.html`) |
| Mentions légales | lien `#` | à relier à votre page légale (footer) |
| E-mail | non affiché | aucun e-mail public sur Instagram — ajoutez-le si souhaité |

### 4. Ajouter d'autres photos
Au fil des chantiers, déposez de nouvelles photos dans `images/` (voir
**`images/README.txt`** pour les noms de fichiers) ou dupliquez un bloc
`<article class="card">` dans la galerie. Idéal : **largeur ≥ 1600 px** —
les photos actuelles issues du visuel de présentation sont un peu douces,
des prises de vue dédiées gagneront en netteté.

## Accessibilité & perfs
- Navigation clavier (comparateur avant/après aux flèches ←/→, focus visibles).
- `prefers-reduced-motion` respecté (animations désactivées si demandé).
- Polices Google Fonts (Sora, Hanken Grotesk, IBM Plex Mono) en `display=swap`.
- Aucune dépendance, aucune librairie externe : chargement très rapide.

## Mise en ligne
Hébergement statique : déposez le dossier sur **Netlify**, **Vercel**,
**GitHub Pages**, ou tout hébergement classique (FTP). Aucune configuration
serveur requise. `server.js` ne sert qu'à l'aperçu local.

---
*Des finitions soignées. Des rénovations durables.*

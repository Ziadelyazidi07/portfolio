# Portfolio de Ziad El Yazidi

React, Vite, TypeScript, Tailwind CSS, Framer Motion. Déployé sur GitHub Pages.

```bash
npm install
npm run dev       # http://localhost:5173/portfolio/
npm run build     # vérifie les types puis génère dist/
```

## Modifier le contenu

Tous les textes sont dans `src/data/portfolioData.ts`.

## Ajouter des photos

Dépose les fichiers (JPG, PNG, WebP ou AVIF) dans `public/images/`. Le début du nom indique leur emplacement :
`rotary.jpg`, `rotary-2.jpg` et `rotary-ceremonie.jpg` vont toutes au Rotary. La première dans l'ordre alphabétique sert de couverture.

| Nom | Emplacement |
|---|---|
| `profile` | Accueil et À propos (portrait vertical 4:5) |
| `munisys` `neurocare` `mizane` `optiflow` `staysafe` `autopilot` `harv` `visioai` `n8n` | Fiche du projet |
| `rotary` `arrd` `rotaract-eheim` `rotaract-fmpo` `bde` `enactus` | Leadership |
| `hackathon` `techday` `integration` `football` `diabete` `rotaract` | Galerie |

Tant qu'aucune photo n'est déposée, l'illustration SVG du même nom est affichée (`munisys.svg`). Elle s'efface
dès qu'une photo arrive (`munisys.jpg`) : inutile de la supprimer.

Mizane et StaySafe ont des illustrations numérotées. Une capture remplace celle qui porte le même numéro :
`mizane-1.png` remplace `mizane-1-budget-par-enveloppes.svg`, les autres restent. Les légendes sont dans `imageCaptions`.

Les badges de la page Certifications sont dans `public/images/certs/` (champ `badge`). Ce sont des dessins originaux,
pas les logos officiels des organismes.

Pour choisir les fichiers et leur ordre à la main, remplis `imagePaths` dans `src/data/portfolioData.ts`.

Les photos sont redimensionnées et leurs métadonnées (dont la position GPS) retirées **dans le site publié**.
Les originaux, eux, restent tels quels dans le dépôt : s'il est public, ils le sont aussi.

## CV

Dépose les deux fichiers dans `public/cv/`, avec exactement ces noms :

- `cv-version-1.pdf`
- `cv-version-2.pdf`

La page `/cv` les affiche et propose de les télécharger. Le nom des onglets se change dans `cvVersions`
(`src/data/portfolioData.ts`). Tant qu'un fichier manque, la page propose de demander le CV.

## Formulaire de contact

Par défaut, il prépare un e-mail dans la messagerie du visiteur. Pour recevoir les messages directement,
crée un formulaire sur [Formspree](https://formspree.io) et colle son adresse dans `contact.formEndpoint`.

## Déploiement

1. Sur GitHub : **Settings → Pages → Source → GitHub Actions**.
2. Chaque push sur `main` lance `.github/workflows/deploy.yml`.

Le site est construit pour un dépôt nommé `portfolio` (`base: '/portfolio/'` dans `vite.config.ts`).
Si tu renommes le dépôt, change cette valeur.

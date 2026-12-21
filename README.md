# iloveagency

Le site d'iloveagency, l'agence web qui relie votre site, vos clients et vos
outils. Pour l'instant, la page d'accueil seule : un projet Next 16, page
statique, sans Tailwind, dans le système de design d'Altum.

En ligne : https://www.iloveagency.fr et https://iloveagency.vercel.app

## Lancer

```bash
pnpm install
pnpm dev     # http://localhost:8817
pnpm build   # attendu : ○ / (statique)
pnpm start   # sert le build, même port
```

Port fixé à **8817** (`PORT=… pnpm dev` pour en changer).

## Déployer

Le dépôt est relié au projet Vercel `celavi/iloveagency` : un push sur `main`
met le site en ligne, un push sur une autre branche crée un aperçu.

## Où sont les choses

- `app/content.ts` : tous les textes de la page.
- `app/sheet-illustrations.tsx` et `.css` : les deux dessins de chaque bloc métier, chacun dans sa colonne du cadre, sous son texte ; « Voir le détail » est à droite du titre. Sous « Avec nous », le dessin du hero (A pour « Sites web ») ; sous « Avant », un dessin du problème, aux mêmes places, plus pâle. Ils ne bougent que lorsque leur bloc est à l'écran : `app/play-on-screen.tsx` pose alors `data-playing` sur le bloc, et chaque entrée repart du début. Sans JavaScript ou en mouvement réduit, ils montrent leur image finale.
- `app/globals.css` et `app/tokens.css` : les styles et les jetons d'Altum.
- `design/DESIGN.md` et `design/tokens.json` : le système de design d'Altum, qui fait autorité sur le style.
- `app/booking-drawer.tsx` : le tiroir de réservation cal.com (Silk). L'événement est `CAL_LINK`, dans `app/content.ts`.
- `app/booking-button.tsx` : le bouton « Parlons de votre site », avec la photo de Gaël (`public/gael.jpg`). Il ouvre le tiroir ; sans JavaScript, il mène au formulaire.
- `app/qualification-form.tsx` : le formulaire, quatre écrans ; « Réserver » ouvre le tiroir avec le prénom, l'e-mail et les réponses déjà remplis.
- `app/menu-toggle.tsx` : le bouton du menu et son panneau.
- `app/hero-fabric.tsx` : le tissu violet du hero, en WebGL sans dépendance. Deux réglages en tête du fichier : `CORNER_ONLY` le limite au coin en haut à droite (`true`) ou l'étend sur toute la largeur (`false`) ; `SHOW_HEART` affiche ou cache le cœur du logo dans la trame. Sans WebGL ou sans JavaScript, le fond reste blanc.
- `app/logos.ts` : les six logos candidats. `app/logo-switcher.tsx` : le menu de réglages qui les compare, en bas à droite, en production comme en développement, en quatre onglets : **Logo**, **Hero**, **Métiers** et **À propos** (flèches gauche et droite d'un onglet à l'autre). Sans choix, le logo est `DEFAULT_LOGO` dans `app/agency-logo.tsx`.
- Le même menu propose, dans *Métiers*, les dégradés des blocs : désaturés (par défaut) ou vifs, ceux d'origine, gardés pour comparer (règles `[data-grounds="vivid"]` de `app/globals.css`, cookie `iloveagency-grounds`) ; et le rendu de leurs dessins : sur un panneau de verre clair, dans la teinte du bloc (par défaut ; verre sombre sur le noir de l'équipe), ou au trait, en blanc sur le dégradé, au fond sombre (`[data-render="line"]`) ou plus clair (`[data-render="pale"]`) (`app/sheet-illustrations.css`, cookie `iloveagency-render`). Dans *À propos*, la forme des avatars : ronds (par défaut) ou à coins arrondis comme les cartes (`[data-avatars="rounded"]`, cookie `iloveagency-avatars`).
- Dans *Hero*, le header 03 (POC) : le header 01 avec une illustration au-dessus du titre, à égale distance du logo et des textes. Huit dessins au choix : trois pour « Sites web », A (la page se compose), B (trois écrans) et C (page après page), et un pour chacun des cinq autres métiers (`seo`, `growth`, `ia`, `outils`, `equipe`). SVG et CSS, sans JavaScript, dans `app/hero-illustrations.tsx` et `.css` (`[data-hero="03"]`, `[data-illustration]`, cookie `iloveagency-illustration`). Les cinq derniers suivent une horloge, `--t`, en secondes : chaque pièce y lit quand arriver. Leurs teintes sont violettes (par défaut) ou noires (`[data-tint="black"]`, cookie `iloveagency-tint`). L'illustration et les teintes ne s'affichent dans le menu qu'avec le header 03. Les blocs métiers réutilisent ces dessins : les garder même si le header 03 est abandonné.
- `app/favicon.ico`, `icon0.svg`, `icon1.png`, `apple-icon.png`, `manifest.json` et `public/` : l'icône, par RealFaviconGenerator.

## Version précédente

Le premier site, les maquettes Fabrik et fourmula, et les documents cités dans
les commentaires (`docs/…`) sont dans `vinzcelavi/iloveagency-v1`.

## Langue

Code, commentaires et messages de commit en anglais ; documentation et textes
du site en français.

## Avant la mise en ligne

- Retirer le `noindex` de `app/layout.tsx`.
- Remplacer `celavi/15min` (`CAL_LINK`) par l'événement d'une heure.
- Choisir le logo, puis retirer le menu et les cinq autres.
- Retirer les dégradés vifs (`[data-grounds="vivid"]`) si les désaturés sont gardés, et la forme d'avatar écartée.
- Choisir le rendu des dessins des blocs, `glass`, `line` ou `pale`, et retirer les autres (`app/sheet-illustrations.css`, `app/mode-shift.tsx`).
- Alléger la page : les dessins du hero et des blocs pèsent dans le HTML de tout le monde (484 Ko, 65 Ko compressé).
- Garder ou non le header 03. Si oui, choisir l’illustration de « Sites web » (A, B ou C) et supprimer les deux autres.
- Retirer le menu de réglages (`<LogoSwitcher />` dans `app/layout.tsx`) une fois tous les choix faits.
- Remplacer les carrés gris restants (refonte et carnet) par les visuels.

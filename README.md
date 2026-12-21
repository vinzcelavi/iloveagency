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
- `app/examples.tsx` : les maquettes en code au pied des cinq blocs métiers.
- `app/globals.css` et `app/tokens.css` : les styles et les jetons d'Altum.
- `design/DESIGN.md` et `design/tokens.json` : le système de design d'Altum, qui fait autorité sur le style.
- `app/booking-drawer.tsx` : le tiroir de réservation cal.com (Silk). L'événement est `CAL_LINK`, dans `app/content.ts`.
- `app/booking-button.tsx` : le bouton « Parlons de votre site », avec la photo de Gaël (`public/gael.jpg`). Il ouvre le tiroir ; sans JavaScript, il mène au formulaire.
- `app/qualification-form.tsx` : le formulaire, quatre écrans ; « Réserver » ouvre le tiroir avec le prénom, l'e-mail et les réponses déjà remplis.
- `app/menu-toggle.tsx` : le bouton du menu et son panneau.
- `app/hero-fabric.tsx` : le tissu violet du hero, en WebGL sans dépendance. Deux réglages en tête du fichier : `CORNER_ONLY` le limite au coin en haut à droite (`true`) ou l'étend sur toute la largeur (`false`) ; `SHOW_HEART` affiche ou cache le cœur du logo dans la trame. Sans WebGL ou sans JavaScript, le fond reste blanc.
- `app/logos.ts` : les six logos candidats. `app/logo-switcher.tsx` : le menu qui les compare, en bas à droite, en développement seulement. En production, le logo est `DEFAULT_LOGO` dans `app/agency-logo.tsx`.
- Le même menu compare trois headers (groupe « Header », gardé dans le cookie `iloveagency-hero`) : 01, les textes en bas ; 02, le titre au milieu (règles `[data-hero="02"]` de `app/globals.css`) ; 03, la mise en page du 01 avec un anneau de cartes à la place du tissu. En production, le site reste en header 01.
- `app/hero-backdrop.tsx` : en développement, monte le tissu (01 et 02) ou l'anneau (03). Le build de production ne le contient pas : `app/page.tsx` y affiche directement le tissu.
- `app/hero-ring.tsx` et `app/hero-ring.css` : l'anneau du header 03, chargé seulement quand on le choisit. Six cartes (textes dans `RING`, `app/content.ts`), un cercle de points et des fils vers le centre en canvas 2D, sans dépendance. Il se cache quand la place au-dessus des textes est trop petite pour que les titres se lisent (téléphones).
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
- Choisir le header, puis retirer les deux autres et `app/hero-backdrop.tsx`.
- Remplacer les carrés gris restants (refonte et carnet) par les visuels.

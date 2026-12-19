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

```bash
vercel deploy --prod
```

Projet Vercel `celavi/iloveagency`, déployé à la main : un push sur GitHub ne
met rien en ligne.

## Où sont les choses

- `app/content.ts` : tous les textes de la page.
- `app/globals.css` et `app/tokens.css` : les styles et les jetons d'Altum.
- `design/DESIGN.md` et `design/tokens.json` : le système de design d'Altum, qui fait autorité sur le style.
- `app/qualification-form.tsx` : le formulaire, quatre écrans ; « Réserver » affiche une confirmation, rien n'est envoyé.
- `app/logos.ts` : les six logos candidats. `app/logo-switcher.tsx` : le menu qui les compare, en bas à droite, en développement seulement. En production, le logo est `DEFAULT_LOGO` dans `app/agency-logo.tsx`.
- `app/favicon.ico`, `icon0.svg`, `icon1.png`, `apple-icon.png`, `manifest.json` et `public/` : l'icône, par RealFaviconGenerator.

## Version précédente

Le premier site, les maquettes Fabrik et fourmula, et les documents cités dans
les commentaires (`docs/…`) sont dans `vinzcelavi/iloveagency-v1`.

## Langue

Code, commentaires et messages de commit en anglais ; documentation et textes
du site en français.

## Avant la mise en ligne

- Retirer le `noindex` de `app/layout.tsx`.
- Brancher le formulaire sur une vraie réservation.
- Choisir le logo, puis retirer le menu et les cinq autres.
- Remplacer les carrés gris par les visuels.

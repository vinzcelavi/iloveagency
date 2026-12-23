# iloveagency

Le site d'iloveagency, l'agence web qui réunit votre site, vos clients et vos
outils. Pour l'instant, l'accueil, la page `/contact` et les pages de deux métiers,
`/services/sites-web` et `/services/produits-et-applications` : un projet Next 16,
pages statiques, sans Tailwind, dans le système de design d'Altum.

En ligne : https://www.iloveagency.fr et https://iloveagency.vercel.app

## Lancer

```bash
pnpm install
pnpm dev     # http://localhost:8817
pnpm build   # attendu : ○ /, ○ /contact, ○ /services/sites-web et ○ /services/produits-et-applications (statiques)
pnpm start   # sert le build, même port
```

Port fixé à **8817** (`PORT=… pnpm dev` pour en changer).

## Déployer

Le dépôt est relié au projet Vercel `celavi/iloveagency` : un push sur `main`
met le site en ligne, un push sur une autre branche crée un aperçu.

## Où sont les choses

- `app/content.ts` : tous les textes du site.
- `app/site-header.tsx` et `app/site-footer.tsx` : l'en-tête et le pied de page, communs à toutes les pages.
- `app/contact/` : la page `/contact` et ses styles, formulaire compris. Seules ses pastilles (`.qf-options`, `.qf-option`) restent dans `app/globals.css` : la FAQ les partage.
- `app/services/sites-web/` : la page « Sites web » et les styles de ses propres sections ; ses textes sont dans `WEBSITES`, dans `app/content.ts`. On y arrive par « Voir le détail » du bloc de l'accueil et par le pied de page : c'est le `href` du métier, dans `SERVICES.items`. Son haut de page reprend le dégradé du bloc (`.service-hero`) ; `app/mode-shift.tsx` y garde l'en-tête blanc, puis noir sur ses parties claires.
- `app/services/produits-et-applications/` : la page « Produits et applications », sur le même principe ; ses textes sont dans `APPS`. Ses boutons disent « Parlons de votre application » : c'est le `label` facultatif de `BookingButton`, qui donne aussi son titre au tiroir.
- `app/services/*.tsx` et `services.css` : ce que les pages de métier partagent (haut de page, logos, déroulé, témoignages, réalisations, FAQ). Les textes d'attente communs sont dans `PROOF`.
- `app/closing.tsx`, `app/booking-row.tsx`, `app/faq-item.tsx` et `app/placeholder.tsx` : la fin de page, la carte de Gaël et son bouton, une question de la FAQ, un carré gris ; partagés par l'accueil et les pages de métier.
- `app/sheet-illustrations.tsx` et `.css` : les deux dessins de chaque bloc métier, chacun dans sa colonne du cadre, sous son texte ; « Voir le détail » est à droite du titre. Sous « Avec nous », sur deux tiers, le dessin du hero (A pour « Sites web ») ; sous « Avant », sur un tiers (deux cinquièmes sous 1200 px), un dessin du problème, aux mêmes places, éteint. Tous deux sont au trait, en blanc sur le dégradé, que leurs surfaces assombrissent de 20 % (`mix-blend-mode: hard-light`). Chacun ne bouge que lorsqu'il est lui-même à l'écran, et son bloc pas recouvert par le suivant : `app/play-on-screen.tsx` pose alors `data-playing` sur le dessin. À chaque apparition, « Avant » repart du début et « Avec nous » de son résultat. Sans JavaScript ou en mouvement réduit, ils montrent leur image finale.
- `app/globals.css` et `app/tokens.css` : les styles et les jetons d'Altum. Une exception : l'encre (`--color-ink`) est un gris très foncé teinté du violet du cœur, `#111016`, au lieu du noir pur d'Altum ; la valeur est recopiée dans `@property --fg` et dans `cal-brand` (`app/booking-drawer.tsx`).
- `design/DESIGN.md` : le système de design d'iloveagency, bâti sur celui d'Altum. `design/tokens.json` : les jetons extraits d'Altum, d'où `app/tokens.css` est généré.
- `app/booking-drawer.tsx` : le tiroir de réservation cal.com (Silk). L'événement est `CAL_LINK`, dans `app/content.ts`.
- `app/booking-button.tsx` : le bouton « Parlons de votre site », avec la photo de Gaël (`public/gael.jpg`). Il ouvre le tiroir ; sans JavaScript, il mène à `/contact`.
- `app/qualification-form.tsx` : le formulaire de `/contact`, quatre écrans qui glissent l'un vers l'autre (`SLIDE`, 300 ms) ; « Réserver » ouvre le tiroir avec le prénom, l'e-mail et les réponses déjà remplis.
- `app/menu-toggle.tsx` : le bouton du menu et son panneau.
- `app/hero-fabric.tsx` : le tissu violet du hero, en WebGL sans dépendance. Deux réglages en tête du fichier : `CORNER_ONLY` le limite au coin en haut à droite (`true`) ou l'étend sur toute la largeur (`false`) ; `SHOW_HEART` affiche ou cache le cœur du logo dans la trame. Sans WebGL ou sans JavaScript, le fond reste blanc.
- `app/closing-fabric.tsx` : le même tissu en haut à gauche de la fin de page, dans son violet foncé, tissé par `weave` de `app/button-fabric.tsx`. Sans WebGL, sans JavaScript ou en mouvement réduit, le dégradé seul.
- `app/footer-logo.tsx` : le grand logo sombre du pied de page, sur une grille d'un huitième de capitale, avec ses tracés de construction ; un halo les allume sous la souris. Ses mesures (`MEASURES`) viennent des tracés de `app/logos.ts` : les reprendre si un logo change.
- `app/logos.ts` : les deux logos du site, i♥Agency en lettres Switzer Semibold (i minuscule) et en Geist Serif, tracés par `design/logo-glyphs.py` depuis les polices. `app/logo-switcher.tsx` : le menu de réglages, en bas à droite, en production comme en développement, en quatre onglets : **DA**, **Hero**, **Métiers** et **À propos** (flèches gauche et droite d'un onglet à l'autre). Dans *DA*, la direction artistique : **Serif** (par défaut), logo et titres (`.h1`, `.h2`) en Geist Serif, du paquet `geist` de Vercel ; ou **Sans**, logo Switzer et titres en Inter Tight, comme le texte (`[data-da]`, cookie `iloveagency-da`, lu avant la peinture par le script de `<head>` de `app/layout.tsx`). Sans choix, le hero est le 04. Quand ces défauts changent, augmenter `DEFAULTS` dans `app/logo-switcher.tsx` : chaque navigateur oublie une fois sa DA, son hero et son bouton. En bas du menu, « Réinitialiser les réglages » efface tous ses cookies et recharge la page, qui revient aux défauts.
- Le même menu propose, dans *Métiers*, les dégradés des blocs : désaturés (par défaut) ou vifs, ceux d'origine, gardés pour comparer (règles `[data-grounds="vivid"]` de `app/globals.css`, cookie `iloveagency-grounds`). Dans *À propos*, la forme des avatars : ronds (par défaut) ou à coins arrondis comme les cartes (`[data-avatars="rounded"]`, cookie `iloveagency-avatars`).
- Toujours dans *Métiers*, les cartes des quatre produits de la page « Produits et applications » : le tissu du hero en bleu et violet (par défaut) ou en tons sourds, aplats gris, ou marches grises qui s'estompent (`[data-cards]` dans `app/services/produits-et-applications/applications.css`, cookie `iloveagency-cards`). Le tissu est dans `tile-fabric.tsx`, à côté : un seul pour les quatre cartes, car Safari limite le nombre de contextes WebGL. Leurs pictos sont dans `product-icon.tsx`.
- Dans *Hero*, le hero 03 (POC) : le hero 01 avec une illustration au-dessus du titre, à égale distance du logo et des textes. Huit dessins au choix : trois pour « Sites web », A (la page se compose), B (trois écrans) et C (page après page), et un pour chacun des cinq autres métiers (`seo`, `growth`, `ia`, `outils`, `equipe`). SVG et CSS, sans JavaScript, dans `app/hero-illustrations.tsx` et `.css` (`[data-hero="03"]`, `[data-illustration]`, cookie `iloveagency-illustration`). Les cinq derniers suivent une horloge, `--t`, en secondes : chaque pièce y lit quand arriver. Leurs teintes sont violettes (par défaut) ou noires (`[data-tint="black"]`, cookie `iloveagency-tint`). L'illustration et les teintes ne s'affichent dans le menu qu'avec le hero 03. Les blocs métiers réutilisent ces dessins : les garder même si le hero 03 est abandonné.
- Dans *Hero* encore, le hero 04 : le hero 02 avec le titre au milieu de l'écran, un eyebrow au-dessus (`HERO.eyebrow` dans `app/content.ts`) et les métiers dessous, fixes, chacun avec sa puce ; le bouton contre la marge de droite. Le tissu y quitte le coin : il descend du haut en V, aux bords irréguliers, sa pointe arrondie derrière le titre (`[data-hero="04"]` dans `app/globals.css`, uniforme `tip` dans `app/hero-fabric.tsx`).
- Dans *Hero* toujours, avec tous les heros : le bouton de prise de rendez-vous du hero en tissu graphite (par défaut) ou plat, le tissu du hero en petit, avec ses plis, ses côtes et le creux sous la souris (`app/button-fabric.tsx`, `[data-cta="fabric"]` dans `app/globals.css`, cookie `iloveagency-cta`, lu avant la peinture par le script de `<head>` de `app/layout.tsx`). Sans WebGL, graphite uni. Le bouton de la fin de page suit le même choix, en négatif : tissu nacré ou blanc uni. Les autres boutons ne changent pas.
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
- Choisir la DA (Serif ou Sans), puis retirer l'autre logo de `app/logos.ts`.
- Retirer les dégradés vifs (`[data-grounds="vivid"]`) si les désaturés sont gardés, et la forme d'avatar écartée.
- Alléger la page : les dessins du hero et des blocs pèsent dans le HTML de tout le monde (484 Ko, 65 Ko compressé).
- Garder le bouton plat ou le bouton tissu, et retirer l'autre (et le script de `<head>` avec le choix).
- Garder ou non le hero 03. Si oui, choisir l’illustration de « Sites web » (A, B ou C) et supprimer les deux autres.
- Retirer le menu de réglages (`<LogoSwitcher />` dans `app/layout.tsx`) une fois tous les choix faits.
- Remplacer les carrés gris restants (refonte, carnet et pages de métier) par les visuels.
- Images de haut de page des deux métiers (`hero-sites-web.jpg` et `hero-applications.jpg`, chacune dans le dossier de sa page) : les remplacer par des versions plus grandes, 2 800 px de large au moins (1 248 et 895 aujourd'hui), sans texte approximatif à l'écran.
- Pages de métier : fournir les logos des clients, les témoignages et les réalisations, ou retirer ces trois sections. Sur « Sites web », confirmer la liste des outils.
- Page « Produits et applications » : fournir l'étude de cas (un projet, deux phrases et une image pour chacune des cinq étapes), ou la retirer.

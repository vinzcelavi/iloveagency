# Brief AFK : hero clair, bouton en haut à droite, cal.com

Objectif : un premier écran clair et allégé. Le logo en haut à gauche, la barre
du menu au centre, le bouton de réservation avec la photo de Gaël en haut à
droite, et de vrais rendez-vous cal.com derrière tous ces boutons.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (branche
dédiée, journal `docs/AFK-LOG.md`, aucune question). Partir de `main`. Ce fichier
n'est pas encore commité : l'ajouter au premier commit.

**Un push sur `main` met maintenant le site en ligne.** Ne rien pousser, ne rien
déployer.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Version claire | Le hero, la barre et le panneau du menu. Le passage au noir plus bas, la section de fin et le pied de page ne changent pas |
| Cartes du hero | Supprimées du code, des textes et des styles. La dernière version est dans le commit `676e0e6`, déjà noté en mémoire : ne pas garder de code mort |
| Métiers (« Sites web », « SEO / GEO »…) | Sous le h1, à toutes les tailles |
| Bouton « Parlons de votre site », 992 px et plus | En haut à droite, fixe, et plus sous la description |
| Même bouton, 991 px et moins | Sous la description : il ne tient pas en haut. Le site principal fait pareil |
| Photo de Gaël | Dans tous les boutons de réservation : en-tête, hero, menu, FAQ, fin de page |
| Logo | De retour en haut à gauche, hors de la barre |
| Barre, 768 px et plus | Toujours 400 px, centrée. **Menu à gauche**, l'action « Décrire mon projet » à droite |
| « Décrire mon projet » | Mène au formulaire (`#formulaire`). Le bouton principal ouvrant désormais cal.com, plus rien n'y conduisait |
| Barre, 767 px et moins | Capsule compacte à droite avec le bouton Menu seul : logo et barre de 400 px ne tiennent pas ensemble. L'action passe dans la rangée du haut du panneau, à gauche de « Fermer » |
| cal.com | Le tiroir du site principal, sur `celavi/15min` (provisoire) |
| Survols | La couleur seule. Ne pas reprendre le balayage orange du site principal |
| Cœur 3D | Hors de ce brief. Ne pas toucher à la branche `afk/2026-12-19-coeur-3d-hero` |

## Références

Le site principal est `~/code/iloveagency-v1`, **en lecture seule** :

- `app/booking-drawer.tsx` : le tiroir, son préchargement, le préremplissage ;
- `app/cta-pill.tsx` : le clic, le clic modifié, le repli sans JavaScript ;
- `app/qualification-form.tsx` : la fin du formulaire qui ouvre le tiroir ;
- `CAL_LINK` et `BOOKING` dans `app/content.ts`, `booking-*` dans `app/globals.css` (vers la ligne 505) ;
- `import "@silk-hq/components/layered-styles"` dans `app/layout.tsx` ;
- `public/gael.jpg`, 120 × 120, à copier ; `scripts/check-booking.mjs`, à adapter.

Dans ce dépôt :

- `git show e60d088^:app/page.tsx` et `e60d088^:app/globals.css` : le logo en haut à gauche, ses deux calques et son inversion selon le fond ;
- `git show faa817b:app/globals.css` : la capsule compacte à droite sur téléphone et la géométrie de son ouverture ;
- `design/DESIGN.md` et `app/tokens.css` : le style.

## Points à mettre dans `docs/TODO.md`

Du plus sûr au plus subjectif : si le fond clair ne plaît pas, les quatre
premiers se gardent sans lui.

1. **cal.com et bouton avec photo** : le tiroir, le bouton partagé, la fin du formulaire.
2. **En-tête** : logo à gauche, bouton à droite, Menu et « Décrire mon projet » dans la barre, version téléphone.
3. **Hero allégé** : cartes supprimées, métiers sous le h1, bouton sous la description à 991 px et moins seulement.
4. **Barre et panneau clairs**.
5. **Hero clair**, puis toutes les vérifications et le `README.md`.

### 1. cal.com et bouton avec photo

- `pnpm add @calcom/embed-react@1.5.3 @silk-hq/components@0.10.1`, versions exactes. Pas de `lucide-react` : la croix de fermeture se dessine en CSS, comme `.menu-icon`.
- Un seul composant de bouton, `app/booking-button.tsx`, à la place de `CtaButton` et du bouton du menu. Photo à gauche, puis les deux lignes actuelles. La photo est décorative (`alt=""`).
- Le lien garde `href="#formulaire"` : sans JavaScript, ou avec Cmd ou Ctrl, il fonctionne comme un lien.
- Tiroir clair : panneau blanc, thème clair de cal.com, noir comme couleur de marque. Panneau à droite à partir de 768 px, feuille en bas en dessous.
- Formulaire : « Réserver » ouvre le tiroir avec le prénom, l'e-mail et les réponses dans les notes, au même format que le site principal. `FORM_DONE` et l'écran de confirmation disparaissent.

### 2. En-tête

- Mesuré : logo 132 px, bouton Menu 106 px, « Décrire mon projet » 151 px en 14 px gras. Le bouton de réservation fait environ 209 px avec la photo de 40 px et un texte de 14 px : il reste à 16 px au moins de la barre dès 914 px de large, donc toujours à partir de 992 px.
- Le panneau ouvert (520 px) recouvre le bord du bouton entre 992 et 1034 px : accepté.
- « Décrire mon projet » est discret : fond `--fill-faint`, même hauteur que la pastille Menu. Il ferme le menu s'il est ouvert.
- Mettre ses mots dans `UI`, dans `app/content.ts`.

### 4. Barre et panneau clairs

- Blanc plein `--color-canvas`, textes noirs, pastille Menu noire, contour fin et ombres douces des jetons. Sur la page blanche, la barre et le panneau doivent se détacher.

### 5. Hero clair

- Direction : le pli de lumière violet actuel, mais sur fond blanc. Violet pâle en haut, dans l'espace laissé par les cartes, qui se fond dans le blanc avant les textes. Le bas du hero se raccorde sans couture à la section blanche qui suit.
- Aucune image ni dépendance ajoutée : les dégradés de `.violet`, avec d'autres couleurs.
- Contraste du noir : 5,74:1 sur `#896EFF`, 8,81:1 sur `#AC9AFE`. Les textes atténués passent moins bien : à mesurer.

## Pièges repérés

- **Ne jamais confirmer une réservation pendant les tests** : elle arriverait dans un vrai agenda. S'arrêter au calendrier affiché.
- Le panneau du menu est un popover, donc au-dessus de tout : le fermer avant d'ouvrir le tiroir. L'en-tête est à `z-index: 999` : le tiroir doit passer devant.
- `.violet` et `.on-dark` servent aussi à la section de fin : elle ne doit pas bouger d'un pixel.
- Le logo sur le hero clair doit être noir. L'ancienne règle `header-plain` le mettait en blanc sur tout ce qui est `.violet` : la limiter à la section de fin.
- Le bouton en haut à droite traverse des fonds blancs, noirs et violets. Piste : le laisser suivre `--fg` et `--bg` de la page, avec un contour fin tiré de `--bg`, pour qu'il se détache partout, y compris sur les fiches blanches de la partie noire et sur le pied de page.
- `clip-path` coupe les ombres : l'ombre du panneau ouvert doit venir d'un parent non découpé (`filter: drop-shadow`). Ce parent ne doit pas capter les clics autour du panneau.
- Fond plein, pas de verre dépoli : la barre et le panneau se superposent, une transparence se verrait double.
- Dans Chrome, pas de `transition-delay` sur `--open-x` ni `--open-y` : refermer pendant l'attente fait apparaître le panneau entier.
- Les violets assombris à 991 px et moins dans `.hero` servaient au texte blanc : à retirer pour le hero, à garder pour la section de fin.
- Pas de photo ni de texte lus deux fois dans la barre et sa copie dans le panneau.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses API.

## Vérification

Le projet n'a ni lint ni tests : `pnpm exec tsc --noEmit` et `pnpm build` doivent
passer, et `/` doit rester statique.

**Serveurs.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Version de production : `PORT=<port libre> pnpm start`, à arrêter à la
fin.

**Outils.** Les scripts qui ont contrôlé le menu sont dans
`captures/outils-menu/` (hors git) : images figées, clics rapides, survol,
clavier, sans JavaScript, WebKit. Les copier dans le scratchpad, y remplacer le
chemin du scratchpad écrit en dur, puis adapter les sélecteurs. `frames.py` et
`wkplain.py` cherchent un panneau sombre sur fond blanc : les inverser.
Playwright est dans `~/code/scripts/node_modules` ; WebKit se lance avec
`executablePath` (voir `lib.mjs`).

À contrôler, dans Chromium et WebKit, à 1920 × 1080, 1440 × 900, 1024 × 768,
992 × 768, 820 × 1180, 390 × 844, 320 × 640 et 844 × 390 :

- [ ] Logo, barre et bouton : alignés, jamais à moins de 16 px l'un de l'autre, aucun défilement horizontal.
- [ ] Les trois restent lisibles sur le hero, la page blanche, la partie noire, ses fiches blanches, la section de fin et le pied de page.
- [ ] Menu : même animation qu'aujourd'hui, pastille à gauche. Bord haut immobile, aucun saut, clics rapides sans à-coup, fermeture animée aussi dans WebKit.
- [ ] Chaque bouton de réservation ouvre le tiroir sur `CAL_LINK`. Échap, la croix et un clic à côté le ferment, et le focus revient au bouton.
- [ ] Formulaire rempli jusqu'au bout : prénom, e-mail et notes arrivent dans l'adresse de l'iframe.
- [ ] Sans JavaScript : le menu s'ouvre, les boutons mènent au formulaire.
- [ ] `prefers-reduced-motion` : de simples fondus.
- [ ] Contrastes du hero au pixel le moins favorable : 3:1 au moins pour le h1, 4,5:1 pour le reste.
- [ ] Section de fin et pied de page identiques à avant, hors boutons et en-tête.
- [ ] Les ancres du menu arrivent à la bonne hauteur. Aucune erreur en console ni d'hydratation.
- [ ] Poids ajouté par cal.com et Silk, mesuré. Rien de cal.com ne se charge avant que la page soit au repos.

Regarder vraiment les captures du hero et du menu ouvert, pas seulement les
chiffres.

## Hors périmètre

Le cœur 3D, le `noindex`, les adresses LinkedIn et Instagram, les autres sections,
le sélecteur de logos, et tout réglage exposé « au cas où ».

## Fin

- `README.md` : le dépôt est relié à Vercel, un push sur `main` met le site en ligne, une autre branche crée un aperçu. Corriger aussi la ligne du formulaire, et ajouter le tiroir à « Où sont les choses ».
- Journal : le poids ajouté, les contrastes, les chemins des captures avant et après du hero (1440 et 390 px).
- Sous « À valider » : le fond du hero, le blanc et l'ombre de la barre, « Décrire mon projet » (mots et style), la place de l'action sur téléphone, la taille du bouton en haut à droite.
- Rappel à écrire en tête du bilan : remplacer `celavi/15min` par l'événement d'une heure avant de pousser, sinon de vrais visiteurs réserveront 15 minutes.

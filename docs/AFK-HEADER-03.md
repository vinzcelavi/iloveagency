# Brief AFK : le header 03, des cartes en anneau

Objectif : un troisième header, au choix dans le menu de réglages en bas à
droite. Même mise en page que le header 01, mais sans le tissu : à sa place, en
haut et centré, un anneau de six cartes reliées à un point central par des fils
fins, qui tourne lentement pendant que chaque carte pivote sur elle-même. C'est
un essai, à juger à l'œil.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question). Nouvelle branche, au label `header-03`,
créée depuis le `main` **local** : il a plusieurs commits d'avance sur le site
en ligne. Ce fichier n'est pas encore commité : l'ajouter au premier commit.

**Un push sur `main` met le site en ligne.** Ne rien pousser, ne rien déployer,
ne pas fusionner.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Où | Header 03, troisième choix du groupe « Header » du menu de développement (`app/logo-switcher.tsx`), à côté de 01 et 02. En production, ce menu n'existe pas : le site reste en header 01 |
| Textes | Exactement comme dans le header 01 : métier qui change et titre en bas à gauche, description et bouton en bas à droite. Aucun texte ne bouge, aucun texte ne change |
| Tissu | Absent du header 03 : pas de canvas, pas de contexte WebGL. Son code reste tel quel (`app/hero-fabric.tsx`), il resservira. Headers 01 et 02 inchangés |
| Place de l'anneau | En haut du hero, centré dans la zone vide entre l'en-tête et le métier qui change, entier, jamais coupé |
| Inspiration | Un mélange de Cantor8 (un cercle de points, tous reliés au centre par des fils fins qui se courbent sous la souris) et de Fourmula (des cartes en anneau qui tournent autour du centre en pivotant chacune sur elle-même) |
| Cartes | Six, une par métier : les quatre anciennes cartes du hero, simplifiées (Refonte de site, Google et les IA, Automatisation, Application sur mesure), plus deux nouvelles, Growth (acquisition de clients) et Votre équipe tech |
| Points | Des points sur le cercle, entre les cartes, bien moins nombreux que chez Cantor8 : de l'ordre de 24 à 36 |
| Centre | Un simple point, d'où partent tous les fils vers les cartes et les points. Ni logo, ni photo, ni icône |
| Souris | Les fils proches du curseur se courbent doucement, et la rotation ralentit quand le curseur survole l'anneau ; tout revient au calme en une à deux secondes quand il part. Seulement avec un vrai pointeur (`pointer: fine`) |
| Technique | Écrit à la main, sans dépendance. Les cartes sont du HTML (leurs textes restent nets), les fils et les points du SVG ou du canvas 2D, au choix. Aucune image |

Pas d'autre réglage exposé « au cas où ».

## Références

Deux vidéos, à regarder avant de commencer. **Elles servent à regarder, pas à
livrer** : ne rien en copier dans `public/` ni dans le code.

- `/Users/vinz/Desktop/Screenshots/Screenshot 2026-12-20 à 23.26.18.mov`, d'après https://www.cantor8.io/ (12 s) : environ 150 points sur un grand cercle, tous reliés au point central ; sous la souris, les fils se courbent en arc et s'écartent ; quelques étiquettes en capitales apparaissent près des points. Les étiquettes ne sont pas à reprendre : les cartes en tiennent lieu.
- `/Users/vinz/Desktop/Screenshots/Screenshot 2026-12-20 à 23.26.49.mov`, d'après https://fourmula.ai/ (5,6 s) : huit cartes photo aux coins très arrondis, en anneau autour d'une icône ; l'anneau tourne d'environ une place toutes les cinq secondes (un tour en une quarantaine de secondes, à mesurer) et chaque carte pivote sur elle-même dans le même temps.

Le nom de fichier contient un « à » : passer par une recherche (`ls …*23.26.18.mov`) plutôt que de le taper.

## Dans ce dépôt

- `app/logo-switcher.tsx` : le menu, son groupe « Header » (`HEROES`), le cookie `iloveagency-hero` et `<html data-hero>`. Au changement, il envoie un événement `resize`.
- `app/globals.css` : `.hero`, `.hero-words`, `.hero-side`, et les règles `[data-hero="02"]`, sur le modèle desquelles écrire celles du 03.
- `app/hero-fabric.tsx` : le tissu. Il démarre après l'événement `load`, mesure le haut de `.hero-tags`, et s'arrête proprement (boucle, écouteurs, contexte) ; s'en inspirer pour l'anneau.
- Les anciennes cartes : `git show 05f58cb^:app/page.tsx` (`HeroCards`), `git show 05f58cb^:app/content.ts` (`HERO.examples`, `EXAMPLE`), `git show 05f58cb^:app/globals.css` (`.hero-cards`, `.example*`). Elles ont aussi été reprises en verre clair dans les blocs métiers (`app/examples.tsx`) : ne pas toucher à ces dernières.
- `app/content.ts` : tous les textes. Les cartes y prennent leurs textes, les deux nouvelles comprises.
- `design/DESIGN.md` et `app/tokens.css` : le style. `docs/AFK-HERO-TISSU.md` et la fin de `docs/AFK-LOG.md` : la façon de travailler et de vérifier de la session précédente.

## Points à mettre dans `docs/TODO.md`

1. **Header 03** dans le menu, mise en page du 01, sans tissu.
2. **Cartes** : les quatre anciennes simplifiées et les deux nouvelles.
3. **Anneau** : le cercle, ses points, ses fils et son point central.
4. **Mouvement** : la rotation, les cartes qui pivotent, la souris.
5. **Replis, sobriété, vérifications**, `README.md` et journal.

### 1. Header 03

- Le groupe « Header » du menu gagne un troisième choix, « Header 03 », avec un nom court, comme les deux autres.
- Le hero reste celui du 01 au pixel près, textes compris, sauf le tissu et l'anneau.
- Le tissu ne doit ni dessiner, ni garder de contexte en 03. Passer de 01 à 03, puis à 02, puis à 01, sans recharger la page : le tissu s'arrête, l'anneau apparaît, puis l'inverse, sans contexte ni boucle qui traîne.
- **Production inchangée** : le code de l'anneau ne se charge que quand le header 03 est choisi (import dynamique), pour que le site en ligne ne pèse pas un octet de plus.

### 2. Cartes

- Le style des anciennes, simplifié : un titre et une ou deux lignes, fond blanc, coins arrondis, filet et ombres des jetons. Pas d'étiquette « Exemple » si elle encombre.
- Textes des quatre anciennes : ceux de `05f58cb^`, raccourcis si besoin. Textes de Growth et de Votre équipe tech : à écrire dans le même ton, courts, et à signaler sous « À valider ».
- Décoratives : `aria-hidden`, et `pointer-events: none` sauf si la souris en a besoin.

### 3. Anneau

- Un cercle de points, les six cartes posées dessus à intervalles réguliers, et un point au centre. Chaque point et chaque carte est relié au centre par un fil droit, très fin, gris clair ou violet très pâle : le hero est blanc, pas bleu comme chez Cantor8.
- Taille : la plus grande qui tient entière dans la zone vide au-dessus des textes, avec une marge, cartes comprises. Quand la zone est trop basse (téléphone couché, 320 × 640, et sans doute un vrai iPhone dans Safari), réduire l'anneau, puis le cacher en dessous d'une taille où il ne se lit plus. Le noter.
- Rien ne passe sous l'en-tête ni sur les textes.

### 4. Mouvement

- L'anneau tourne lentement et en continu ; chaque carte pivote sur elle-même, comme chez Fourmula. Partir des vitesses mesurées sur la vidéo, plus lentement si ça s'agite trop.
- Les fils suivent les cartes et les points.
- Souris : comme dans la table des décisions. Aucun saut quand le curseur entre vite, traverse ou sort. Au doigt, la rotation seule.

### 5. Replis et sobriété

- `prefers-reduced-motion` : l'anneau immobile, sans boucle ni souris. Le réglage peut changer en cours de visite.
- Aucun dessin quand le hero n'est plus à l'écran ou que l'onglet est caché.
- Rien avant que la page soit affichée ; apparition en fondu.
- Le header 03 n'existe qu'avec JavaScript (le menu en dépend) : rien à prévoir sans JavaScript, mais la page sans JavaScript doit rester celle d'aujourd'hui.

## Pièges repérés

- **React en développement** monte les composants deux fois : tout nettoyer, sinon deux anneaux tournent.
- **Un nœud ajouté à la main avant l'hydratation est retiré par React** : dans les tests, attendre que la page soit prête avant d'injecter un style.
- **Serveurs de test** : arrêter chaque serveur qu'on a lancé avant d'en relancer un sur le même port, sinon l'ancien sert des fichiers qui n'existent plus (erreurs 500, page sans styles).
- **Bruit de rendu** : sous charge, Chromium varie de 1 à 4 niveaux sur quelques pixels (FAQ, carnet, section de fin). Refaire la mesure sans charge, et comparer `main` à lui-même, avant de conclure à un écart.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses API (l'import dynamique en particulier).

## Vérification

Le projet n'a ni lint ni tests : `pnpm exec tsc --noEmit` et `pnpm build` doivent
passer, et `/` doit rester statique.

**Serveurs.** Le `pnpm dev` de Vincent tourne sur 8817 : l'utiliser, ne pas
l'arrêter. Builds et `pnpm start` dans des copies du dossier, dans le
scratchpad, à arrêter et supprimer à la fin. Pour comparer, une copie de `main`.

**Outils.** Ceux des sessions précédentes sont dans `captures/outils-hero-tissu/`
(hors git) : `lib.mjs` (tailles, navigateurs, carte graphique), `fab.mjs`,
`header4.mjs` (en-tête et menu), `check3.mjs` (liens, clavier, ancres),
`nojs.mjs`, `same.mjs` (sections identiques au pixel), `perf.mjs` (fluidité),
`heroswitch.mjs` et `cta02.mjs` (le menu des headers). Les copier dans le
scratchpad et y remplacer les chemins écrits en dur. Bloquer cal.com dans
toutes les pages de test. Mesurer la fluidité avec
`chromium.launch({ channel: "chromium" })`, seul, sans autre commande en cours.

À contrôler dans Chromium et WebKit, aux dix tailles de `lib.mjs` :

- [ ] Header 03 : textes à la même place qu'en 01, au pixel ; anneau entier, centré dans la zone vide, sans rien recouvrir.
- [ ] Headers 01 et 02 identiques à `main`, et passage 01 → 03 → 02 → 01 sans recharger : tissu arrêté en 03, aucun contexte WebGL ni boucle qui reste.
- [ ] Mouvement continu et lent ; souris : entrée rapide, traversée, sortie, défilement sans bouger la souris. Aucun saut.
- [ ] Mouvement réduit : immobile ; hors de l'écran : aucun dessin.
- [ ] Fluidité, curseur en mouvement : 16,7 ms de médiane et moins de 1 % d'images au-dessus de 25 ms, à 1440 × 900 en densité 2 et à 390 × 844 en densité 3 avec le processeur bridé par quatre.
- [ ] Poids de la page en header 01 inchangé (le code de l'anneau ne se charge qu'en 03) ; poids de l'anneau mesuré à part.
- [ ] Menu, tiroir de réservation, en-tête et autres sections : comme avant. Aucune erreur en console ni d'hydratation.

**Regarder vraiment le résultat.** Une planche de 20 images, une toutes les
0,5 s, à 1440 px et à 390 px, à comparer aux deux vidéos : même calme, cartes
lisibles, fils fins.

## Hors périmètre

Les headers 01 et 02, le tissu lui-même, le menu, les autres sections, les
cartes des blocs métiers, `CAL_LINK`, et tout réglage exposé « au cas où ».

## Fin

- `README.md` : le menu des headers et le composant de l'anneau dans « Où sont les choses ».
- Journal : valeurs retenues (nombre de points, rayon, vitesses, épaisseur et couleur des fils, force de la souris), fluidité, poids, et les chemins des captures.
- Sous « À valider » : les textes des deux nouvelles cartes, la taille de l'anneau, les vitesses, le nombre de points, la force de la souris, et ce qui se passe sur un petit téléphone, avec un avis.
- Rappel à écrire en tête du bilan : `CAL_LINK` vaut toujours `celavi/15min`, à remplacer par l'événement d'une heure.

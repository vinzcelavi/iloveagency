# Brief AFK : la page « Sites web »

Objectif : créer `/services/sites-web`, la page du premier métier, à partir de
la trame de https://gonuova.com/services/website-design, dans le système de
design du site. Toutes les images sont des carrés gris pour le moment.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question). **Ne traiter que la section « La page
Sites web » de `docs/TODO.md`.** Nouvelle branche, au label `page-sites-web`,
créée depuis le `main` **local**. Ce fichier et la section de la TODO ne sont
pas encore commités : les ajouter au premier commit. Un commit par point.

**Ne rien pousser, ne rien déployer, ne pas fusionner.** Un push sur `main` met
le site en ligne, un push sur une autre branche crée un aperçu Vercel.

## La référence

Le site de GONUOVA refuse la copie automatique : un navigateur piloté reçoit
« Automated copying of this site isn't allowed ». **Ne pas y retourner et ne pas
contourner ce refus.** Tout ce qu'il faut en savoir est dans ce brief. Sa mise
en page exacte n'est pas connue : c'est celle de notre site qui compte.

On lui prend l'ordre et le rôle des sections, **jamais ses phrases**, même
traduites, ni ses chiffres, ses clients ou ses images.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Adresse | `/services/sites-web`. Pas de page `/services` : cette adresse reste en 404, et rien n'y mène |
| Haut de page | Le dégradé du bloc « i ♥ Design » de l'accueil (`.ground-web`), grain compris. Pas de tissu violet |
| Textes | Rédigés pendant la session, à partir de ceux de Gaël déjà en ligne, et tous recopiés sous « À valider » |
| Images | Des carrés gris partout : ni image générée ou trouvée, ni dessin repris de l'accueil, ni logo de marque |
| Logos, témoignages, réalisations | Les sections existent, en gris, avec des textes d'attente. Aucun nom, chiffre, résultat ni citation inventé |
| Durées et prix | Aucun. La référence annonce des semaines ; chez nous, « le calendrier est écrit dans le devis » (FAQ) |
| Les cinq autres métiers | Hors périmètre. Pas de gabarit générique ni de composant à options « pour plus tard » |
| Sections de la référence non reprises | La galerie d'images (Réalisations tient ce rôle), l'encart « landing page », le bloc « votre projet » (fondu dans « Ce qui est compris »), la liste de lectures |
| Dépendances | Aucune nouvelle |

## La page, de haut en bas

Les formes viennent de l'accueil : réutiliser ses classes avant d'en écrire.

| # | Section | Fond | Contenu | Forme à reprendre |
|---|---|---|---|---|
| 1 | Hero | Dégradé `web` | Label « Sites web », `h1`, un paragraphe, la carte de Gaël et le bouton, puis un grand carré gris | Voir le point 1 |
| 2 | Logos clients | Clair | Une bande de 6 rectangles gris, sans titre ni texte, `aria-hidden` | `.placeholder` |
| 3 | Types de sites | Clair | Trois types, chacun avec un carré gris, un titre et une ou deux phrases | `.steps` |
| 4 | Ce qui est compris | Clair | Trois listes : « Message et contenus », « Design », « Développement et mise en ligne » | `.split`, `.rows` |
| 5 | Déroulé du projet | Sombre | Cinq étapes numérotées. Dans chacune, ce qu'on fait et ce que vous faites | `.dark-stretch`, filets |
| 6 | Outils | Clair | Une liste de noms, chacun avec un petit carré gris à la place du logo | Filets, `.h4` |
| 7 | Développement | Clair | Un carré gris d'un côté, quatre à six points de l'autre | `.redesign`, `.rows` |
| 8 | Témoignages | Clair | Trois cartes : rond gris, « Citation à venir. », « Nom », « Rôle, entreprise » | `.steps`, `.people` |
| 9 | Réalisations | Clair | Trois cartes : carré gris, « Nom du projet », « Ce qu'on a fait, en une ligne. » Sans lien | `.steps` ou `.articles` |
| 10 | FAQ | Clair | Voir le point 4 | `.frame`, `.faq-item` |
| 11 | Fin de page | Violet | Identique à l'accueil : même titre, même tissu, même bouton | La section `.closing` |

Le choix de la forme est libre si la page y gagne, tant qu'elle respecte
`design/DESIGN.md`. Neuf sections de suite en trois cartes seraient monotones :
varier entre cartes, lignes entre filets et colonnes.

### Les textes

- **Le ton de Gaël** : « on » et « vous », des phrases courtes, du concret, pas
  de jargon ni de superlatif. Relire `HERO`, `REDESIGN`, `TEAM`, `METHOD` et
  `FAQ` dans `app/content.ts` avant d'écrire. Même typographie que ce fichier
  (apostrophes `’`).
- **Rien qui ne soit déjà affirmé dans `app/content.ts`** : ni prestation, ni
  promesse, ni chiffre, ni technologie nouvelle. Seule exception : la liste
  des outils (section 6). En cas de doute, ne pas l'écrire.
- **Réutiliser** une phrase existante quand elle convient, en y faisant
  référence plutôt qu'en la recopiant.
- Tout va dans `content.ts`, dans un objet `WEBSITES`, avec un commentaire qui
  dit d'où viennent les textes, comme pour `CONTACT`.

Matière par section :

- **Hero** : `SERVICES` (`web`) et `REDESIGN`. Le `h1` parle de ce que le site
  apporte au client, en une phrase, et tient sur trois lignes au plus à 1440 px.
- **Types de sites** : les clients de la FAQ (« des PME, des start-up et des
  sociétés de services ») et les choix de `FORM.profile`. Donc : PME, start-up
  ou éditeur SaaS, cabinet ou société de services. Pas d'e-commerce, dont le
  site ne parle nulle part.
- **Ce qui est compris** : `REDESIGN.points`, et les réponses de la FAQ sur la
  refonte et le SEO / GEO.
- **Déroulé** : `METHOD` et la FAQ. Premier échange, devis, textes et design,
  développement, mise en ligne et suivi. Côté client : le premier échange, la
  validation des textes et du design avant le développement.
- **Outils**, liste provisoire : Figma, Next.js, React, TypeScript, Vercel,
  Google Search Console. Rien de plus, et la mettre sous « À valider ».
- **Développement** : ce qui rend le client autonome et tranquille. Code et
  données à son nom, équipes formées, pages rapides et lisibles par Google et
  les IA, anciennes adresses redirigées.
- **Métadonnées** : un titre de 60 caractères au plus, une description de 155 au
  plus. Les mots « création », « refonte de site internet » et « Montpellier »
  y figurent, sans forcer. `robots` reste celui du layout (`noindex`).

## Les points

### 1. La route, les morceaux partagés, le hero

- **Next 16** : lire `node_modules/next/dist/docs/01-app/` (pages, `metadata`)
  avant de créer `app/services/sites-web/page.tsx`. Ses styles vont à côté, dans
  `sites-web.css`, importé par la page, comme `app/contact/contact.css`.
- **Sortir de `app/page.tsx`** ce que les deux pages partagent : `Placeholder`,
  `BookingRow`, la section de fin de page, et une question de la FAQ si elle
  sert aux deux. Un fichier en kebab-case par composant. L'accueil doit rester
  **identique**.
- **Les liens** vers la page, et eux seuls :
  - « Voir le détail » du bloc « Sites web » de l'accueil, qui n'a pas de `href`
    aujourd'hui. Les cinq autres n'en ont toujours pas ;
  - « Sites web » dans la colonne « Services » du pied de page.

  Un `href` facultatif sur le métier, dans `SERVICES.items`, suffit aux deux. Le
  menu ne change pas (sous « À valider »).
- **Le hero** :
  - le texte en blanc, dans la partie foncée du dégradé, avec 4,5:1 au moins
    partout, mesuré sur les pixels, grain compris. Le dégradé s'éclaircit après
    57 % de sa hauteur ;
  - le bouton en négatif, comme en fin de page (`cloth="pearl"`), et la carte de
    Gaël en clair sur sombre ;
  - à 1440 × 900, le titre, le texte et le bouton sont entiers à l'écran, et le
    haut du carré gris dépasse en bas ;
  - ce carré est d'un gris plein. `.placeholder` est à 8 % de `--fg` : sur le
    dégradé, il serait orange.

### 2. Logos clients, types de sites, ce qui est compris

Les sections 2 à 4 du tableau. La bande de logos est fixe, sans défilement
automatique. Les rectangles gris ont des largeurs un peu différentes, comme de
vrais logos.

### 3. Déroulé, outils, développement

Les sections 5 à 7. Le déroulé est une liste ordonnée, toujours entière à
l'écran : ni carrousel, ni onglets, ni JavaScript. « On » et « Vous » se
distinguent d'un coup d'œil, par la place et le ton, pas seulement par la
couleur. La page passe au sombre pendant le déroulé, puis revient au clair
(`section-after-dark`).

### 4. Témoignages, réalisations, FAQ, fin de page

- **FAQ** : les sept questions du groupe « Refaire son site » (`FAQ.groups[0]`),
  par référence, sans les recopier. Au plus deux questions nouvelles, dont la
  réponse est déjà dans `TEAM` ou `METHOD`. Un seul groupe, donc pas d'onglets.
- **Pas de `FaqSchema`** sur cette page : il décrit les 19 questions de
  l'accueil, et ces réponses y sont déjà balisées.
- **Fin de page** : le composant sorti au point 1, sans variante.

### 5. Vérifications, documentation et journal

- `README.md` : la nouvelle page dans l'introduction, dans le résultat attendu
  de `pnpm build` et dans « Où sont les choses ». Dans « Avant la mise en
  ligne » : fournir les logos, les témoignages et les réalisations, ou retirer
  ces trois sections.
- `design/DESIGN.md` : une courte section « Page Sites web », à côté de « Page
  contact ». Rien d'autre n'y change.

## Pièges repérés

- **Ne pas donner la classe `.hero`** au haut de la page : elle porte les règles
  des heros 01 à 04 (`[data-hero="…"] .hero`) et passe l'en-tête en noir.
- **L'en-tête** (`app/mode-shift.tsx`) : le logo et le menu doivent être blancs
  sur le dégradé, puis lisibles sur son pied clair, sur le carré gris et sur le
  blanc.
  - `header-metiers` n'observe que `.sheets`, et `logo-bright` les
    `.sheet-foot` : les étendre au nouveau hero.
  - Le `body` démarre avec la classe `header-hero`, écrite dans le layout :
    l'en-tête serait noir sur le rouge foncé jusqu'à l'hydratation. Ni éclair
    noir au chargement, ni couleur parasite sans JavaScript.
- **Des `<a>`, pas `next/link`** : `ModeShift` est dans le layout et ne relit la
  page qu'au chargement. Tout le site fait déjà ainsi.
- **`[data-cta="fabric"]`** ne vise que `:is(.hero, .closing)`, comme le
  `min-width` du bouton et plusieurs règles du téléphone : les étendre plutôt
  que les recopier. Vérifier aussi le bouton plat.
- **Le menu de réglages** est sur toutes les pages. DA Sans, dégradés vifs
  (`[data-grounds="vivid"]`) et bouton plat doivent marcher ici aussi, avec un
  texte lisible.
- `.sheet` seul est sans effet de défilement, mais `HoldSheets` et
  `PlayOnScreen` visent `.sheets` : ne pas les ajouter à cette page.

## Vérification

`pnpm exec tsc --noEmit` à chaque point (pas de script `lint`). `pnpm build` à
la fin, **dans une copie du projet placée dans le scratchpad**, à supprimer
ensuite avec `~/.claude/bin/scratch-rm`. Attendu : `/`, `/contact` et
`/services/sites-web` statiques.

**Serveur.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Sinon, en lancer un sur un port libre.

**Navigateurs** : Chromium et WebKit, avec les scripts de
`captures/outils-contact-fin-de-page/`, à reprendre dans
`captures/outils-page-sites-web/`. Dans `lib.mjs`, `OUT` et `S` pointent vers
l'ancienne session : les changer. Zen (`/Applications/Zen.app`) dans une
instance à part, avec un profil temporaire dans le scratchpad. Ne jamais toucher
à mon profil ni fermer ma fenêtre. Bloquer cal.com, sauf pour vérifier
l'ouverture du tiroir.

- [ ] **Accueil** identique à `main`, captures avant et après, hors tissu animé.
  Seuls changent les deux nouveaux liens.
- [ ] **Liens** : les deux entrées mènent à la page ; depuis elle, le logo, le
  menu et le pied de page mènent à l'accueil et à ses sections.
- [ ] **En-tête** : lisible sur tout le défilement, à chaque changement de fond ;
  pas d'éclair au chargement ; sans JavaScript.
- [ ] **Bascule** : sombre pendant le déroulé seulement, puis le violet.
- [ ] **Bouton** : les deux (hero et fin de page) ouvrent le tiroir ; sans
  JavaScript, ils mènent à `/contact`.
- [ ] **Contraste** mesuré, 4,5:1 au moins : textes du hero, carte de Gaël,
  bouton, textes secondaires des sections claires et sombres.
- [ ] **Réglages** : DA Serif et Sans, dégradés désaturés et vifs, bouton tissu
  et plat.
- [ ] **Huit tailles** (1920 × 1080, 1440 × 900, 1024 × 768, 992 × 768,
  820 × 1180, 390 × 844, 320 × 640 et 844 × 390), dans Chromium et WebKit :
  aucun débordement horizontal, aucun titre coupé. Haut de page et bascule aussi
  dans Zen.
- [ ] **Accessibilité** : un seul `h1`, des titres dans l'ordre, tout au
  clavier, mouvement réduit.
- [ ] **Textes** : une dernière relecture, phrase par phrase, face à
  `content.ts`. Tout ce qui n'y est pas affirmé sort.
- [ ] Aucune erreur en console ni d'hydratation.
- [ ] Regarder la page entière à 1440 et à 390 px, et corriger ce qui détonne :
  rythme, écarts entre sections, sections trop semblables.

## Hors périmètre

- Les pages des cinq autres métiers, et une page `/services`.
- Le menu, `/contact`, et l'accueil au-delà des deux liens.
- Les vraies images, les vrais logos.
- La mise en ligne et le `noindex`.

## Fin

- Dans `captures/page-sites-web/` : la page entière à 1440 et à 390 px, dans
  Chromium et WebKit, et une planche du haut de page aux huit tailles.
- Journal : les fichiers touchés, ce qui n'a pas pu être testé.
- Sous « À valider » :
  - **tous** les textes nouveaux, mot pour mot, section par section, avec leur
    source ;
  - la liste des outils ;
  - ce qu'il manque pour remplir les sections grises : combien de logos, de
    témoignages et de réalisations, et le format de chaque image ;
  - la forme retenue pour chaque section, et l'alternative écartée ;
  - l'absence de lien dans le menu, et de `FaqSchema`.

# Brief AFK : la page « Produits et applications »

Objectif : créer `/services/produits-et-applications`, la page du métier
« i ♥ Apps », à partir de la trame de
https://gonuova.com/solutions/mobile-app-design, dans le système de design du
site et avec les morceaux de la page « Sites web ». Toutes les images sont des
carrés gris pour le moment.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question). **Ne traiter que la section « La page
Produits et applications » de `docs/TODO.md`.** Un commit par point. Si ce
fichier et la section de la TODO ne sont pas encore commités, les ajouter au
premier commit.

**Ne rien pousser, ne rien déployer, ne pas fusionner.** Un push sur `main` met
le site en ligne, un push sur une autre branche crée un aperçu Vercel.

## Avant de commencer : la page « Sites web »

Cette page vient **après** `/services/sites-web`
([son brief](AFK-PAGE-SITES-WEB.md)) et en reprend les morceaux.

- `app/services/sites-web/` est sur le `main` **local** : créer la branche, au
  label `page-applications`, depuis `main`.
- Sinon, une branche locale `afk/…-page-sites-web` existe avec ses cinq points
  cochés : partir d'elle, et l'écrire en tête du journal.
- Sinon : **s'arrêter**, sans rien coder, et le dire dans la notification.

La page « Sites web » **telle qu'elle est au démarrage** fait foi, y compris là
où elle s'écarte de son brief : Vincent l'a peut-être retouchée. Lire d'abord
son code, puis sa session dans le journal, « À valider » compris.

## La référence

Le site de GONUOVA refuse les navigateurs pilotés. **Ne pas y retourner et ne
pas contourner ce refus** : tout ce qu'il faut en savoir est ici. Sa mise en
page exacte n'est pas connue.

On lui prend l'ordre et le rôle des sections, **jamais ses phrases**, même
traduites, ni ses chiffres, ses clients ou ses images. Elle ne parle que
d'applis mobiles iOS et Android ; notre page est plus large.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Adresse | `/services/produits-et-applications`. Toujours pas de page `/services` |
| Sujet | Les quatre produits de l'accueil : outil interne, espace client, SaaS, app iOS |
| Android | Jamais cité : le site n'en parle pas |
| Haut de page | Le dégradé du bloc « i ♥ Apps » (`.ground-outils`), métal brossé compris |
| Textes | Rédigés pendant la session, dans le ton de Gaël, et tous recopiés sous « À valider » |
| Images | Des carrés gris partout : ni image générée ou trouvée, ni dessin repris de l'accueil, ni logo de marque. La photo de Gaël, déjà sur le site, reste |
| Étude de cas | Les cinq étapes sont là, en gris, avec des textes d'attente. Aucun projet, nom ni résultat inventé |
| Logos, témoignages, réalisations | En gris, comme sur « Sites web » |
| Durées et prix | Aucun. Ni « prix fixe », ni semaines, comme la référence l'annonce : chez nous, c'est le devis qui les donne |
| Le bouton | « Parlons de votre application » dans les boutons de cette page, et dans le titre du tiroir quand il s'ouvre depuis eux. Ailleurs, menu compris, « Parlons de votre site » ne change pas |
| Sections de la référence non reprises | Les chiffres et la note Clutch, la citation du fondateur, « Ask AI », la liste de lectures, les services voisins |
| Dépendances | Aucune nouvelle |

## La page, de haut en bas

| # | Section | Fond | Contenu | Forme |
|---|---|---|---|---|
| 1 | Hero | Dégradé `outils` | Label « Produits et applications », `h1`, un paragraphe, la carte de Gaël et le bouton, puis un grand carré gris | Celle de « Sites web » |
| 2 | Logos clients | Clair | La bande grise | Celle de « Sites web » |
| 3 | Quatre produits | Clair | Outil interne, espace client, SaaS, app iOS : un carré gris, un titre, une ou deux phrases | Quatre cartes, deux par deux si elles sont trop étroites |
| 4 | Ce qu'une bonne application doit réussir | Clair | Quatre points : voir « Les textes » | `.split`, `.rows` |
| 5 | Étude de cas | Sombre | « Nom du projet », puis cinq étapes numérotées : l'idée, les utilisateurs, les écrans, le développement, la mise en ligne. Dans chacune, un carré gris et « À raconter, en deux phrases. » | `.dark-stretch` ; voir le point 3 |
| 6 | Ce qu'on prend en charge | Clair | Six points au plus, du cadrage au suivi | `.section-after-dark`, colonnes ou lignes entre filets |
| 7 | Déroulé du projet | Clair | Les étapes, avec ce qu'on fait et ce que vous faites | Celle de « Sites web », en clair |
| 8 | Témoignages | Clair | Trois cartes grises | Celle de « Sites web » |
| 9 | Travailler ensemble | Clair | Qui fait le travail : `TEAM.points`, les engagements, et une phrase sur le parcours de Gaël | `.frame` ou `.redesign`, pas le défilant de l'accueil |
| 10 | Réalisations | Clair | Trois cartes grises | Celle de « Sites web » |
| 11 | FAQ | Clair | Voir le point 4 | Celle de « Sites web » |
| 12 | Fin de page | Violet | Son propre titre, le même tissu, le bouton de cette page | Celle de l'accueil |

La seule étendue sombre est l'étude de cas : c'est elle qui donne à cette page
son propre rythme. Les deux pages sont sœurs, pas jumelles.

### Les textes

Le ton de Gaël : « on » et « vous », des phrases courtes, du concret, pas de
jargon ni de superlatif. Même typographie que `app/content.ts`. Tout va dans ce
fichier, dans un objet `APPS`, avec un commentaire qui dit d'où viennent les
textes. Réutiliser une phrase existante par référence, sans la recopier.

Deux sortes de phrases, deux règles :

- **Ce que l'agence fait, promet ou utilise** : seulement ce que `content.ts`
  affirme déjà. Ni prestation, ni chiffre, ni technologie nouvelle.
- **Ce qui est vrai de toute application** (sections 3 et 4) : permis, si c'est
  concret, vérifiable et sans promesse. Exemples : une appli sert à des gens
  pressés ; un écran vide ou une erreur se dessinent aussi ; un réseau lent se
  prévoit ; Apple examine une app avant de la publier.

Matière par section :

- **Hero** : le métier `outils` de `SERVICES` (avant et après) et le
  sous-titre de `HERO` (« on crée les applications qui vous manquent »). Le
  `h1` tient en une phrase et trois lignes au plus à 1440 px.
- **Quatre produits** : pour chacun, à qui il sert et ce qu'il remplace. Partir
  de « Des fichiers partout, et aucun logiciel qui colle à votre métier ».
- **Ce qu'une bonne application doit réussir** : le besoin avant les écrans ;
  les écrans qu'on oublie (inscription, vide, erreur, réseau lent) ; le lien
  avec les outils déjà en place ; la mise en ligne prévue dès le départ.
- **Ce qu'on prend en charge** : « On cadre d'abord le besoin, puis on construit
  par étapes » (FAQ), `METHOD`, `TEAM`, et les « outils reliés » du métier `ia`.
- **Travailler ensemble** : `TEAM` et la bio de Gaël dans `ABOUT` (« Il a monté
  des SaaS from scratch »). Pas de citation : il ne l'a pas dite.
- **Fin de page** : « Votre site peut faire mieux » ne convient pas ici. Écrire
  un titre aussi court, pour une application.
- **Métadonnées** : un titre de 60 caractères au plus, une description de 155 au
  plus. « Application sur mesure » et « Montpellier » y figurent, sans forcer.
  `robots` reste celui du layout (`noindex`).

## Les points

### 1. La route, les morceaux communs, le hero

- **Mettre en commun** ce que les deux pages partagent vraiment : hero, logos,
  déroulé, témoignages, réalisations, FAQ, avec leurs styles. Sortir de
  `app/services/sites-web/` vers `app/services/` seulement ce que cette page
  utilise. Pas d'option prévue pour les quatre autres métiers. « Sites web » doit
  rester **identique**.
- **Les liens** : le `href` du métier `outils` dans `SERVICES.items`. Il doit
  suffire au « Voir le détail » du bloc 05 et au pied de page, comme pour
  « Sites web ». Le menu ne change pas.
- **Le bouton** : `BookingButton` lit `CTA.label`, et le tiroir `BOOKING.title`.
  Un libellé facultatif, passé jusqu'au tiroir, suffit. Sans JavaScript, le lien
  mène toujours à `/contact`, qui ne change pas (sous « À valider »).
- **Le hero** : voir le premier piège, sur le contraste.

### 2. Logos, quatre produits, ce qu'une application doit réussir

Les sections 2 à 4.

### 3. L'étude de cas

Section 5, la pièce propre à cette page. Une liste ordonnée, entière à l'écran :
ni carrousel, ni onglets, ni JavaScript. Chaque étape a un carré gris assez grand
pour une vraie capture ; varier leurs formats (ordinateur, téléphone) pour
montrer ce qu'on y mettra. Sur l'étendue sombre, les carrés se distinguent du
fond sans éblouir.

### 4. De « Ce qu'on prend en charge » à la fin de page

Les sections 6 à 12.

- **FAQ**, de cinq à sept questions, un seul groupe, donc pas d'onglets :
  - par référence, sans les recopier : « Vous développez aussi des
    applications ? », « Avec quelles entreprises travaillez-vous ? », « Avec qui
    signe-t-on le contrat ? » ;
  - nouvelles, si la réponse est déjà dans `content.ts` : le prix, la durée, à
    qui appartient le code, le lien avec les outils existants, le travail avec
    une équipe interne (métier `equipe`).
  - Pas la question du premier rendez-vous : sa réponse dit « On ouvre votre
    site ensemble ».
- **Pas de `FaqSchema`**, comme sur « Sites web ».

### 5. Vérifications, documentation et journal

- `README.md` : la page dans l'introduction, dans le résultat attendu de
  `pnpm build` et dans « Où sont les choses » ; l'étude de cas à fournir dans
  « Avant la mise en ligne ».
- `design/DESIGN.md` : compléter la section de la page « Sites web » plutôt que
  d'en ouvrir une seconde qui la répète.

## Pièges repérés

- **Le contraste du hero est plus serré que sur « Sites web ».** Blanc pur sur
  le dégradé `outils`, sans la texture : 5,8:1 tout en haut, 4,9 à 40 % de la
  hauteur, 4,6 à 50 %, et moins de 4,5 après 55 %. Donc tout le texte dans la
  moitié haute, en blanc plein : un blanc atténué passe sous 4,5:1. Le métal
  brossé éclaircit encore par endroits : mesurer sur les pixels.
- **L'en-tête** : `LIGHT`, dans `app/mode-shift.tsx`, exclut `.ground-outils`.
  L'en-tête reste donc blanc sur le pied violet de ce bloc, alors qu'il passe au
  noir sur celui de « Sites web ». Vérifier qu'il est lisible sur le pied, puis
  sur le carré gris clair du hero, puis sur le blanc.
- **La fin de page** et le bouton sont partagés avec l'accueil et « Sites web » :
  leur titre et leur libellé deviennent réglables, sans rien changer là-bas.
- **L'ancre `#outils`** de l'accueil et les réglages du menu (dessin « L'appli »)
  utilisent l'identifiant `outils` : ne pas le renommer.
- Les pièges du [brief « Sites web »](AFK-PAGE-SITES-WEB.md) valent toujours :
  pas de classe `.hero`, des `<a>` et pas `next/link`, les règles
  `[data-cta="fabric"]`, le menu de réglages présent partout.

## Vérification

Les règles de la section « Vérification » du brief
« [Sites web](AFK-PAGE-SITES-WEB.md) » s'appliquent telles quelles : `tsc` à
chaque point, `pnpm build` dans une copie du scratchpad, mon `pnpm dev` sur 8817
à utiliser sans l'arrêter, Chromium et WebKit, Zen dans une instance à part,
cal.com bloqué. Outils à reprendre dans `captures/outils-page-applications/`
(changer `OUT` et `S` dans `lib.mjs`). Attendu au build : `/`, `/contact`,
`/services/sites-web` et `/services/produits-et-applications` statiques.

- [ ] **Accueil et « Sites web »** identiques à avant, captures à l'appui, hors
  tissu animé. Seuls changent les deux nouveaux liens.
- [ ] **Liens** : le bloc 05 et le pied de page mènent à la page ; depuis elle,
  le logo, le menu et le pied de page mènent où il faut.
- [ ] **En-tête** lisible sur tout le défilement ; pas d'éclair au chargement ;
  sans JavaScript.
- [ ] **Bascule** : sombre pendant l'étude de cas seulement, puis le violet.
- [ ] **Bouton** : « Parlons de votre application » dans le hero, en fin de page
  et en titre du tiroir ; « Parlons de votre site » quand on l'ouvre depuis le
  menu, l'accueil, « Sites web » et le formulaire.
- [ ] **Contraste** mesuré, 4,5:1 au moins : textes du hero, carte de Gaël,
  bouton, textes secondaires sur le clair et sur le sombre.
- [ ] **Réglages** : DA Serif et Sans, dégradés désaturés et vifs, bouton tissu
  et plat.
- [ ] **Huit tailles** (1920 × 1080, 1440 × 900, 1024 × 768, 992 × 768,
  820 × 1180, 390 × 844, 320 × 640 et 844 × 390), Chromium et WebKit : aucun
  débordement horizontal, aucun titre coupé. « Produits et applications » est
  long : vérifier son label à 320 px. Haut de page et bascule aussi dans Zen.
- [ ] **Accessibilité** : un seul `h1`, des titres dans l'ordre, tout au clavier,
  mouvement réduit.
- [ ] **Textes** : une dernière relecture, phrase par phrase, face aux deux
  règles ci-dessus. `grep` d'« Android » : rien.
- [ ] Aucune erreur en console ni d'hydratation.
- [ ] Regarder les deux pages de métier côte à côte, à 1440 et à 390 px : un air
  de famille, mais on sait tout de suite sur laquelle on est.

## Hors périmètre

- Les pages des quatre autres métiers, et une page `/services`.
- Le contenu de « Sites web », de `/contact` et de l'accueil, au-delà des liens.
- Les liens d'une page de métier à l'autre (sous « À valider »).
- Les vraies images, les vrais logos, la mise en ligne et le `noindex`.

## Fin

- Dans `captures/page-applications/` : la page entière à 1440 et à 390 px, dans
  Chromium et WebKit, et une planche du haut de page aux huit tailles.
- Journal : la branche de départ, les fichiers touchés, ce qui a été mis en
  commun, ce qui n'a pas pu être testé.
- Sous « À valider » :
  - **tous** les textes nouveaux, mot pour mot, section par section, avec leur
    source, ou « vrai de toute application » ;
  - le libellé du bouton, et `/contact` qui dit encore « votre site » ;
  - ce qu'il manque pour l'étude de cas : les informations de chaque étape, le
    nombre et le format des images ;
  - la forme retenue pour les sections 3 à 6 et 9, et l'alternative écartée.

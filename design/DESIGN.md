# Design system — iloveagency

Le site d'une agence web montpelliéraine, bâti sur le système d'Altum (un gabarit Webflow suisse, sobre, en noir et blanc) et coloré par un seul élément : le cœur violet du logo. La mise en page, les tailles, les espacements et le basculement de la page en sombre au défilement viennent d'Altum. Là où Altum met ses photos ambrées, iloveagency met son violet : un tissu pâle en haut de page, un dégradé maillé en bas, et un dégradé par métier entre les deux.

Les valeurs ci-dessous sont celles du code : `app/tokens.css` (les jetons, générés depuis `design/tokens.json`, l'extraction d'Altum), `app/globals.css` (tout le reste) et les composants cités. En cas de doute, le code fait foi.

## Fondations

### Couleurs

| Jeton | Valeur | Rôle |
|---|---|---|
| `color.canvas` | `#ffffff` | Fond en mode clair, texte en mode sombre |
| `color.ink` | `#111016` | Fond en mode sombre, texte en mode clair. Un gris très foncé teinté du violet du cœur (oklch 0,178 0,012 288), à la place du noir pur d'Altum |
| `--violet` | `#896eff` | Le cœur du logo : le pan principal |
| `--violet-light` | `#ac9afe` | Le cœur du logo : le pli |
| `color.fill-faint` | `#ebebeb` | Cartes posées sur le blanc (carte de Gaël) |

Les gris sont écrits comme la couleur du texte à un certain alpha, jamais en gris plein, pour suivre le mode : `--tone-medium` à 88 %, `--tone-subtle` à 64 %, `--tone-faint` à 32 %, `--fill-faint` à 8 % de `--fg`. Les valeurs hexadécimales de `tokens.css` ne valent que sur blanc pur.

Le violet ne colore jamais du texte courant ni des filets. Il vit dans :

- le **logo** (le cœur, en deux tons) ;
- le **tissu du hero**, de `#9b86ff` à `#cdc3ff` puis au blanc ;
- l'**eyebrow du hero 04**, `color-mix(in srgb, var(--violet) 65%, var(--color-ink))` : le violet pur disparaîtrait sur le tissu ;
- le **bloc de fin**, sur fond violet (`.violet`) ;
- le **pied de page**, dans les tracés de construction du logo et son cœur.

Sous 1 400 px, le bloc de fin assombrit son violet (`#6252b4`, `#7566c4`) : sur le violet pur, le blanc n'atteint que 3,7:1.

#### Les dégradés des blocs métiers

Chaque bloc a deux teintes voisines sur toute sa hauteur. Le point de mi-mélange (`--hint`) est sous le milieu, pour que le texte blanc garde 4,5:1 jusqu'au dessin. Chaque paire est une paire vive dont on a retiré un cinquième de la chroma en oklch (les vives restent dans le menu de réglages, `[data-grounds="vivid"]`).

| Bloc | `--from` | `--hint` | `--to` | Texture |
|---|---|---|---|---|
| 01 Design (`web`) | `#8d251c` | 57 % | `#ed8643` | grain de film |
| 02 Ranking (`seo`) | `#562c96` | 53 % | `#ef719f` | lin |
| 03 Growth (`growth`) | `#1e4a73` | 66 % | `#5dcecb` | sergé à 45° |
| 04 AI (`ia`) | `#aa4427` | 77 % | `#f2ab54` | papier |
| 05 Apps (`outils`) | `#2861c9` | 58 % | `#ac77eb` | métal brossé |
| 06 Staff (`equipe`) | `color.ink` | — | `color.ink` | aucune |

Les textures sont du bruit `feTurbulence` en gris, en tuile raccordée, fondu dans le dégradé (`overlay` ou `soft-light`). Elles coûtent cher au défilement dans Firefox et WebKit ; les passer en images si elles restent.

### Le basculement de mode

Deux couleurs enregistrées (`@property --bg`, `--fg`) portent tout : fond, texte, filets et boutons changent ensemble. L'accueil et les pages de métier ne passent pas au sombre de la même façon.

**L'accueil : l'horizon.** Une seule étendue sombre (`.night`), du titre des métiers à « À propos » ; elle a son propre fond, dans le HTML, et rien ne fond. Au défilement, elle monte sur le hero comme l'horizon d'une planète : un arc d'encre d'un bord à l'autre, au bord net, sous un halo violet qui blanchit contre lui. À l'autre bout, le même arc, retourné, rend la page au blanc. Du haut vers le bas : hero clair, horizon, métiers, « Refonte » et « À propos » sombres, horizon retourné, clair de « Qui fait le travail » à la FAQ, bloc de fin violet, pied de page sombre.

- **Forme** : deux `radial-gradient` larges (80 et 88 % de la largeur de l'écran en rayon), centrés 40 % au-delà du bord. De l'intérieur vers l'extérieur : encre, `#1a1236`, `#34218f`, `#5a3fe0`, puis blanc, `#e6e0ff`, `#bcadff`, `#9882ff`, le violet du logo, et rien.
- **Mouvement** : un seul `scaleY`, lié au défilement (`animation-timeline`). À l'entrée, 75 % de l'écran de haut, en `cubic-bezier(0.6, 0, 0.6, 1)` : invisible au repos, lent au départ, pour laisser le bouton du hero. À la sortie, 65 %, en linéaire.
- **Le hero en négatif** : ses textes restent visibles, noirs sur le halo, blancs sur la planète, et basculent sur le bord de l'arc. Le halo passe sous eux, avec la planète peinte en négatif ; une ellipse blanche en `mix-blend-mode: exclusion` par-dessus remet la planète dans ses couleurs et passe l'encre au blanc. Un filet `#5a3fe0` couvre la jonction. Le bouton perd son bleu juste avant l'arc, pour un négatif perle et non beige ; la photo de Gaël passe au-dessus, jamais en négatif. Chaque grand calque coûte des images dans Firefox : ne pas en ajouter sans mesurer.
- **Sous un horizon, aucun titre de section** : 200 px au-dessus de « Six métiers », la moitié de l'écran au moins au-dessus de « Qui fait le travail ».
- **Repli** : sans `animation-timeline`, sans JavaScript ou en mouvement réduit, l'étendue sombre a deux bords droits.

**Les pages de métier : la signature d'Altum**, gardée telle quelle. Toute la page passe du blanc au sombre et revient quand une étendue `.dark-stretch` atteint le milieu de l'écran : `app/mode-shift.tsx` pose la classe sur `body`, les deux couleurs s'animent en `duration.fast` et `easing.base`. Sans JavaScript, la page reste claire.

L'en-tête (logo et bouton du menu) s'inverse tout seul en `mix-blend-mode: difference`, sauf là où l'inversion tournerait au vert ou au bleu : sur le hero et sur le halo d'un horizon il est noir (cœur compris, en deux tons), sur la planète, les blocs métiers et le bloc de fin il est blanc (cœur en deux tons de blanc, le pli plein sur un cœur à 60 %), puis noir sur les pieds clairs des dégradés.

### Typographie

Deux familles, et deux directions artistiques (DA) au choix dans le menu de réglages, posées sur `<html data-da>` :

| DA | Logo | Titres (`.h1`, `.h2`) | Texte |
|---|---|---|---|
| **Serif** (par défaut) | i♥Agency en Geist Serif Regular | Geist Serif Regular | Inter Tight |
| **Sans** | i♥Agency en Switzer Semibold, i minuscule | Inter Tight | Inter Tight |

- **Inter Tight** (Google Fonts, `400`, `500`, `600`, `700`) fait tout le reste : `400` pour le texte et les titres, `500` pour les libellés et les boutons tissu, `700` pour les autres boutons. Les titres ne sont jamais gras.
- **Geist Serif** (paquet `geist`) n'existe qu'en Regular. Plus large qu'Inter Tight : le titre du hero a besoin de `12.75em` pour tenir sur deux lignes.

| Jeton | Taille | Graisse | Interligne | Interlettrage | Usage |
|---|---|---|---|---|---|
| `h1` | `4rem` | `400` | `1.1` | `-0.0313em` | Titre du hero, titres et numéros des blocs métiers |
| `h2` | `3rem` | `400` | `1.1` | `-0.0208em` | Titres de section, titre du bloc de fin |
| `h4` | `2rem` | `400` | `1.1` | `-0.0313em` | Questions de la FAQ, titres des cartes, slogan du pied de page (interligne `1.2`) |
| `h6` | `1.25rem` | `400` | `1.2` | — | Sous-titres des blocs, métiers du hero, textes « Avant / Avec nous » |
| `body` | `1rem` | `400` | `1.13` | — | Tout le texte courant |
| `button` | `1rem` | `700` | `1` | — | Boutons, lien « Voir le détail » des blocs |
| `button-small` | `0.875rem` | `700` | `1.14` | — | Petits boutons |
| `label` | `0.75rem` | `500` | `1.33` | `0.0625em` | Libellés en capitales, numéros des blocs sur téléphone |

Sur téléphone (767 px et moins), mesuré à 390 px : `h1` 48 px sur 52, `h2` 36 sur 40, `h4` 24 sur 28 sans interlettrage, `body` 16 sur 20. Les boutons restent à 16 px. Les tailles mobiles de `tokens.json` pour `h1`, `h2`, `h4` et `button` sont fausses : ne pas les utiliser.

### Le logo

« i♥Agency » : un i, le cœur, le mot, et un ®. Deux versions dans `app/logos.ts`, tracées depuis les polices par `design/logo-glyphs.py` (ne jamais les redessiner à la main).

- **Capitales de 200 unités**, leur haut à y = 0 ; le point du i dépasse au-dessus.
- **Le cœur** fait la hauteur des capitales (200 × 200). Écarts : 72 unités entre l'encre du i et le cœur, 68 entre le cœur et le A. Pan `#896eff`, pli `#ac9afe`.
- **Le ®** descend du haut du A au haut du y : sa hauteur est celle des minuscules (42,5 unités en Sans, 50,7 en Serif), 10 unités après le y.
- **Dans les titres des blocs** (« i ♥ Design »), en Serif, le titre reprend le logo lettre pour lettre : pas d'interlettrage, le cœur à `0.71em` (la hauteur des capitales de Geist Serif), les mêmes écarts.
- **Centrage optique** : posé dans un cercle (bouton du menu de réglages, dessin de l'équipe, favicon), le cœur est centré sur le plus petit cercle qui l'englobe, pas sur sa boîte, c'est-à-dire décalé de 6,8 % de sa taille vers la droite et vers le haut.

### Espacements

Grille de base de `4px` : `2`, `4`, `8`, `12`, `16`, `24`, `32`, `44`, `64`, `80`, `100`, `132` px. `spacing.44` (`--row`) est l'espacement intérieur des lignes, des cadres et des blocs ; `spacing.32` la marge de page.

Entre les sections, une autre échelle : `320px` (`--section-space`) le plus souvent, `200px` au-dessus de la section des métiers, au moins `160px` (28 % de l'écran) sous son titre. Sur téléphone : marge `16px`, `148px` entre sections, `26px` dans les lignes. Le vide fait partie du style.

### Rayons, filets, ombres

- `radius.default` (`12px`) : cartes, images, carte de Gaël. `radius.pill` : boutons, avatars ronds. `radius.panel` (`8px`) : le panneau du menu. `radius.bullet` (`2px`) : les puces carrées.
- Les bandes pleine largeur, les blocs métiers et les lignes de la FAQ ont des angles droits.
- Filets en `borderWidth.default` (`1px`) et en `--tone-faint`, jamais en gris plein.
- **Pas d'ombre sous une carte** : c'est le ton qui la détache, `fill-faint` sur le blanc. Ce qui est posé dessus (image manquante, pastille, pilules du formulaire) passe au blanc.
- Les ombres restent pour ce qui flotte : les quatre `shadow.media-*` ensemble sous le menu, les deux `shadow.sheet-*` ensemble entre les feuilles du carnet.

### Mouvement

- `duration.fast` (`500ms`) + `easing.base` (`cubic-bezier(0.22, 1, 0.36, 1)`) : le basculement de mode et la plupart des transitions ; `duration.base` (`300ms`) + `ease` ailleurs.
- Le menu suit les jetons de transitions.dev : ouverture en 250 ms, fermeture en 150 ms, lignes décalées de 40 ms.
- Au défilement : l'horizon monte et redescend (« Le basculement de mode ») ; chaque bloc métier reste en place (`position: sticky`) et bascule en arrière (`rotateX(-12deg)`, `scale(0.84)`, assombri) pendant que le suivant le recouvre ; le dernier sort de la même façon.
- Les dessins tournent en boucle de 10 à 13 s, seulement quand leur bloc est à l'écran.
- **Mouvement réduit** : pas d'horizon, un bord droit ; pas de basculement des blocs, tissus figés ou absents, dessins arrêtés, menu en simple fondu.

## Composants

### En-tête

Le logo à gauche, le bouton « Menu » à droite, nus, fixés au-dessus de la page, chacun sur son propre calque. Le menu s'ouvre en panneau depuis le bouton (forme fermée = la boîte du bouton, ouverture par `clip-path`) : liens principaux en `h6`, celui survolé garde sa couleur et les autres s'estompent, un filet, puis les petits liens et le bouton de rendez-vous. Avec le hero 04, logo et bouton se rapprochent des bords de l'écran.

### Hero

Hero 04 par défaut (les heros 01 à 03 restent dans le menu de réglages). Fond blanc ; un **tissu** WebGL violet pâle (`app/hero-fabric.tsx`) descend du haut en V jusque derrière le titre, avec ses plis qui ondulent, ses côtes et un creux qui suit la souris. Au centre : l'eyebrow en violet foncé, le titre en `h1`, les six métiers dessous, chacun avec sa puce. En bas : le texte à gauche, la phrase de rendez-vous, la carte de Gaël et le bouton à droite. Sans WebGL, sans JavaScript ou en mouvement réduit : fond blanc, ou une seule image fixe.

### Bouton de rendez-vous

Une pilule `radius.pill`, `button`, 67 px de haut, 56 à côté de la carte de Gaël, qui en garde 67. Trois formes :

- **Dans le hero et le bloc de fin** : le libellé en `500` et une flèche droite à tête ouverte, de l'épaisseur des lettres, à côté de la **carte de Gaël** (`fill-faint`, `radius.default`, photo ronde de 40 px, « Gaël » puis « PREMIER ÉCHANGE OFFERT » en `label`), sous une phrase en `--tone-subtle`.
- **Bouton tissu** (par défaut, `data-cta="fabric"`) : le tissu du hero, à moitié de sa taille, dans son propre petit canvas (`app/button-fabric.tsx`). En graphite bleuté dans le hero (`#1d2230` → `#37445c` → `#455677`), texte blanc à 5,6:1 au moins ; en nacre dans le bloc de fin. Liseré clair plus vif en haut, ombre portée douce. Sans WebGL : graphite (`#1a1d23`) ou nacre (`#f0eff4`) unis.
- **Ailleurs** (menu, FAQ) : la photo de Gaël, le libellé et la note dans le bouton, rempli de la couleur du texte (`--fg`).

**Survol des deux premiers** (souris, à partir de 768 px) : la flèche sort à droite en poussant le bout de la pilule, qui s'étire de 4 % puis revient, sans rebond ; le libellé glisse et une autre flèche entre à gauche. L'inverse à la sortie. 300 ms, en CSS seul (`--lead`, `--trail`) ; rien ne bouge en mouvement réduit.

Tous ouvrent le même tiroir cal.com (`app/booking-drawer.tsx`) : un panneau blanc à droite à partir de 768 px, en bas en dessous.

### Blocs métiers

Six blocs plein écran (`100svh` au moins), dans les tiers d'Altum : le numéro dans le premier tiers, le contenu dans les deux autres.

- **Numéro** « 01 » à « 06 » à la taille des titres (`h1`), aligné sur le haut de leurs capitales ; sur téléphone, en `label` blanc.
- **Titre** « i ♥ Design », « i ♥ Ranking », « i ♥ Growth », « i ♥ AI », « i ♥ Apps », « i ♥ Staff » en `h1`, le cœur en deux tons de blanc ; sous-titre en `h6`.
- **Lien** « Voir le détail » en blanc, graisse `700`, suivi d'une flèche fine centrée sur les minuscules, à 8 px.
- **Cadre ouvert en bas**, en filet `--tone-faint` : une colonne « Avant » (un tiers, deux cinquièmes sous 1 200 px ; puce vide, texte à 92 % du blanc) et une colonne « Avec nous » (le cœur pour puce, texte blanc), chacune avec son dessin dessous.
- **Fond** : le dégradé et la texture du métier ; le bloc 06 reste sur `color.ink`.

### Dessins

SVG et CSS, sans image ni JavaScript (`app/hero-illustrations.tsx`, `app/sheet-illustrations.tsx`) : des maquettes d'interface au trait, en blanc translucide sur les dégradés, qui racontent l'« Avant » (le problème) et l'« Avec nous » (le résultat) de chaque métier. Une horloge CSS (`--t`) dit à chaque pièce quand arriver.

### Sections claires et sombres

- **Refonte** : des lignes entre filets, deux colonnes, l'encart et son bouton à gauche.
- **À propos** : Gaël et Vincent dans deux cartes dont le gris s'estompe avant le texte, photo ronde au-dessus du nom.
- **Refonte** et **À propos** sont sur sombre, à la suite des métiers ; tout est clair ensuite.
- **Qui fait le travail** : les engagements défilent verticalement entre des filets (le défilant d'Altum), avec un bouton pause.
- **Méthode** : trois marches numérotées, chacune plus haute que la précédente, dont le gris s'estompe avant le texte ; à la même hauteur quand elles s'empilent (sous 992 px).
- **Le carnet** : les histoires clients, une feuille par article.
- **FAQ** : le titre et le bouton à gauche, qui suivent les questions ; les questions en `h4` entre filets, par groupe. Le groupe se choisit par des onglets en pilules (les mêmes que le formulaire), en CSS seul, toutes les réponses dans le HTML. Une question ouverte s'inverse en `color.ink`.

### Bloc de fin

Plein écran (`100svh`), sur un **dégradé maillé violet** : des nappes douces de violet, les plus claires en haut à gauche, qui s'enfoncent dans le foncé en bas à droite, dimensionnées sur l'écran pour rester rondes sur téléphone. Un tissu violet foncé (`app/closing-fabric.tsx`) tient le coin haut gauche ; un voile assombrit le bord gauche et le bas. Au centre : le titre en `h2` blanc (7,1:1 au moins) ; une phrase en `h6`, à 88 % de `--fg` (6,5:1 au moins) ; la carte de Gaël en clair sur sombre et le bouton tissu nacré.

### Pied de page

Sombre. Le slogan en `h4` (interligne `1.2`), quatre colonnes de liens, les mentions. Puis le logo dessiné sur toute la largeur, à peine plus clair que le fond, posé sur la grille qui a servi à le construire (`app/footer-logo.tsx`) : un pas de 12,5 unités (le carré du cœur fait 16 cases), les quatre hauteurs du logo, le bas du point du i, les axes et les coupes à 45° du cœur. Sous la souris, un halo éclaire les tracés. Une ligne sur deux de la grille disparaît sur téléphone.

### Page contact

`/contact` : qui lira le formulaire à gauche, le formulaire dans sa carte à droite, en étapes qui glissent l'une dans l'autre. Les choix sont des pilules (`.qf-option`), partagées avec les onglets de la FAQ.

### Pages de métier

`/services/sites-web` et `/services/produits-et-applications`, bâties avec les morceaux de l'accueil. Leurs images sont des carrés gris, sauf celle du haut de page. Elles partagent le haut de page, les logos, le déroulé, les témoignages, les réalisations, la FAQ et la fin ; chacune a son dégradé, ses propres sections et **une seule étendue sombre**, sur sa pièce principale.

- **Haut de page** (`.service-hero`) : le dégradé et le grain du bloc du métier, sur la hauteur du texte et d'une photo, qui dépasse en bas du premier écran : un ordinateur sur une table claire, une tablette sur un canapé brun, en 16/9, en carré au téléphone. Le texte en blanc plein, dans la moitié foncée (4,5:1 au moins, mesuré) ; la carte de Gaël en encre à 20 % ; le bouton en nacre. L'en-tête est blanc sur le dégradé et le canapé, noir sur le mur clair et le pied clair ; sur la photo, un halo flou de la couleur opposée le détache des appareils qui passent dessous (4,5:1 au moins, mesuré).
- **Sections claires** : une bande de logos ; trois cartes ; des listes à puces dans des lignes entre filets ; les outils en deux colonnes ; une grande réalisation et deux petites, sans cadre.
- **Déroulé** (`app/services/project-steps.tsx`) : une frise dans un panneau `fill-faint`. Une colonne par étape, une ligne par moment de la méthode (« On fait le point », « On chiffre », « On construit », « On suit »), des barres à 10 % de `--fg`, celle de l'étape choisie remplie de `--fg`, la dernière qui s'estompe : le suivi n'a pas de fin. Le cœur violet marque ce que le client valide, sur le filet où commence l'étape suivante. Le détail est dessous, en tiers, à hauteur constante ; des boutons radio, sans JavaScript. Pas de semaines : le calendrier est dans le devis. Au téléphone, une liste le long d'un filet, tous les détails ouverts.
- **« Sites web »** : le déroulé est sur sombre. Sur l'autre page, il est sur clair.
- **« Produits et applications »** : l'étude de cas est sur sombre. Cinq étapes, des images d'ordinateur (16/10) et de téléphone (9/19,5) à la même hauteur ; les carrés y sont à 14 % de `--fg`, `fill-faint` se perdant dans le noir. Quatre cartes, à choisir dans le menu de réglages : le **tissu** du hero, tendu derrière les quatre, chacune dans ses couleurs, en bleu et violet ou en tons sourds, avec ses plis, ses côtes et le creux sous la souris (sans WebGL, un dégradé) ; des aplats `fill-faint` ; des marches grises qui s'estompent. Sur le tissu, l'en-tête est blanc, et la lumière de chaque carte reste à l'écart du logo et du menu (4,5:1 au moins, mesuré) ; au téléphone, où elle n'a pas la place, il n'y a que les plis. Leurs pictos sont faits de petits carrés, comme les puces. Puis six points en trois colonnes entre filets, et le cadre de « Qui fait le travail », ses engagements arrêtés.
- **Bouton** : « Parlons de votre application » sur la seconde page, tiroir compris.

### Menu de réglages

En bas à droite, en production aussi, le temps de faire les choix : quatre onglets, **DA**, **Hero**, **Métiers**, **À propos**. Chaque choix est un attribut de `<html>` gardé dans un cookie ; la DA, le bouton et le hero sont lus avant la première peinture par le script de `<head>` de `app/layout.tsx`. À retirer une fois les choix faits.

## Mise en page

- **Conteneur** jusqu'à `1800px`, marge de page `32px` (`16px` sur téléphone).
- **Grille** de douze colonnes, gouttière `16px`. Presque toutes les sections suivent les tiers d'Altum : le premier tiers pour un libellé, un numéro ou rien, les deux autres pour le contenu.
- **Points de rupture** : `1399px` (le violet du bloc de fin s'assombrit), `1199px` (« Avant » s'élargit), `991px` (une colonne pour le hero et les cadres des blocs, qui ne remplissent plus l'écran), `767px` (téléphone).
- **Sur téléphone**, tout passe sur une colonne, le libellé au-dessus de son titre, chaque dessin sous son texte.

## Règles

1. Une seule couleur : le violet du cœur, dans le logo, les tissus, les dégradés et les fonds. Jamais pour du texte courant ni pour des filets.
2. Sur l'accueil, une seule étendue sombre, entre ses deux horizons ; sur une page de métier, basculer toute la page à la fois. Jamais bloc par bloc.
3. Des titres en `400`, jamais gras ; seuls les boutons et le lien des blocs sont en `700`, les boutons tissu en `500`.
4. Tout le texte courant en `body` : la hiérarchie se fait par les tons atténués, pas par des tailles intermédiaires.
5. Des gris en alpha de `--fg`, pour suivre le mode et les fonds colorés.
6. Le premier tiers d'une section pour un libellé, un numéro ou rien.
7. `radius.default` pour les cartes et images, `radius.pill` pour les boutons ; angles droits pour les bandes et les blocs.
8. Texte blanc à 4,5:1 au moins sur les dégradés et les tissus : mesurer au point le plus clair, ne pas estimer.
9. Le cœur toujours en deux tons, pan et pli ; en blanc sur les fonds colorés, le pli plein sur un pan à 60 %.
10. Centrer le cœur optiquement dans un cercle, sur son cercle englobant.
11. Les capitales seulement pour `label`.
12. Tout effet a son repli : sans WebGL, sans JavaScript et en mouvement réduit, la page reste lisible et complète.

## Origine et mesures

- **Altum** (altum-template.webflow.io, gabarit Webflow de BYQ) a donné les jetons (`design/tokens.json`), les tailles, les espacements, la grille en tiers, le basculement de mode, les blocs qui basculent au défilement et le défilant. Ses photos, ses textes et son logo n'ont pas été repris. La première version de ce fichier décrivait Altum seul : elle est dans l'historique git (`f20e739`).
- **Mesuré à la main sur Altum**, à 390 px : les tailles mobiles ci-dessus ; l'interlettrage des libellés (`0.0625em`, pas `0.0833em`) ; la hauteur des boutons (67 px, 48 px, 36 px sur téléphone).
- **Contrastes mesurés** sur le site, au point le plus clair sous le texte : bouton tissu 5,6:1, titre du bloc de fin 7,1:1, eyebrow du hero 04 3,7:1 à 1 440 px (2,5:1 là où le tissu est le plus sombre, à 1 024 px).

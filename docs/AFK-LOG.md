# Journal des sessions AFK

## 2026-12-19 : le menu en capsule

- Branche : `afk/2026-12-19-menu-capsule`, partie de `main`
- Début : 18:07
- Périmètre : les trois points de `docs/TODO.md`, d'après `docs/AFK-MENU.md`

### Point 1, la capsule : fait

- Fichiers : `app/menu-toggle.tsx`, `app/page.tsx`, `app/globals.css`, `app/content.ts`.
- L'en-tête a maintenant trois calques dans un même `<header>` : lettres inversées, cœur, menu.
- La pastille a une largeur écrite en dur, 2,875rem (« Fermer », 46 px) plus ses deux marges de 24 px : le `clip-path` du panneau doit connaître la largeur de la capsule. Les deux mots restent empilés dans la même case.
- Pas d'`autofocus` sur la pastille du panneau : essayé, retiré. Safari affichait alors le contour de focus après un simple clic. Le focus reste sur la capsule, et le contour se voit sur la pastille du panneau.
- Vérifié à cinq tailles, dans Chromium et WebKit : place, alignement, écart au logo, marges de la pastille. Logo sans un pixel de différence sur violet, blanc et noir (Chromium).

### Point 2, l'ouverture et la fermeture : fait

- Fichiers : `app/menu-toggle.tsx`, `app/globals.css`.
- Deux nombres enregistrés avec `@property`, `--open-x` et `--open-y`, pilotent tout : le `clip-path`, la pastille, le libellé et le contenu. Rien ne peut donc se désynchroniser.
- Ajout par rapport au brief : le contenu suit le bord gauche du panneau. Sans cela, les textes étaient rognés par la gauche à la fermeture, alors que la vidéo les garde accrochés à ce bord.
- Mouvement réduit : seule l'opacité du panneau change, dans les deux sens.
- WebKit ne tient pas compte de `allow-discrete` sur `display` pour un popover : le menu s'ouvre avec toute l'animation, mais se ferme d'un coup. C'est le repli prévu par le brief.

### Point 3, le survol des liens et les contrôles : fait

- Fichier : `app/globals.css`.
- Corrigé pendant les contrôles : sur téléphone couché, le contour de focus du bouton était rogné en bas au clavier (`scroll-padding-block`).
- « À propos » s'estompe avec les autres quand un vrai lien est survolé. Sans cela, le lien inactif devenait le plus clair de la liste.

### Durées et courbes retenues

| Mouvement | Durée | Courbe |
|---|---|---|
| Ouverture, largeur | 500 ms (`--duration-fast`) | `--easing-base` |
| Ouverture, hauteur | 560 ms | `cubic-bezier(0.3, 0.1, 0.05, 1)`, un peu en retard sur la largeur |
| Libellé, pastille | avec la largeur | avec la largeur |
| Lignes | 500 ms, à partir de 250 ms, 50 ms d'écart | `--easing-base` |
| Filet et bouton | 500 ms, à partir de 350 ms | `--easing-base` |
| Fermeture, largeur | 450 ms | `--easing-in` |
| Fermeture, hauteur | 450 ms | `cubic-bezier(0.65, 0, 0.2, 1)`, départ lent lu sur la vidéo |
| Effacement du contenu, estompage, gris de la pastille | 300 ms (`--duration-base`) | `--easing-in` |
| Élargissement au survol | 500 ms | `--easing-base` |

### Vérifications, sur la version finale

Aux cinq tailles du brief, dans Chromium 159 et WebKit 27.2 sauf mention contraire. `tsc` et `pnpm build` passent, `/` reste statique.

- Capsule centrée, alignée sur le logo, à 73 px de lui au plus serré (320 px).
- Bord haut du panneau immobile, et pastille à 8 px (6 sur téléphone) des bords à 1 px près, mesurés sur les pixels peints : 56 images par taille dans Chromium, WebKit filmé au ralenti à l'ouverture, à 800 et 390 px.
- Raccords entre capsule et panneau, à la souris et au clavier (Chromium) : seul le lissage du contour varie, rien de visible.
- Clics rapides, ouvertures et fermetures interrompues, Échap en cours de route : aucun à-coup dans Chromium, état final juste partout. Aucun éclair blanc sous le pointeur.
- Survol : textes immobiles, aucun trait. Clavier : ordre, retour du focus, contours entiers.
- Échap, clic à côté, les quatre liens et le bouton ferment. Les ancres arrivent aux mêmes hauteurs qu'avant.
- Sans JavaScript, mouvement réduit, écran tactile : bons.
- Logo identique au pixel près sur violet, blanc et noir (Chromium, à 88 px de haut).
- Aucune erreur en console, aucun avertissement d'hydratation (serveur de dev), aucun défilement horizontal.

Non testé : Firefox, et un vrai Safari ou un vrai téléphone.

Planches, dans `captures/` (hors git) : `menu-open.png` et `menu-close.png` à 1440 px, `menu-open-390.png` et `menu-close-390.png` à 390 px. Ouverture à 20 images par seconde, fermeture à 30, comme les références.

### À valider

Réglages faits à l'œil :

- **Élargissement au survol** : 4 px de chaque côté. La vidéo montre quelques pixels à peine.
- **Gris de la pastille survolée** : 64 % de blanc (`--tone-subtle`), proche de la vidéo. Les autres boutons du site ne descendent qu'à 88 %.
- **Largeur du panneau** : 420 px, celle du brief.
- **Taille des liens** : `--fontSize-h4`, soit 32 px, et 24 px sur téléphone.
- **Avance de la largeur** : environ 60 ms, portée par la courbe de la hauteur.
- **Place sur téléphone** : à droite, à 8 px du bord.

Choix que le brief ne tranchait pas :

- **Style du libellé** : « Menu » en gras, 14 px, minuscules, comme les petits boutons du site. Écarté : les capitales de l'ancien déclencheur.
- **Contenu à la fermeture** : il suit le bord gauche du panneau, comme dans la vidéo. Écarté : le laisser fixe, les textes étaient rognés. Sur téléphone, il glisse donc nettement vers la droite en s'effaçant.
- **Fermeture dans Safari** : réglée après la session, voir plus bas.

### Fin de session

- Fin : 18:32. Trois points faits, aucun bloqué.
- Suite possible : regarder le menu sur un vrai iPhone, trancher la fermeture dans Safari, puis fusionner la branche dans `main`.

## 2026-12-19, suite : la sortie animée partout

- Demande : le menu se fermait d'un coup, par « Fermer » comme par un clic à côté. C'était le cas dans Safari seulement.
- Le panneau fermé est maintenant caché par `visibility`, et non plus par `display: none` : Safari attend la fin du repli. Cela remplace la consigne du brief (`display` et `overlay` en `allow-discrete`, `@starting-style`).
- Corrigé au passage : refermer dans les 60 premières millisecondes faisait apparaître le panneau entier dans Chrome. Le retard de la hauteur est passé dans sa courbe, sans attente.
- Mesuré dans Chromium et WebKit : repli de 450 ms par la pastille, le clic à côté, Échap et un lien. Vingt-quatre interruptions sans à-coup.
- Planches ajoutées : `captures/menu-close-webkit.png` et `captures/menu-close-webkit-390.png`, au ralenti.

## 2026-12-19, suite : cinq ajustements

- La capsule ne s'élargit plus au survol. La pastille devient toujours grise.
- Un seul geste pour les textes : le mot sort par le haut, l'autre arrive par le bas. Il sert à « Menu » / « Fermer » (sens inversé par rapport au brief), au survol du bouton et au survol des liens. 500 ms, `--easing-base`.
- LinkedIn et Instagram en petit, sous le filet. **Adresses à fournir** : ajouter `href` dans `SOCIAL` (`app/content.ts`). D'ici là, ils sont atténués et inertes, comme « À propos ».
- Le bouton du menu apparaît en simple fondu : 300 ms, après 350 ms.
- Planche ajoutée : `captures/menu-roll.png` (survol, clic, liens).

## 2026-12-19, suite : survols simplifiés

- Retiré : le texte qui roule au survol, sur le bouton comme sur les liens, et sa planche `captures/menu-roll.png`.
- Au survol, il reste l'estompage des autres liens et le gris de la pastille. Le passage « Menu » / « Fermer », vers le haut, ne se joue plus qu'au clic.

## 2026-12-19, suite : le logo dans la barre, l'icône du menu

- Le logo quitte le coin en haut à gauche et entre dans la barre noire, à gauche. Il mène toujours en haut de page, et ferme le menu s'il est ouvert. Cela remplace la décision du brief (« pas de deuxième cœur dans la capsule »).
- Barre de 400 px à partir de 768 px, toute la largeur moins 8 px de chaque côté en dessous. Le panneau ouvert reste à 420 px : il ne s'élargit donc plus que de 10 px par côté.
- Deux barres à gauche de « Menu », qui se croisent à l'ouverture. Elles suivent `--open-x`, comme le libellé.
- Retiré, devenu inutile : l'inversion du logo selon le fond (`mix-blend-mode`), ses deux calques, et la classe `header-plain` de `app/mode-shift.tsx`.

## 2026-12-19, suite : icône affinée, panneau élargi

- Barres de l'icône : 20 px de large et 1,5 px d'épaisseur, au lieu de 16 et 2.
- Panneau ouvert : 520 px au lieu de 420, soit 60 px de plus que la barre de chaque côté (`--panel-width` dans `app/globals.css`). Rien ne change sous 768 px, où la barre a déjà la largeur du panneau.

## 2026-12-20 : le hero clair, cal.com et le nouvel en-tête

- Branche : `afk/2026-12-20-hero-clair`, partie de `main`
- Début : 10:19
- Périmètre : les cinq points de `docs/TODO.md`, d'après `docs/AFK-HERO-LIGHT.md`
- Fin : 11:07. Cinq points faits, aucun bloqué. Rien n'est poussé.

> **Avant de pousser sur `main`** : remplacer `celavi/15min` par l'événement d'une heure (`CAL_LINK`, dans `app/content.ts`). Un push met le site en ligne, et de vrais visiteurs réserveraient 15 minutes.

### Point 1, cal.com et le bouton avec photo : fait

- Fichiers : `app/booking-drawer.tsx`, `app/booking-button.tsx`, `app/qualification-form.tsx`, `app/content.ts`, `app/layout.tsx`, `app/page.tsx`, `app/menu-toggle.tsx`, `app/globals.css`, `public/gael.jpg`, `package.json`.
- Le bouton partagé remplace `CtaButton` et le bouton du menu. Le tiroir ferme lui-même le menu avant de s'ouvrir, et rend le focus au bouton Menu.
- La croix est là à toutes les tailles. Le site principal ne l'a qu'à partir de 768 px et laisse la poignée seule sur téléphone.
- Safari ne donne pas le focus à ce qu'on clique : les boutons le prennent eux-mêmes, pour que le tiroir sache à qui le rendre.
- cal.com part après l'événement `load`, puis au premier moment de repos. Sur le site principal, il peut partir avant.
- **Non vérifié : le vrai calendrier dans Safari.** La page de cal.com fige le WebKit de Playwright, même ouverte seule, sans notre code. Dans WebKit, les contrôles du tiroir se font donc avec un calendrier factice.
- À l'ouverture du tiroir, Chrome écrit en console « Permissions policy violation: unload is not allowed ». Cela vient de Silk 0.10.1, sans effet visible.

### Point 2, l'en-tête : fait

- Fichiers : `app/menu-toggle.tsx`, `app/page.tsx`, `app/mode-shift.tsx`, `app/globals.css`, `app/content.ts`.
- Le logo, la barre et le bouton sont trois éléments fixes, sans calque commun. Le logo reprend ses deux dessins superposés : les lettres s'inversent selon le fond, le cœur garde ses violets.
- Écarts mesurés à huit tailles, dans les deux moteurs : 46 px au moins entre le logo et la barre (820 px), 46 px entre la barre et le bouton (992 px).
- Le bouton en haut à droite fait 218 × 64 px, la hauteur de la barre, pour 209 px prévus. Il suit les couleurs de la page, avec un contour d'un pixel de la couleur du fond.
- Menu ouvert, « Décrire mon projet » est caché dans la barre recouverte : il n'est ni lu ni atteint deux fois.
- Sur les fiches blanches qui basculent et s'assombrissent, les lettres du logo tombent à environ 3:1 à la toute fin du mouvement. C'était déjà le cas avec l'ancien logo en haut à gauche.

### Point 3, le hero allégé : fait

- Fichiers : `app/page.tsx`, `app/content.ts`, `app/globals.css`.
- Les cartes sont retirées partout, avec le palier à 1199 px qui ne servait qu'à elles. Le hero passe à deux colonnes simples, puis à une seule sous 992 px.
- Le hero tient dans l'écran, sauf à 320 × 640 (723 px) et à 844 × 390 (491 px), où l'on défile un peu.

### Point 4, la barre et le panneau clairs : fait

- Fichiers : `app/menu-toggle.tsx`, `app/globals.css`.
- Écart avec le brief : l'ombre vient bien d'un élément non découpé, mais par `box-shadow` sur une boîte qui suit l'ouverture, pas par `filter: drop-shadow`. Les jetons d'ombre ne s'écrivent pas dans `drop-shadow`, et la barre et le panneau devaient avoir exactement la même ombre pour se relayer.
- La barre perd son ombre tant que le panneau est là, sinon les deux s'additionneraient. Mesuré sur fond blanc, au moment du relais : 10/255 d'écart au plus, uniquement sur les bords.
- Le panneau ne capte pas les clics autour de sa partie visible.
- Vu dans WebKit, et déjà présent avant cette session : en rouvrant le menu à mi-fermeture, une ligne de texte saute parfois (essai ciblé : 1 fois sur 28 sur l'ancienne version, 0 sur 28 sur la nouvelle ; script complet : 2 passages sur 6). Laissé tel quel.

### Point 5, le hero clair : fait

- Fichiers : `app/globals.css`, `app/page.tsx`, `app/layout.tsx`, `app/mode-shift.tsx`, `README.md`.
- Le pli de lumière est le même dégradé, sur blanc : un lilas (`#cdc3ff`) qui monte doucement jusqu'à une arête plus soutenue (`#9b86ff`), dans le vide entre la barre et le bouton. Sur téléphone, il se décale à droite pour dégager le cœur du logo.
- Le fondu est calé sur la hauteur des textes, qui sont ancrés en bas. Tout est blanc avant le titre, sauf à 320 × 640, où le texte remplit l'écran.
- Les lettres du logo sont noires sur le hero, blanches sur la section de fin, inversées ailleurs. Sans JavaScript, elles s'inversent partout.

### Vérifications, sur la version finale

758 contrôles verts sur ce passage, dans Chromium et WebKit, aux huit tailles du brief sauf mention contraire. `tsc` et `pnpm build` passent, `/` reste statique.

- **Contraste le moins favorable du hero** : titre 12,5:1 (320 px), 19,5:1 au moins ailleurs. Métiers et description 21:1. Logo 11,2:1.
- **Raccord** : le bas du hero est blanc pur, sans un pixel d'écart avec la section suivante.
- **Section de fin et pied de page** : identiques au pixel, hors boutons et en-tête.
- **Ancres** : les titres arrivent à la même hauteur qu'avant.
- **Menu** : bord haut immobile, marges constantes sur les images figées, fermeture animée en 480 ms au plus dans les deux moteurs.
- **Tiroir** (cinq tailles) : tous les boutons, les trois façons de fermer, le retour du focus, le formulaire rempli jusqu'au bout. Aucune réservation n'a été confirmée.
- **Mouvement réduit** : de simples fondus pour le menu. Le tiroir apparaît directement en place.
- **Sans JavaScript** : le menu s'ouvre, les boutons mènent au formulaire.
- **Console** : propre, hydratation comprise, hors message de Silk (point 1).

| Premier chargement (compressé) | Avant | Après |
|---|---|---|
| JavaScript | 148 Ko | 188 Ko |
| CSS | 7,8 Ko | 11,9 Ko |
| Photo | 0 | 6 Ko |
| cal.com, après l'événement `load` | 0 | 1,9 Mo |

Non testé : Firefox, un vrai Safari, un vrai téléphone. Une fois, pendant un essai très chargé, le tiroir est resté bloqué ouvert (Chromium, 1440 px). Jamais revu en 56 reprises de la même séquence ni dans les passages complets suivants.

Captures, dans `captures/hero-clair/` (hors git) :

- hero : `hero-avant-1440.png`, `hero-apres-1440.png`, `hero-avant-390.png`, `hero-apres-390.png` ;
- menu : `menu-ouvert-*.png`, et les planches `menu-open*.png` et `menu-close*.png` ;
- en-tête sur les six fonds : `en-tete-fonds-*.png` ; tiroir : `tiroir-*.png`.

Les scripts de contrôle sont dans `captures/outils-hero-clair/` (hors git).

### À valider

- **Fond du hero** : le violet pâle et la place du pli. Essayés et écartés : un violet plus soutenu (il noyait le cœur du logo sur téléphone) et un pli centré (caché par la barre).
- **Blanc et ombre de la barre** : contour à 8 % de noir et les quatre ombres des jetons, très douces.
- **« Décrire mon projet »** : les mots, et le style discret en gris clair, 14 px gras.
- **Place de l'action sur téléphone** : à gauche de « Fermer », visible seulement menu ouvert.
- **Bouton en haut à droite** : 218 × 64 px, la hauteur de la barre, texte de 14 px.
- **Croix du tiroir sur téléphone** : ajoutée en plus de la poignée. Le site principal n'a que la poignée.
- **Panneau ouvert entre 768 et 847 px** : il recouvre la fin du logo. Le brief n'acceptait ce recouvrement que pour le bouton, entre 992 et 1034 px. Écarté : réduire le panneau sur cette seule plage.
- **Préchargement de cal.com** : 1,9 Mo pour chaque visiteur, même sans clic, comme sur le site principal. L'autre choix : ne charger qu'au survol ou au clic, avec un calendrier plus lent à s'afficher.

### Suite possible

- Ouvrir le tiroir dans un vrai Safari et sur un iPhone : c'est le seul endroit où le calendrier n'a pas pu être vérifié.
- Mettre l'événement d'une heure, puis fusionner la branche dans `main`.

## 2026-12-20, suite : les cinq blocs métiers

- Branche : `afk/2026-12-20-blocs-metiers`, partie de `main`
- Début : 14:48
- Périmètre : les cinq points de `docs/TODO.md`, d'après `docs/AFK-BLOCS-METIERS.md`
- Fin : 15:10. Cinq points faits, aucun bloqué. Rien n'est poussé.

> **Avant de pousser sur `main`** : `CAL_LINK` (`app/content.ts`) vaut toujours `celavi/15min`. Le remplacer par l'événement d'une heure : un push met le site en ligne, et de vrais visiteurs réserveraient 15 minutes.

### Point 1, la structure : fait

- Fichiers : `app/page.tsx`, `app/content.ts`, `app/globals.css`.
- « Sites web » et les autres métiers s'affichent sous le titre sauf quand les deux mots sont les mêmes : c'est ce qui laisse « I ♥ Growth » seul, sans réglage à part.
- Le numéro fait 8rem, le double du titre, et 5rem sur téléphone. Quand la ligne est trop étroite pour les deux (320 px), il passe au-dessus du titre, sauf pour « I ♥ AI », plus court.

### Point 2, les dégradés : fait

- Fichiers : `app/globals.css`, `app/page.tsx`, `app/mode-shift.tsx`.
- Les valeurs du brief sont gardées telles quelles. Seul changement : le bas de Growth est mélangé en `oklch`, du bleu à l'orange par le violet et le rose. En sRGB, il passait par un gris-brun terne.
- La coupure entre la zone de texte et la partie vive suit la mise en page, sans hauteur écrite en dur : le texte a son dégradé, le visuel le sien, et ils se rejoignent sur la même couleur. Le texte ne peut donc jamais déborder sur la partie vive.
- Le logo de l'en-tête est tout blanc sur toute la suite des blocs, y compris entre deux blocs (classe `header-metiers`).

### Point 3, les maquettes : fait

- Fichiers : `app/examples.tsx` (nouveau), `app/content.ts`, `app/page.tsx`, `app/globals.css`.
- Une même carte pour les cinq : verre blanc à 72 %, étiquette « Exemple », tuiles blanches, traits gris à la place des textes. Les accents (bouton, coches, icônes, barre) prennent la couleur du bloc.
- Les textes des quatre cartes du hero sont repris de l'historique au caractère près. Growth n'a pas de titre de carte : les trois mots du brief sont les titres de ses trois tuiles.
- La barre de l'espace client est remplie à 64 %, comme avant, sans chiffre affiché.

### Point 4, votre équipe : fait

- Fichiers : `app/page.tsx`, `app/globals.css`, `app/mode-shift.tsx`.
- Trois colonnes, comme avant, sur le vert. La partie vive est un pied vide de 160 px sous les textes.
- Écart avec le brief : **le logo passe au noir, cœur compris, sur les parties vives** (pied jaune de l'équipe, cartes claires). En blanc, il tombait à 1,4:1 sur le jaune. Il reste tout blanc sur les zones de texte.
- Les 200 px de noir avant l'équipe sont gardés. Le logo y reste blanc.

### Point 5, les vérifications : fait

- Fichiers : `app/mode-shift.tsx`, `app/page.tsx`, `app/globals.css`, `README.md`.

Corrigé pendant les contrôles :

- **Bloc fantôme.** Un bloc déjà recouvert réapparaissait derrière le suivant quand celui-ci reculait. `main` a le même défaut, peu visible en gris clair. Un bloc entièrement recouvert s'efface maintenant (`opacity: 0` au dernier instant). Le mouvement lui-même n'a pas changé.
- **Ancres des blocs.** Elles étaient sur des éléments animés : en arrivant du bas de la page, on tombait jusqu'à 470 px trop bas sur téléphone. Elles sont maintenant sur un conteneur immobile. `main` se décalait aussi.
- **Logo noir ou blanc.** Le script ne regarde que les 12 % de gauche de l'écran, là où est le logo : une carte au milieu d'un grand écran ne le fait plus changer. Le bas violet d'Apps garde le logo blanc.

Dégradés retenus, avec le contraste le moins favorable mesuré au pixel, sur les huit tailles et les deux moteurs :

| Bloc | Haut | Fin du texte | Bas | Petits textes | Titre et numéro | Textes de la carte |
|---|---|---|---|---|---|---|
| Design | `#9a0101` | `#c23802` | `#fd7b03` | 6,1:1 | 7,1:1 | 5,3:1 |
| Ranking | `#3a54ff` | `#8a4a8f` | `#fd7b03` | 5,8:1 | 5,5:1 | 5,7:1 |
| Growth | `#1273a6` | `#2b6a94` | `#fd7b03`, mélangé en `oklch` | 5,4:1 | 5,2:1 | 5,8:1 |
| AI | `#c94100` | `#cf4300` | `#ffb02e` | 4,7:1 | 4,8:1 | 5,8:1 |
| Apps | `#0a6be0` | `#5b4be8` | `#b26bff` | 5,3:1 | 5,1:1 | 5,7:1 |
| Équipe | `#04694a` | `#1f7d4a` | `#e6d92a` | 5,2:1 | 5,5:1 | 13,7:1 |

Contrôles, sur la version de production, dans Chromium et WebKit, aux huit tailles du brief. `tsc` et `pnpm build` passent, `/` reste statique.

- **Mise en page** : titre toujours sous l'en-tête, aucun texte coupé, aucun défilement horizontal. Les blocs remplissent l'écran à partir de 992 px.
- **Défilement** : aucun saut sur tout le trajet, relevé tous les 48 px. 60 images par seconde tenues, comme sur `main`, dans Chromium (1440 px, et 390 px avec le processeur bridé par quatre) et dans WebKit (1440 px).
- **Mouvement réduit** : les blocs se suivent simplement. Le cas d'un navigateur sans `animation-timeline` donne la même page, mais n'a pas été essayé à part.
- **Sections non touchées** : hero, titre des métiers, refonte, équipe, méthode, formulaire, carnet, FAQ, fin et pied de page identiques au pixel à `main`, chacun isolé.
- **Ancres** : celles du menu arrivent aux mêmes hauteurs qu'avant, celles des six blocs pile en haut, dans les deux sens.
- **Lecteur d'écran** (arbre d'accessibilité de Chromium) : « I love Design Sites web » dans un même titre, sans numéro ni carte.
- **Console** : propre, hydratation comprise.

Réserves :

- **Logo.** Dans la séquence des blocs, il reste moins de la moitié lisible sur de courts passages, quand une carte arrive ou repart dessous : 1 relevé sur plus de 100 à 390 et 820 px, 2 à 5 sur 108 sur téléphone couché (844 × 390), aucun aux cinq autres tailles. Cause : le changement se fait à 5 % de la hauteur d'écran, comme ailleurs sur le site, et non au centre exact du logo.
- **Textes sous le logo.** Un texte blanc qui défile sous le logo blanc s'y confond un instant, surtout sur téléphone. L'inversion l'évitait.
- À 320 px, le bout du logo passe sur la pilule « Voir le détail ».
- Sans JavaScript, le logo s'inverse sur les blocs, comme sur la section de fin.
- Un contrôle sans JavaScript (menu, WebKit, 390 px) a échoué une fois, puis réussi trois fois de suite, comme sur `main`.
- Non testé : Firefox, un vrai Safari, un vrai téléphone.

Captures, dans `captures/blocs-metiers/` (hors git) :

- les six blocs : `bloc-1440-*.png` et `bloc-390-*.png`, et côte à côte `planche-1440.png` et `planche-390.png` ;
- le défilement : `defilement-1440.png`, `defilement-390.png`, et une bascule en détail, `defilement-bascule-1440.png`.

Les scripts de contrôle sont dans `captures/outils-blocs-metiers/` (hors git).

### À valider

- **Les six dégradés** : les valeurs du brief. Seul Growth change, par le mélange en `oklch`. Écartés : le même en sRGB (gris-brun), et un passage par le vert.
- **La carte de Growth** : trois tuiles avec une icône, sans titre de carte. Écarté : répéter « Growth » en titre.
- **Le visuel de l'équipe** : trois pastilles de verre clair en quinconce, sans étiquette « Exemple », et un pied jaune vide de 160 px.
- **La taille des numéros** : 8rem, et 5rem sur téléphone.
- **« Voir le détail » sans lien** : la pilule a l'air cliquable et ne mène nulle part, six fois sur la page.
- **Le logo noir sur les parties claires** : le brief le voulait tout blanc sur les blocs. Écarté : le laisser blanc, illisible sur le jaune et sur les cartes.
- **Les 200 px de noir avant l'équipe** : gardés. Écarté : coller l'équipe au bloc Apps.

### Suite possible

- Regarder la page sur un vrai iPhone et dans un vrai Safari.
- Mettre l'événement d'une heure dans `CAL_LINK`, puis fusionner la branche dans `main`.
- Créer les pages de détail et brancher les six pilules.

## 2026-12-20, suite : blocs métiers, retours

Remplace, dans la section précédente, le tableau des dégradés, la mise en page et les points « À valider » sur le même sujet.

- **Dégradés** : un seul par bloc, sur toute sa hauteur, entre deux teintes voisines. Un point milieu placé sous la moitié garde le texte blanc lisible, sans cassure visible. Plus d'orange sous Ranking et Growth, plus de jaune sous l'équipe.

| Bloc | Haut | Milieu à | Bas | Petits textes, au pire |
|---|---|---|---|---|
| Design | `#9a0101` | 57 % | `#fd7b03` | 5,3:1 |
| Ranking | `#5a16a8` | 53 % | `#ff5f9e` | 5,4:1 |
| Growth | `#084a7d` | 66 % | `#27d3d0` | 5,0:1 |
| AI | `#b83200` | 77 % | `#ffa51f` | 4,7:1 |
| Apps | `#0a5be0` | 58 % | `#b26bff` | 4,8:1 |
| Équipe | `#046048` | 78 % | `#b4dc32` | 4,9:1 |

- **Figma** : la limite d'appels bloque toujours. Seuls 160:2213 et 160:2214 ont été vus, dans `captures/ref-degrades/`. Les couleurs de Ranking et de Growth sont donc un choix dans le même esprit, sans avoir vu 160:2212 ni 160:2215.
- **Mise en page** : celle des fiches d'Altum. Numéro à gauche (5rem), titre au tiers, « Voir le détail » en haut à droite, « Avant » et « Avec nous » dans la colonne de gauche, carte entière sur deux tiers. Le cadre en filets est retiré. Textes et maquettes inchangés.
- **Petits écrans** : carte sur toute la largeur sous 992 px. Sous 768 px, numéro et bouton sur une ligne, titre dessous.
- **Votre équipe** : au moins `100svh` partout. Sur téléphone, les pastilles passent sous les textes.
- **Logo** : sa couleur change maintenant à sa hauteur réelle, et non à 5 % de l'écran. Il reste un seul relevé de transition peu lisible (390 px, mouvement réduit), contre vingt avant.
- **Contrôles** : 846 verts dans Chromium et WebKit aux huit tailles, sections non touchées identiques au pixel à `main`, 60 images par seconde tenues.
- Captures : `captures/blocs-metiers-2/` (hors git).

## 2026-12-20, suite : cadre, bouton et bloc de l'équipe

- **Blocs 01 à 05** : le cadre en filets revient, dans la colonne de droite. « Avant » et « Avec nous » portent une puce carrée, en minuscules, comme sur la capture fournie. « Voir le détail » est de nouveau centré sous le cadre, au bout du filet du milieu.
- **« À part : votre équipe »** : de nouveau sur le noir de la page, sans dégradé. Même grille que les blocs : « À part : » à la place du numéro, « votre équipe » à la place du titre, « Renforcer votre équipe tech » dessous, le même cadre, puis les trois pastilles en grand à la place de la carte. Textes inchangés, toujours au moins `100svh`.
- Pastilles essayées et écartées : blanches (trop lourdes) et en simple contour (trop effacées).
- Le logo retrouve son cœur violet dès la fin des cinq blocs.
- **Contrôles** : textes à 4,76:1 au moins, sections non touchées identiques au pixel à `main`, 60 images par seconde tenues. Deux relevés de mouvement dépassaient de peu le seuil du script à 844 × 390 (60,6 px pour 60) : refaits avec un pas quatre fois plus fin, ils sont quatre fois plus petits, donc sans saut.
- **Logo** : cinq relevés de transition peu lisibles sur environ 3 400, à 320 et 390 px.
- Captures : `captures/blocs-metiers-3/` (hors git).

## 2026-12-20, suite : cœur, « i » et majuscules

- **Cœur des titres** : toujours blanc, le pli du bas plein et le reste à 72 % d'opacité, dans le même sens que les deux violets du logo (d'abord essayé à l'envers, à 56 %). Le logo de l'en-tête n'a pas changé : sur les blocs, son cœur reste d'un seul blanc.
- **« i ♥ Design »** : « i » minuscule dans les cinq blocs, à l'essai.
- **« À part »** : une étiquette grise en capitales, sans deux-points, comme « Refonte de site ». Le titre devient « Votre équipe ».
- **Sous-titre de Growth** : « Acquisition de clients », un texte nouveau, **à valider**. Le hero et le pied de page gardent « Growth ».
- **Majuscules** aux douze phrases « Avant » et « Avec nous ».
- Contrôles rejoués : textes, mise en page, ancres et console, dans Chromium et WebKit aux huit tailles (336 verts, 4,76:1 au moins). Le défilement, l'en-tête et les autres sections n'ont pas été revérifiés : rien de ce qui a changé ne les touche.
- Captures : `captures/blocs-metiers-4/` (hors git).

## 2026-12-20, suite : Refonte de site en blanc

- La page redevient blanche après « Votre équipe », sur « Refonte de site », puis noire sur « Qui fait le travail », et blanche de nouveau à partir de « Méthode ». La partie noire est simplement coupée en deux : c'est la même bascule qu'ailleurs, au milieu de l'écran.
- Les écarts entre sections restent ceux du site (320 px, 148 px sur téléphone), et l'ancre « Refonte de site » du menu arrive à la bonne hauteur.
- Contrôles : couleur de chaque section, ancres, en-tête et console, dans Chromium et WebKit aux huit tailles.

## 2026-12-20, suite : menu dans le coin et hero réordonné (sur `main`)

- **En-tête** : il ne reste que le logo et « ≡ Menu », sans cartouche ni fond, aligné sur la marge de droite. « Décrire mon projet » et le bouton de réservation en sont retirés.
- **Ouverture** : le panneau part du bouton et se déplie vers la gauche et vers le bas, puis se replie dans le coin. Sa forme fermée apparaît et disparaît en 100 ms, puisqu'il n'y a plus de cartouche dessous. Même geste à toutes les tailles.
- **Icône devant le mot**, ouvert comme fermé. « Menu » est plus court que « Fermer » de 9 px : l'icône se décale d'autant pour rester collée au mot.
- **Couleur du bouton** : elle suit le fond comme le logo, mais chacun pour soi : le script regarde ce qui passe sous le milieu de l'un et de l'autre.
- **Hero** : la liste des métiers au-dessus du titre, le bouton de réservation sous le texte à toutes les tailles, 80 px de marge en bas au lieu de 32.
- **Contrôles**, dans Chromium et WebKit aux huit tailles : en-tête, menu (souris, clavier, tactile, sans JavaScript, mouvement réduit), tiroir et retour du focus, contrastes du hero, ancres. Les neuf autres sections sont identiques au pixel à la version en ligne.
- **Réserve** : sur téléphone couché (844 × 390), « Menu » se lit mal par moments pendant la bascule d'un bloc, quand son bord incliné passe dessous (4 relevés sur une centaine).
- Piège pour les tests : cliquer la croix du tiroir pendant qu'il glisse le bloque, sur la version en ligne aussi. C'est Playwright qui fait défiler l'élément ; attendre qu'il soit immobile.
- Captures : `captures/menu-coin/` (hors git).

## 2026-12-20 : un tissu violet dans le hero (essai)

- Branche : `afk/2026-12-20-hero-tissu`, partie du `main` local
- Début : 19:44
- Fin : 20:15
- Périmètre : les cinq points de `docs/TODO.md`, d'après `docs/AFK-HERO-TISSU.md`
- Résultat : cinq points faits, aucun bloqué. Rien n'est poussé, déployé ni fusionné.

**Rappel : `CAL_LINK` vaut toujours `celavi/15min`, déjà en ligne. À remplacer par l'événement d'une heure.**

### Point 1, le tissu : fait

- Fichiers : `app/hero-fabric.tsx`, `app/page.tsx`, `app/globals.css`.
- Une enveloppe blanche recouvre le faisceau, et le canvas n'en occupe que le haut, jusqu'à la liste des métiers. Le blanc sous les textes est donc celui de la page, pas un calcul, et il y a moins de pixels à dessiner. La hauteur est mesurée sur la liste elle-même, pas recopiée du tableau du brief : elle suit un changement de texte ou de taille de police.
- Les côtes sont à 45° et non 44° : leur écart tombe ainsi sur un nombre entier de pixels, à toutes les densités et à tous les zooms. C'est ce qui évite le moiré.
- Densité 3 : le canvas est dessiné à 1,5 et non à 2, pour que l'agrandissement reste entier.
- `BEAM_ONLY` lit `--fold` et `--turn` dans le CSS : la bande suit le faisceau, sans valeur recopiée.

### Point 2, le cœur : fait

- Fichier : `app/hero-fabric.tsx`.
- Le cœur est une teinture : il fonce le tissu au lieu de l'éclaircir comme dans la vidéo. Sur un fond pâle, un motif plus clair disparaissait dans les plis lumineux.
- Taille : 52 % de la hauteur du tissu, sans dépasser 40 % de la largeur ni descendre sous 184 px. Bord droit coupé de 8 %, haut toujours sous « Menu ».
- Centre vers 91 % de la largeur à 1440 px, et non 88 : à cette taille, 88 % le laissait entier.
- Quand le tissu n'est qu'une bande derrière l'en-tête (moins de 200 px de haut), pas de cœur : il n'en restait qu'un trapèze.
- Avec `BEAM_ONLY`, le cœur se cale sur l'arête du faisceau au lieu du bord de l'écran. À sa place d'origine, il n'en restait qu'un bout illisible.

### Point 3, le mouvement : fait

- Fichiers : `app/hero-fabric.tsx`, `app/globals.css`.
- Quatre ondes de longueurs et de vitesses différentes : le motif ne se répète jamais exactement. Le temps est replié à chaque image, en double précision, avant d'arriver au shader.
- Souris : un creux qui suit le curseur avec un ressort amorti. Trop loin derrière, il s'efface et se reforme sous le curseur au lieu de traverser l'écran. Première version écartée : il courait, et un bloc de 8 px changeait de 10/255 en une image.
- Le tissu passe au-dessus du voile et porte son propre fondu. Sous le voile, Chromium arrondissait le blanc à 254 sous les textes. `::before` et `::after` du hero passent donc de `z-index: -1` à `-2`, dans le même ordre : sans le tissu, rien ne change.

### Point 4, les replis et la sobriété : fait

- Fichier : `app/hero-fabric.tsx`.
- Sans JavaScript, sans WebGL ou contexte perdu : hero identique au pixel à `main`, dans Chromium et WebKit, aux huit tailles et dans les deux modes. Un contexte perdu n'est pas redemandé : le faisceau reste.
- Sans carte graphique, le navigateur refuse le contexte (`failIfMajorPerformanceCaveat`) et le faisceau reste aussi, plutôt qu'un tissu dessiné par le processeur.
- Départ après l'événement `load`, apparition en 500 ms.
- Hors de l'écran : aucun dessin en 120 images, et les plis reprennent où ils étaient. Mouvement réduit : une image fixe, y compris si le réglage change en cours de visite.

### Point 5, les vérifications : fait

- Fichiers : `app/hero-fabric.tsx`, `README.md`, `docs/TODO.md`.
- Corrigé pendant les contrôles : le bord du cœur scintillait sur quelques pixels (jusqu'à 48/255 en une image). Sa texture est maintenant lissée entre ses réductions : 9/255 au plus.

#### Valeurs retenues

| Sujet | Valeur |
|---|---|
| Côtes | À 45°, écart d'environ 4 px, calé sur un nombre entier de pixels |
| Plis | À 26° ; quatre ondes de 156, 262, 99 et 61 px |
| Vitesse | 14 à 18 px par seconde en travers des plis, soit 16 à 20 vers le bas |
| Couleurs | `#9b86ff` dans l'ombre, `#cdc3ff` au milieu, presque blanc en pleine lumière |
| Déplacement du cœur et des côtes | Environ 5 px en hauteur et 2,5 en largeur par unité de relief, moins que dans la vidéo |
| Cœur | 52 % de la hauteur du tissu, 184 px au moins, coupé de 8 % |
| Souris | Creux d'environ 130 px de rayon ; après la sortie, 10 % au bout d'une seconde, 1 % au bout de 1,75 s |
| Coin du logo | Blanchi à 95 %, sur 460 px au plus |

#### Contrôles, sur la version finale

Dans Chromium (carte graphique) et WebKit, aux huit tailles, avec `BEAM_ONLY` à `false` puis à `true`, sauf mention contraire.

- **Blanc** : 255 partout, de la liste des métiers jusqu'à 60 px dans la section suivante.
- **Contrastes**, au pire de 20 images sur 15 s, curseur compris :

| | Plancher | Toute la largeur | Faisceau seul |
|---|---|---|---|
| Lettres du logo | 7:1 | 12,9:1 | 12,9:1 |
| Menu | 7:1 | 7,25:1 (1440 px) | 8,47:1 (320 px) |
| Cœur du logo, 1440 px et plus | 3,4:1 | 3,5:1 | 3,5:1 |
| Cœur du logo, 820 px | 2,5:1 | 3,5:1 | 3,5:1 |
| Cœur du logo, 390 px | 2,4:1 | 3,47:1 | 3,47:1 |

- **Côtes** : nettes en densité 1, 2 et 3, et à 90 et 110 % de zoom, d'après les captures (toute la largeur seulement).
- **Souris** (Chromium, 1440 px, toute la largeur) : entrée rapide, traversée, sortie et défilement sans bouger la souris. Un bloc de 8 px change de 3/255 au plus d'une image à l'autre, contre 0,7 au repos.
- **Fluidité** (Chromium, Apple M2), curseur en mouvement pendant 10 s : 16,7 ms de médiane et aucune image au-dessus de 25 ms, à 1440 × 900 et 1920 × 1080 en densité 2, et à 390 × 844 en densité 3 avec le processeur bridé par quatre. Une image coûte environ 4 à 5 ms à la carte graphique sur ordinateur, 1 ms à la taille du téléphone. Le démarrage n'ajoute aucune tâche longue.
- **Replis** : sans JavaScript, sans WebGL et contexte perdu, hero identique au pixel à `main`. Hors de l'écran, aucun dessin en 120 images ; mouvement réduit, une image fixe.
- **Reste du site** : en-tête, menu et tiroir comme avant ; les neuf autres sections identiques au pixel, ancres aux mêmes hauteurs. Aucun décalage de mise en page, aucune erreur en console ni d'hydratation. En développement, un seul tissu tourne malgré le double montage de React.
- **Poids** : 3 Ko compressés (2 974 octets ; 3 257 avec `BEAM_ONLY`).
- `tsc` et `pnpm build` passent, `/` reste statique. Les builds ont tourné dans des copies du dossier, pour ne pas gêner le serveur de développement.

Deux écarts sont apparus puis ont disparu en refaisant la mesure : la photo du bouton, pas encore décodée au moment de la capture, et la section de fin, à 3/255 près, quand plusieurs navigateurs tournaient ensemble (48 captures identiques ensuite).

**Non testé** : un vrai iPhone, un vrai Safari, Firefox, un écran à 120 Hz, une carte graphique faible.

#### Captures, dans `captures/hero-tissu/` (hors git)

- Hero : `hero-1440-toute-la-largeur.png`, `hero-1440-faisceau.png`, `hero-390-toute-la-largeur.png`, `hero-390-faisceau.png`, et `hero-390-safari-*.png` pour un écran de 390 × 664.
- Mouvement, une image toutes les 0,5 s, comme `planche-video.png` : `mouvement-toute-la-largeur.png`, `mouvement-faisceau.png`.
- Souris, une image toutes les 0,2 s : `souris-toute-la-largeur.png`, `souris-faisceau.png`.
- Les scripts de contrôle sont dans `captures/outils-hero-tissu/`.

### À valider

- **Le mode** : je garderais toute la largeur (`false`). On y lit un tissu, avec de longs plis et le cœur à sa place. Le faisceau seul est plus calme et laisse Menu sur du blanc, mais les plis y sont trop courts et le cœur prend le centre de l'écran.
- **Le tissu sur téléphone** : dans Safari, les barres du navigateur laissent sans doute environ 664 px de haut sur un iPhone de 390 px. Il ne reste alors que 100 px au-dessus de la liste : une bande derrière l'en-tête, sans cœur. Pour en voir plus, il faudrait raccourcir les textes du hero ou le laisser dépasser l'écran. À regarder sur un vrai téléphone.
- **L'intensité du violet** : les ombres descendent à `#9b86ff`. C'est la limite basse pour Menu, à 7,25:1.
- **La finesse des côtes** : environ 4 px, comme dans la vidéo.
- **Le cœur** : plus foncé que le tissu, centré vers 91 % de la largeur, sous Menu. Écarté : plus clair que le tissu, invisible dans les plis lumineux.
- **La vitesse** : celle de la vidéo.
- **La force de la souris** : volontairement discrète.

### Suite possible

- Regarder le hero sur un vrai iPhone et dans un vrai Safari, puis choisir le mode.
- Si l'essai est gardé, retirer `BEAM_ONLY` et le mode écarté, puis fusionner la branche dans `main`.

## 2026-12-20, suite : le tissu dans le coin

Remplace, dans la section précédente, tout ce qui concerne `BEAM_ONLY` et le mode « faisceau seul ».

- **Place** : le tissu ne remplit plus que le coin en haut à droite, à toutes les largeurs, d'après un tracé de Vincent. Sa limite part un peu avant le milieu du bord haut et s'écarte vers la droite ; sur téléphone, elle commence plus à gauche pour ne pas effacer le cœur.
- **Réglages**, en tête de `app/hero-fabric.tsx` : `CORNER_ONLY` (à `true`) remplace `BEAM_ONLY` ; à `false`, le tissu reprend toute la largeur. `SHOW_HEART` (à `true`) affiche ou cache le cœur du logo.
- Le cœur revient contre le bord droit de l'écran dans les deux modes. Le tissu ne lit plus `--fold` ni `--turn`.
- **Corrigé en pleine largeur** : au-delà de 1 864 px, le logo s'écarte du bord et sortait de la zone éclaircie pour lui. À 2 560 px, son cœur tombait à 1,36:1. Cette zone suit maintenant la marge de la page. Les contrôles précédents s'arrêtaient à 1 920 px.
- **Contrôles**, dans Chromium et WebKit, aux huit tailles plus 2 560 × 1 360, avec les deux réglages à `true` puis à `false` : blanc pur sous les textes, Menu à 7,25:1 au moins, cœur du logo à 3,66:1 dans le mode coin et au-dessus du plancher en pleine largeur, replis identiques au pixel à `main`.
- **Fluidité** : 16,7 ms de médiane à 2 560 × 1 360 en densité 2, environ 8 ms de carte graphique par image. Poids : environ 3,1 Ko compressés.
- L'en-tête, le menu et le tiroir n'ont pas été repassés au script : rien de ce qui a changé ne les touche.
- Captures : `captures/hero-tissu/hero-*-coin*.png` (hors git).

## 2026-12-20, suite : coin plus large, faisceau retiré du hero

- **Coin** : jusqu'à 1 440 px de large, le tissu arrive presque à la moitié de l'écran. Au-delà, il se resserre peu à peu, jusqu'au tracé de Vincent à 2 560 px.
- **Faisceau** : retiré du hero, il se voyait au chargement avant le tissu. Le hero est maintenant blanc, puis le tissu apparaît. Sans JavaScript, sans WebGL ou contexte perdu, il reste blanc : cela remplace le repli sur le faisceau décrit plus haut. La section de fin garde son faisceau.
- **Contrôles**, dans Chromium et WebKit, aux huit tailles plus 1 280 × 715 et 2 560 × 1 360 : blanc pur sous les textes, Menu à 7,25:1 au moins, cœur du logo à 3,66:1 ; sans le tissu, hero identique au pixel à celui de `main` privé de son faisceau ; les neuf autres sections, les ancres, l'en-tête, le menu et le tiroir comme avant.
- Deux écarts isolés dans Chromium, disparus en refaisant la mesure sans charge : la photo du bouton pas encore décodée, et la section de fin à 3/255 près, que `main` montre aussi face à lui-même.
- Captures : `captures/hero-tissu/hero-*-coin-large.png` (hors git).

## 2026-12-21 : une illustration par métier dans le hero

- Branche : `afk/2026-12-21-hero-illustrations`, partie du `main` local (`f190f00`)
- Début : 13:44
- Périmètre : les sept points de `docs/TODO.md`, d'après `docs/AFK-HERO-ILLUSTRATIONS.md`. Sans carrousel, sans push.

### Point 1, le menu : fait

- Fichier : `app/logo-switcher.tsx`. Le nom de chaque choix s'écrit maintenant en entier, au lieu d'être précédé du nom de son groupe : « Illustration SEO / GEO » n'aurait pas tenu sur une ligne. Les autres lignes se lisent comme avant.
- Clavier, à 1280 × 720 : le menu défile avec le choix actif, qui reste visible. Le choix survit au rechargement.

### Point 2, SEO / GEO : fait

- Fichiers : `app/hero-illustrations.tsx` et `.css`, `app/logo-switcher.tsx`.
- **Histoire** : la recherche s'écrit, les résultats arrivent, votre page double trois lignes une à une, puis une réponse se pose à côté et la cite. Boucle de **13 s**, résultat tenu 2,8 s.
- **Une horloge par dessin** : `--t`, en secondes, avance sur le SVG, et chaque pièce calcule sa place d'après l'heure où elle arrive (`Beat`, `Move`, `Plan`). Une seule animation CSS par dessin au lieu d'une dizaine de `@keyframes`, comme `--wave` dans C. L'image fixe est un moment de cette horloge.
- Les deux courbes de `compose` sont approchées par un calcul : 3 % d'écart au plus pour l'arrivée, 5 % pour le déplacement.
- Essayé puis écarté : des pointillés verticaux sur toute la hauteur, qui doublaient le bord des résultats ; une réponse qui arrivait vide, remplacée par trois points de saisie.

### Point 3, Growth : fait

- **Histoire** : chaque canal envoie à son tour un contact, qui suit les pointillés jusqu'à sa ligne ; à la sixième, la liste est pleine et se coche. Boucle de **12 s**, résultat tenu 2,3 s.
- La pastille qui part du canal est celle qui reste dans la liste, et l'icône au bout de la ligne rappelle d'où elle vient.
- Mot ajouté : « Contacts », le titre de la liste.
- Essayé puis écarté : un pied de liste vide, qui contredisait « pleine » (des hachures le remplacent) ; des pointillés encore visibles sous les lignes à leur arrivée.

### Point 4, IA et automatisation : fait

- **Histoire** : une demande entre par le haut, passe sous chaque étape, qui se coche derrière elle et laisse sa trace : le message, la fiche du client, la date de relance. Boucle de **12 s**, résultat tenu 2,9 s.
- Les trois étapes descendent en escalier : c'est la silhouette du dessin.
- Quatre petits aplats foncés (trois coches et la demande) au lieu d'un ou deux : ils tracent la diagonale que l'œil suit.
- Essayé puis écarté : l'escalier seul, trop vide à côté de A et arrêté net avant le pied ; des coches au trait, trop discrètes.
- Boucle dans WebKit : 1/255 d'écart au plus entre la fin et le début, un arrondi de rendu.

### Point 5, Produits et applications : fait

- **Histoire** : quatre fichiers épars rejoignent l'appli et s'étirent pour en devenir les blocs. Le téléphone arrive devant, et les quatre étapes du projet avancent ensemble sur les deux écrans. Boucle de **13 s**, résultat tenu 2 s.
- Les fichiers penchent de 4 à 8 degrés, dans le plan de l'image : c'est ce qui les fait lire « épars ». Toujours ni perspective, ni ombre.
- Ici `width` et `height` s'animent, comme dans B : le fichier et le bloc sont le même rectangle.
- Essayé puis écarté : les fichiers en une seule pile à droite, trop rangés.
- Une rangée manquait sur une planche WebKit. C'était l'outil de capture, qui n'attendait pas le décodage des images ; corrigé dans la copie de travail.

### Point 6, Renforcer votre équipe tech : fait

- **Histoire** : quatre places vides se remplissent une à une. Chaque personne qui arrive prend une tâche, marquée d'un cœur, qui passe dans la colonne terminée et se coche. Boucle de **12 s**, résultat tenu 2,4 s.
- Deux places pour « Développeurs freelances », au pluriel dans les textes : six places en tout, dont deux déjà prises, au trait.
- Les colonnes n'ont pas de mot : la dernière se lit à son étiquette foncée, à ses hachures et à ses coches.
- Dans le menu, la ligne s'appelle « Équipe tech » : le nom entier du métier et sa note ne tiennent pas sur une ligne.
- Essayé puis écarté : les deux premières colonnes vides à la fin, trop creuses. La place de chaque tâche partie reste en pointillés, et raconte le trajet sur l'image fixe.
- Corrigé : une tâche en route passait sous les emplacements suivants.

### Point 7, la série : fait

- Fichiers : `app/hero-illustrations.tsx`, `README.md`.
- **Corrigé** : « Produits et applications », le plus faible de la planche, n'avait aucun point d'appui pour l'œil. L'en-tête du téléphone est maintenant plein. Sa progression finit aussi plus tôt : le résultat n'était tenu que 1,5 s.
- **Contrôles** des cinq dessins, dans Chromium et WebKit : places du brief au pixel, aucun défilement horizontal aux quatre tailles, aucune animation en mouvement réduit, aucune couleur dans la teinte noire, aucune erreur en console ni d'hydratation. Entre la fin et le début de la boucle, 2/255 d'écart au plus.
- **Fluidité** (Chromium, 1440 × 900 en densité 2, 5 s par dessin) : 16,7 ms de médiane et 16,8 au pire, comme A. WebKit : 60 images par seconde.
- **Inchangés** : A, B, C et les headers 01 et 02, comparés entre un build de `main` et un build de la branche. Un passage entier donne zéro écart. D'autres montrent quelques pixels différents dans B et C, que `main` montre aussi face à lui-même dans B.
- `tsc` et `pnpm build` passent, `/` reste statique. Le choix du menu survit au rechargement et le clavier parcourt les huit lignes à 1280 × 720.
- **Non testé** : un vrai Safari, un vrai téléphone, Firefox.

#### Captures, dans `captures/hero-illustrations/` (hors git)

- La série des six : `series-violet.png`, `series-black.png`.
- Par dessin (`seo`, `growth`, `ia`, `outils`, `equipe`) : `chromium-*-loop.png` et `webkit-*-loop.png` (douze moments), `chromium-*-still-violet.png` et `-black.png`, `chromium-*-phone.png`.

### Fin de session

14:04. Sept points faits, aucun bloqué. Rien n'a été poussé.

### À valider

- **Avant de pousser : les dessins seraient en ligne.** Le brief dit « en développement seulement », mais le commit `f190f00`, juste avant cette session, affiche le menu et les illustrations en production. Je n'y ai pas touché. Pour la même raison, le contrôle « le HTML ne contient pas `hero-card` » ne peut plus passer.
- **Le poids** : les huit dessins sont dans la page de tout le monde, même cachés. Son HTML passe de 194 à 299 Ko, soit de 33 à 46 Ko compressé. À régler avant une vraie mise en ligne, en ne gardant que les dessins choisis.
- **Le plus fort** : SEO / GEO. L'histoire se comprend sans lire, et la citation termine bien. Growth suit de près.
- **Le plus faible** : Produits et applications, même corrigé. L'image fixe montre l'appli, mais plus les fichiers dont elle vient, et c'est la silhouette la plus proche de A.
- **La teinte** : je garderais les noires. La hiérarchie est plus nette et les petits textes se lisent mieux ; le violet reste au tissu et au logo. Les violettes sont plus douces, mais les barres claires s'y perdent.
- **Mot ajouté**, absent de `app/content.ts` : « Contacts » (Growth).
- **Téléphone** : à 390 px, les textes des dessins tombent à 6 px, comme ceux de A. À revoir avec la version téléphone, hors périmètre ici.
- **IA** : quatre petits aplats foncés, au lieu d'un ou deux.
- **Pour le carrousel** : compter une boucle entière par métier, 12 à 13 s. Couper à la fin du résultat, vers 10 à 11 s, marche aussi. En dessous de 9 s, la fin de l'histoire est perdue. Le métier au-dessus du titre tourne toutes les 2,6 s : il faudra le caler sur le dessin.

### Suite possible

- Choisir la teinte et l'illustration de « Sites web », supprimer les autres, puis faire le carrousel.

## 2026-12-21 : « Avant » et « Avec nous » illustrés dans les blocs métiers

- Branche : `afk/2026-12-21-blocs-avant-apres`, partie du `main` local (`24c04c6`)
- Début : 16:46
- Périmètre : les neuf points de `docs/TODO.md`, d'après `docs/AFK-BLOCS-AVANT-APRES.md`. Rien n'est poussé.

### Point 1, le menu en onglets : fait

- Fichiers : `app/logo-switcher.tsx` et `.css`.
- Quatre onglets, **Logo**, **Hero**, **Métiers** et **À propos**. Leur barre est en bas, contre le cœur : elle reste à la même hauteur d'un onglet à l'autre, seul le haut du panneau bouge. 320 px de large.
- *Hero* montre la disposition, puis l'illustration et les teintes seulement avec le header 03 : 13 lignes au plus, au lieu de 23. Choisir 01 ou 02 replie le panneau.
- Clavier : gauche et droite changent d'onglet, depuis la barre comme depuis un choix (le focus suit sur l'onglet, ou sur le choix coché du nouvel onglet). Haut et bas restent ceux des boutons radio natifs, dans leur groupe : Chromium boucle, WebKit s'arrête au bout, comme avant. Échap ferme et rend le focus au cœur ; le menu rouvert revient au dernier onglet (dans la page, pas après un rechargement).
- Les quatre panneaux sont dans le menu ouvert, les inactifs `hidden`, pour que `aria-controls` pointe toujours sur un élément.
- Vérifié dans Chromium et WebKit, à 1280 × 720 en clair et en sombre, et à 390 × 844 : aucun défilement, aucune ligne sur deux lignes, d'anciens cookies (header, illustration, teinte, dégradés, avatars, logo) relus tels quels et gardés au rechargement, aucune erreur en console.

### Point 2, la structure : fait

- Fichiers : `app/page.tsx`, `app/globals.css`, `app/hero-illustrations.tsx` et `.css`, `app/mode-shift.tsx`, `app/logo-switcher.tsx`, `app/content.ts` ; nouveaux : `app/sheet-illustrations.tsx` et `.css`, `app/play-on-screen.tsx` ; supprimé : `app/examples.tsx`.
- **Balisage** : le cadre devient deux `<dl>` d'un terme chacune, suivies chacune de son dessin, puis le bouton, dans l'ordre du téléphone. Au-dessus de 992 px, la grille remet les textes en haut, le bouton au milieu et les dessins en bas, un sous chaque colonne, à 12 px l'un de l'autre. Aucun `display: contents`.
- **Tailles** à 1440 × 900 : colonnes de 453 px, dessins de 447 × 357 (rapport du recadrage 552 × 440, 40svh au plus), textes de 13 à **10,5 px**. 12,8 px à 1920, 11,6 px à 820, 8,4 px à 390, 7,3 px à 1024.
- **Un bloc tient dans l'écran** : à 1024 × 768 il dépassait de 9 px. L'écart entre le bouton et les dessins vaut maintenant `min(44px, 4svh)` (36 px à 900 de haut) ; le bloc fait 768 px. L'ancien, avec sa carte de 40svh, dépassait davantage.
- **Les dessins des blocs** : ceux du hero, dans un `<svg>` à eux, recadré (`viewBox="72 40 552 440"`, calé en haut). Chaque dessin reçoit l'`id` de ses hachures (`hatch-after-seo`…). Les règles de placement du hero (`display: none`, `position`, `translate`, masque) et le départ de ses animations sont limités à `.hero-card`. Masque des blocs : le pied s'efface comme dans le hero (dès y = 374 du dessin), les bords sur 2,5 % seulement, pour épargner la liste de Growth et le téléphone.
- **Départ à l'écran** : `PlayOnScreen` observe les `<article>` (immobiles) plutôt que leurs feuilles (déplacées par l'effet de défilement) : un article sort de l'écran quand sa feuille est entièrement recouverte par la suivante. Vérifié en faisant défiler : un ou deux blocs tournent à la fois, jamais un bloc recouvert, rien en haut ni en bas de page.
- **Rendu `line`** : je n'ai pas gardé le `screen` de l'essai tel quel. Le dessin est posé sur un gris et fondu en `hard-light` : au-dessus du gris moyen, une couleur éclaircit le dégradé exactement comme `screen` (le blanc reste blanc, les traits et pointillés sont identiques à l'essai) ; en dessous, elle l'assombrit. Les surfaces (`--color-canvas: #4d4d4d`) assombrissent donc le dégradé de 40 % : elles restent opaques entre elles, laissent voir le dégradé, et portent les textes blancs sur les bas clairs. Avec `screen`, aucun réglage ne pouvait assombrir : un texte blanc sur le turquoise ou l'orange restait vers 2:1.
- **En-tête** : `mode-shift.tsx` compte maintenant les feuilles, leur pied clair (`.sheet-foot`, les 43 % du bas, la bande des anciens visuels à 1440 × 900) et les dessins. Clair : un pied, sauf celui d'Apps ; un dessin, sur panneau partout, en `line` sauf sur Apps. Vérifié aux deux colonnes de dessins, dans les deux rendus.
- Menu, onglet *Métiers* : « Illustrations sur panneau » (par défaut) et « Illustrations au trait », attribut `data-render`, cookie `iloveagency-render`.
- Retirés : `Example`, `MOCKUPS`, les styles `.example*`, `.team-pills` et `.sheet-visual`, le mot « Exemple », et les textes d'`EXAMPLES` qui ne servaient qu'aux cartes. `EXAMPLES.redesign.before.text` reste, pour l'« Avant » de Sites web.
- En attendant les points 3 à 8, la place « Avant » est un panneau vide.

### Point 3, Avant : Sites web : fait

- Fichiers : `app/sheet-illustrations.tsx` et `.css`.
- **Histoire** : la même page que A, mais plate. Un visiteur arrive, lit le titre, hésite, descend aux blocs, s'arrête sur la place vide de la demande, puis s'en va. Rien n'arrive. Boucle de **10 s** ; l'image fixe est le curseur posé sur la place en pointillés.
- **Mêmes places que A** : fenêtre, barre, logo, liens, image, trois blocs et place de la demande. Les différences : le titre vague en toutes lettres (`EXAMPLES.redesign.before.text`, sur deux lignes) au lieu des deux barres foncées, un logo sans cœur, une image hachurée sans rien dedans ni poignées, trois blocs identiques en `ill-soft`, aucun bouton, et la demande réduite à sa place en pointillés.
- Le titre reste en `--violet`, seule couleur qui tienne 4,5:1 sur le panneau ; tout le reste est en `ill-mid`, `ill-soft` et pointillés.
- `Route` : un trajet à étapes, fait de `Move` imbriqués, pour le curseur (réutilisable par les autres « Avant »).
- Essayé puis écarté : laisser le curseur disparaître sur place (on ne lisait pas « il s'en va ») ; l'image fixe à la fin de la boucle, sans curseur, qui ne racontait plus la visite.
- Vérifié dans Chromium et WebKit : planche de douze moments, raccord de boucle sans écart, aucune animation en mouvement réduit, les deux rendus lisibles.

### Point 4, Avant : SEO / GEO : fait

- Fichiers : `app/sheet-illustrations.tsx` et `.css`, `app/hero-illustrations.tsx` (`Result` exporté).
- **Histoire** : la même recherche, les quatre premières lignes sont à d'autres. La réponse d'IA, à la même place que dans « Avec nous », s'écrit ligne à ligne et cite le premier résultat. Votre ligne reste en bas et ne bouge pas. Boucle de **11 s** ; l'image fixe est la réponse écrite.
- Votre ligne : en pointillés, sur la place du cinquième résultat, là où le fondu du pied efface déjà la moitié ; le cœur y est en `ill-soft` (son pli en `ill-mid`), comme demandé.
- La citation : une pastille pâle avec le rond des autres résultats et une barre, sans mot ; les pointillés qui la relient partent du premier résultat, à l'endroit exact où ceux d'« Avec nous » partent de votre page.
- Le bouton de recherche n'est plus plein : un rond au trait, la loupe en `--violet-light`.
- Aucun mot ajouté : la requête est celle d'`EXAMPLES.search.query`.
- Essayé puis écarté : faire monter un peu votre ligne puis la laisser retomber (on lisait un effort, pas « ne monte pas ») ; une barre à la place du rond dans la pastille (on ne voyait plus que c'était quelqu'un d'autre).
- Vérifié dans Chromium et WebKit : planche, raccord de boucle sans écart, aucune animation en mouvement réduit, les deux rendus.

### Point 5, Avant : Growth : fait

- Fichiers : `app/sheet-illustrations.tsx` et `.css`, `app/hero-illustrations.tsx` (`CHANNEL_ICONS` exporté).
- **Histoire** : à la place des trois canaux, trois personnes, reliées par des pointillés et deux bulles. Une fois par boucle, un contact part de la première, suit le lien jusqu'à la dernière, puis prend le chemin de la liste et y trouve sa ligne. Boucle de **12 s** ; l'image fixe montre deux contacts arrivés par le bouche-à-oreille, quatre places en pointillés.
- Même liste qu'« Avec nous », aux mêmes places : son titre, ses six lignes, son pied hachuré. Au bout de chaque ligne remplie, l'icône du message, comme les canaux d'« Avec nous » y mettent la leur.
- Le titre de la liste n'a pas son bandeau : sur `ill-soft`, en `line`, son texte blanc tombait sous 3:1. Il est posé sur la surface, séparé par un trait.
- Mot repris d'« Avec nous », absent de `app/content.ts` : « Contacts ».
- Essayé puis écarté : le contact qui naissait au centre de la première personne (deux visages l'un sur l'autre) ; un trajet en ligne droite jusqu'à la liste, qui traversait la troisième personne sans s'y arrêter.
- Vérifié dans Chromium et WebKit : planche, raccord sans écart, aucune animation en mouvement réduit, les deux rendus.

### Point 6, Avant : IA et automatisation : fait

- Fichiers : `app/sheet-illustrations.tsx` et `.css`.
- **Histoire** : trois fenêtres sans lien entre elles (la boîte de réception, une fiche client, un agenda vide) et quatre pense-bêtes collés autour. Un curseur choisit un message, l'emporte jusqu'à la fiche et y recopie la ligne. Plus tard, un pense-bête se décolle sur son adhésif, tombe et s'efface ; il est recollé, en fondu, avant la fin de la boucle. Boucle de **12 s** ; l'image fixe est la copie faite, la ligne encore sélectionnée, le curseur à côté.
- Mêmes objets qu'« Avec nous » : le message en haut à gauche, la fiche client en bas à gauche, l'agenda (le même quadrillage, sans case réservée) ; aucune étape, aucun pointillé de liaison, aucune coche.
- `.fall` (CSS) : la chute d'un objet sur l'horloge `--t`, qui se décolle de `--at`, tombe, et revient à `--back`.
- Aucun mot : ni les noms des étapes, ni celui des fenêtres.
- Essayé puis écarté : la ligne sélectionnée sur un aplat `ill-soft`, qui effaçait ses propres barres (un cadre en pointillés la remplace) ; le pense-bête qui revenait d'un coup au début de la boucle.
- Vérifié dans Chromium et WebKit : planche, raccord sans écart, aucune animation en mouvement réduit, les deux rendus.

### Point 7, Avant : Produits et applications : fait

- Fichiers : `app/sheet-illustrations.tsx` et `.css`.
- **Histoire** : le même ordinateur, l'écran vide, sans appli ni téléphone. Les fichiers d'« Avec nous » (même taille, même allure) y sont trois fois plus nombreux : épars à gauche, en tas à droite. Un fichier tombe sur le tas, puis un autre, quatre secondes plus tard. Boucle de **11 s** ; l'image fixe montre les douze fichiers.
- Un seul est rangé, droit, avec un nom : « suivi-clients.xlsx », qui répond à « Espace client » d'en face. **Mot inventé**, à valider ; sans chiffre.
- Essayé puis écarté : un fichier débordant sur le socle de l'ordinateur (on lisait « il tombe de l'écran », pas « en désordre ») ; un fond derrière le nom, qui dépassait du bord de l'écran en `line`.
- Vérifié dans Chromium et WebKit : planche, raccord sans écart, aucune animation en mouvement réduit, les deux rendus.

### Point 8, Avant : Équipe tech : fait

- Fichiers : `app/sheet-illustrations.tsx` et `.css`, `app/hero-illustrations.tsx` (`Task` exporté).
- **Histoire** : les deux mêmes personnes, et les quatre places en pointillés, sans cœur ni rôle. Le même tableau : la première colonne est pleine à ras, et ce qui n'y tient plus déborde de travers sur la deuxième ; une seule tâche en cours ; la colonne terminée est vide. Deux tâches tombent sur la première colonne, à quatre secondes d'écart. Aucune n'avance. Boucle de **11 s** ; l'image fixe montre les deux tâches arrivées.
- Aucun mot : les rôles restent à « Avec nous », où ils arrivent.
- Les en-têtes de colonnes sont tous pâles ; celui de « terminé » n'est plus plein.
- Essayé puis écarté : allonger la colonne vers le bas (tout tombait dans le fondu du pied, on ne voyait rien s'ajouter).
- Vérifié dans Chromium et WebKit : planche, raccord sans écart, aucune animation en mouvement réduit, les deux rendus.
- Avec ce dessin, les six « Avant » existent : `BEFORE` couvre tous les `ServiceId`, la place n'est plus jamais vide.

### Point 9, la série : fait

- Fichiers : `app/sheet-illustrations.tsx`, `app/globals.css`, `app/mode-shift.tsx`, `README.md`.
- **Lecture de la série** (planches ci-dessous) : chaque paire se lit comme un avant et un après sans les textes, et l'œil finit à droite partout, sur les aplats foncés en `panel`, sur les aplats blancs en `line`. Même trait et mêmes tons dans les six ; les « Avant » d'IA et de Produits étaient les plus denses.
- **Corrigé, la paire la plus faible, IA** : son « Avant » était le plus chargé de la série et ses fenêtres ne tombaient pas en face des objets d'« Avec nous ». Trois messages au lieu de quatre, trois pense-bêtes au lieu de quatre ; la boîte de réception face à « Demande reçue », un pense-bête à la place du message, la fiche client face à la fiche, l'agenda descendu sous celui d'en face, et le pense-bête qui tombe posé sur la case de la relance.
- **Corrigé, WebKit** : à 1920 px, il rétrécissait les dessins (542 px au lieu de 589) pour garder leur rapport sous leur hauteur maximale. Leur largeur est maintenant écrite ; les deux moteurs donnent les mêmes places.
- **Corrigé, en-tête** : en `line`, le logo et Menu passaient au noir sur les dessins, dont les surfaces sont sombres ; ils restent blancs. Sur le bloc de l'équipe, la classe « clair » mettait les lettres en noir alors que l'en-tête s'y fond encore en `difference` : elles disparaissaient sur le panneau blanc. Ce bloc est laissé à l'inversion, qui marche seule.
- **Contrôles**, Chromium et WebKit :
  - Chaque dessin : planche de douze moments relue, raccord de boucle sans aucun écart (0/255), zéro animation en mouvement réduit, les deux rendus.
  - **Contraste** : les 84 textes des douze dessins, dans les deux rendus, dégradés désaturés et vifs, au pixel le moins favorable : **5,76:1 au pire** (le bleu d'Apps sur le panneau), 6,57:1 au pire en `line`. Identique dans WebKit.
  - **Blocs** à 1920 × 1080, 1440 × 900, 1024 × 768, 820 × 1180 et 390 × 844 : aucun défilement horizontal, dessins alignés au pixel sur les colonnes du cadre, chaque bloc dans l'écran sur ordinateur (768 px à 1024 × 768).
  - **Fluidité** pendant la bascule d'un bloc au suivant (1440 × 900, densité 2, après un premier passage) : Chromium, 16,7 ms de médiane dans les deux rendus, une image sur 1 200 au-dessus de 20 ms. WebKit : 17 ms de médiane ; `panel` une image sur 600 au-dessus de 20 ms, `line` 13 sur 593 (41 ms au pire) : le fondu coûte un peu.
  - **Hors de l'écran** : un ou deux blocs tournent à la fois, jamais un bloc recouvert, rien en haut ni en bas de page. Une entrée repart de 0 alors que les dessins sont encore hors de vue (ou sous le bloc suivant, en remontant) : aucun saut visible.
  - **Sans JavaScript** : les douze images finales, en `panel`, aucune animation.
  - **`main` contre la branche**, deux builds : headers 01 et 02, les dix autres sections, A, B, C et les cinq autres dessins du hero à trois moments, identiques au pixel. Deux images fixes du hero différaient dans le script (changement de dessin à la volée) ; `main` contre lui-même montre le même bruit sur IA, et les huit images fixes chargées directement sont identiques au pixel, en densité 2.
  - **Menu** : choix survivant au rechargement, anciens cookies compris, nouveau rendu choisi au clavier ; aucune erreur en console ni d'hydratation.
- `tsc` et `pnpm build` passent (copie dans le scratchpad, supprimée ensuite) ; `/` reste statique.
- **Non testé** : un vrai Safari, un vrai téléphone, Firefox.

#### Captures, dans `captures/blocs-avant-apres/` (hors git)

- La série des six paires : `series-chromium-panel-soft.png`, `-line-soft.png`, `-panel-vivid.png`, `-line-vivid.png`, et `series-webkit-panel-soft.png`, `-line-soft.png`.
- Par métier (`web`, `seo`, `growth`, `ia`, `outils`, `equipe`), dans Chromium et WebKit : `pair-<moteur>-<métier>-loop.png` (douze moments, « Avec nous » à côté), `-still-panel.png` et `-still-line.png`.
- Les blocs entiers : `blocks-chromium-panel-1440.png`, `-line-1440.png`, `-panel-390.png`, `-line-390.png`, `blocks-webkit-panel-*.png` (cinq tailles), `full-chromium-*.png` (un bloc entier sur téléphone).
- L'en-tête au-dessus des dessins : `header-chromium-1440.png`, `header-chromium-390.png`. Sans JavaScript : `nojs.png`. Le menu : `tabs-chromium.png`, `tabs-webkit.png`. Les contrastes mesurés : `contrast-chromium.txt`, `contrast-webkit.txt`.

### Fin de session

17:40. Neuf points faits, aucun bloqué. Rien n'a été poussé, déployé ni fusionné.

### À valider

- **Le rendu** : je garderais **`panel`**. L'« Avant » y est vraiment plus pâle que l'« Avec nous » (en `line`, les deux ont les mêmes surfaces sombres, et la différence ne tient plus qu'aux aplats blancs) ; il prolonge les dessins du hero sur blanc ; il est plus léger pour WebKit. `line` est le plus spectaculaire sur les dégradés vifs, mais demande la petite entorse ci-dessous.
- **`line` n'est pas le `screen` de l'essai** : le dessin est fondu en `hard-light` sur un gris. Les traits et les blancs sont identiques à `screen`, mais les surfaces assombrissent le dégradé de 40 % : c'est ce qui donne 6,6:1 au pire aux textes blancs, contre 2:1 environ sur le turquoise ou l'orange avec `screen`. On voit donc des cartes en verre fumé là où l'essai n'avait que des contours. Alternative écartée : un voile sombre sous chaque dessin.
- **La paire la plus forte** : SEO / GEO. Même recherche, votre ligne en bas en pointillés contre en tête, la réponse qui cite un autre contre vous : tout se lit sans un mot. Growth suit.
- **La plus faible** : IA, même corrigée. L'image fixe dit « désordre » (fenêtres isolées, pense-bêtes), mais la copie à la main ne se comprend qu'en mouvement.
- **Mots** : « Contacts » (Growth), repris de l'« Avec nous » d'en face, absent de `app/content.ts` ; **« suivi-clients.xlsx »** (Produits), inventé. Le titre vague de Sites web vient de `EXAMPLES.redesign.before.text`.
- **Poids de la page** (build de production) : HTML de **299 à 484 Ko**, soit de **46 à 65 Ko** compressé. Les douze dessins y sont deux fois, dans le HTML et dans les données de React.
- **Téléphone** : les textes des dessins font 8,4 px à 390 px (10,5 à 1440, 7,3 à 1024 où le bloc est le plus serré).
- **Écart au brief** : à 1024 × 768, pour que le bloc tienne dans l'écran, l'écart entre « Voir le détail » et les dessins vaut `min(44px, 4svh)` (36 px à 900 de haut, au lieu des 44 px d'avant).
- **Changer de rendu dans le menu** ne recolore l'en-tête qu'au prochain passage d'un bloc sous lui (le calcul se fait au défilement).
- Déjà là avant : le dessin du header 03 tourne même quand le hero est hors de l'écran (inchangé, le brief le demandait).

### Suite possible

- Choisir le rendu, puis supprimer l'autre (`sheet-illustrations.css`, `mode-shift.tsx`) et le choix du menu.
- Réduire le poids : ne garder dans le hero que le dessin choisi, ou ne plus y mettre de dessin si le header 03 est abandonné.

## 2026-12-21, suite : les dessins dans le cadre, trois rendus

- Fichiers : `app/page.tsx`, `app/globals.css`, `app/sheet-illustrations.tsx` et `.css`, `app/logo-switcher.tsx`, `app/mode-shift.tsx`, `README.md`.
- **Mise en page** : chaque dessin est maintenant dans sa colonne du cadre, sous son texte ; « Voir le détail » est à droite du titre, au niveau de sa première ligne (sous le titre sur téléphone). Le cadre trace lui-même ses bords et son trait du milieu, ouvert au pied. Dessins de 428 × 341 px à 1440, textes à 10 px ; le sujet du dessin s'aligne sur le texte. Chaque bloc tient dans l'écran aux trois tailles d'ordinateur, mêmes places dans Chromium et WebKit.
- **Trois rendus** : `glass` par défaut, le verre clair des anciennes cartes (blanc à 72 %, bord blanc à 40 %), le dessin dans la teinte du bloc ; sur le noir de l'équipe, un verre sombre et un dessin blanc, comme ses anciennes pastilles. `line`, le trait sur fond sombre (surfaces assombries de 40 %), inchangé. `pale`, le trait sur fond plus clair (surfaces assombries de 15 %). Le fond blanc est supprimé ; un ancien cookie `panel` retombe sur le verre.
- **Contraste**, Chromium, 126 textes, dégradés désaturés et vifs : `glass` 5,76:1 au pire, `line` 8,36:1, `pale` 5,15:1. Plus clair que `pale`, on passerait sous 4,7:1.
- À valider : les textes des dessins tombent à 6,8 px à 1024 × 768 (dessins plus étroits dans les colonnes) ; à 1440 × 900, le bas du cadre reste vide sur environ 80 px sous les dessins.

## 2026-12-21, suite : « Avec nous » mis en avant

- Fichiers : `app/globals.css`, `app/sheet-illustrations.css`, `app/mode-shift.tsx`, `README.md`.
- **Départ corrigé** : à l'entrée d'un bloc, « Avec nous » montrait le début de son histoire, souvent plus vide qu'« Avant » à côté. Il démarre maintenant sur son image finale (un `animation-delay` négatif égal à son `--t` fixe, le milieu de la boucle pour `compose`), puis rejoue son histoire. « Avant » repart toujours de 0.
- **1/3 – 2/3** : « Avant » sur un tiers du cadre, « Avec nous » sur deux. À 1440 × 900 : dessins de 278 × 221 et 579 × 432 px (48svh au plus, pour que le bloc tienne), textes d'« Avec nous » à 12,7 px. Sous 1200 px, 2/5 – 3/5 : dans un tiers, le texte d'« Avant » s'allongeait et poussait le bloc 21 px au-delà de l'écran à 1024 × 768. Sur téléphone, le dessin d'« Avant » est moins haut (552 × 330) et réduit au centre.
- **« Avant » éteint**, dans tous les rendus : verre à 24 % au lieu de 72 %, dessin à 55 % d'opacité. Ses textes (6,5 px à 1440) deviennent décoratifs et passent sous 4,5:1 ; le dessin est `aria-hidden`.
- L'en-tête ne compte plus comme clair que le dessin « Avec nous » sur verre.
- Vérifié dans Chromium et WebKit à 1920, 1440 et 1024 : chaque bloc tient dans l'écran, mêmes places dans les deux moteurs.
- **Étiquettes** : « Avec nous » garde le blanc, le cœur du logo à la place de la puce ; « Avant » a une puce vide et un texte gris, à 92 % du blanc. Le gris proposé, `--tone-subtle`, tombait à 3,1:1 sur les dégradés, et `--tone-medium` à 4,3:1 sur Apps ; à 92 %, 4,55:1 au pire (Apps), mesuré dans les deux jeux de dégradés, à 1440 et 390.
- **Ranking, « Avec nous »** (aussi le dessin SEO du header 03) : la liste s'arrêtait net au cinquième résultat et laissait le bas vide ; elle continue sur deux résultats qui se perdent dans le fondu. La réponse s'allonge d'une ligne de sources : une pastille avec le cœur, votre page citée, et une autre. L'« Avant » en face a la même réponse, dont les deux sources sont à d'autres.
- **Corrigé, Firefox (Zen)** : les dessins à horloge restaient figés, « Avant » au début de son histoire et « Avec nous » à sa fin, qui lui ressemble. Firefox n'interpole pas une image-clé écrite avec `var()` sur une propriété enregistrée : `to { --t: var(--loop) }` ne faisait que sauter d'une borne à l'autre. L'animation `told` fait maintenant tourner `--told`, de 0 à 1 en dur, et `--t` vaut `calc(var(--told) * var(--loop))` pendant qu'elle tourne. Vérifié dans Zen 1.27 (moteur Firefox, piloté par `puppeteer-core`), Chrome et WebKit ; raccord de boucle inchangé. Les dessins à horloge du hero (header 03) en profitent aussi. Non vérifié dans Firefox : le dessin B de « Sites web », qui anime `x`, `y`, `width` et `height`.
- **Un seul rendu** : le trait au fond plus clair devient le style des dessins ; le verre, le trait sombre et le choix du menu sont retirés (avec l'attribut `data-render` ; un ancien cookie `iloveagency-render` est ignoré). Ses surfaces assombrissent le dégradé de 20 % au lieu de 15 % : dans « Avec nous », plus grand depuis le 1/3 – 2/3, « Prospection LinkedIn » tombait à 4,3:1 à 1024 px. Pire contraste mesuré, désaturés et vifs : 4,77:1 à 1024, 5,02 à 1440, 5,64 à 1920. L'en-tête reste blanc au-dessus des dessins ; seul le pied clair du dégradé le passe au noir.
- **Démarrage à l'apparition** : `data-playing` est maintenant posé sur chaque dessin quand il est lui-même à l'écran, et que son bloc n'est pas recouvert par le suivant (deux observateurs, les dessins et les articles). Avant, un bloc lançait ses dessins dès que son haut apparaissait : en défilant lentement, « Avec nous » avait fini son résultat avant d'être vu. Vérifié dans Chrome et WebKit : quatre secondes après l'apparition du haut de Ranking, ses dessins attendent ; à l'apparition d'« Avec nous », `t` = 10, son résultat ; recouvert, il s'arrête.

## 2026-12-21, suite : le bloc qui tremble au défilement

- Branche : `afk/2026-12-21-blocs-defilement`, partie du `main` local (`0571da9`)
- Début : 21:28
- Périmètre : les quatre points « Le bloc qui tremble au défilement » de `docs/TODO.md`, d'après `docs/AFK-BLOCS-DEFILEMENT.md`. Rien n'est poussé.
- Travail fait dans un worktree du scratchpad : une autre session modifiait `app/` au même moment (`hero-fabric.tsx` à 21:27). L'arbre principal est resté sur `main`, ses changements non commités intacts.

### Point 1, reproduire et mesurer

- **Reproduit** dans Zen 1.27 (moteur Firefox 162), instance à part, fenêtre filmée seule, vrais événements de molette. À 1440 × 900, densité 2, sur l'état actuel de `main` : le « 01 » saute jusqu'à 48 px d'une image à l'autre, 52 allers-retours de plus de 2 px sur quatre bascules (descente et remontée, lentes puis rapides), 39 px au pire.
- **Cause confirmée** : sans le `translateY` de `sheet-back`, un repère posé dans le bloc suit la page à 1 px près (aucun aller-retour) ; avec, il en fait 17, jusqu'à 8,5 px. Firefox fait défiler la page sur un fil et calcule l'animation sur un autre : la compensation arrive avec une ou deux images de retard.
- **Cadence** : à 2048 px de large, de 22 à 58 images par seconde selon la chaleur de la machine, contre 60 en défilement simple. Ce Mac n'a pas de ventilateur, et la fenêtre Zen de Vincent occupait 55 % du GPU pendant toute la session. Les comparaisons sont donc faites sur une seule page, les variantes en alternance, pour que la chaleur pèse autant sur chacune.
- Chromium tient 60 partout ; WebKit, 58.

### Point 2, le tremblement : fait

- Fichiers : `app/globals.css`, `app/page.tsx` ; nouveau : `app/hold-sheets.tsx`.
- **La piste du brief, telle quelle** : le bloc est retenu par `position: sticky`, l'animation ne fait plus que l'incliner, le rétrécir et l'assombrir. Rien d'autre ne bouge : mêmes valeurs, même plage (`exit`), même `sheet-leave` pour le dernier bloc.
- **La course** : le bloc est enveloppé d'une piste (`.sheet-track`) qui dépasse de l'`<article>` d'un écran (`margin-bottom: -100svh` et un `::after` de `100svh`), recouvert par l'article suivant. L'`<article>` est en `flow-root` et garde exactement la taille et la place de son bloc : ancres, ligne de temps (`view-timeline: --sheet`, nommée sur lui) et `play-on-screen.tsx` n'ont pas bougé. La plage n'a donc pas eu à être recalée.
- **Le bloc plus haut que l'écran** : `top: calc(100svh - var(--height))`, la hauteur posée par un `ResizeObserver` (`HoldSheets`). Sans JavaScript, la variable manque, `top` retombe à `auto` : le bloc n'est pas retenu, il s'incline en défilant, et tout se lit. Le `min(0px, …)` du brief est inutile : un bloc fait au moins `100svh`.
- **Mesuré dans Zen**, fenêtre filmée seule, aux cinq bascules : plus aucun aller-retour de plus de 2 px du « 01 », en descente comme en remontée, lentement comme vite, à 1440 × 900 et à 2048 × 982 (contre 39 px au pire sur `main`).

### Point 3, la cadence : fait

- Fichier : `app/globals.css`.
- **Protocole** : une seule page Zen, les variantes injectées en CSS et alternées toutes les 2,5 s sur quatre ou cinq tours, avec le temps GPU consommé par image par mon instance seule (`ioreg`). Mesurer les variantes l'une après l'autre ne valait rien : ce Mac sans ventilateur ralentit en chauffant, et la première mesure d'une série gagnait toujours.
- **Gardé, dans Firefox seulement** : l'`<article>` coupe ce que le suivant recouvre (`clip-path: inset(0 0 -1px)`, le pixel de plus cache la couture). Firefox redessine tout le bloc incliné à chaque image ; il en dessine maintenant la moitié en moyenne. À 2048 × 982, à chaud : de 15 à 10 ms de GPU par image, de 34 à 50 img/s. Réservé à Firefox par `@supports (-moz-appearance: none)` : ailleurs il ne gagne rien, et Chromium arrêterait les dessins d'un bloc dès qu'ils sont recouverts (son `IntersectionObserver` tient compte du `clip-path`, celui de Firefox non : vérifié, mêmes départs et arrêts que `main` dans les trois moteurs).
- **Le passage à `sticky`** (point 2) compte aussi : de 19 à 15 ms par image.
- **Essayé et laissé** :
  - Voile noir de 0 à 0,35 au lieu de `filter: brightness(0.65)` : le premier essai, sur deux blocs, l'avait donné gagnant, mais en alternance il fait jeu égal dans Zen (9,7 contre 10,9 ms ; 10,2 contre 10,3), Chromium et WebKit. Le `filter` reste.
  - Dessins mis en pause (`animation-play-state`) : rien de mesurable.
  - `mask` des dessins retiré : rien.
  - `mix-blend-mode: hard-light` : **il pèse** (sans lui, de 34 à 56 img/s à chaud). Aucune façon de garder le même rendu n'a été moins chère : un filtre SVG qui refait le fondu (trois étapes, plus cher que le fondu), une seule matrice de couleurs (aussi cher), le fondu limité à la surface de chaque dessin avec une copie du dégradé derrière lui, posée au pixel (gagne sans la coupe, plus rien avec), un seul dessin fondu (peu). Laissé ; voir « À valider ».
  - `animation-fill-mode: forwards`, pour ne pas mettre de perspective sur un bloc pas encore incliné : rien.
- **Les textures** (non commitées, laissées dans l'arbre de travail) : mesurées par-dessus la branche. Voir le tableau et « À valider ».

#### Cadence, images par seconde pendant les cinq bascules

Zen à chaud : médiane de quatre tours alternés, la fenêtre Zen de Vincent prenant 55 % du GPU. Chromium et WebKit : défilement réglé par `requestAnimationFrame`, densité 2.

| | Défilement simple | `main` | Branche | Branche + textures |
|---|---|---|---|---|
| Zen 2048 × 982 | 60 | 27,6 (20,8 ms GPU) | 51,6 (9,9 ms) | 35,2 (16,7 ms) |
| Zen 1440 × 900 | 60 | 47,1 (12,7 ms) | 60 (8,2 ms) | 53,6 (10,7 ms) |
| Zen à froid, 2048 | 60 | 58 | 60 | 45 |
| Chromium 1440 × 900 | 60 | 60 | 60 | 54,8 |
| Chromium 2048 × 982 | 60 | 60 | 60 | 60 |
| WebKit 1440 × 900 | 59,1 | 59,2 | 54,8 | 45,1 |
| WebKit 2048 × 982 | 60,1 | 59,1 | 57,2 | 41,0 |

- **Critère du brief (à 10 % près du défilement simple)** : tenu dans Chromium, dans WebKit (−7 % et −5 %) et dans Zen à 1440 ; à 2048 dans Zen, tenu à froid, **pas à chaud** (−14 %). WebKit perd 2 à 4 img/s avec `sticky`.

### Point 4, vérifications, `README.md` et journal : fait

Sur les builds de production de `main` et de la branche (copies dans le scratchpad), servis côte à côte. `tsc` et `pnpm build` passent ; `/` reste statique.

- **Tremblement**, Zen, fenêtre filmée seule, vrais événements de molette, cinq bascules, en descendant lentement puis en remontant vite, à 1440 × 900 et 2048 × 982 : aucun aller-retour du « 01 » de plus de 2 px, contre 8 à 9 par bascule et jusqu'à 150 px en remontant vite sur `main`. Les films, regardés à côté de ceux d'avant : le bloc s'incline d'un seul mouvement.
- **Allure**, Chromium, à 0, 25, 50, 75 et 99 % de chaque bascule, 1920 × 1080, 1440 × 900 et 390 × 844, `main` comparé d'abord à lui-même (identique) : à 1920 et 1440, les 60 images sont identiques à `main` à 2 niveaux près. Sur téléphone, seul le lissage des arêtes diffère (22 niveaux au plus, sur les bords) : un bloc y a une hauteur fractionnaire (1 137,23 px), que `main` décale par `translateY` et la branche par `sticky`, chacun arrondi à sa façon. Il faut caler le bloc sur un pixel entier pour comparer : sans ça, `main` diffère de lui-même d'une capture à l'autre selon la position.
- **Les cinq blocs et le passage à l'équipe**, Chromium et WebKit, en descendant par tiers d'écran puis en remontant, cinq tailles : places des blocs à 0,05 px près, opacités identiques, aucun bloc qui réapparaît. Zen : places à 0,00 px. Film du parcours complet : aucun saut, aucun trou.
- **Tailles** 1920 × 1080, 1440 × 900, 1024 × 768, 820 × 1180, 390 × 844 : le pied de chaque bloc touche le bas de l'écran avant qu'il bascule (à 1 px près), aucun défilement horizontal, hauteur de page identique à `main`.
- **En-tête, dessins, ancres**, Chromium, WebKit et Zen : mêmes classes de l'en-tête et mêmes dessins en marche que `main` à chaque position ; les ancres mènent en haut du bloc en venant d'en haut comme d'en bas.
- **Mouvement réduit** (Chromium, WebKit, Zen) : identique à `main`. **Sans JavaScript** : identique à `main` sur ordinateur ; sur téléphone, un bloc plus haut que l'écran n'est plus retenu (voir « À valider ») ; dans les deux moteurs, le pied de chaque bloc se lit.
- **Console** : aucune erreur, aucun avertissement d'hydratation (build et serveur de dev, Chromium et WebKit, Zen). Seul message : un avertissement de performance WebGL du tissu du hero dans Chromium sans écran, déjà là.
- `README.md` : rien de ce qu'il dit de l'effet n'est devenu faux ; inchangé.

#### Captures, dans `captures/blocs-defilement/` (hors git)

- Films de la fenêtre Zen : `avant-zen-1440.mp4`, `apres-zen-1440.mp4`, `apres-zen-2048.mp4`. Planche de la première bascule, avant au-dessus d'après : `planche-avant-apres.png`. Tout le parcours : `parcours-apres-zen-1440.png`.
- Relevés image par image (`releve-*.txt`), essai de l'hypothèse (`hypothese-*.txt`), cadences (`cadence-*.txt`), comportement et allure (`comportement-chromium-webkit.txt`, `allure-chromium.txt`). Mode d'emploi : `LISEZ-MOI.txt`.
- Outils dans `captures/outils-blocs-defilement/`. `rec.swift` filme une seule fenêtre par ScreenCaptureKit et mesure chaque image : jamais le reste de l'écran.

### Fin de session

Fin : 22:40. Quatre points faits, aucun bloqué. Rien n'a été poussé, déployé ni fusionné. L'arbre principal n'a pas été touché (toujours sur `main`, changements non commités intacts) ; la branche a été faite dans un worktree du scratchpad, retiré à la fin.

### À valider

- **Cadence dans Zen à 2048 px, machine chaude** : 51,6 img/s contre 60 en défilement simple (−14 %), au lieu des 10 % demandés ; 27,6 sur `main`. Tenu à froid et à 1440. Le reste vient du fondu `hard-light` des dessins : sans lui, 56 img/s à chaud, mais leurs surfaces ne seraient plus assombries de 20 % (contrastes du 21/12). Je n'ai trouvé aucune façon moins chère de garder exactement le même rendu.
- **Les textures coûtent cher** : avec elles, Zen tombe de 51,6 à 35,2 img/s à 2048 à chaud (de 60 à 53,6 à 1440), WebKit de 57 à 41, Chromium reste à 60 (54,8 à 1440). Le grain et le papier sont des `feTurbulence` en image de fond, redessinés à chaque image avec le bloc incliné. Si elles restent, les mettre en images (PNG ou WebP) devrait effacer l'essentiel du coût. Non mesuré.
- **Le rognage est réservé à Firefox** par `@supports (-moz-appearance: none)`, un test de moteur déguisé. Partout ailleurs il ne gagnait rien, et dans Chromium il aurait arrêté plus tôt les dessins d'un bloc recouvert. Alternative écartée : le rognage partout, avec ce changement de règle de départ.
- **Sans JavaScript, sur téléphone**, un bloc plus haut que l'écran n'est plus retenu : il s'incline en défilant au lieu de rester en place, tout se lit. Sur ordinateur, inchangé. Alternative écartée : `top: 0` par défaut, qui cacherait le pied des blocs hauts.
- **WebKit** perd 2 à 4 img/s avec `sticky` (54,8 contre 59,2 à 1440) : dans les 10 %, mais un peu moins fluide qu'avant.
- **Pas d'écart d'allure** à signaler : mêmes images que `main` dans Chromium, aux cinq moments de la bascule.

### Non testé

- Un vrai Safari, un vrai téléphone (iOS et sa barre d'adresse qui se replie, avec `100svh`), Firefox sur Windows ou Linux, un trackpad avec inertie (la molette était simulée par WebDriver BiDi, mais passait bien par le fil de défilement de Firefox, puisque `main` tremblait).
- La cadence sans la fenêtre Zen de Vincent ouverte à côté (55 % du GPU pendant toute la session).

## Session du 21/12/2026, 23:38 : le bouton du hero en métal

- Branche : `afk/2026-12-21-cta-metal`, créée depuis le `main` local (0f3a99d), dans l'arbre principal : il était propre (le brief était déjà commité, aucun changement d'autrui à préserver, contrairement à ce que prévoyait le brief).
- Périmètre : la section « Le bouton du hero en métal » de `docs/TODO.md`, brief [AFK-CTA-METAL.md](AFK-CTA-METAL.md).
- Serveur : le `pnpm dev` de Vincent sur 8817, non arrêté (il sert donc la branche pendant la session).
- `pnpm lint` n'existe pas (pas de script `lint` ni d'ESLint dans le projet) : seul `tsc --noEmit` tourne à chaque point.

### Point 1, le métal au repos : fait

- Construction (`app/globals.css`, sous `.booking-words`), seulement sous `:root[data-cta="metal"] .hero .booking-button` : fond `#111318` ; une nappe d'acier fumé, `radial-gradient` en ellipse 80 % × 260 % (`#5f6a7a` → `#545e6e` → `#4a5363`), dont le bord porte la frange (`rgb(232 178 120 / 0.22)`) ; une « morsure » graphite, ellipse 75 % × 240 % décalée à l'opposé, qui plie la frontière en S et porte la même frange ; un voile blanc à 7 % sur la moitié haute.
- Volume : liseré `inset 0 1px 0` blanc 60 % (le haut) sur un anneau `inset 0 0 0 1px` blanc 32 %, assombrissement `inset 0 0 12px 1px` noir 40 %, ombre portée douce en deux couches. Que des couleurs et des ombres : aucune mesure du bouton ne change.
- Dérive : `--metal-turn` (angle enregistré par `@property`) fait un tour en 10 s ; les centres des deux ellipses en sont tirés par `sin()` et `cos()`, donc aucun raccord. Images clés en valeurs littérales (piège Firefox de `95f803e`). Mouvement réduit : pas d'animation, l'angle reste à 0,15 tour.
- Texte en `#ffffff` explicite plutôt que `var(--bg)`, pour qu'un changement de mode ne le rende jamais sombre sur le métal.

### Point 2, le reflet qui suit le curseur : fait

- `booking-button.tsx` : un seul ajout, `onPointerMove`, qui pose `--metal-x` (en % de la largeur) en style du lien. Posé sur les quatre boutons, sans effet visible hors du hero (la variable n'y est lue par rien).
- CSS : au survol (`@media (hover: hover)`, pour qu'un tap ne laisse pas le reflet accroché), `--metal-follow` passe de 0 à 1 ; le centre de la nappe d'acier va de sa place dans la dérive à `--metal-x`, à mi-hauteur, et la morsure s'écarte. Transitions `--metal-follow 0.7s ease` et `--metal-x 0.3s ease` : le retard léger, puis le retour à la dérive à la sortie. Au clavier (`:focus-visible`), le reflet se met au milieu (`--metal-x: 50% !important`, plus fort que le style posé par la souris) ; l'anneau de focus global reste.
- Hover et focus sont dans `prefers-reduced-motion: no-preference` : en mouvement réduit, aucun suivi.
- Premier essai avec `var(--easing-base)` (très « ease-out ») : la lumière démarrait d'un coup en entrant. Remplacé par `ease`.
- Mesure (`captures/outils-cta-metal/motion2.mjs`) : centre de la lumière relevé à chaque image pendant l'entrée, l'aller-retour et la sortie. Vitesse maximale 0,5 px/ms dans WebKit, 0,4 px/ms dans Chromium (8 et 6 px par image à 60 Hz, sur un bouton de 238 px), au milieu des transitions ; aucun pas hors d'une transition. Les images sans écran étaient espacées de 37 à 216 ms, ce qui empêche de chiffrer mieux.

### Point 3, l'option dans le menu de réglages : fait

- `logo-switcher.tsx` : choix `cta` (« Bouton plat », par défaut ; « Bouton métal », « Reflet mobile ») dans l'onglet Hero, avant les illustrations. Le filtre des choix de cet onglet garde sa règle (hero 03 seulement) sauf pour celui-ci, montré avec les quatre heros. Cookie `iloveagency-cta`, comme les autres.
- **Premier rendu** : `layout.tsx` ne posait que des valeurs par défaut ; un cookie différent ne s'appliquait qu'après l'hydratation. Filmé : le bouton s'affichait plat puis passait au métal. Corrigé comme le guide de Next 16 (`preventing-flash-before-hydration.md`, « Storing the theme in a cookie ») : `data-cta="flat"` sur `<html>`, un petit script dans `<head>` qui lit le cookie (seules valeurs acceptées : `flat`, `metal`) et `suppressHydrationWarning` sur `<html>`. La page reste statique.
- Le menu remettait aussi les valeurs par défaut sur `<html>` au montage, avant de lire les cookies : son état `choices` vaut maintenant `null` jusqu'à la lecture, et rien n'est écrit avant. Effet de bord voulu : plus de passage par les défauts pour les autres choix non plus.
- Vérifié dans Chromium et WebKit (`menu.mjs`, `motion2.mjs`) : `flat` par défaut ; les deux choix affichés sous les heros 01 à 04 ; « Bouton métal » pose l'attribut et le garde après rechargement ; avec le cookie, `<html>` vaut `metal` dès la première image (21 à 83 images relevées dès le chargement) ; aucune erreur ni avertissement d'hydratation.

### Point 4, vérifications, `README.md` et journal : fait

Sur les builds de production de `main` et de la branche (deux worktrees détachés dans le scratchpad, servis sur 8961 et 8962, retirés ensuite). `tsc --noEmit` et `pnpm build` passent ; `/` reste statique. Scripts dans `captures/outils-cta-metal/`.

- **Allure** (`look.mjs`) : trois instants de la dérive (0 ; 3,3 ; 6,6 s) et le survol à gauche, au centre, à droite, dans Chromium et dans Zen. Côte à côte avec `repos.png` et `survol.png` de la référence : `captures/cta-metal/comparaison-reference.png`. Ça se lit comme une capsule sombre au reflet d'acier, frontière courbe et frange chaude, plus que comme un dégradé ; le liseré est plus discret que celui de la référence (voir « À valider »).
- **Mouvement** (`motion2.mjs`) : planches de 12 images de l'entrée à la sortie, `planche-survol-chromium.png` et `planche-survol-webkit.png`. Centre de la lumière relevé à chaque image : vitesse maximale 0,4 à 0,5 px/ms, au milieu des transitions, aucun saut. Zen : à la sortie, `--metal-follow` redescend 1,00 → 0,78 → 0,38 → 0,15 → 0,05 → 0,01 → 0 (une valeur toutes les 120 ms).
- **Contraste** (`contrast.mjs` + `contrast.py`) : textes rendus transparents, point le plus clair sous le libellé et sous la note, sur 40 instants de la dérive et 21 positions du curseur. Pire cas : libellé 4,68:1 (Chromium), 4,61:1 (WebKit), 4,68:1 (Zen) ; note 5,02 / 4,96 / 4,98:1. Le point le plus clair est la frange chaude quand elle croise l'acier, `rgb(120 116 117)`, à 6 s environ de la boucle.
- **Heros 01 à 04 × 1920 × 1080, 1440 × 900, 1024 × 768, 820 × 1180, 390 × 844**, Chromium et WebKit, mouvement réduit (`same.mjs` + `same.py`, 120 pages) : boîte du bouton identique à 0,01 px entre `main`, plat et métal ; hors du bouton et de son ombre, métal = `main` au pixel, sauf dans Chromium au hero 04 à 1440 et 1024 : l'ombre portée atteint le haut du bouton rond du menu de réglages, juste dessous (zone de 32 × 10 px). `main` comparé à lui-même : identique.
- **« Bouton plat » = `main`** au pixel près, sur les 40 combinaisons, dans les deux moteurs.
- **Les trois autres boutons** (menu, FAQ, fin), avec le métal choisi : mêmes pixels que `main`, au repos et survolés, dans les deux moteurs ; aucun dégradé posé dessus.
- **Clic et clavier** (`other.mjs`) : le clic ouvre le tiroir ; Tab (Alt+Tab dans WebKit, comme Safari) atteint le bouton, `:focus-visible` vrai, anneau plein de 2 px, reflet au milieu (`--metal-x` 50 %) ; Entrée ouvre le tiroir. Captures `chromium-focus.png`, `webkit-focus.png`.
- **Mouvement réduit** : aucune animation, deux captures à 1,5 s d'écart identiques, curseur à gauche puis à droite : identiques (`*-reduit.png`).
- **Sans JavaScript** : la page dit `flat` (le cookie ne peut pas être lu, la page est statique). Avec `data-cta="metal"` forcé dans le HTML et JavaScript coupé, le métal s'affiche et dérive (`*-sansjs-1.png` et `-2.png` différents).
- **Zen** (moteur Firefox, instance à part, profil jetable dans le scratchpad, cal.com bloqué ; `zen.mjs`) : métal affiché, même boîte que le plat, `--metal-turn` qui avance (le piège de `95f803e` est évité), survol qui suit à 0,2 % près, sortie en douceur, aucune erreur. Captures `zen-*.png`.
- **Console** : aucune erreur ni avertissement d'hydratation, dans les trois navigateurs, avec et sans le cookie. Seul message après un clic dans Chromium : « Permissions policy violation: unload », identique sur `main` (l'intégration cal.com bloquée).
- **Fluidité** (`fps.mjs`, Zen, curseur qui balaie le bouton pendant 3 s, tissu en marche, deux fois chacun) : plat 60,0 img/s, métal 60,0 img/s ; 95e centile de l'image : 16,7 ms dans les deux cas.
- **Menu à 1280 × 720 avec le hero 03** : l'onglet Hero a maintenant 16 lignes ; son panneau défile de 65 px (sans le choix du bouton, il tenait tout juste). Avec les heros 01, 02 et 04 : 6 lignes, rien ne défile.
- `README.md` : une ligne sur l'option dans la liste du menu de réglages, et le choix à faire avant la mise en ligne.

#### Captures, dans `captures/cta-metal/` (hors git)

- `comparaison-reference.png` (référence à gauche, puis trois instants au repos ; puis survol gauche, centre, droite), `final-*.png` (Chromium), `zen-*.png`.
- `planche-survol-chromium.png`, `planche-survol-webkit.png` : 12 images, de l'entrée à la sortie.
- `menu-chromium.png`, `menu-webkit.png`, `*-focus.png`, `*-reduit.png`, `*-sansjs-*.png`.
- `essai-survol-chromium-flash.mp4` : le premier film, où l'on voit le bouton plat devenir métal après l'hydratation (le défaut corrigé au point 3).

### Fin de session

Fin : 23:58 (heure de la machine). Quatre points faits, aucun bloqué. Rien n'a été poussé, déployé ni fusionné. L'arbre principal reste sur la branche `afk/2026-12-21-cta-metal`, propre ; le `pnpm dev` de Vincent (8817) n'a pas été arrêté. Mes deux serveurs de production (8961, 8962) sont arrêtés, les worktrees et builds du scratchpad supprimés.

### À valider

- **Teintes** : graphite `#111318`, acier `#5f6a7a` → `#545e6e` → `#4a5363`, frange `rgb(232 178 120 / 0.22)`, voile blanc 7 % en haut. L'acier ne peut guère s'éclaircir : le contraste du texte blanc est déjà à 4,61:1 au pire. Pour un métal plus lumineux, il faudrait des reflets qui évitent le texte (ex. seulement sur les bords) ou un texte plus gros.
- **Liseré** : blanc 60 % en haut, 32 % autour, plus discret que celui de la référence. Le monter vers 45–50 % le rendrait plus « verre », sans toucher au contraste. Pas fait sans voir le rendu avec Vincent.
- **Vitesse de la dérive** : un tour en 10 s. Transitions du survol : 0,7 s pour l'entrée et la sortie, 0,3 s pour le suivi.
- **Le flash au premier rendu** : corrigé par un script dans `<head>` (`layout.tsx`) pour ce seul choix. Les autres choix (hero, titres, logo…) passent toujours par leurs valeurs par défaut avant l'hydratation, comme avant ; le même script pourrait les couvrir tous. Alternative écartée : lire le cookie côté serveur, qui rendrait la page dynamique.
- **Sans JavaScript**, le choix ne peut pas être lu (page statique) : on voit le bouton plat, celui par défaut. Le métal lui-même n'a besoin d'aucun JavaScript (vérifié en forçant l'attribut).
- **Le menu avec le hero 03** défile de 65 px à 1280 × 720 (16 lignes dans l'onglet Hero). Alternatives écartées : ne pas montrer le choix du bouton avec le hero 03 (contraire au brief), ou le déplacer dans un autre onglet.
- **`onPointerMove` est sur les quatre boutons** (le composant est partagé) : sans effet visible ailleurs que dans le hero. Alternative écartée : une prop réservée au hero, plus de code pour rien de visible.
- **Passer les autres boutons au métal** : non fait (hors périmètre). Le CSS est écrit pour `.hero .booking-button` ; l'étendre tient en un sélecteur, mais le tiroir, le menu et le bloc de fin ont d'autres fonds (sombres pour le bloc de fin), à regarder un par un.

### Non testé

- Un vrai Safari, un vrai téléphone (le survol y est coupé par `hover: hover`, seule la dérive reste), Firefox sous Windows ou Linux.
- La fluidité dans Chromium et WebKit : sans écran, leurs images sont trop espacées (37 à 216 ms) pour conclure ; mesurée dans Zen seulement.
- `pnpm lint` : pas de script ni d'ESLint dans le projet.

## Session du 22/12/2026, 10:45 : retouches de l'accueil

- Branche : `afk/2026-12-22-apropos-faq-gris`, partie du `main` local (`e876921`).
- Périmètre : la section « Retouches de l'accueil » de `docs/TODO.md`, brief [AFK-RETOUCHES-ACCUEIL.md](AFK-RETOUCHES-ACCUEIL.md). Cinq points.
- État de départ : arbre propre, hors le brief et la section de la TODO (à moi, ajoutés au premier commit). Un `pnpm dev` tourne sur 8817 depuis ce dossier : je m'en sers sans l'arrêter.

### Point 1 : « À propos » au-dessus de « Qui fait le travail » (fait)

- `app/page.tsx` : la section `#a-propos` passe entre « Refonte » et l'étendue noire de « Qui fait le travail ». Le commentaire dit maintenant où elle est.
- `app/content.ts` : `NAV` dans l'ordre de la page (Nos métiers, Refonte de site, À propos, Méthode, Le carnet) ; commentaire de `ABOUT` mis à jour. Pied de page inchangé.
- Espacements, mesurés (`order.mjs`, Chromium et WebKit, 1440 × 900 et 390 × 844) : du bas de « Refonte » au titre d'« À propos », 320 px ; du bas d'« À propos » au titre de « Qui fait le travail », 320 px. C'est l'écart des autres sections blanches. Du hero au titre des métiers : 200 px, le `padding-top` de `.services`, qui était déjà celui de la première version de la page, où les métiers suivaient le hero. Rien corrigé.
- Chaque lien `#…` du menu et du pied de page pose son titre à 200 px du haut (120 à 188 px sur téléphone), comme sur `main`. Aucune erreur en console.
- L'onglet « À propos » du menu de réglages vise `.people .avatar`, qui ne dépend pas de la place du bloc.
- Captures : `captures/retouches-accueil/ordre-{main,branche}-{cr,wk}-{1440,390}.png`.

### Point 2 : « Nos métiers », l'espace sous le titre et le noir plus tôt (fait)

- `app/globals.css` : `.services` retrouve `padding-bottom: max(160px, 28svh)`, la valeur d'avant `eb79b3a` (352 px du titre au premier bloc à 1440 × 900, avec les 100 px de l'étendue). Le commentaire d'alors (« assez profond pour lire le titre en clair quand le menu y arrive ») n'est plus vrai avec la nouvelle bascule : réécrit au lieu d'être restauré.
- `app/mode-shift.tsx` : la bascule observe `.services, .dark-stretch` au lieu de `.dark-stretch`, au même point (le milieu de l'écran). La section du titre des métiers touche la première étendue, donc la zone noire commence simplement plus haut. Un seul observateur, une seule classe : la sortie de l'étendue et la seconde étendue ne peuvent pas bouger. Pas de JavaScript ajouté.
- Mesures (`shift.mjs`, défilement par pas de 4 px, vers le bas puis vers le haut, Chromium et WebKit, 1440 × 900 et 390 × 844) :
  - entrée : sur `main`, le noir arrive quand le haut du titre « Six métiers… » est à 292 px du haut de l'écran (280 px sur téléphone) ; ici à 648 px (608 px), quand le haut de la section des métiers atteint le milieu ;
  - sortie de la première étendue (haut de « Refonte » au milieu de l'écran), entrée et sortie de la seconde : mêmes positions que sur `main`, à 2 px près ;
  - en remontant, chaque bascule revient au même endroit, à 4 px près (le pas de mesure). Pas de clignotement.
- Arrivée par le lien « Nos métiers » du menu : la section est en haut de l'écran, donc au milieu : la page est déjà noire.
- Sans JavaScript, rien ne pose `mode-dark` : la page reste blanche, comme avant.
- Planches de 12 images, du bas du hero au premier bloc : `captures/retouches-accueil/bascule-{main,branche}-{cr,wk}-{1440,390}.png`. Pendant la bascule, le bas du hero, qui a son propre fond blanc (`.on-light`), se détache franchement sur le noir qui monte.

### Point 3 : le gris très foncé à la place du noir (fait)

- Retenu : **`#111016`**, soit `oklch(0.178 0.012 288)` : la clarté de `#111111`, avec un soupçon du violet du cœur (teinte 288, celle de `#896eff`). Il se lit encore comme le noir du site. Il rejoint aussi le cœur et le fond de la fin de page, qui mélange déjà le violet à l'encre.
- Écartés (planche `captures/retouches-accueil/gris-candidats-{cr,wk}.png`, avec le noir actuel en première colonne) :
  - neutre `#111111` : le plus sage, sans lien avec le violet ;
  - froid `#0f1012` : proche du graphite du bouton du hero, un peu bleu à côté du cœur.

  Les trois se distinguent à peine à l'écran ; c'est voulu.
- Fichiers :
  - `app/tokens.css` : `--color-ink: #111016`, et le commentaire d'en-tête dit que `ink` s'écarte d'Altum, et où la valeur est recopiée ;
  - `app/globals.css` : `initial-value` de `@property --fg` (une variable n'y est pas permise) ;
  - `app/booking-drawer.tsx` : `cal-brand` du calendrier. `cal-brand-emphasis` (`#1f1f1f`, le survol) reste plus clair que la nouvelle encre : inchangé.
  - `design/` : pas touché.
- Restent en `#000` : les masques seulement (`grep`). Les ombres, le voile de la fin de page et le fond du tiroir restent en `rgba(0, 0, 0, …)`, comme le brief le demande. Le menu de réglages (`logo-switcher.css`), outil de travail, aussi.
- `--color-tone-medium` et `--color-fill-faint-inverse` ne sont utilisés nulle part hors de `tokens.css` : pas touchés.
- Ce qui avait été calculé pour du noir pur, revu :
  - **dessins des blocs métiers** (`sheet-illustrations.css`) : leurs valeurs « sur noir » décrivent un calcul de `screen`, pas le fond de la page ; ils sont posés sur les dégradés. Rien à changer. Sur le bloc de l'équipe, qui est sur l'encre, la planche ne montre aucune différence ;
  - **teintes noires du hero** (`[data-tint="black"]`) : elles suivent l'encre, donc le gris. Cohérent ;
  - **logo en `difference`** : sur le gris, le blanc inversé donne `#eeefe9` au lieu de `#ffffff` (mesuré dans WebKit) ; sur le blanc, il reste en noir pur `#000`. Écart à peine visible, laissé tel quel (voir « À valider ») ;
  - **fin de page** : `--ground` et `--veil` suivent l'encre ; le bas du voile rejoint toujours le pied de page sans raccord ;
  - **bouton du hero** : sur le hero blanc, rien ne change autour de lui.
- Contraste (`contrast.mjs`, couleurs calculées, Chromium et WebKit, 1440 × 900) :
  - sur blanc : texte principal 18,93:1, gris secondaire (`.subtle`, `.label`, 12 px compris) **5,70:1**, contre 6,71:1 avec le noir pur ;
  - sur le gris : texte 18,93:1, gris secondaire 8,07:1 (8,34:1 avant), pied de page compris.

  Partout au-dessus de 4,5:1.

### Point 4 : la FAQ en onglets (fait)

- Construction (`app/page.tsx`, section 9) :
  - au-dessus des questions, un `div.qf-options.faq-tabs` en `role="radiogroup"`, nommé « Thèmes de la FAQ » (`UI.faqTopics`). Il contient une radio par groupe, de `name="faq-group"`, dans un `label.qf-option`. Ce sont les pastilles des options du formulaire de qualification, reprises telles quelles : la radio masquée, le fond plein quand elle est cochée, l'anneau au focus. La première est cochée dans le HTML (`defaultChecked`) ;
  - chaque groupe garde son `h3`, devenu `visually-hidden` puisque l'onglet porte le même titre.
- `app/globals.css` :
  - un groupe affiché à la fois : les autres sont masqués par `.faq-groups:has(.faq-tabs > :nth-child(n) :checked) .faq-group:not(:nth-child(n of .faq-group))`, une ligne par groupe. Sans `:has()`, tout s'affiche ;
  - deux `shortcut:` en commentaire : un cinquième groupe demande une ligne de plus ; la recherche du navigateur (Cmd+F) ne trouve pas les groupes masqués ;
  - `.faq-group .label` est remplacé par `.faq-tabs`, mobile compris. Le filet entre deux groupes (`.faq-group:not(:last-child)`) est retiré : un seul groupe est visible, et il aurait doublé le filet du cadre.
- **WebKit** : il ne donne jamais le focus à une radio au clic (`document.activeElement` reste `body`). Après une flèche, il pose `:focus` mais pas `:focus-visible` : l'anneau disparaissait dès la première flèche. Dans WebKit, un onglet focalisé vient donc toujours du clavier : l'anneau y suit `:focus`, dans `@supports (font: -apple-system-body)`, test que seul WebKit passe. Chromium garde `:focus-visible`, et n'a pas d'anneau après un clic (vérifié).
- `app/content.ts` : `UI.faqTopics`, et le commentaire de `FAQ` (« folded and one group at a time »).
- Vérifications (`faq.mjs`, Chromium et WebKit, aux huit tailles) :
  - au chargement, seul le premier groupe est affiché ;
  - à la souris, le troisième onglet affiche le troisième groupe ;
  - au clavier : Tab depuis le bouton de la FAQ (Alt+Tab dans WebKit) arrive sur l'onglet coché, les flèches changent de groupe, et l'onglet porte l'anneau de 2 px ;
  - une question s'ouvre dans un autre onglet ;
  - sans CSS (feuilles retirées), les 19 questions sont visibles ;
  - le côté collant ne bouge pas d'un pixel au changement d'onglet (200 px du haut ; 201 px dans WebKit) ;
  - rien de la FAQ ne déborde. Les onglets tiennent sur une ligne dès 1440 px, sur deux de 390 à 1024 px, sur trois à 320 px.
- HTML servi (`curl`) : 19 `<summary>`, 19 réponses, 4 radios dont une `checked`. Le JSON-LD `FAQPage` est identique à celui de `main` (19 questions). Le brief disait 20 : il y en a 19.
- Captures : `captures/retouches-accueil/faq-{cr,wk}-{1440,390,320}-1.png` (au chargement), `-3.png` (troisième onglet), `-clavier.png` (anneau au clavier).
- **À signaler, hors périmètre** : à 390 et 320 px, la page déborde de 27 px sur la droite, sur `main` aussi. C'est le texte des blocs métiers (`.sheet-text`, jusqu'à 417 px de large à 390 px) ; pas touché.

### Point 5 : vérifications, `README.md` et journal (fait)

Outils dans `captures/outils-retouches-accueil/` (hors git), captures dans `captures/retouches-accueil/`. `main` servi depuis un worktree du scratchpad, sur 8951 ; la branche par le `pnpm dev` de Vincent, sur 8817.

- **Ordre** : point 1 (`order.mjs`).
- **Bascule des métiers** : point 2 (`shift.mjs`, planches avant et après). Dans **Zen** (`zen.mjs`, instance à part, profil jetable, cal.com bloqué) : quatre bascules, aux mêmes endroits que dans Chromium et WebKit, à 6 px près (pas de 8 px). La première se fait quand la section des métiers atteint le milieu de l'écran.
- **Gris** : point 3. Dans Zen, après la transition, le fond de la page vaut `rgb(17, 16, 22)` : l'`@property --fg` et la transition des couleurs marchent dans Firefox.
- **FAQ** : point 4 (`faq.mjs`, huit tailles, deux moteurs). Dans Zen : un seul groupe au chargement, le clic et les flèches changent de groupe, pas d'anneau après un clic.
- **Contraste** : point 3 (`contrast.mjs`), au moins 5,70:1 partout.
- **Huit tailles** (1920 × 1080, 1440 × 900, 1024 × 768, 992 × 768, 820 × 1180, 390 × 844, 320 × 640, 844 × 390), Chromium et WebKit (`final.mjs`) :
  - la page parcourue de haut en bas : `mode-dark`, `header-hero`, `header-metiers` et `header-closing` passent tous ;
  - aucune erreur en console ni avertissement d'hydratation ;
  - sans JavaScript : jamais de `mode-dark`, fond blanc partout, et les onglets de la FAQ marchent quand même (le deuxième affiche le deuxième groupe).
- **Mouvement réduit** : rien de ce qui a changé n'anime autre chose que la transition des couleurs, déjà là. Les mesures de bascule ont été faites en mouvement réduit.
- `pnpm exec tsc --noEmit` vert à chaque point. `pnpm lint` : pas de script ni d'ESLint dans le projet. `pnpm build` vert, dans un worktree du scratchpad, à `0e2c105` : page statique ; le HTML prérendu contient les 19 questions, les 4 radios et le JSON-LD, et le CSS contient `#111016`.
- `README.md` : une ligne sur l'encre, à la ligne des jetons d'Altum, puisqu'il dit que `design/` fait autorité. Il ne décrit pas la FAQ : rien ajouté pour elle.

### Fin de session

Fin : 11:25 (heure de la machine). Cinq points faits, aucun bloqué. Rien n'a été poussé, déployé ni fusionné. L'arbre principal reste sur `afk/2026-12-22-apropos-faq-gris`. Le `pnpm dev` de Vincent (8817) n'a pas été arrêté ; mon serveur de `main` (8951) est arrêté, mes worktrees et l'outil Zen du scratchpad supprimés.

Changements qui ne sont pas de moi, apparus dans l'arbre pendant la session, laissés tels quels et hors de mes commits : `app/apple-icon.png`, `app/favicon.ico`, `app/icon0.svg`, `app/icon1.png`, `public/web-app-manifest-192x192.png`, `public/web-app-manifest-512x512.png`.

### À valider

- **Le moment de la bascule** : la page passe au noir quand le haut de la section des métiers atteint le milieu de l'écran. Le haut du titre « Six métiers… » est alors à 648 px sur 900 (608 sur 844 au téléphone), contre 292 px sur `main`. Le noir est donc en place avant que le titre n'arrive au milieu. Le bas du hero, blanc, se détache franchement sur le noir qui monte. Alternative écartée : basculer plus tard, quand le titre lui-même passe le milieu ; il faudrait un élément de plus à observer, posé du titre au bas de la section.
- **Le gris** : `#111016` (violet). Écartés : `#111111` (neutre) et `#0f1012` (froid, proche du graphite du bouton). Planche : `captures/retouches-accueil/gris-candidats-cr.png`. Changer d'avis : trois endroits, cités au `README.md`.
- **Le logo en `difference`** : sur le gris, ses lettres blanches deviennent `#eeefe9`, l'inverse du gris ; sur le blanc, il reste en noir pur. À peine visible. Corriger demanderait de ne plus le mélanger sur ces fonds : non fait.
- **Le gris secondaire sur blanc** (`.subtle`, `.label`, 64 % de l'encre) passe de 6,71:1 à 5,70:1. Toujours au-dessus de 4,5:1, mais un peu plus pâle.
- **L'allure des onglets** : les pastilles du formulaire de qualification, telles quelles (gris clair, l'onglet actif plein). Alternative écartée : l'onglet actif plein, les autres en contour comme `.button-small`, une forme de plus dans la page. Ils passent à la ligne sous 1440 px : deux lignes de 390 à 1024 px, trois à 320 px.
- **L'anneau de focus dans WebKit** suit `:focus` au lieu de `:focus-visible`, sous un `@supports` que seul WebKit passe. Sans lui, l'anneau disparaissait dès la première flèche.
- **La recherche du navigateur** (Cmd+F) ne trouve pas les questions des onglets fermés. Il faudrait `hidden="until-found"` et un peu de JavaScript pour changer d'onglet à la découverte.

### Non testé

- **Zen** : l'anneau de focus au clavier. Dans l'instance pilotée, la fenêtre n'a pas le focus du système, et rien n'y est `:focus`, pas même un lien focalisé par script (`zen-focus.mjs`). Le changement d'onglet aux flèches, lui, marche.
- Un vrai Safari, un vrai téléphone, un lecteur d'écran (VoiceOver) sur le groupe de radios.

### À signaler, hors périmètre

- À 390 et 320 px, la page déborde de 27 px sur la droite, sur `main` aussi : le texte des blocs métiers (`.sheet-text`). Pas touché.

### Prochaines étapes suggérées

- Regarder la bascule sur un vrai écran et décider si elle doit attendre le titre.
- Valider le gris sur l'écran de Vincent : l'écart avec le noir dépend de l'écran.
- Corriger le débordement des blocs métiers sur téléphone.

## Session du 22/12/2026, 11:35 : la page contact et la fin de page

`main`, sans commit : tout reste dans l'arbre de travail, Vincent commitera par feature. Début : 11:35 (heure de la machine). Brief : [AFK-CONTACT-FIN-DE-PAGE.md](AFK-CONTACT-FIN-DE-PAGE.md). Périmètre : la section « La page contact et la fin de page » de la TODO, cinq points, trois features.

État de départ : `docs/TODO.md` modifié et le brief non suivi, à Vincent. Son `pnpm dev` tourne sur 8817 : utilisé, pas arrêté. Le témoin « avant » est une copie de `HEAD` dans le scratchpad, servie sur 8951.

Pour commiter par feature sans trier à la main : trois patchs, à poser dans l'ordre sur l'index seul. Vérifiés un par un sur une copie de `HEAD` : chacun s'applique, `tsc` est vert à chaque palier, et les trois ensemble donnent exactement l'arbre de travail (`app/` et `README.md`). Si un fichier est retouché après coup, la retouche reste dans l'arbre, à ajouter au commit voulu.

```bash
git apply --cached captures/contact-fin-de-page/feature-a-page-contact.patch && git commit
git apply --cached captures/contact-fin-de-page/feature-b-pied-de-page.patch && git commit
git apply --cached captures/contact-fin-de-page/feature-c-fin-de-page.patch && git commit
```

### Points 1 et 2, feature A : la page `/contact` et les transitions (fait)

Message proposé : `feat: move the form to a /contact page, its steps sliding into one another`

- Nouveaux : `app/contact/page.tsx`, `app/contact/contact.css`, `app/site-header.tsx`, `app/site-footer.tsx`, `app/maybe-link.tsx` (repris de `page.tsx`).
- `app/page.tsx` : en-tête, pied de page et section du formulaire retirés, commentaires renumérotés. `app/globals.css` : la section « 7. Form » ne garde que les pastilles, partagées avec la FAQ ; sections suivantes renumérotées (« 9. Closing », « 10. Footer ») ; deux règles du téléphone.
- `app/content.ts` : `CONTACT`, `UI.logoHome`, ancres en `/#…`, `CTA.href` et `REDESIGN.action` vers `/contact`, `ANCHORS.form` et `LABELS.form` retirés. `app/booking-button.tsx` : commentaire. `README.md`.
- `app/mode-shift.tsx` : une page sans hero retire la classe `header-hero` du `body`. Sur `/contact`, l'en-tête s'inverse donc tout seul, noir sur le blanc, blanc sur le pied de page.
- `app/qualification-form.tsx` : l'étape qui sort reste rendue, inerte, par-dessus la nouvelle, 300 ms. Seule la hauteur passe par un `element.animate` ; le reste est en CSS. Pas de View Transitions.
- Pendant une transition, un second clic est ignoré : un double clic n'avance que d'une étape, et le focus revient au titre.
- Ajout : sur petit écran, le titre de la nouvelle question est ramené à l'écran s'il en était sorti (`scrollIntoView`, `nearest`).
- Écart entre « Méthode » et « Le carnet » : 320 px, celui des autres sections blanches (148 sur téléphone).
- **FAQ** : tous les styles calculés et toutes les boîtes visibles sont identiques à `main` (`faq-same.mjs`). Ne changent que des positions d'éléments masqués, décalées de la hauteur du formulaire.

### Point 3, feature B : le pied de page (fait)

Message proposé : `feat: draw the footer's logo dark, on its grid, lit by the pointer`

- Nouveau : `app/footer-logo.tsx`. `app/site-footer.tsx` : l'utilise. `app/globals.css` : `.footer-logo` et la suite dans « 10. Footer », `uncover` supprimé, une règle du téléphone. `README.md`.
- Mesures par le navigateur (`measure-logo.mjs`) sur les tracés de `logos.ts`, pas dans la police : `brotli` manque à Python, et le navigateur donne les mêmes contours.

### Point 4, feature C : la fin de page (fait)

Message proposé : `feat: bring the hero's cloth and booking row to the closing section`

- Nouveau : `app/closing-fabric.tsx`. `app/button-fabric.tsx` : `weave` prend désormais une étoffe (`Cloth` : échelle, teinte, transparence), pour le bouton graphite, le bouton nacré et la fin de page. `app/booking-button.tsx` : la prop `hero` devient `cloth` (`graphite` ou `pearl`). `app/page.tsx` : `BookingRow`, partagée par le hero et la fin de page. `app/globals.css` : règles `[data-cta="fabric"]` étendues à `.closing`, bloc de la section « 9. Closing ». `README.md`.

### Point 5 : vérifications (fait)

Outils dans `captures/outils-contact-fin-de-page/`, captures et planches dans `captures/contact-fin-de-page/` (hors git).

- Huit tailles, Chromium et WebKit, deux pages : aucun débordement, aucune erreur ni avertissement d'hydratation.
- Liens : menu, pied de page et logo depuis `/contact` ; sur l'accueil, les ancres défilent sans recharger et le menu se ferme ; aucune ancre morte ; sans JavaScript, le bouton mène à `/contact`.
- Formulaire, deux moteurs : planches de 12 images par étape, aller et retour (`film-*.png`), erreurs, `aria-invalid` et `aria-describedby`, doubles clics, clavier seul de bout en bout, mouvement réduit (fondu sur place). Tiroir prérempli avec prénom, e-mail et les trois réponses.
- Pied de page : planche au repos et à quatre positions, dans les deux directions artistiques (`pied-*.png`) ; rien ne dépasse à 320 px.
- Fin de page sans WebGL, sans JavaScript et en mouvement réduit : fond identique à `main`, 0 d'écart, à 1440 et 1024 px. Hors de l'écran, aucun canvas ne dessine.
- Contraste au plus bas, deux moteurs, huit tailles, mesuré sur les pixels à quatre moments du tissu : titre 5,38:1 (4,91 sur `main`), cartouche 5,13:1, bouton nacré 12,42:1. Formulaire et page : 5,70:1.
- Zen : tissu, bouton, halo, étapes et erreurs, sans erreur en console.
- `tsc` vert, `pnpm build` vert dans une copie du scratchpad : `/` et `/contact` statiques.

### À valider

- **Textes de `CONTACT`**, mot pour mot :
  - titre de la page : « Contacter iloveagency, agence web à Montpellier » ;
  - description : « Dites-nous ce que vous voulez faire, puis choisissez un créneau. Premier échange offert, en visio et sans engagement. » ;
  - « Contact » ; « Vous écrivez à Gaël. » ; « Fondateur d’iloveagency. » ;
  - « L’agence » : « À Montpellier, et sur place dans l’Hérault et le Gard » ; « Les clients » : « France, Belgique et Suisse à distance » ;
  - « Étape 1 sur 4 » ; « À : Gaël » ;
  - « Indiquez votre prénom. » ; « Indiquez un e-mail valide. » ;
  - lecteurs d'écran : « iloveagency, accueil » (le logo sur `/contact`).

  Le paragraphe est celui du hero : « Un échange en visio avec Gaël. On vous dit par où commencer. »
- **« · 1 min »** reste affiché, à côté de « Étape 1 sur 4 ».
- **Le nom des étapes** n'est pas sous la barre : « Pour vous envoyer le rendez-vous » n'y tient pas.
- **Le bouton final** : « Réserver » avec un calendrier. Pas de rond ni de spinner, puisque le tiroir s'ouvre sans attendre ; pas d'« Envoyé ».
- **La carte du formulaire** : blanche sur la page blanche, avec l'ombre des cartes de « Méthode ». Écarté : une page grise comme la capture.
- **Le cœur assombri** : violet à 18 % et 32 % dans l'encre, contours dans ses deux violets.
- **La grille** : un pas de 25 unités, un huitième des capitales ; le carré du cœur fait huit cases. Deux huitièmes sur téléphone. **Tracés** : capitales, minuscules, ligne de base, descente ; le point du i ; le carré du cœur, son axe et la droite de ses deux coupes en vis-à-vis ; un cercle dans e et dans c.
- **Le halo** : 280 px, lettres en blanc, tracés en violet clair.
- **Le tissu de la fin de page** : du violet à 24 % au violet à 84 % dans l'encre. Il recouvre le haut du faisceau, qui en ressort plus bas.
- **Pas de bloc violet sur `/contact`**, et **aucun lien vers `/contact`** dans le menu ni le pied de page : on y arrive par « Montrez-nous votre site ».

### Non testé

- Un vrai Safari, un vrai téléphone, VoiceOver, le remplissage automatique des champs.
- Le calendrier cal.com affiché dans WebKit (voir ci-dessous) : seule l'adresse préremplie y est vérifiée. Dans Chromium, il s'affiche.

### À signaler, hors périmètre

- **WebKit de test** : la page se fige environ cinq secondes après son chargement, quand l'embed cal.com est préchargé. **Même chose sur `main`** (`wk-cal.mjs`). Peut-être propre à ce WebKit piloté : à vérifier dans Safari.
- Si l'accueil est ouvert avec un paramètre (`/?utm_source=…`), un lien `/#ancre` recharge la page une fois.

### Fin de session

Fin : 11:56 (heure de la machine). Cinq points faits, aucun bloqué. Rien commité, indexé, poussé ni déployé. Le `pnpm dev` de Vincent (8817) n'a pas été arrêté ; mon serveur (8951) et mes copies du scratchpad sont supprimés.

Prochaines étapes suggérées : ouvrir le tiroir dans Safari, relire les textes de `CONTACT`, puis commiter avec les trois patchs.

## Session du 23/12/2026, 08:12 : la page « Sites web »

Branche `afk/2026-12-23-page-sites-web`, créée depuis le `main` local (`8a83ac5`). Début : 08:12 (heure de la machine). Brief : [AFK-PAGE-SITES-WEB.md](AFK-PAGE-SITES-WEB.md). Périmètre : la section « La page Sites web » de la TODO, cinq points. La page « Produits et applications » suit, dans sa propre session, à la demande de Vincent.

État de départ : `docs/TODO.md` modifié et les deux briefs non suivis, à Vincent. Son `pnpm dev` tourne sur 8817 : utilisé, pas arrêté. Le témoin est une copie de `main` dans le scratchpad, servie sur 8951.

### Point 1 : la route, les morceaux partagés, le hero (fait)

- Sortis de `app/page.tsx` : `app/placeholder.tsx`, `app/booking-row.tsx`, `app/closing.tsx`, `app/faq-item.tsx`.
- `app/content.ts` : `href` facultatif sur un métier, repris par le bloc de l'accueil et par le pied de page ; `WEBSITES`.
- `app/services/sites-web/page.tsx` et `sites-web.css`. Le haut de page porte la classe `.service-hero`, pas `.hero`.
- `app/globals.css` : le bouton, sa carte et le dégradé étendus à `.service-hero`. `app/mode-shift.tsx` : l'en-tête reste blanc sur le dégradé, dès le HTML (`header-hero` gardée, `:has(.service-hero)`), et passe au noir sur le pied clair, sur le carré gris et, au téléphone, sur le bouton nacré, aussi large que l'écran.
- Sans JavaScript, l'en-tête de cette page reste en haut, sur le hero, au lieu de suivre le défilement : rien ne pourrait changer sa couleur.
- La carte de Gaël est plus sombre que le dégradé (encre à 20 %), comme les dessins des blocs : en blanc à 10 %, comme en fin de page, son texte perdait en contraste.
- Vérifié : accueil et `/contact` identiques à `main` (HTML, styles calculés, pixels), dans Chromium et WebKit, hors les deux liens.

### Point 2 : logos clients, types de sites, ce qui est compris (fait)

- Logos : six rectangles fixes, de largeurs différentes ; deux rangs de trois au téléphone.
- Types de sites : les cartes de la méthode, un carré gris à la place du numéro. Ce qui est compris : trois lignes entre filets, une liste à puces dans chacune.
- `app/globals.css` : `.rows li` devient `.rows > li`, pour qu'une liste puisse tenir dans une ligne. L'accueil ne change pas.

### Point 3 : déroulé, outils, développement (fait)

- Déroulé : une liste ordonnée, une ligne par étape, dans les tiers de la page : l'étape, « De notre côté », « De votre côté ». Le cœur et la puce vide des blocs métiers les distinguent, avec la place et le ton. Au téléphone, l'un sous l'autre.
- Outils : six noms en deux colonnes. Développement : quatre points, dont deux par référence à `REDESIGN`, et un carré gris en hauteur.
- Un cinquième point, « Le suivi », a été écrit puis retiré : il répétait le déroulé.

### Point 4 : témoignages, réalisations, FAQ, fin de page (fait)

- Témoignages : les cartes d'« À propos », un rond gris et des textes d'attente. Réalisations : une grande image et deux petites, sans cadre ni lien.
- FAQ : les sept questions du groupe « Refaire son site », par référence, et deux nouvelles dont la réponse est dans `TEAM`. Ni onglets, ni `FaqSchema`.
- Fin de page : `app/closing.tsx`, sans variante.

### Point 5 : vérifications, documentation (fait)

Outils dans `captures/outils-page-sites-web/`, captures et planches dans `captures/page-sites-web/` (hors git). À regarder d'abord : `sites-web-cr-1440.png`, `sites-web-cr-390.png` (et les mêmes en `wk`), `haut-de-page-sites-web-cr.png`. Sur les pages entières, l'étendue sombre est peinte telle qu'on la voit au défilement.

- Accueil et `/contact` : HTML, styles calculés, boîtes et pixels identiques à `main`, à 1440 et 390 px, dans Chromium et WebKit, tissus masqués. Seuls changent les deux liens.
- Huit tailles, deux moteurs : aucun débordement, aucun titre coupé, aucune erreur en console ni d'hydratation. Corrigés en route : un titre du déroulé coupé à 820 px (l'étape passe au-dessus de ses deux côtés sous 992 px), la bande de logos à 320 px.
- Contraste du hero, sur les pixels, grain compris, huit tailles, deux moteurs, dégradés désaturés et vifs, DA Serif et Sans, bouton tissu et plat : 4,54:1 au plus bas (le paragraphe, à 820 px), carte de Gaël 4,79:1, bouton 12,42:1. Reste de la page : 5,70:1 sur le clair, 8,07:1 sur le sombre.
- En-tête : lisible à chaque arrêt du défilement, tous les 40 à 80 px, de 390 à 1920 px ; blanc à chaque image du chargement ; sans JavaScript, blanc sur le hero.
- Bascule : sombre quand le déroulé tient le milieu de l'écran, et seulement là.
- Liens entrants et sortants, `/services` en 404, aucune ancre morte. Bouton du hero, de la fin de page, de la FAQ et du menu : le tiroir s'ouvre, le focus revient. Sans JavaScript : `/contact`.
- Un seul `h1`, titres dans l'ordre, tout au clavier avec un anneau visible.
- Zen : haut de page, carré gris, blanc, déroulé, fin de page, tiroir, sans erreur.
- `tsc` vert ; `pnpm build` vert dans une copie du scratchpad : `/`, `/contact` et `/services/sites-web` statiques.

### À valider : les textes, mot pour mot

Entre parenthèses, d'où vient l'affirmation. Les textes repris par référence ne sont pas recopiés ici.

- **Métadonnées** : « Création et refonte de site internet à Montpellier » ; « On crée votre site ou on refait celui que vous avez : message, design, technique et référencement. Agence web à Montpellier, premier échange offert. » (`REDESIGN`, FAQ, `ABOUT`)
- **Hero** : « Un site clair, à votre image, qui mène à la prise de contact. » (métier `web`) ; « On refait votre site en une fois : le message, le design, la technique et le référencement. Et si vous n’en avez pas encore, on construit les premières pages. » (`REDESIGN`, FAQ « à partir de zéro »)
- **Types de sites** : « Pour les entreprises qui comptent sur leur site pour trouver des clients. » (FAQ, « Avec quelles entreprises »)
  - « PME » : « Le site existe, mais il amène peu de demandes. On clarifie votre offre, et le parcours mène à la prise de contact. » (métier `web`)
  - « Start-up ou éditeur SaaS » : « On comprend en quelques secondes ce que fait votre produit, et pour qui. On a monté des SaaS de A à Z, et on applique les mêmes méthodes. » (`REDESIGN`, `TEAM`)
  - « Cabinet ou société de services » : « Vos services, expliqués dans des pages qui répondent aux vraies recherches de vos clients. » (métier `seo`)
- **Ce qui est compris** : « Le site en entier, SEO et GEO compris. » (`REDESIGN`)
  - « Message et contenus » : « Ce que vous vendez, et à qui, compris en quelques secondes » (`REDESIGN`) ; « Les textes, réécrits quand il le faut » (FAQ, prix) ; « Les contenus utiles de votre site actuel, conservés » (FAQ, référencement)
  - « Design » : « Dessiné pour vous, à votre image » ; « Sur téléphone comme sur ordinateur » ; « Un parcours qui mène à la prise de contact » (`REDESIGN`, métier `web`)
  - « Développement et mise en ligne » : « Des pages rapides, que Google et les IA peuvent lire » (`REDESIGN`) ; « Chaque ancienne adresse redirigée vers la nouvelle » ; « Votre site actuel en ligne jusqu’à la bascule » ; « L’indexation et les positions, surveillées ensuite » (FAQ)
- **Déroulé du projet**, sous le titre de « Méthode » ; « De notre côté », « De votre côté » :
  - « Premier échange » : « On regarde votre site et vos outils, et on vous dit par où commencer. » / « Vous nous parlez de vos clients et de vos objectifs. En visio, sans engagement. » (`METHOD`, FAQ)
  - « Devis » : « On chiffre le projet, avec ce qui est compris et le calendrier. » / « Vous recevez un devis détaillé avant de vous engager. » (`METHOD`, FAQ)
  - « Textes et design » : « On travaille votre message et on dessine vos pages, sur téléphone comme sur ordinateur. » / « Vous validez les textes et le design avant le développement. » (`TEAM`, `REDESIGN`, `METHOD`)
  - « Développement » : « La personne qui a dessiné votre site le construit. » / « Votre site actuel reste en ligne jusqu’à la bascule. » (`TEAM`, FAQ)
  - « Mise en ligne et suivi » : « On met le site en ligne, puis on regarde ce qui fonctionne et on corrige. » / « Vos équipes sont formées pour modifier le site. » (`METHOD`, FAQ)
- **Outils** : « Ce qu’on utilise pour votre site. » **La liste est la seule chose que `content.ts` n'affirme pas** : Figma, Next.js, React, TypeScript, Vercel, Google Search Console.
- **Développement** : « Un site à vous, que vos équipes peuvent modifier. » ; « La propriété. » « Le code et les données sont à votre nom. » (`TEAM`) ; « L’autonomie. » « On forme vos équipes pour changer un texte ou une image sans passer par nous. » (FAQ)
- **Témoignages** : « Ce qu’en disent nos clients. » ; « Citation à venir. » ; « Nom » ; « Rôle, entreprise ». **Réalisations** : « Quelques sites qu’on a faits. » ; « Nom du projet » ; « Ce qu’on a fait, en une ligne. » (textes d'attente)
- **FAQ**, deux questions nouvelles (`TEAM`) :
  - « Qui va travailler sur notre site ? » « Ceux que vous rencontrez au premier rendez-vous, sans commercial entre vous et nous. Une personne s’occupe du design et du développement, une autre de votre message, de vos pages et de votre visibilité. Notre réseau nous rejoint quand le projet demande d’autres compétences. »
  - « À qui appartiendra le site ? » « À vous. Le code et les données sont à votre nom. »

### À valider : les choix

- **Ce qu'il manque pour les sections grises** : 6 logos (SVG, environ 32 px de haut) ; 3 témoignages (citation, nom, rôle, entreprise, portrait carré de 192 px au moins) ; 3 réalisations (nom, une ligne), une image presque carrée (1 820 × 1 860 px) et deux en 4:3 (900 × 675). Pour le reste : le hero en 16:9 (2 750 × 1 550, et un cadrage 3:4 pour le téléphone), les trois types de sites en 4:3, le développement en 4:5.
- **Hero** : le texte dans les deux tiers de droite, le libellé dans le premier. Écarté : un titre centré, comme le hero de l'accueil.
- **Types de sites** en cartes ; écarté : des lignes, déjà prises par la section suivante. **Ce qui est compris** en lignes à puces ; écarté : trois colonnes.
- **Déroulé** en trois colonnes ; écarté : les cartes numérotées de « Méthode », trop étroites pour deux textes.
- **Outils** en deux colonnes ; écarté : une bande de logos, comme celle du haut.
- **Réalisations** : une grande, deux petites ; écarté : trois cartes de plus.
- **Le menu** n'a pas de lien vers cette page. **Pas de `FaqSchema`** : ces réponses sont déjà balisées sur l'accueil.
- **Sans JavaScript**, l'en-tête reste en haut de cette page au lieu de suivre le défilement.

### Non testé

- Un vrai Safari, un vrai téléphone, un lecteur d'écran (VoiceOver).
- Le calendrier cal.com dans le tiroir : bloqué pendant les tests, seule l'ouverture est vérifiée.

### Fin de session

Fin : 08:29 (heure de la machine). Cinq points faits, aucun bloqué. Rien n'a été poussé, déployé ni fusionné. Le `pnpm dev` de Vincent (8817) n'a pas été arrêté.

## Session du 23/12/2026, 08:30 : la page « Produits et applications »

Branche `afk/2026-12-23-page-applications`, créée depuis `afk/2026-12-23-page-sites-web` (`e25f93e`), dont les cinq points sont cochés : la page « Sites web » n'est pas encore sur `main`. Fusionner celle-ci apporte donc les deux pages. Début : 08:30 (heure de la machine). Brief : [AFK-PAGE-APPLICATIONS.md](AFK-PAGE-APPLICATIONS.md). Périmètre : la section « La page Produits et applications » de la TODO, cinq points.

Enchaînée sur la session précédente, à la demande de Vincent : il n'a donc pas retouché « Sites web » entre les deux. Le témoin (8951) est passé à l'état de la branche de départ.

### Point 1 : la route, les morceaux communs, le hero (fait)

- Mis en commun dans `app/services/`, avec leurs styles dans `services.css` : `service-hero.tsx`, `client-logos.tsx`, `project-steps.tsx` (déroulé), `testimonials.tsx`, `works.tsx`, `service-faq.tsx`, `section-head.tsx`. Restent dans `sites-web/` : les types de sites, ce qui est compris, les outils, le développement.
- `app/content.ts` : `APPS`, le `href` du métier `outils`, et `PROOF`, les textes d'attente communs.
- Le bouton : `label` facultatif sur `BookingButton`, `BookingRow` et `Closing`, passé au tiroir par `open(prefill, title)`.
- L'en-tête, sur le pied violet : noir, comme sur « Sites web », alors qu'il reste blanc sur le bloc de l'accueil. Mesuré sur le dégradé : à partir de 57 % de la hauteur, l'encre l'emporte (5,9:1 en bas, contre 3,2:1 pour le blanc). Au point de croisement, aucun des deux ne dépasse 4,4:1, sur quelques pixels de défilement.
- Vérifié : accueil et « Sites web » identiques à avant (HTML, styles, pixels), dans Chromium et WebKit, hors les deux nouveaux liens.

### Point 2 : logos, quatre produits, ce qu'une bonne application doit réussir (fait)

- Quatre cartes, deux par deux sous 1200 px, une par ligne au téléphone. Chacune dit à qui le produit sert et ce qu'il remplace.
- Quatre points entre filets, sans image : la suite de la page en a beaucoup.

### Point 3 : l'étude de cas (fait)

- Une liste ordonnée, entière à l'écran, sans JavaScript : ordinateur et téléphone, téléphone et ordinateur, puis un ordinateur seul sur toute la largeur. Dans une même rangée, les deux images ont la même hauteur.
- Sous 992 px, les deux téléphones se suivent côte à côte, entre les ordinateurs.
- Les carrés sont à 14 % de blanc sur le noir de la page : ceux des sections claires s'y perdaient.

### Point 4 : de « Ce qu'on prend en charge » à la fin de page (fait)

- Six points en trois colonnes entre filets, puis le déroulé partagé avec « Sites web », en clair, avec ses propres étapes.
- « Travailler ensemble » reprend le cadre de l'accueil, ses engagements arrêtés au lieu de défiler.
- FAQ : sept questions, dont trois par référence. Leurs réponses ne sont pas balisées (`FaqSchema`).
- Corrigé en route : à 320 px, un des deux téléphones de l'étude de cas s'étirait de 13 px hors de sa colonne ; à 820 px, « Créer une application : » touchait le filet de la FAQ, d'où « Créer son app : ».

### Point 5 : vérifications, documentation (fait)

Outils dans `captures/outils-page-applications/`, captures dans `captures/page-applications/` (hors git). À regarder d'abord : `cote-a-cote-1440.png` (les deux pages de métier), `produits-et-applications-cr-1440.png` et `-390.png` (et les mêmes en `wk`), `haut-de-page-produits-et-applications-cr.png`.

- Accueil, `/contact` et « Sites web » : HTML, styles, boîtes et pixels identiques à la branche de départ, à 1440 et 390 px, dans Chromium et WebKit, tissus masqués. Seuls changent les nouveaux liens.
- Huit tailles, deux moteurs : aucun débordement, aucun titre coupé, aucune erreur en console ni d'hydratation.
- Contraste du hero, sur les pixels, métal brossé compris, huit tailles, deux moteurs, dégradés désaturés et vifs, DA Serif et Sans, bouton tissu et plat : 4,72:1 au plus bas (le paragraphe), carte de Gaël 5,17:1, bouton 12,29:1. Reste de la page : 5,70:1 sur le clair, 8,07:1 sur le sombre.
- En-tête : au-dessus de 4,5:1 à chaque arrêt, tous les 40 à 60 px, à 1440, 820 et 390 px. Pendant le point 1, avec un pas de 20 px, un seul arrêt à la limite : « Menu », affiché 4,5:1 mais juste en dessous, à 820 px, là où l'en-tête passe du blanc au noir. Blanc à chaque image du chargement ; sans JavaScript, blanc sur le hero.
- Bascule : sombre pendant l'étude de cas, et seulement là.
- Bouton : « Parlons de votre application » dans le hero, la FAQ, la fin de page et le titre du tiroir ouvert depuis eux. « Parlons de votre site » depuis le menu, même juste après, l'accueil et « Sites web ». Le formulaire de `/contact` ouvre le tiroir sans libellé, donc avec celui du site : lu dans le code, pas rejoué.
- Liens entrants et sortants, `/services` en 404, aucune ancre morte. Sans JavaScript, le bouton mène à `/contact`.
- Un seul `h1`, titres dans l'ordre, 17 arrêts sur 17 au clavier avec un anneau visible (Chromium).
- Zen : haut de page, carré gris, blanc, étude de cas, fin de page, tiroir, sans erreur.
- « Android » n'apparaît nulle part dans `app/`.
- `tsc` vert ; `next build` vert dans une copie du scratchpad : `/`, `/contact` et les deux pages de métier statiques.

### À valider : les textes, mot pour mot

Entre parenthèses, d'où vient l'affirmation ; « général » : vrai de toute application. Les textes repris par référence ne sont pas recopiés.

- **Métadonnées** : « Création d’application sur mesure à Montpellier » ; « Outil interne, espace client, SaaS ou app iOS : on cadre le besoin, puis on construit par étapes. Agence à Montpellier, premier échange offert. » (métier `outils`, FAQ, `ABOUT`)
- **Bouton** : « Parlons de votre application » (brief). `/contact`, où il mène sans JavaScript, dit encore « Parlons de votre site ».
- **Hero** : « On crée l’application qui manque à votre entreprise. » (`HERO`) ; « Des fichiers partout, et aucun logiciel qui colle à votre métier ? On construit votre outil interne, votre espace client, votre SaaS ou votre app iOS, étape par étape. » (métier `outils`, FAQ)
- **Quatre produits** : « Ce qu’on construit, et pour qui. »
  - « Outil interne » : « Pour votre équipe. Il remplace les fichiers éparpillés et les demandes recopiées à la main. » (métiers `outils` et `ia`)
  - « Espace client » : « Pour vos clients. Ils voient où en est leur dossier, au lieu de vous écrire pour le savoir. » (général)
  - « SaaS » : « Pour les entreprises de votre secteur. Un logiciel en ligne, à la place des fichiers que chacune tient de son côté. » (général)
  - « App iOS » : « Pour ceux qui travaillent avec leur iPhone. Une app qui s’ouvre d’un geste, au lieu d’un site à retrouver. » (général)
- **Ce qu’elle doit réussir** : « Une bonne application sert des gens pressés. » (général)
  - « Le besoin avant les écrans. » « Qui s’en sert, pour faire quoi, et à quel moment de la journée. Les écrans viennent après. » (général)
  - « Les écrans qu’on oublie. » « L’inscription, la liste encore vide, l’erreur, le réseau lent : ils se dessinent aussi. » (général)
  - « Le lien avec vos outils. » « Une application isolée oblige à tout saisir deux fois. On part de vos outils actuels. » (général, puis FAQ)
  - « La mise en ligne, dès le départ. » « Apple examine chaque app avant de la publier. Ça se prépare dès les premiers écrans. » (général)
- **Étude de cas**, textes d'attente : « À raconter, en deux phrases. » ; « L’idée », « Les utilisateurs », « Les écrans », « Le développement », « La mise en ligne ».
- **Ce qu’on prend en charge** : « Du besoin à la mise en ligne, et après. »
  - « Le cadrage » : « On met le besoin au clair avec vous, avant de dessiner quoi que ce soit. » (FAQ)
  - « Le design » : le texte de `REDESIGN`.
  - « Le développement » : « On construit par étapes, une fois le design validé. » (FAQ, `METHOD`)
  - « Les outils reliés » : « Ce qui est saisi d’un côté arrive de l’autre, sans rien recopier. » (métier `ia`)
  - « L’automatisation » : « Créer la fiche client, prévenir la bonne personne, relancer : ça peut se faire tout seul. » (FAQ, « Que peut-on automatiser »)
  - « Le suivi » : « Après la mise en ligne, on regarde ce qui fonctionne et on corrige. » (`METHOD`)
- **Déroulé du projet** ; « De notre côté » / « De votre côté » :
  - « Premier échange » : « On regarde les outils et les fichiers que vous utilisez, et on vous dit par où commencer. » / comme « Sites web » (`METHOD`)
  - « Devis » : comme « Sites web ».
  - « Cadrage et design » : « On cadre le besoin, puis on dessine les écrans. » / « Vous validez le design avant le développement. » (FAQ, `METHOD`)
  - « Développement » : « La personne qui a dessiné votre application la construit, étape par étape. » / « Le code et les données sont à votre nom. » (`TEAM`, FAQ)
  - « Mise en ligne et suivi » : « On met l’application en ligne, puis on regarde ce qui fonctionne et on corrige. » (`METHOD`) / « Vous nous dites ce qui manque et ce qui gêne, à l’usage. » (**déduit** : `content.ts` ne dit pas ce que fait le client à cette étape)
- **Travailler ensemble** : « Vous parlez à ceux qui font votre application. », puis le texte de `TEAM`
  - « La même personne dessine votre application et la construit. » (`TEAM`)
  - « Produit. » « Gaël a monté des SaaS from scratch et mené la growth de scale-ups SaaS. » (`ABOUT`)
  - Engagements nouveaux : « Devis avant de vous engager » (FAQ) ; « Design validé avant le code » (`METHOD`). Ils remplacent « SEO prévu dès le départ » et « Zéro dépendance à la pub », qui parlent d'un site.
- **Réalisations** : « Quelques applications qu’on a faites. »
- **FAQ** : « Créer son app : vos questions. »
  - « Combien coûte une application ? » « Le prix d’une application dépend du nombre d’écrans, du design et des fonctions à développer. On le chiffre après un premier échange, offert. Vous recevez un devis détaillé avant de vous engager. » (FAQ, prix d'une refonte, « pages » devenu « écrans »)
  - « Combien de temps faut-il pour créer une application ? » « La durée dépend surtout du nombre d’écrans et de la vitesse de validation. Le calendrier est écrit dans le devis. » (FAQ, durée d'une refonte)
  - « À qui appartiendra l’application ? » « À vous. Le code et les données sont à votre nom. » (`TEAM`)
  - « On a déjà une équipe tech. Peut-elle travailler avec vous ? » « Oui. Et si elle est sous l’eau, des PM, des PO et des développeurs freelances de notre réseau peuvent la renforcer. » (métier `equipe`)
- **Fin de page** : « Un outil vous manque ? On vous dit par où commencer. » (`METHOD`)

### À valider : les choix

- **Ce qu'il manque pour l'étude de cas** : un projet et le droit d'en parler, puis deux phrases par étape. Cinq images : trois d'ordinateur en 16:10 (environ 2 100 × 1 310 px pour deux d'entre elles, 2 750 × 1 720 pour la dernière), deux de téléphone en 9:19,5 (environ 900 × 1 950). Quatre images en 4:3 pour les produits. Pour les logos, témoignages et réalisations, voir la session « Sites web ».
- **Quatre produits** en cartes ; écarté : des lignes, prises par la section suivante.
- **Ce qu'elle doit réussir** en lignes entre filets ; écarté : quatre cartes de plus.
- **Étude de cas** en mosaïque d'ordinateurs et de téléphones ; écarté : une image et un texte par ligne, en alternance.
- **Ce qu'on prend en charge** en trois colonnes entre filets ; écarté : les listes à puces de « Sites web ».
- **Travailler ensemble** dans le cadre de l'accueil, sans défilement ; écarté : une image à côté des lignes, comme « Développement » sur « Sites web ».
- **Les liens d'une page de métier à l'autre** : aucun, hors pied de page. Le menu ne change pas.
- **À 820 px**, le bouton de la FAQ passe sur trois lignes, note comprise : son libellé est plus long que celui du site.

### Non testé

- Un vrai Safari, un vrai téléphone, un lecteur d'écran (VoiceOver).
- Le calendrier cal.com dans le tiroir : bloqué pendant les tests, seule l'ouverture est vérifiée.

### Fin de session

Fin : 08:43 (heure de la machine). Cinq points faits, aucun bloqué. Rien n'a été poussé, déployé ni fusionné. Le `pnpm dev` de Vincent (8817) n'a pas été arrêté.

Fichiers touchés : `app/services/` (nouveaux morceaux communs, `services.css`, les deux pages), `app/content.ts`, `app/booking-button.tsx`, `app/booking-row.tsx`, `app/booking-drawer.tsx`, `app/closing.tsx`, `README.md`, `design/DESIGN.md`, `docs/TODO.md` et ce journal.

Prochaines étapes : relire les textes des deux pages, puis fusionner cette branche dans `main` (elle contient aussi « Sites web »), et réunir les images et les preuves qui manquent.

## Session du 23/12/2026, 16:08 : l'horizon de l'accueil

- Branche : `afk/2026-12-23-horizon`, partie de `main` (`59c85ac`)
- Début : 16:08
- Périmètre : la section « L'horizon » de `docs/TODO.md`, d'après `docs/AFK-HORIZON.md`
- **Worktree à part** : au démarrage, la session « Bouton stylé avec tissu » écrivait dans `app/globals.css`, dans le dossier du projet. Je lui ai rendu `main` aussitôt et j'ai travaillé dans un worktree, dans le scratchpad. Aucun de ses changements n'est dans mes commits. Les mesures comparent donc à `main` commité, pas à son bouton en cours.

### Point 1, l'étendue sombre : fait

- Fichiers : `app/page.tsx`, `app/globals.css`, `app/mode-shift.tsx`.
- Une enveloppe `.night.on-dark`, du titre des métiers à « À propos ». Son fond est dans le HTML servi : sans JavaScript, l'étendue est sombre aussi.
- Écarts identiques à `main` à 1440 px, titre par titre. Au téléphone, l'écart après les blocs métiers et celui avant « Méthode » passent de 360 à 188 px : ils étaient doublés pour le changement de fond, qui n'existe plus. C'est l'écart de toutes les autres sections.
- « Refonte » : image d'attente à 14 % du blanc, comme l'étude de cas de la page « Produits et applications ».

### Point 2, l'horizon de l'entrée : fait

- Fichiers : `app/page.tsx` (`Horizon`), `app/globals.css` (`.horizon`).
- Un élément décoratif sur le bord haut de `.night`, 75 % de l'écran de haut, deux `radial-gradient` : la planète (encre, violet profond, bord net), puis son halo (blanc au ras du bord, violet pâle, violet du logo, transparent). Comme dans la vidéo 1, le halo blanchit contre la planète.
- Tout le mouvement tient dans `scaleY`, de 0 à 1, pendant que l'enveloppe monte de 80 % de l'écran, en `cubic-bezier(0.6, 0, 0.6, 1)` : départ lent, pour laisser le bouton, puis plus vite que la page.
- Le centre des dégradés est 40 % sous le bord : centrée sur le bord, l'ellipse épaississait trop le violet sur les côtés, et n'y finissait pas en encre pure.
- Au repos, identique au pixel à `main` aux huit tailles, dans Chromium et WebKit (tissus masqués).
- Bouton du hero intact jusqu'à 0,26 écran de défilement à 1440 × 900 et 0,36 à 390 × 844 ; 0,22 au pire (820 × 1180). Il reste cliquable ensuite : l'horizon ne prend pas la souris.

### Point 3, l'horizon de la sortie : fait

- Le même élément, retourné par `scale: 1 -1` sous le bord bas, 65 % de l'écran de haut, joué à l'envers et régulièrement.
- Il ne finit de s'aplatir que 30 % d'écran après être sorti par le haut : plat, son halo s'éteindrait avant d'atteindre l'en-tête.
- L'espace au-dessus de « Qui fait le travail » passe à la moitié de l'écran au moins (`max(320px, 50svh)`, 148 px au téléphone sans horizon). Le halo reste à 19 px au moins du libellé (320 × 640), 26 à 1440 × 900.

### Point 4, l'en-tête sur les deux horizons : fait

- Fichiers : `app/mode-shift.tsx`, `app/globals.css`, `app/page.tsx`. Toujours `watchPoint`, avec deux repères invisibles dans l'horizon, qui grandissent avec lui : `.horizon-dark` (jusqu'au bord de la planète, à l'aplomb du logo) et `.horizon-violet` (du halo à l'encre pure).
- Encre sur le halo, blanc sur la planète, sans `difference` tant qu'il reste du violet sous le logo ou « Menu ». Une première version la reprenait trop tôt : le « i » virait à l'olive au téléphone.
- Le cœur, violet sur violet, prend la couleur des lettres, en deux tons, comme sur les blocs métiers.

### Point 5, vérifications et documentation : fait

- Fichiers : `design/DESIGN.md` (« Le basculement de mode », mouvement, sections, règle 2), commentaire de `app/mode-shift.tsx`. `README.md` ne décrit rien de ce qui change.
- Deux corrections trouvées en vérifiant : le carré gris de « Sites web » avait changé de ton avec celui de « Refonte » (même classe) ; sans JavaScript, l'en-tête restait en `difference` sur le violet, donc l'horizon n'y apparaît plus et le bord est droit.

| Contrôle | Résultat |
| --- | --- |
| Au repos, huit tailles, Chromium et WebKit | identique au pixel à `main`, tissus masqués ; heros 01 à 03 aussi, à 1440 et 390 px |
| Les deux passages, tous les 40 px, descente puis remontée | identiques au pixel dans les deux sens, aucun saut de l'arc |
| En-tête, tous les 20 px | au moins 4,5:1, sauf un à trois relevés de suite, au moment où il bascule. Minimum : 1,5 à l'entrée et 1,2 à la sortie à 1440 px ; 1,2 et 1,1 à 390 px |
| « Refonte » / « À propos » / « Qui fait le travail » | 8,05:1 / 7,19:1 / 5,69:1 au plus bas |
| Blocs métiers | maintien, bascule et pixels identiques à `main` à 1440 et 390 px |
| Ancres du menu et liens directs | titre au même endroit, aucun horizon à l'écran |
| Pages de métier et `/contact` | mêmes éléments, styles et boîtes ; écart de rendu de 3/255 au plus dans Chromium, nul dans WebKit |
| Mouvement réduit, sans JavaScript, sans `animation-timeline` | bord droit, étendue sombre, textes lisibles |
| Huit tailles | aucun débordement, aucune erreur en console ni d'hydratation |
| `tsc --noEmit`, `pnpm build` (copie dans le scratchpad) | passent |

**Cadence** à 1440 × 900, écran à 60 Hz, deux passages par version :

| | Entrée, `main` | Entrée, horizon | Sortie, `main` | Sortie, horizon |
| --- | --- | --- | --- | --- |
| Zen | 60 et 59,6 | 60 et 60 | 60 et 60 | 60 et 60 |
| Chromium | 48 et 58 | 60 et 60 | 59 et 60 | 60 et 60 |
| WebKit (Playwright) | 38 et 24 | 34 et 37 | 58 et 59 | 60 et 60 |

L'entrée est lente dans le WebKit de test avec ou sans horizon : le tissu du hero y est encore à l'écran.

### À valider : les choix

Tout se compare dans `captures/horizon/` (dossier non versionné) : `planche-*`, `video-*`, `reglages-*`, `zen-1440.png`.

- **La forme de l'arc et du halo** : la planète de la vidéo 1, bord net et halo qui blanchit contre elle. Écartés, dans `reglages-*`, de haut en bas après le réglage retenu : « large » (arc plus plat, halo plus épais), « doux » (sans bord net, comme le corridor de la vidéo 2), « filet » (un fin liseré clair ; il se hache quand l'arc est plat).
- **Le moment où le bouton du hero est recouvert** : après 0,26 écran de défilement à 1440 × 900, 0,36 à 390 × 844. Pour plus tard, durcir le début de la courbe.
- **« Refonte » et « À propos » en sombre** : mêmes textes, mêmes cartes, couleurs inversées, rien d'autre n'a bougé.
- **La sortie, plus basse et plus régulière que l'entrée** : 65 % de l'écran au lieu de 75.
- **L'espace au-dessus de « Qui fait le travail »** : la moitié de l'écran au moins, pour que l'arc ne touche pas le titre. À 1440 px, 100 px de plus que sur `main` au-dessus du changement de fond ; au téléphone, 422 px au lieu de 148.
- **Deux écarts resserrés au téléphone**, de 360 à 188 px : après les blocs métiers et avant « Méthode ».

### Non testé

- Un vrai Safari, un vrai téléphone (les barres qui se replient au défilement), un écran à 120 Hz.
- L'horizon avec le nouveau bouton de l'autre session, pas encore commité.
- Dans Zen : la fenêtre d'ordinateur seulement.

### Fin de session

Fin : 16:42 (heure de la machine). Cinq points faits, aucun bloqué. Rien n'a été poussé, déployé ni fusionné. Le `pnpm dev` de Vincent (8817) n'a pas été arrêté.

Pour fusionner dans `main` :

1. Commiter d'abord les changements du bouton (`app/booking-button.tsx`, `app/globals.css`, `design/DESIGN.md`), qui sont toujours dans le dossier du projet.
2. Y retirer `docs/AFK-HORIZON.md` (non suivi) et la section « L'horizon » de `docs/TODO.md` (non commitée) : la branche les contient déjà, git refuserait de les écraser.
3. Fusionner `afk/2026-12-23-horizon`. Un petit conflit est à prévoir dans `design/DESIGN.md`, règles 2 et 3, voisines : garder les deux nouvelles versions.

### Suite, avec Vincent : le hero en négatif

- L'horizon est validé. À sa demande, les éléments du hero ne sont plus recouverts : ils restent visibles et passent en négatif sur la planète.
- Écartés : `backdrop-filter` (sans effet dans WebKit et Zen), un calque de désaturation et un autre pour les couleurs de la planète (45 images par seconde dans Zen, contre 55 à 60).
- Le tissu du hero ne se dessine plus sous le titre, où il était blanc : même image au pixel, et Zen tient 60 images par seconde pendant l'entrée, jusqu'à 2200 × 1200.
- Connu : au téléphone, le bouton perle passe sous l'en-tête, blanc à ce moment-là, pendant quelques dizaines de pixels.

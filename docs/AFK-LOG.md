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

## 2026-12-21 : le header 03, des cartes en anneau (essai)

- Branche : `afk/2026-12-21-header-03`, partie du `main` local (9a01022)
- Début : 00:28
- Périmètre : les cinq points de `docs/TODO.md`, d'après `docs/AFK-HEADER-03.md`

**Rappel : `CAL_LINK` vaut toujours `celavi/15min`, déjà en ligne. À remplacer par l'événement d'une heure.**

- Point 1 attaqué : le header 03 dans le menu.

### Point 1, le header 03 : fait

- Fichiers : `app/logo-switcher.tsx`, `app/hero-backdrop.tsx` (nouveau), `app/hero-ring.tsx` et `app/hero-ring.css` (nouveaux, encore vides), `app/page.tsx`.
- Le menu gagne « Header 03 — Cartes en anneau ». Le hero garde la mise en page du 01 : aucune règle `[data-hero="03"]` n'est nécessaire.
- `HeroBackdrop` (développement seulement) monte le tissu en 01 et 02, l'anneau en 03. Démonter le tissu suffit à l'arrêter : son propre nettoyage rend le contexte. Le tissu reste tel quel.
- Le choix est lu dans le cookie du menu, relu à chaque `resize` que le menu envoie, et non dans `<html data-hero>` : le menu y écrit 01 avant de lire son cookie, ce qui aurait lancé le tissu une fraction de seconde en 03.
- **Production** : un premier essai, avec `next/dynamic` importé par la page, ajoutait 1,4 Ko compressés de JavaScript et découpait le CSS en trois fichiers. `page.tsx` charge maintenant `HeroBackdrop` par un `require` placé dans une branche que le build de production élimine (comme React choisit sa version de production), et le CSS de l'anneau est dans `hero-ring.css`, chargé avec lui. Résultat en header 01 : CSS identique à l'octet, JavaScript +59 octets (30 compressés), qui sont l'entrée « Header 03 » du menu : ce menu est déjà livré en production sur `main` sans jamais s'afficher (piste en fin de journal).
- Contrôles, dans Chromium et WebKit, à 1440 et 390 px, sur le serveur de développement : 01 → 03 → 02 → 01 sans recharger, puis rechargement en 03. En 03, aucun tissu, aucun contexte WebGL vivant, aucune image demandée, textes au pixel près à leur place du 01 ; de retour en 02 et 01, un seul contexte. Rechargé en 03, aucun contexte créé. Console propre.

### Point 2, les cartes : fait

- Fichiers : `app/content.ts` (`RING`), `app/hero-ring.tsx`, `app/hero-ring.css`.
- Six cartes dans l'ordre des métiers : Refonte de site, Google et les IA, Growth, Automatisation, Application sur mesure, Votre équipe tech. Un titre et une ligne, sans « Exemple ». Les titres et deux des lignes reprennent `EXAMPLES` ; les autres lignes sont raccourcies (« « On réduit la facture d’énergie » », « Demande reçue, client relancé », « Vos clients suivent leur projet ») ou écrites (Growth : « Au-delà du bouche-à-oreille » ; Votre équipe tech : « Des développeurs en renfort »).
- **Le pivot, d'après la vidéo de Fourmula** : ce n'est pas la carte entière qui tourne, mais son cadre ; la photo reste droite. Ici, le cadre (un carré aux coins arrondis à 28 %) tourne avec l'anneau et le texte reste droit au milieu. Le tout est rigide : l'écart entre deux cartes voisines ne varie pas en tournant. Avec un rayon de 1,3 côté et les cadres décalés de 30° par rapport à leur rayon (le décalage qui les écarte le plus), il reste un quart de côté entre deux cadres.
- Cadre : fond blanc, filet `--fill-faint`, et les deux ombres les plus proches des jetons (`media-1`, `media-2`) ; les deux autres tombaient à 42 et 75 px, plus loin que la moitié d'une carte. Leur décalage est tourné en sens inverse du cadre (`sin()` et `cos()` en CSS) : la lumière reste en haut quand le cadre tourne.
- Tailles, d'après la place mesurée aux dix tailles : le côté d'une carte vaut 26,5 % de l'anneau, 160 px au plus. Titre à 10 % du côté, ligne à 8,8 %. Sous 120 px de côté, la carte ne garde que son titre, à 13 % ; sous 80 px (titre sous 10,4 px), l'anneau disparaît.
- Décoratives : `aria-hidden` sur l'anneau, `pointer-events: none`.

### Point 3, l'anneau : fait

- Fichiers : `app/hero-ring.tsx`, `app/hero-ring.css`.
- Un canvas 2D sous les cartes, à la densité de l'écran. Un fil droit du centre vers chaque carte et vers chaque point, 1 px, violet du logo à 28 % (soit environ `#d6cdff` sur blanc). Points de 3 px de diamètre et point central de 6 px, violet du logo plein.
- **Rayon** : un premier essai à 1,3 côté serrait les cartes ; il ne restait entre elles que 10° de cercle et les cinq points s'y tassaient en un trait. À 1,5 côté, le cercle se lit entre les cartes. Le rayon ne descend vers 1,3 côté que sur un petit anneau, pour que les cartes y gardent leur ligne plus longtemps ; le passage est continu, sans saut au redimensionnement.
- **Points** : cinq par intervalle au plus, soit 30, répartis sur l'arc que les cadres laissent libre (calculé une fois par taille, à 8 px des cadres : l'anneau est rigide, l'arc ne bouge pas), à 6 px l'un de l'autre au moins. Sur un petit anneau (1280 × 715, 1024 × 768), il n'en reste qu'un par intervalle.
- Tailles obtenues, en header 03 : anneau de 972 px à 2560 × 1360, 692 à 1920 × 1080, 629 à 820 × 1180, 509 à 1440 × 900, 324 à 1280 × 715, 316 à 1024 et 992 × 768 (titres seuls) ; caché à 390 × 844 (177 px), 320 × 640 et 844 × 390 (aucune place).

### Point 4, le mouvement : fait

- Fichiers : `app/hero-ring.tsx`, `app/hero-ring.css`.
- **Vitesse de Fourmula, mesurée** sur la vidéo en suivant une carte : 12,4° par seconde, soit un tour en 29 s et non une quarantaine ; les cadres tournent au même rythme que l'anneau. Ici, **un tour en 60 s** (6° par seconde, une place toutes les 10 s) : à la vitesse de la vidéo, le texte des cartes filait à 40 px/s à 1440 px et 85 px/s à 2560. Les cadres pivotent avec l'anneau, le texte reste droit.
- **Souris** (pointeur fin seulement) : une lentille suit le curseur avec le ressort amorti du tissu (copié, le tissu restant tel quel). Elle écarte les fils de part et d'autre : 12 px au plus pour un fil à 56 px du curseur, rien pour un fil juste dessous, d'où aucun saut quand il traverse un fil. Chaque fil courbé passe par son point le plus proche de la lentille. Hors de l'anneau, la lentille s'éteint sur place : un premier essai la laissait suivre le curseur qui s'en allait, et elle balayait les fils (20/255 d'une image à l'autre). Au survol, l'anneau ralentit à 30 % de sa vitesse (1,8° par seconde) ; il la retrouve, et les fils se redressent, en une seconde à une seconde et demie.
- **Texte des cartes** : peint avec la carte, il avançait par pixels entiers pendant que le cadre glissait, soit un saut d'un pixel toutes les trois images. Chaque carte a maintenant son calque (`will-change: transform`) : le texte glisse avec elle et reste net.
- **Contrôles** (Chromium, 1440 × 900, horloge figée, une image toutes les 16 ms), plus grand écart d'un bloc de 8 px d'une image à l'autre, fils seuls : 7 à 8/255 au repos (la rotation) ; entrée rapide 11,1, traversée 8,0, sortie 11,8, défilement sans bouger la souris 11,6 (le temps que la lentille se forme). Cartes comprises, aucun scénario ne dépasse le repos (34/255, le glissement du texte). Vitesse : 6,0°/s, 1,8°/s au survol, 5,9°/s une seconde et demie après la sortie.

### Point 5, les replis, la sobriété et les vérifications : fait

- Fichiers : `app/hero-ring.tsx`, `app/hero-ring.css`, `README.md`, `docs/TODO.md`.
- **Mouvement réduit** : une image fixe, sans boucle ni lentille, y compris quand le réglage change en cours de visite ; la boucle reprend quand il est retiré. **Hors de l'écran** : aucune image ni demande d'image ; l'anneau reprend où il était. Onglet caché : la boucle passe par `requestAnimationFrame`, que le navigateur suspend (non testé, comme pour le tissu).
- **Départ** après l'événement `load`, apparition en 500 ms. Sans JavaScript : la page de production est celle de `main` (HTML identique hormis les noms de fichiers et l'identifiant de build).
- Cartes déplacées par `transform` plutôt que par `translate`, la propriété la plus reconnue pour leur calque.

#### Valeurs retenues

| Sujet | Valeur |
|---|---|
| Taille de l'anneau | La plus grande qui tient entre le bas de l'en-tête (76 px, 64 sur téléphone) et le haut des textes, à 32 px de l'un et de l'autre, centrée. 972 px à 2560 × 1360, 692 à 1920 × 1080, 629 à 820 × 1180, 509 à 1440 × 900, 324 à 1280 × 715, 316 à 1024 et 992 × 768 |
| Cartes | Côté à 26,5 % de l'anneau sur un petit anneau, 160 px au plus (122 px à 1440 × 900, 86 à 1280 × 715) ; coins à 28 % ; titre seul sous 120 px ; anneau caché sous 80 px |
| Rayon | 1,5 côté, jusqu'à 1,3 sur un petit anneau |
| Points | 5 par intervalle, 30 en tout ; 1 par intervalle (6) sur un petit anneau ; 3 px de diamètre ; point central de 6 px |
| Fils | 1 px, violet du logo (`--violet`) à 28 %, soit environ `#d6cdff` sur blanc |
| Vitesse | Un tour en 60 s (6°/s), la moitié de Fourmula (12,4°/s mesurés) ; 30 % au survol (1,8°/s) |
| Souris | Fils écartés de 12 px au plus, à 56 px du curseur ; lentille sur ressort (raideur 6), force et ralenti sur ressort (raideur 4) : retour au calme en 1 à 1,5 s |

#### Contrôles, sur la version finale

Builds de production dans des copies du dossier : `main` (8942), la branche (8941) et la branche avec le menu gardé en production (8943), pour mesurer le header 03 sans React de développement. Le reste sur le serveur de développement (8817). Chromium et WebKit, aux dix tailles de `lib.mjs`, sauf mention contraire.

- **Header 03 et textes** : sans tissu ni anneau, la fenêtre du 03 est celle du 01 au pixel près, aux dix tailles et dans les deux moteurs (mouvement réduit, pour que les métiers ne bougent pas) ; mouvement actif, mêmes boîtes au centième de pixel pour les textes, le logo et Menu. Un écart unique à 992 × 768 dans Chromium (la photo du bouton, 7/255) a disparu aux deux mesures suivantes.
- **Anneau entier, centré, sans rien recouvrir** : il ne change aucun pixel au-dessus du bas de l'en-tête ni sous le haut des textes, à plus de 2/255 près. Restent 250 à 450 pixels à 1 ou 2/255, au bout de l'ombre de la carte du bas : invisibles. Centré à moins d'un demi-pixel dans les deux sens. Caché, il ne dessine rien.
- **Bascule** 01 → 03 → 02 → 01 sans recharger, puis rechargement en 03, aux dix tailles : en 03, aucun tissu, aucun contexte WebGL, une seule boucle (30 images en 0,5 s malgré le double montage de React en développement), aucune quand l'anneau est caché ; textes à la place du 01. Console propre, hydratation comprise.
- **Mouvement et souris** (1440 × 900, horloge figée, voir le point 4) : aucun saut à l'entrée rapide, à la traversée, à la sortie ni au défilement sans bouger la souris, dans Chromium comme dans WebKit (fils seuls : 11,8/255 au plus dans Chromium, 11,4 dans WebKit, contre 7 à 8 et 5 au repos).
- **Mouvement réduit et hors de l'écran** : voir plus haut, dans les deux moteurs.
- **Fluidité** (Chromium, Apple M2, curseur en mouvement sur l'anneau pendant 10 s) : 16,7 ms de médiane, aucune image au-dessus de 25 ms, aucune tâche longue, à 1440 × 900, 1920 × 1080 et 2560 × 1360 en densité 2 ; à 390 × 844 en densité 3 avec le processeur bridé par quatre (anneau caché), et, anneau visible, à 820 × 1180 et 1280 × 715 en densité 2, processeur bridé par quatre. Fil principal par image : 2,9 ms à 1440 px contre 2,8 pour le tissu, 4,3 ms à 820 px bridé contre 2,3.
- **Poids** : en header 01, CSS identique à l'octet, JavaScript +59 octets (30 compressés), l'entrée « Header 03 » du menu de développement. L'anneau, chargé seulement en 03 : 5,7 Ko (2,7 compressés), dont 4,5 Ko de JavaScript et 1,1 Ko de CSS.
- **Reste du site**, builds de production : les dix sections identiques au pixel à `main` (hero compris, tissu masqué), ancres aux mêmes hauteurs ; liens, clavier et ancres (208 contrôles) ; en-tête, menu et tiroir (360 contrôles verts, et les mêmes 20 échecs que sur `main`, dont le script attend encore 80 px sous les textes du hero au lieu de 64) ; sans JavaScript, 14 contrôles verts. Deux écarts de 3/255 sur la section de fin et le pied de page dans Chromium, sous charge, ont disparu en refaisant la mesure seule ; `main` face à lui-même et la branche face à elle-même sont identiques. En header 03 (build avec menu) : le bouton du hero ouvre le tiroir, le menu s'ouvre par-dessus l'anneau, un clic sur une carte tombe sur le hero.
- `tsc` et `pnpm build` passent, `/` reste statique.

**Réserve** : dans WebKit sous Playwright, en densité 1, le texte des cartes avance encore par pixels entiers pendant que leur cadre glisse ; le calque n'y change rien. À regarder dans un vrai Safari, où la densité 2 réduit ce pas à un demi-pixel.

**Non testé** : un vrai iPhone, un vrai Safari, Firefox, un écran à 120 Hz.

#### Captures, dans `captures/header-03/` (hors git)

- Hero en 03 : `hero-03-x2-cr-1440x900.png` (densité 2), `hero-03-cr-2560x1360.png`, `-1920x1080`, `-1280x715` et `-1024x768` (titres seuls), `-820x1180`, `-390x844` et `-844x390` (anneau caché).
- Planches de 20 images, une toutes les 0,5 s : `planche-1440.png`, `planche-820.png`, `planche-1280.png` ; à comparer à `planche-video-fourmula.png` et `planche-video-cantor8.png`, tirées des deux vidéos. À 390 px, l'anneau est caché : pas de planche.
- Souris : `planche-souris-1440.png` et `souris-1440-six-images.png` (avant, curseur posé, déplacé, puis sorti).
- `petits-anneaux-1280-1024.png`, `mouvement-reduit-chromium.png`, `mouvement-reduit-webkit.png`.
- Les scripts de contrôle sont dans `captures/outils-header-03/`.

### Bilan

- Fin : 01:25
- Résultat : cinq points faits, aucun bloqué. Rien n'est poussé, déployé ni fusionné.

#### À valider

- **Textes des deux nouvelles cartes** : Growth, « Au-delà du bouche-à-oreille » ; Votre équipe tech, « Des développeurs en renfort ». Et trois lignes raccourcies pour tenir en deux lignes dans une carte : « « On réduit la facture d’énergie » » (sans « des usines »), « Demande reçue, client relancé » (au lieu des trois étapes), « Vos clients suivent leur projet » (sans « en ligne »). Écarté : « Des clients au-delà du bouche-à-oreille », qui se coupait aux traits d'union.
- **Le pivot des cartes** : d'après la vidéo, chez Fourmula c'est le cadre qui tourne et la photo qui reste droite ; ici, le cadre tourne avec l'anneau et le texte reste droit. Écarté : la carte entière qui tourne, illisible.
- **La taille de l'anneau** : la plus grande qui tient, sans maximum, mais avec des cartes de 160 px au plus. Je la garderais : au-delà de 1900 px de large, l'anneau grandit et s'aère, et l'on retrouve l'étoile de fils de Cantor8 entre les cartes.
- **La vitesse** : un tour en 60 s, deux fois moins vite que Fourmula (29 s mesurées, et non une quarantaine). Je la garderais : les cartes portent du texte, et à la vitesse de la vidéo il défilait à 40 px/s à 1440 px. Au survol, 30 % de cette vitesse.
- **Le nombre de points** : 30 (5 par intervalle), et 6 sur un petit anneau, où les cartes ne laissent qu'un trou de quelques pixels. Je le garderais.
- **La force de la souris** : 12 px au plus, une courbure douce. Plus fort (16 px), les fils tournaient en tourbillon autour du centre.
- **Les petits écrans** : l'anneau est caché à 390 × 844 (177 px de place, il en faut 300 pour des titres de 10 px), à 320 × 640 et sur téléphone couché, donc aussi sur un vrai iPhone. Il l'est aussi à 1024 et 992 × 768 avec le mouvement réduit, où la liste complète des métiers prend plus de place. Mon avis : le laisser caché ; les textes du hero remplissent déjà l'écran d'un téléphone. Autres pistes : un anneau sans texte sur téléphone, purement décoratif ; ou un hero plus haut que l'écran.
- **Les ombres des cartes** : `media-1` et `media-2` seulement ; `media-3` et `media-4` tombaient à 42 et 75 px, plus loin que la moitié d'une carte.

#### Suite possible

- Regarder le header 03 sur un vrai iPhone, dans un vrai Safari (le texte qui glisse) et dans Firefox, puis choisir le header.
- Le menu de développement est livré en production sur `main` sans jamais s'afficher ; le même `require` dans une branche morte, dans `app/layout.tsx`, l'en retirerait. Pas fait ici : hors du périmètre.
- Une fois le header choisi, retirer les deux autres et `app/hero-backdrop.tsx` (noté dans le `README.md`).

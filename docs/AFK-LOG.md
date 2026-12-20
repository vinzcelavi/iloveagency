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
- Vu dans WebKit, et déjà présent avant cette session : en rouvrant le menu à mi-fermeture, une ligne de texte saute parfois (1 essai sur 28 sur l'ancienne version, 2 mesures sur 5 passages du script complet sur la nouvelle, 0 sur 28 en essai ciblé). Laissé tel quel.

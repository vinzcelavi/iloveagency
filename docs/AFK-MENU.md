# Brief AFK : le menu en capsule, centré en haut

Objectif : le bouton Menu passe dans une capsule noire centrée en haut de
l'écran. Au clic, la capsule s'étire et devient le panneau du menu, **de haut en
bas** : c'est l'animation de la vidéo de référence, retournée verticalement.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (branche
dédiée, journal `docs/AFK-LOG.md`, aucune question, pas de push ni de
déploiement). Partir de `main`. Ce fichier n'est pas encore commité : l'ajouter
au premier commit.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Place, 768 px et plus | Capsule fixe, centrée dans la fenêtre, sur la même ligne que le logo |
| Place, 767 px et moins | Capsule à droite, à 8 px du bord : centrée, elle toucherait le logo à 320 px. La v1 fait pareil sur petit écran |
| Contenu de la capsule | Le bouton seul, en pastille blanche. Le logo reste en haut à gauche, sans deuxième cœur dans la capsule |
| Libellé | « Menu », puis « Fermer » une fois ouvert. Les cinq points (`Dots`, `.menu-dots`) disparaissent |
| Sens | Le bord haut ne bouge jamais, le panneau descend. Le bouton reste en haut |
| Survol d'un lien | Les autres liens s'estompent. **Ni trait, ni décalage du texte** |
| Contenu du panneau | Les cinq liens de `NAV`, un filet, puis le bouton `CTA`. Pas de réseaux sociaux : on n'en a pas dans les textes |
| Dépendances | Aucune : CSS et le popover natif déjà en place |

## Références

**La vidéo** : `~/Desktop/Screenshots/*17.48.17*.mov` (12,9 s ; passer par le
joker, le nom contient des caractères spéciaux). Deux planches en sont tirées :

- `captures/ref-menu-open.png` : l'ouverture, 20 images par seconde, à partir de 7,45 s ;
- `captures/ref-menu-close.png` : la fermeture, 30 images par seconde, à partir de 3,35 s.

**La capsule** : `~/code/iloveagency-v1`, en lecture seule. `.site-nav`,
`.capsule` et `.knob` dans `app/globals.css` (vers la ligne 670) : 64 px de haut,
8 px de marge intérieure, pastilles de 48 px, rayon en pilule.

**Le style** : `design/DESIGN.md` et les jetons de `app/tokens.css`. Deux écarts
voulus : la place du menu, et le rayon du panneau (32 px au lieu de 8, voir plus
bas).

## L'animation, mesurée sur la vidéo

La barre de la vidéo est en bas et monte. Ici, tout est inversé verticalement.
Durées lues image par image, à 50 ms près.

| Moment | Dans la vidéo | À faire ici |
|---|---|---|
| Survol du bouton fermé | La barre s'élargit un peu de chaque côté, le bouton blanc devient gris | Pareil, la pastille reste centrée |
| Ouverture, 0 à 600 ms | La barre s'élargit et grandit d'un seul geste, départ vif et longue arrivée. La largeur a un peu d'avance sur la hauteur | `--duration-fast` et `--easing-base`, vers le bas |
| Libellé, en même temps | « Menu » sort par le haut d'un masque, « Close » arrive par le bas | « Menu » sort par le bas, « Fermer » arrive par le haut |
| Liens, à partir de 250 ms environ | Chaque ligne monte depuis son propre masque, la première d'abord, environ 50 ms d'écart | Chaque ligne **descend** depuis son masque, même ordre |
| Filet et bas du panneau | Le filet se trace de gauche à droite, les petits liens arrivent avec | Pareil, le bouton `CTA` arrive avec |
| Fermeture, 450 ms environ | Le contenu s'efface sur place en 250 ms, sans repasser par les masques, pendant que le panneau se replie. Le libellé fait le chemin inverse | Pareil, vers le haut. `--duration-base` pour l'effacement |
| Survol d'un lien | Le lien survolé reste blanc, les autres tombent vers 30 % | `--tone-faint` pour les autres, en `--duration-base` |

## Dimensions

| | 768 px et plus | 767 px et moins |
|---|---|---|
| Capsule | 64 px de haut, `top: 12px` (centrée dans l'en-tête de 88 px) | 56 px de haut, `top: 8px` (en-tête de 72 px) |
| Pastille | 48 px de haut | 44 px de haut |
| Panneau ouvert | 420 px de large, centré | Toute la largeur moins 8 px de chaque côté |
| Liens | `--fontSize-h4` | `--fontSize-h4` |

- Rayon constant de la moitié de la capsule, fermée comme ouverte : le coin du panneau reste parallèle à la pastille.
- Fond `--color-fill-faint-inverse`, comme le panneau actuel.
- La pastille a la largeur du plus long des deux libellés : les empiler dans la même case de grille évite tout saut.
- Hauteur du panneau : celle de son contenu, plafonnée à la fenêtre moins les marges, avec défilement interne au-delà (téléphone couché, 844 × 390).

## Comment faire

**Garder le popover natif** de `app/menu-toggle.tsx` : Échap, le clic à côté, le
retour du focus et l'ouverture sans JavaScript viennent avec. La capsule est le
déclencheur. Le panneau s'ouvre exactement par-dessus, à la taille de la capsule,
puis grandit. Il porte sa propre pastille, comme aujourd'hui.

**Faire grandir le panneau avec `clip-path`.** Le poser à sa taille finale et
animer `clip-path: inset(… round 32px)` depuis le rectangle de la capsule. Les
pourcentages acceptent une hauteur inconnue
(`calc(100% - var(--bar-height))`), rien n'est remis en page, et les coins
restent ronds. La pastille du panneau part du centre et rejoint le bord droit par
`translate`, avec la même durée et la même courbe que le côté droit du
`clip-path`. Pour donner de l'avance à la largeur, enregistrer deux variables
avec `@property`, comme `--bg` en haut de `globals.css`.

**Pièges repérés :**

- `.header-ink` est en `mix-blend-mode: difference` : la capsule y serait inversée. La sortir dans son propre calque `.header`, au même `z-index`, et vérifier que le logo continue de s'inverser.
- `popoverTargetAction="hide"` sur la pastille du panneau : un clic pendant le repli ne rouvrirait rien. Utiliser l'action par défaut, qui bascule.
- L'ouverture passe par `@starting-style`, la fermeture par `display` et `overlay` en `allow-discrete` : les garder, avec la nouvelle durée. Un navigateur qui les ignore doit ouvrir et fermer sans animation, jamais rester bloqué.
- À l'ouverture à la souris, la pastille du panneau apparaît sous le pointeur : pas d'éclair blanc entre son état normal et son état survolé.
- `À propos` n'a pas de `href` : le lien reste atténué, sans effet de survol.
- L'estompage des autres liens vaut aussi au clavier (`:focus-visible`), et le survol seulement sous `@media (hover: hover)`.
- `prefers-reduced-motion: reduce` : simple fondu, ni étirement, ni masque, ni déplacement.
- Le contour de focus ne doit pas être coupé par le `clip-path` ni par les masques des lignes.
- `UI.closeMenu` (« Fermer le menu ») reste le nom accessible. Ajouter le mot visible « Fermer » dans `UI`, dans `app/content.ts`. Le libellé qui sort ne doit pas être lu deux fois.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses API.

## Points à mettre dans `docs/TODO.md`

1. **Capsule** : le bouton centré en haut, sa version téléphone, le survol, l'en-tête séparé du logo.
2. **Ouverture et fermeture** : le panneau qui descend, le libellé, les lignes, le filet, le repli, le mouvement réduit.
3. **Survol des liens et contrôles** : l'estompage sans trait, puis toutes les vérifications ci-dessous.

## Vérification

Le projet n'a ni lint ni tests : `pnpm exec tsc --noEmit` et `pnpm build` doivent
passer, et `/` doit rester statique.

**Serveurs.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Pour la version de production : `PORT=<port libre> pnpm start`, à
arrêter à la fin.

**Captures.** Playwright est installé dans `~/code/scripts/node_modules` (lecture
seule). Scripts dans le scratchpad, captures finales dans `captures/`, ignoré par
git. Pour voir l'animation, la mettre en pause et la caler à des instants précis
(`document.getAnimations()`, `currentTime`) plutôt que de compter sur le délai
des captures. Monter une planche de l'ouverture et une de la fermeture, et les
regarder vraiment à côté des deux planches de référence.

À contrôler, à 1440 × 900, 820 × 1180, 390 × 844, 320 × 640 et 844 × 390 :

- [ ] Capsule centrée à 1 px près à 768 px et plus, alignée sur le logo, et jamais à moins de 16 px de lui à aucune taille.
- [ ] Le bord haut du panneau ne bouge pas d'un pixel pendant toute l'animation.
- [ ] Aucun saut entre la capsule et la première image du panneau, ni à la fin du repli, à la souris comme au clavier.
- [ ] La pastille reste à 8 px des bords du panneau (6 px sur téléphone) sur toute la durée.
- [ ] Clics rapides, ouvrir puis fermer en cours de route : le mouvement repart d'où il est, l'état final est le bon.
- [ ] Survol : ni trait, ni décalage ; la position des textes est identique avant et pendant.
- [ ] Échap, clic à côté, clic sur un lien et clic sur le bouton `CTA` ferment le menu. Après Échap, le focus revient sur la capsule. Les ancres arrivent à la bonne hauteur.
- [ ] Sans JavaScript : le menu s'ouvre et se ferme.
- [ ] `prefers-reduced-motion` : un fondu, rien d'autre.
- [ ] Capsule lisible sur le violet, le blanc et le noir. Logo inchangé sur les trois, par comparaison avec des captures d'avant.
- [ ] WebKit, en plus de Chromium, s'il se lance avec le Playwright installé. Sinon, le noter « non testé ».
- [ ] Aucun défilement horizontal, aucune erreur en console ni d'hydratation.

## Hors périmètre

Le logo et son cœur, le sélecteur de logos en bas à droite, les textes de `NAV` et
de `CTA`, le hero, l'en-tête qui se cache au défilement, et tout réglage exposé
« au cas où ».

## Fin

Dans le journal : les durées et les courbes retenues, les chemins des planches, et
sous « À valider » les réglages faits à l'œil (étirement au survol, largeur du
panneau, taille des liens, avance de la largeur, place sur téléphone).

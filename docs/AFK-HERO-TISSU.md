# Brief AFK : un tissu violet dans le hero

Objectif : remplacer le faisceau violet du hero par un tissu côtelé violet pâle,
qui ondule lentement et réagit à la souris, avec le cœur du logo imprimé dans la
trame. C'est un essai, à juger à l'œil.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question). Nouvelle branche, au label `hero-tissu`,
créée depuis le `main` **local** : il a un commit d'avance sur le site en ligne.
Ce fichier n'est pas encore commité : l'ajouter au premier commit.

**Un push sur `main` met le site en ligne.** Ne rien pousser, ne rien déployer,
ne pas fusionner.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Couleur | Violet pâle : les teintes du faisceau actuel (`#cdc3ff`, `#9b86ff`) sur blanc. Textes, logo et Menu restent noirs |
| Matière | Côtes fines en diagonale, plis larges, lumière qui glisse dessus, comme dans la vidéo |
| Motif | Le cœur du logo, en grand, ton sur ton, à droite et un peu coupé par le bord. Il ondule avec le tissu |
| Écusson « ELYX PRO » | La marque de quelqu'un d'autre : jamais reprise, ni l'image, ni le dessin |
| Emplacement | Toute la largeur du haut du hero, derrière l'en-tête, fondu dans le blanc **avant** la liste des métiers. Tous les textes du hero sont sur du blanc |
| Option | Un booléen dans le code, `BEAM_ONLY`, à `false` : à `true`, le tissu ne remplit que la bande diagonale du faisceau actuel, le reste est blanc |
| Mouvement | Ondulation lente en continu, et les plis réagissent doucement au curseur |
| Technique | WebGL écrit à la main, sans dépendance. La trame, les plis et la lumière sont calculés : aucun fichier image |

Le booléen est une constante commentée en tête du composant. Pas de menu, pas de
paramètre d'adresse, pas d'autre réglage exposé.

## Références

Dans `captures/ref-tissu/` (hors git), à regarder avant de commencer :

- `video.mp4` : l'effet visé, 13 s ; `planche-video.png` : une image toutes les 0,5 s, de gauche à droite ;
- `texture.webp` : l'image de départ de la vidéo ; `trame-agrandie.png` : les côtes et l'impression, agrandies trois fois.

**Ces fichiers servent à regarder, pas à livrer** : ne rien en copier dans
`public/` ni dans le code.

### Ce que la vidéo montre, mesuré

L'écran filmé était sans doute en densité 2 : un pixel CSS vaut deux pixels de la
vidéo (1442 × 1134).

| Mesure | Dans la vidéo | En pixels CSS |
|---|---|---|
| Côtes | Droites, montant vers la droite à 44° | |
| Écart entre deux côtes | 7,9 px | environ 4 |
| Plis | Larges et flous, montant vers la droite à 26° | |
| Déplacement des plis | Vers le bas, 36 px par seconde | environ 18 par seconde |
| Rythme en un point | Clair, sombre, clair en 7 à 8 s, sans boucle exacte | |
| Mouvement de l'impression | 28 px au plus en hauteur, 14 en largeur | environ 14 et 7 |

L'angle des côtes et celui des plis sont différents : c'est ce qui donne la
matière. L'impression n'est pas posée dessus : les côtes la traversent, elle est
plus claire sur les crêtes et se déforme avec les plis.

Ces valeurs sont un **point de départ**. Les couleurs changent tout : un tissu
pâle demande sans doute des ombres plus marquées que la vidéo.

## Dans ce dépôt

- `.violet`, `.hero` et leurs `::before` (le faisceau) et `::after` (le voile blanc), dans `app/globals.css`. La section de fin utilise aussi `.violet` : elle ne doit pas changer.
- **Couches, vérifié dans les deux moteurs** : un canvas enfant de `.hero`, en `position: absolute; inset: 0; z-index: -1`, recouvre le faisceau et passe sous le voile. Le voile fait donc déjà le fondu vers le blanc.
- `HEART` et `HEART_FOLD`, dans `app/logos.ts`, boîte de 200 × 200. `new Path2D(HEART)` permet de le dessiner dans un canvas 2D, puis d'en faire une texture.
- `design/DESIGN.md` et `app/tokens.css` : le style.
- Pour mémoire, `git show afk/2026-12-19-coeur-3d-hero:docs/AFK-LOG.md` raconte un essai de cœur 3D. Ne pas toucher à cette branche, ne rien en reprendre : three.js pesait 245 Ko compressés.

## Points à mettre dans `docs/TODO.md`

1. **Tissu** : le canvas, la trame, les plis, la lumière, les couleurs, le fondu et le booléen.
2. **Cœur** : imprimé dans la trame.
3. **Mouvement** : l'ondulation et la souris.
4. **Replis et sobriété** : sans WebGL, sans JavaScript, mouvement réduit, arrêt hors de l'écran.
5. **Vérifications**, `README.md` et journal.

### 1. Tissu

- Un composant client, `app/hero-fabric.tsx`, posé dans la section du hero. Décoratif : `aria-hidden`, `pointer-events: none`.
- Le blanc doit être atteint avant la liste, ce que `--clear` ne garantit pas aujourd'hui (il part du titre). Hauteur des textes, liste comprise, depuis le bas du hero :

| Largeur | 320 | 340 à 389 | 390 | 768 | 820 à 991 | 992 à 1199 | 1200 et plus |
|---|---|---|---|---|---|---|---|
| Hauteur | 671 | 619 | 591 | 504 | 440 | 353 | 289 |

- À 320 × 640 et 844 × 390, il ne reste qu'une centaine de pixels au-dessus de la liste : le tissu n'y est qu'une bande derrière l'en-tête. C'est normal.
- `BEAM_ONLY` ne change que la forme du tissu (place, inclinaison et arête du faisceau : `--fold` et `--turn`), pas la matière ni le mouvement.

### 2. Cœur

- Point de départ, d'après l'écusson : environ la moitié de la hauteur visible du tissu, centre vers 88 % de la largeur. Il reste reconnaissable, mais se lit après le titre.
- Ses deux tons (le pli de `HEART_FOLD`) se devinent, comme sur le logo.
- Sur téléphone : le recadrer plutôt que le réduire à un détail. Il ne gêne ni le logo ni Menu.

### 3. Mouvement

- Souris : les plis se creusent doucement autour du curseur, avec un peu de retard, et tout revient au repos en une à deux secondes quand il part. Aucun saut si le curseur entre vite ou traverse l'écran.
- Seulement avec un vrai pointeur (`pointer: fine`). Au doigt, l'ondulation seule.

### 4. Replis et sobriété

- **Le faisceau actuel reste dessous et sert de repli** : sans JavaScript, sans WebGL, ou si le navigateur retire le contexte en cours de route, le hero est exactement celui d'aujourd'hui.
- Le tissu apparaît en fondu une fois sa première image dessinée. Il ne retarde ni le titre ni la page : rien avant que la page soit affichée.
- `prefers-reduced-motion` : une seule image fixe du tissu, sans boucle ni souris. Le réglage peut changer en cours de visite.
- Aucun dessin quand le hero n'est plus à l'écran ou que l'onglet est caché. Densité plafonnée à 2, moins si la fluidité l'exige.

## Pièges repérés

- **Moiré.** Des côtes de 4 px scintillent vite : passage doux entre clair et sombre, jamais de seuil net, et pas de canvas étiré à une taille non entière. À contrôler en densité 1, 2 et 3, et à un zoom de 90 et 110 %.
- **Précision sur téléphone.** Demander `highp`, et replier le temps avant qu'il ne grandisse : sinon les plis tremblent au bout de quelques minutes.
- **Le cœur violet du logo** se perd sur un violet soutenu. C'est arrivé pendant le hero clair, sur téléphone. Garder le tissu pâle sous l'en-tête.
- **React en développement** monte les composants deux fois : tout nettoyer (boucle, écouteurs, contexte), sinon deux tissus tournent.
- **Un nœud ajouté à la main avant l'hydratation est retiré par React** : dans les tests, attendre que la page soit prête.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses API.

## Vérification

Le projet n'a ni lint ni tests : `pnpm exec tsc --noEmit` et `pnpm build` doivent
passer, et `/` doit rester statique.

**Serveurs.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Version de production : `PORT=<port libre> pnpm start`, à arrêter à la
fin. Pour comparer, compiler une copie de `main` dans le scratchpad.

**Outils.** Les scripts de la session précédente sont dans
`captures/outils-menu-coin/` (hors git) : en-tête et menu (`header2.mjs`),
contrastes du hero au pixel (`contrast.mjs`), sections isolées (`same.mjs`), sans
JavaScript (`nojs.mjs`). Les copier dans le scratchpad et y remplacer le chemin
écrit en dur. Bloquer cal.com dans toutes les pages de test.

**Fluidité : pas avec le Chromium par défaut.** Celui de Playwright dessine avec
le processeur (SwiftShader), ses temps ne veulent rien dire. Utiliser
`chromium.launch({ channel: "chromium" })`, qui passe par la carte graphique, et
le vérifier avec `UNMASKED_RENDERER_WEBGL`. Mesurer seul, sans autre commande en
cours.

À contrôler, dans Chromium et WebKit, à 1920 × 1080, 1440 × 900, 1024 × 768,
992 × 768, 820 × 1180, 390 × 844, 320 × 640 et 844 × 390, avec `BEAM_ONLY` à
`false` **puis à `true`** :

- [ ] Blanc pur de la liste des métiers jusqu'au bas du hero, et aucun raccord visible avec la section suivante.
- [ ] Contraste au pixel le moins favorable, sur au moins 20 images réparties sur 15 s, curseur compris : lettres du logo et Menu à 7:1 au moins ; cœur du logo pas sous le plancher d'aujourd'hui (3,4:1 à 1440 px, 2,5:1 à 820, 2,4:1 à 390).
- [ ] Ni scintillement ni moiré, en mouvement comme à l'arrêt.
- [ ] Souris : entrée rapide, traversée, sortie, défilement sans bouger la souris. Aucun saut.
- [ ] Fluidité sur la carte graphique, à 1440 × 900 en densité 2, et à 390 × 844 en densité 3 avec le processeur bridé par quatre : 16,7 ms de médiane, moins de 1 % d'images au-dessus de 25 ms, curseur en mouvement.
- [ ] Hors de l'écran : zéro dessin en 120 images. Au retour, aucun saut.
- [ ] Sans JavaScript, sans WebGL et contexte perdu : hero identique au pixel à celui de `main`.
- [ ] Mouvement réduit : une image fixe, aucune boucle.
- [ ] Menu ouvert par-dessus, tiroir de réservation, en-tête : comme avant. Le reste de la page identique au pixel.
- [ ] Aucun décalage de mise en page, aucune erreur en console ni d'hydratation.
- [ ] Poids ajouté au JavaScript, mesuré : viser moins de 6 Ko compressés.

**Regarder vraiment le résultat.** Faire une planche de 20 images, une toutes les
0,5 s, présentée comme `planche-video.png`, et comparer les deux côte à côte :
même sensation de tissu, même lenteur, mêmes plis larges. Si cela ressemble à des
rayures sur un dégradé, ce n'est pas fini.

## Hors périmètre

La section de fin et son faisceau, les blocs métiers, le menu, les textes du hero
et leur ordre, le cœur 3D, `CAL_LINK`, et tout réglage exposé « au cas où ».

## Fin

- `README.md` : ajouter le composant à « Où sont les choses », avec le booléen.
- Journal : valeurs retenues (côtes, plis, vitesse, couleurs, cœur), contrastes, fluidité, poids, et les chemins des captures : hero à 1440 et 390 px dans les deux modes, planche du mouvement, planche de la souris.
- Laisser `BEAM_ONLY` à `false`.
- Sous « À valider » : l'intensité du violet, la finesse des côtes, la taille et la place du cœur, la vitesse, la force de la souris, et lequel des deux modes rend le mieux, avec un avis.
- Rappel à écrire en tête du bilan : `CAL_LINK` vaut toujours `celavi/15min`, déjà en ligne, à remplacer par l'événement d'une heure.

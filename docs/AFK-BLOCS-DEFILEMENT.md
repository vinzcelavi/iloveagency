# Brief AFK : le bloc qui tremble et saccade au défilement

Objectif : quand un bloc métier bascule en arrière sous le suivant, il doit
bouger sans trembler et aussi fluidement que le reste de la page, d'abord dans
Zen (moteur Firefox), sans changer l'allure de l'effet.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question). Nouvelle branche, au label
`blocs-defilement`, créée depuis le `main` **local**. Ce fichier et
`docs/TODO.md` ne sont pas encore commités : les ajouter au premier commit.

**Un push sur `main` met le site en ligne.** Ne rien pousser, ne rien déployer,
ne pas fusionner.

## Ce que montre la vidéo

`captures/ref-defilement/lag.mov` (21/12, 18:32), mesurée image par image. Deux
défauts distincts :

1. **Le bloc tremble.** Pendant que « Ranking » monte régulièrement, le « 01 » du
   bloc qui bascule saute de haut en bas une image sur deux. Sa hauteur, de 2,70 à
   3,03 s, en pixels de la vidéo (4096 de large) : 363, 283, 353, 292, 300, 342,
   306, 341, 312, 340, 319, 342. Soit des sauts de 20 à 80 px. À l'arrêt, il est
   à sa place. Planche : `tremblement.png`.
2. **La cadence chute.** Images enregistrées par seconde : 54 en défilement
   simple, 41 puis 33 pendant les deux bascules, 58 à l'arrêt, bloc incliné et
   dessins en mouvement.

Relevé complet dans `lag-mesures.txt`, produit par `track.py <vidéo>` (Python nu
et `ffmpeg` ; ses abscisses et ses seuils sont réglés sur cette vidéo).

## Le diagnostic, à confirmer

Le code : `.sheet`, `@keyframes sheet-back` et `sheet-leave` dans
`app/globals.css`.

- **Tremblement (hypothèse forte).** `sheet-back` retient le bloc à l'écran en
  annulant le défilement par un `translateY` de 0 à `min(100%, 100vh)`. Si le
  navigateur défile sur un fil et calcule l'animation sur un autre, la
  compensation porte sur une autre position que celle affichée : le bloc saute.
- **Cadence (pistes, non mesurées).** `filter: brightness()` sur un bloc plein
  écran ; dedans, des SVG animés, masqués et fondus en `hard-light`, donc un bloc
  entier à redessiner à chaque image.
- **Navigateur.** Sans doute Zen : l'« Avant » y est figé, comme le bug Firefox
  corrigé depuis (`95f803e`). Les mesures passées, fluides, venaient de Chromium
  et de WebKit : elles ne prouvent rien ici.
- **Le code a changé depuis la vidéo** : colonnes 1/3 – 2/3, un seul rendu, départ
  des dessins. Remesurer l'état actuel avant de corriger.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Allure de l'effet | Inchangée : le bloc reste en place, s'incline (`-12deg`, `1deg`), rétrécit (`0.84`), s'assombrit (65 %), et le suivant glisse dessus |
| Dernier bloc | Garde `sheet-leave` |
| Dessins | Même apparence, même histoire, mêmes règles de départ |
| Mouvement réduit, ou navigateur sans `animation-timeline` | Comme aujourd'hui : les blocs se suivent, sans effet |
| Technique | CSS d'abord. Aucune dépendance, aucun écouteur de `scroll` qui déplace le bloc |

## Les points

### 1. Reproduire et mesurer

- Dans Zen, sur l'état actuel, puis dans Chromium et WebKit. Noter les chiffres dans le journal **avant** toute correction.
- Confirmer ou écarter l'hypothèse par un essai : `translateY` retiré de `sheet-back`, le reste gardé. Le bloc ne tient plus en place, mais il ne doit plus trembler.

### 2. Le tremblement

Piste recommandée : laisser le navigateur retenir le bloc avec `position: sticky`,
et n'animer que l'inclinaison, l'échelle et l'assombrissement. Un léger retard de
ceux-ci ne se voit pas.

- **Le bloc plus haut que l'écran** (téléphone) : un simple `top: 0` cacherait son pied, d'où le choix actuel (voir le commentaire du code). Il doit se coller quand son **bas** touche le bas de l'écran : `top: min(0px, 100svh - sa hauteur)`. Le CSS ne connaît pas cette hauteur ; un `ResizeObserver` qui pose une variable est acceptable, avec un repli correct sans JavaScript.
- **La course** : `sticky` s'arrête au bord de son parent. L'`<article>` a la taille du bloc : il lui faut un écran de plus, que le suivant recouvre.
- **La ligne de temps** : la faire porter par un élément qui ne colle pas (`view-timeline` nommée sur l'`<article>`), et recaler la plage si l'`<article>` grandit.

Si la piste échoue, en essayer une autre et noter pourquoi. En dernier recours
seulement : dans Firefox, sans l'inclinaison, à mettre sous « À valider ».

### 3. La cadence

Mesurer chaque piste **seule**, garder celles qui comptent, laisser les autres :

- `filter: brightness(0.65)` remplacé par un voile noir dont l'opacité va de 0 à 0,35 : le même calcul, donc la même couleur ;
- les dessins mis en pause pendant la bascule, avec `animation-play-state`. Retirer `data-playing` les ferait repartir de zéro ;
- `mix-blend-mode: hard-light` et `mask` des dessins : seulement s'ils pèsent, et à rendu identique ;
- les textures en cours d'essai (voir les pièges) : mesurer avec et sans, donner l'écart, **ne pas y toucher**.

### 4. Vérifications, `README.md` et journal

Voir plus bas. `README.md` seulement si ce qu'il dit de l'effet n'est plus vrai.

## Pièges repérés

- **`app/globals.css` a des changements non commités, qui ne sont pas à toi** : `--texture` et `--texture-blend` (grain, lin, sergé) sur `.ground-web`, `.ground-seo`, `.ground-growth` et `.sheet`. Les laisser dans l'arbre de travail et hors des commits. Comme tu modifies le même fichier, `git add app/globals.css` les embarquerait : n'indexer que tes blocs (`git apply --cached` d'un patch), puis relire `git diff --cached`. Elles datent d'après la vidéo et n'en sont pas la cause, mais peuvent l'aggraver.
- **Le tremblement est invisible en JavaScript** : `getBoundingClientRect` et `requestAnimationFrame` lisent des positions cohérentes entre elles. Il ne se voit que dans une vidéo de l'écran, ou dans des images prises pendant un vrai défilement.
- **`scrollTo` ne le reproduit sans doute pas** : il faut de vrais événements de molette, dans une fenêtre visible, sur la carte graphique.
- **`app/play-on-screen.tsx`** observe les `<article>` pour savoir si un bloc est recouvert. S'ils grandissent, un bloc recouvert passera pour visible.
- **`app/mode-shift.tsx`** choisit le noir ou le blanc de l'en-tête d'après le bloc du dessus, et compte sur l'`opacity: 0` d'un bloc recouvert.
- **Un bloc recouvert doit disparaître** : sinon il réapparaît derrière le suivant quand celui-ci bascule.
- **Les ancres** (`#web`, `#seo`…) sont sur les `<article>` : elles doivent toujours mener en haut du bloc.
- `.sheets` est en `overflow-x: clip`. Le passer à `hidden` casserait `sticky`.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses API.

## Vérification

`pnpm exec tsc --noEmit` à chaque point, et `pnpm build` à la fin **dans une
copie du projet, dans le scratchpad** (à supprimer ensuite avec
`~/.claude/bin/scratch-rm`). Mesurer la fluidité sur ce build, sur un port libre :
le serveur de dev la fausse.

**Serveur.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter.

**Zen** (`/Applications/Zen.app`) : une instance à part, avec un profil temporaire
dans le scratchpad, pilotée par `puppeteer-core` installé dans le scratchpad. Ne
jamais toucher à mon profil ni fermer ma fenêtre. Si l'enregistrement de l'écran
est refusé, le noter « non vérifié » et me laisser le geste exact à refaire : ne
pas conclure depuis Chromium.

Bloquer cal.com. Mesurer la fluidité sans autre navigateur de test ouvert.
Scripts à reprendre : `captures/outils-blocs-metiers/perf.mjs` et `film.mjs`,
`captures/outils-blocs/same.mjs`.

- [ ] **Tremblement**, dans Zen, en descendant puis en remontant, lentement puis vite : la position du « 01 » suit une courbe régulière, sans aller-retour de plus de 2 px d'une image à l'autre.
- [ ] **Cadence**, dans Zen, Chromium et WebKit, à 1440 × 900 en densité 2 et à 2048 px de large : la même pendant la bascule qu'en défilement simple, à 10 % près. Tableau avant et après.
- [ ] **Allure** : à 0, 25, 50, 75 et 99 % de la bascule, mêmes images que `main` dans Chromium. Comparer d'abord `main` à lui-même.
- [ ] Les cinq blocs, et le passage du cinquième à l'équipe : aucun saut, aucun trou, aucun bloc qui réapparaît.
- [ ] 1920 × 1080, 1440 × 900, 1024 × 768, 820 × 1180 et 390 × 844 : le pied de chaque bloc se lit avant qu'il bascule, aucun défilement horizontal, hauteur de page inchangée.
- [ ] Couleurs de l'en-tête, départ et arrêt des dessins, ancres : comme sur `main`.
- [ ] Mouvement réduit, et sans JavaScript : tout se lit, rien n'est caché.
- [ ] Aucune erreur en console ni d'hydratation.

**Regarder vraiment la vidéo d'après**, à côté de celle d'avant. Si on voit encore
le bloc trembler, ce n'est pas fini, même si les chiffres sont bons.

## Hors périmètre

Les textures, les dégradés, le contenu des dessins, les textes, le hero, l'effet
du pied de page (`uncover`), la mise en ligne.

## Fin

- Dans `captures/blocs-defilement/` : la vidéo ou la planche d'après, et les relevés avant et après.
- Journal : la cause confirmée, les pistes essayées et leur gain mesuré, celles écartées, ce qui n'a pas pu être testé.
- Sous « À valider » : tout écart d'allure, et le coût des textures.

# Brief AFK : la page contact et la fin de page

Objectif : trois changements, chacun commité à part par Vincent après ses tests.
Le formulaire quitte l'accueil pour une page `/contact`, avec des transitions
entre les étapes. Le pied de page perd son effet de défilement, et son grand
logo devient sombre, posé sur une grille avec ses tracés de construction, qui
s'allument au survol. Le bloc violet de fin de page reçoit le tissu du hero en
haut à gauche, et la cartouche de Gaël avec un bouton blanc en tissu.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question), **sauf les deux exceptions ci-dessous, qui
priment**. **Ne traiter que la section « La page contact et la fin de page » de
`docs/TODO.md`.**

## Exceptions aux règles du skill

- **Pas de branche.** Travailler sur `main`, tel qu'il est au démarrage. Le
  journal l'indique en tête de session : « `main`, sans commit ».
- **Aucun commit.** Pas de `git add`, `git commit`, `git stash`, `git restore`
  ni `git checkout -- …`. Tout reste non commité dans l'arbre de travail.
  Vincent fera un commit par feature après ses tests.
- **Annuler un point sans `git restore`.** `git restore` effacerait aussi les
  points précédents, qui ne sont pas commités. Avant chaque point, sauver l'état
  avec `git diff > <scratchpad>/avant-point-N.patch`, puis copier les fichiers
  nouveaux, que ce patch ne contient pas. Pour annuler le point, défaire
  seulement ses propres changements, à la main ou par `git apply -R` du diff
  du point.
- **Un push sur `main` met le site en ligne.** Ne rien pousser, ne rien
  déployer.
- Ce fichier et la section de la TODO ne sont pas commités non plus : les
  laisser tels quels.

## Trois features, trois commits

Vincent commitera dans l'ordre des features. Chaque feature doit marcher sans
les suivantes, au-dessus des précédentes.

| Feature | Points |
|---|---|
| A. La page `/contact` | 1 et 2 |
| B. Le pied de page | 3 |
| C. La fin de page violette | 4 |

- Ne pas mélanger deux features dans un même bloc de lignes. Les styles d'une
  feature vont dans sa section de `app/globals.css` (« 10. Closing »,
  « 11. Footer »), ou dans un fichier à part. Par exemple `app/contact/contact.css`
  pour la page, comme `hero-illustrations.css`.
- Le journal donne, pour chaque feature, la liste des fichiers et des blocs de
  lignes touchés, et une proposition de message de commit en anglais. Vincent
  s'en servira pour `git add -p`.

## Références

- Page : `/Users/vinz/Desktop/Screenshots/Contact page.png`. Les deux cartes
  barrées en violet (la note Clutch « 5.0 », « Ask AI about GONUOVA ») sont
  **à ne pas faire**.
- Transitions du formulaire : `/Users/vinz/Desktop/Screenshots/Contact form animation.mov`
  (26 s, 60 img/s). En tirer des planches avec `ffmpeg`, installé, dans le
  scratchpad. Par exemple
  `-vf "fps=10,scale=480:-1,tile=4x3" -frames:v 1`, autour de 7,5 s pour le
  changement d'étape et de 20 s pour l'envoi.
- Survol du logo : `/Users/vinz/Desktop/Screenshots/resend hover effect.png`
  (le pied de page de resend.com).
- Ce sont des références d'allure et de mouvement, pas une maquette : la page
  garde les polices, les jetons (`app/tokens.css`) et le violet du site, pas le
  vert ni les polices de la capture.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Contenu du formulaire | Les textes et les quatre étapes de `FORM` restent tels quels. Seules la mise en page et les transitions changent |
| Cartouche de `/contact` | Gaël seul (`/gael.jpg`), comme dans le hero |
| Bouton e-mail | Aucun. Seulement le bouton de réservation cal.com |
| Cartes barrées de la capture | Ni note Clutch, ni « Ask AI » |
| Tissu de la fin de page | En **haut à gauche** du bloc violet, sur son dégradé violet foncé actuel. Le faisceau reste |
| Bouton de la fin de page | Le négatif du bouton du hero : blanc, en tissu clair si `data-cta="fabric"`, blanc uni si `flat` |
| Dépendances | Aucune nouvelle |
| Référence de design | `design/tokens.json` et `design/DESIGN.md` décrivent Altum : ne pas y toucher |

## Les points

### 1. Feature A : la page `/contact`, le formulaire quitte l'accueil

- **Next 16** : lire `node_modules/next/dist/docs/` (routage de l'App Router,
  `metadata`) avant de créer `app/contact/page.tsx`. La page a son titre et sa
  description en français. `robots` reste celui du layout (`noindex`).
- **En-tête et pied de page partagés** : ils sont écrits dans `app/page.tsx`.
  Les sortir dans `app/site-header.tsx` et `app/site-footer.tsx` (fichiers en
  kebab-case), utilisés par les deux pages. Depuis `/contact`, les ancres
  doivent mener à l'accueil (`/#…`), et le logo à `/`. Sur l'accueil, un lien
  `/#ancre` défile sans recharger : le vérifier, ainsi que la fermeture du menu
  au clic.
- **`ModeShift`** (`app/mode-shift.tsx`, dans le layout) et les classes
  `header-*` : `/contact` n'a ni hero ni étendue noire. L'en-tête doit y rester
  lisible sur tout le défilement, sans erreur en console.
- **L'accueil** :
  - retirer la section 7 (formulaire) de `page.tsx` ;
  - retirer `ANCHORS.form`, et `LABELS.form` s'il ne sert plus ;
  - mener à `/contact` : `CTA.href` (le lien du bouton de réservation sans
    JavaScript ou dans un nouvel onglet) et `REDESIGN.action` (« Montrez-nous
    votre site ») ;
  - `grep` de `formulaire` et de `#${ANCHORS.form}` : plus aucun lien mort ;
  - vérifier l'écart entre « Méthode » (`section-after-dark`) et « Le carnet »,
    qui se suivent désormais : le même que dans les autres enchaînements ;
  - remettre à jour les commentaires numérotés.
- **Piège, la FAQ** : ses onglets reprennent les pastilles du formulaire
  (`.qf-options`, `.qf-option`, `.faq-tabs .qf-option`). Restyler le formulaire
  ne doit pas changer la FAQ : capture avant et après. Au besoin, donner au
  formulaire ses propres classes plutôt que de modifier celles qui sont
  partagées.
- **Mise en page**, d'après la capture : deux colonnes dès 992 px, empilées
  en dessous.
  - **À gauche** :
    - le label « Contact », dans le style `.label` du site ;
    - le `h1` : reprendre `FORM.title` ;
    - un paragraphe ;
    - le bouton de réservation (`BookingButton`) ;
    - un filet ;
    - la cartouche : `gael.jpg`, « Vous écrivez à Gaël. » et une ligne
      dessous ;
    - deux faits en colonnes, tirés de `content.ts` : où est l'agence
      (Montpellier, sur place dans l'Hérault et le Gard), et où sont ses clients
      (France, Belgique et Suisse, à distance).
  - **À droite** : le formulaire dans une carte arrondie.
    - En haut : « Étape 1 sur 4 » à gauche, « À : Gaël » à droite, dans le
      style des labels.
    - Dessous, une barre de progression en quatre segments : rempli jusqu'à
      l'étape en cours, dans le violet du cœur (`--violet`). Le nom de l'étape
      sous son segment, seulement s'il tient. Sinon, rien que le titre de la
      question.
- **Textes** : les nouveaux textes vont dans `content.ts`, dans un objet
  `CONTACT`. Ce sont des mots d'interface écrits autour des textes de Gaël,
  comme l'en-tête de `FORM` le précise. Les recopier mot pour mot sous
  « À valider ». Réutiliser un texte existant chaque fois qu'il convient.
- `/contact` n'a pas le bloc violet de fin de page : son pied de page suit
  directement le formulaire (sous « À valider »). Ne rien ajouter au menu ni au
  pied de page pour y mener (sous « À valider » aussi).

### 2. Feature A : les transitions du formulaire

D'après la vidéo, adaptée aux quatre étapes actuelles. Ce que montre la vidéo :

- **Changement d'étape**, rapide (environ 300 ms) :
  - l'ancien contenu glisse d'une quinzaine de pixels vers la gauche en
    s'effaçant, le nouveau arrive de la droite en apparaissant ; les deux se
    croisent ;
  - la carte prend la hauteur de la nouvelle étape en douceur ;
  - le segment de la barre se remplit ;
  - « Retour » apparaît en fondu à partir de l'étape 2.

  Au retour, le sens s'inverse.
- **Champs** soulignés, sans boîte :
  - le libellé est d'abord dans le champ, puis il monte en petit au-dessus au
    focus ou dès qu'il y a une valeur ;
  - le trait se fonce au focus.

  Ici : `Prénom` et `E-mail` (étape 4). L'adresse du site (étape 2) garde son
  `placeholder`, puisque son libellé est le titre de la question.
- **Erreurs** en ligne, sous le champ, précédées d'un point : elles
  apparaissent au clic sur le bouton si le champ est vide ou invalide, et
  disparaissent dès qu'il devient valide. Seule l'étape 4 a des champs
  obligatoires aujourd'hui. Remplacer les bulles natives (`noValidate`) par ces
  messages, avec `aria-invalid` et `aria-describedby`, et le focus sur le
  premier champ en erreur. Aucune nouvelle validation ailleurs : l'étape 1
  passe toujours sans choix, et l'étape 2 accepte toujours tout.
- **Bouton final** : dans la vidéo, une icône s'ajoute au bouton de la dernière
  étape. Au clic, le bouton se rétracte en rond avec un spinner, puis
  s'élargit en « Sent ✓ ».

  Ici, rien n'est envoyé : « Réserver » ouvre le tiroir cal.com.
  - Garder l'icône sur « Réserver », par exemple une flèche ou un calendrier,
    en `currentColor`.
  - Le rond et son spinner seulement s'il y a une vraie attente avant
    l'ouverture du tiroir (`booking.warm`, chargement de l'embed). Pas
    d'attente simulée.
  - Pas d'« Envoyé ✓ ».
  - À la fermeture du tiroir, le bouton redevient « Réserver ».

  Le choix va sous « À valider ».
- **Disposition** : « Retour » en bas à gauche, le bouton en bas à droite,
  comme dans la vidéo. « Je n'en ai pas encore » (étape 2) reste à côté du
  bouton.
- **Technique** :
  - aucune dépendance ;
  - CSS, plus le peu d'état qu'il faut pour garder l'ancienne étape le temps
    de sa sortie. Ou l'API View Transitions, si elle marche dans Chromium,
    WebKit et Zen ; sinon, la remplacer par un fondu simple.
  - Le focus passe toujours au titre de la nouvelle question, comme
    aujourd'hui, et un clic rapide en pleine transition ne casse rien.
- **Mouvement réduit** : un fondu court, sans glissement ni hauteur animée.

### 3. Feature B : le pied de page

- **Retirer l'effet de défilement** : l'animation `uncover` de `.footer-inner`,
  son `@keyframes` et son commentaire (« uncovered by the closing picture »).
  Le pied de page suit simplement le bloc violet.
- **Le logo plus sombre** : comme celui de resend.com. Les lettres sont à peine
  plus claires que le fond (`--color-ink`), avec un contour fin et discret
  (`vector-effect: non-scaling-stroke`). Le cœur s'assombrit aussi, mais reste
  violet : un fond violet très foncé, et ses contours dans ses deux violets
  (sous « À valider »).
- **La mini-grille** : une grille fine autour du logo, et seulement là, qui
  s'efface vers les bords (masque). Le pas de la grille vient du dessin du logo
  (par exemple, une fraction de la hauteur des capitales), pas d'un chiffre
  rond arbitraire.
- **Quelques tracés de construction**, qui laissent deviner comment le logo a
  été dessiné :
  - la ligne de base, la hauteur des capitales et celle des minuscules, la
    descente de g et y, le point du i ;
  - le carré du cœur et ses diagonales à 45° ;
  - un ou deux cercles calés sur des panses de lettres.

  Peu de tracés, fins, au-delà du logo. Les valeurs sont **mesurées** dans
  `app/logos.ts`, ou dans la police avec `design/logo-glyphs.py`
  (fonttools), jamais estimées à l'œil. Les deux directions artistiques
  (`data-da`, serif et sans) ont chacune leur jeu de tracés.
- **Au survol** : un halo d'environ 200 à 300 px suit le curseur et allume les
  contours des lettres, de la grille et des tracés. Par exemple, une copie
  des traits, en clair, masquée par un `radial-gradient` posé sur des variables
  CSS au `pointermove`, regroupé par `requestAnimationFrame`, sans rendu React.
  - L'allumage et l'extinction sont en transition. À la sortie, le halo
    s'éteint en fondu.
  - Sans souris (tactile) : l'état au repos, propre.
  - En mouvement réduit, le halo suit quand même le curseur : c'est une
    réponse directe au geste, pas une animation.
- Le logo reste décoratif (`aria-hidden`). Les queues de g et y touchent
  toujours le bord bas. Rien ne déborde à 320 px.

### 4. Feature C : la fin de page violette

- **Le tissu en haut à gauche** :
  - le tissu du hero, dans le coin haut gauche du bloc `.closing`, teint dans
    le violet foncé du bloc, à partir de `--ground` et du violet assombri du
    faisceau ;
  - il se fond dans le dégradé et dans le faisceau, sans bord visible ;
  - il s'éteint vers le centre et vers le titre.
  - Suivre l'exemple de `app/button-fabric.tsx`, qui reprend `FOLDS`, `BENDS`
    et `spring` de `hero-fabric.tsx` avec sa propre teinte, plutôt que de
    dupliquer le reste. Garder le creux sous la souris et l'arrêt hors de
    l'écran.
  - Mêmes replis que le hero : sans WebGL, sans JavaScript ou en mouvement
    réduit, le bloc est exactement celui d'aujourd'hui.
- **Le titre** reste lisible : le blanc garde 4,5:1 au moins partout où le
  tissu passe sous le texte, aux huit tailles. Mesurer. Sous 1400 px, le violet
  est déjà assombri pour ça (`.closing`, `--violet: #6252b4`).
- **La cartouche et le bouton**, comme dans le hero (`.hero-booking-row`) :
  - la cartouche de Gaël (`.hero-host` : photo, `HERO.host`, `CTA_NOTE`),
    passée en clair sur fond sombre ;
  - à côté, le bouton de réservation en négatif de celui du hero :
    - un tissu clair (blanc et gris perle) sous un texte `--color-ink` si
      `data-cta="fabric"` ;
    - blanc uni si `flat`.

    Les règles `:root[data-cta="fabric"] .hero …` ne visent que le hero : les
    étendre plutôt que de les recopier. `ButtonFabric` gagne sa teinte
    claire, par exemple une prop. Le texte garde 4,5:1 au moins sur le point le
    plus sombre du tissu : mesurer. Sur téléphone, la ligne s'empile comme dans
    le hero.
  - Le bouton ouvre toujours le tiroir cal.com.

### 5. Vérifications, `README.md` et journal

Voir plus bas. `README.md` : mettre à jour les lignes qui décrivent le
formulaire, le pied de page ou la fin de page, s'il en a. Ne pas inventer de
section.

## Pièges repérés

- Les commits ne sont pas faits : ne jamais lancer de commande git qui réécrit
  l'arbre de travail (voir les exceptions).
- `BookingButton` : sans JavaScript, son lien mène désormais à `/contact`.
  Mettre son commentaire à jour.
- `LogoSwitcher` (le menu de réglages) est dans le layout : il apparaît sur
  `/contact`. Il ne doit rien casser. Son option « Bouton » change aussi le
  bouton de la fin de page.
- Firefox et Zen : `@property`, les transitions de couleur et les masques y ont
  déjà posé souci (`95f803e`). Vérifier le halo et le tissu dans Zen.
- Deux canvas WebGL sur l'accueil (hero et fin de page), trois avec le bouton :
  chacun s'arrête hors de l'écran. Vérifier qu'aucun ne dessine quand on ne le
  voit pas.

## Vérification

`pnpm exec tsc --noEmit` à chaque point (pas de script `lint`). `pnpm build` à
la fin, **dans une copie du projet placée dans le scratchpad**, à supprimer
ensuite avec `~/.claude/bin/scratch-rm`.

**Serveur.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Sinon, en lancer un sur un port libre.

**Navigateurs** : Chromium et WebKit, via les scripts de
`captures/outils-retouches-accueil/` (à reprendre dans
`captures/outils-contact-fin-de-page/`). Zen (`/Applications/Zen.app`) dans une
instance à part, avec un profil temporaire dans le scratchpad. Ne jamais
toucher à mon profil ni fermer ma fenêtre. Bloquer cal.com, sauf pour vérifier
l'ouverture du tiroir.

- [ ] **Accueil** :
  - plus de formulaire ;
  - aucun lien vers `#formulaire` (`grep` et `curl` de la page) ;
  - « Montrez-nous votre site » et le bouton sans JavaScript mènent à
    `/contact` ;
  - l'écart entre Méthode et Le carnet ;
  - la FAQ identique à la capture d'avant.
- [ ] **`/contact`** :
  - les deux colonnes et leur empilement ;
  - les liens de l'en-tête, du menu et du pied de page mènent aux sections de
    l'accueil ;
  - le tiroir cal.com s'ouvre, prérempli, avec les trois réponses dans les
    notes, comme avant.
- [ ] **Transitions** :
  - une planche de 12 images par changement d'étape, à l'aller et au retour ;
  - les erreurs de l'étape 4 ;
  - le bouton final ;
  - au clavier seul, de bout en bout ;
  - un clic double en pleine transition ;
  - le mouvement réduit.
- [ ] **Pied de page** :
  - plus d'animation au défilement ;
  - le logo au repos et au survol (planche de 4 positions du curseur), dans
    les deux directions artistiques ;
  - aucun débordement à 320 px.
- [ ] **Fin de page** :
  - le tissu en haut à gauche, sans raccord visible avec le faisceau ;
  - les replis (sans WebGL, sans JavaScript, mouvement réduit) identiques à
    `main` ;
  - aucun dessin hors de l'écran ;
  - le bouton en tissu clair et en blanc uni.
- [ ] Contraste mesuré (`contrast.mjs`), 4,5:1 au moins :
  - le titre de la fin de page sur le tissu ;
  - le texte du bouton blanc ;
  - la cartouche sur le violet ;
  - les labels et les erreurs du formulaire.
- [ ] Les huit tailles habituelles (1920 × 1080, 1440 × 900, 1024 × 768,
  992 × 768, 820 × 1180, 390 × 844, 320 × 640 et 844 × 390), dans Chromium et
  WebKit. Le survol du logo et le tissu aussi dans Zen.
- [ ] Aucune erreur en console ni d'hydratation, sur les deux pages.

## Hors périmètre

- Les textes de `FORM` et les étapes du formulaire.
- Le hero, son tissu et son bouton.
- Les blocs métiers, la FAQ, le menu.
- La mise en ligne.

## Fin

- Dans `captures/contact-fin-de-page/` : les planches d'avant et d'après.
- Journal, pour chacune des trois features :
  - les fichiers et les blocs touchés ;
  - un message de commit proposé, en anglais, au format du projet ;
  - ce qui n'a pas pu être testé.
- Sous « À valider » :
  - les nouveaux textes de `CONTACT`, mot pour mot ;
  - le bouton final, sans « Envoyé » ;
  - le cœur assombri ;
  - le pas de la grille et les tracés retenus ;
  - la teinte du tissu de la fin de page ;
  - l'absence de bloc violet sur `/contact` ;
  - l'absence de lien vers `/contact` dans le menu.

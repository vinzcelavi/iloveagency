# Brief AFK : le bouton du hero en métal sombre

Objectif : le bouton de prise de rendez-vous **du hero** devient une capsule de
métal liquide, comme la référence, mais **sombre** (graphite, acier fumé), avec
son reflet qui dérive au repos et suit le curseur au survol. Il reste le même
bouton : même photo, mêmes textes, même tiroir cal.com.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question). **Ne traiter que la section « Le bouton du
hero en métal » de `docs/TODO.md`**, pas celle du bloc qui tremble au-dessus.
Nouvelle branche, au label `cta-metal`, créée depuis le `main` **local**. Ce
fichier n'est pas encore commité : l'ajouter au premier commit.

**Un push sur `main` met le site en ligne.** Ne rien pousser, ne rien déployer,
ne pas fusionner.

## Ce que montre la référence

`captures/ref-cta-metal/` : `reference.mov` (21/12, 23:03, 11,5 s, 406 × 140 à
60 i/s), `repos.png` (0,5 s), `survol.png` (7,5 s), `planche.png` (une image
toutes les 0,5 s). Un bouton « Download Elyx » clair, sur fond noir.

1. **Deux nappes de couleur**, sans dégradé linéaire visible : un argent pâle
   (`#e2e8ed`) et un acier bleuté (`#8ca2c4`), séparés par une **frontière
   courbe et douce**, en S, qui traverse la capsule en diagonale.
2. **Une frange chaude** (or, pêche) très fine le long de cette frontière, comme
   une irisation de couche mince. C'est elle qui fait « métal » plutôt que
   « dégradé ».
3. **Du volume** : un liseré clair de 1 à 2 px sur tout le bord, plus vif en
   haut, et un léger assombrissement intérieur près des bords, comme une lentille.
4. **Un halo** blanc diffus autour, sur le fond noir.
5. **Le mouvement** : de 0 à 4 s, sans curseur, la frontière tourne et glisse
   lentement. Dès 4 s, le curseur entre : la zone claire se recentre sous lui et
   le suit de gauche à droite, avec un léger retard. Rien ne saute.
6. Le texte, bleu nuit (`#012f58`), reste lisible partout.

## La version sombre attendue

Même construction, valeurs inversées :

| Élément | Référence | Ici |
|---|---|---|
| Nappe principale | argent `#e2e8ed` | graphite presque noir, autour de `#111318` |
| Nappe secondaire | acier `#8ca2c4` | acier fumé, autour de `#4a5363` à `#6b7686` |
| Frange | or, pêche | la même, plus discrète (le sombre l'amplifie) |
| Liseré | blanc | blanc à 35–60 %, plus vif en haut |
| Texte | bleu nuit | blanc (`--bg` du bouton actuel) |
| Halo | blanc sur noir | le hero est **clair** : une ombre portée douce, pas un halo blanc invisible |

Ce sont des points de départ : régler à l'œil sur le vrai hero (tissu WebGL
derrière, `hero-fabric.tsx`), en captures côte à côte avec la référence.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Portée | Le bouton **du hero** seulement. Ceux du menu, de la FAQ et du bloc de fin ne changent pas |
| Comparaison | Une option dans le menu de réglages, onglet « Hero » : « Bouton plat » (par défaut, l'actuel) et « Bouton métal ». Même mécanique que les autres (`CHOICES` dans `logo-switcher.tsx`, attribut sur `<html>`, cookie) |
| Contenu | Photo de Gaël, libellé, note : inchangés. Pas de chevron ni de séparateur comme dans la référence |
| Technique | CSS d'abord (dégradés empilés, `@property` pour animer angle et position). Le JavaScript se limite à poser la position du curseur dans une variable CSS. Pas de WebGL, pas de canvas, aucune dépendance |
| Mouvement réduit | Reflet figé dans une belle position, aucun suivi du curseur |
| Sans JavaScript | Le métal s'affiche, dérive au repos ; seul le suivi du curseur manque |

## Les points

### 1. Le métal au repos

- Les deux nappes et leur frontière : par exemple un `conic-gradient` ou deux
  `radial-gradient` larges et décentrés sur un fond graphite, la frontière douce
  mais nette (pas un fondu sur toute la largeur).
- La frange : une bande étroite, chaude, posée sur la frontière, à faible
  opacité.
- Le volume : liseré par `box-shadow` inset ou une bordure en dégradé (`padding-box`
  / `border-box`), assombrissement intérieur par un `inset` large.
- La dérive : la frontière tourne et glisse sur une boucle lente (8 à 12 s),
  sans à-coup au raccord.

### 2. Le reflet qui suit le curseur

- `pointermove` sur le bouton pose `--x` (et éventuellement `--y`) ; la zone
  claire s'y recentre, avec une transition courte pour le léger retard.
- À la sortie du curseur, retour en douceur à la dérive, sans saut.
- Au clavier (`:focus-visible`), un reflet centré suffit ; l'anneau de focus
  reste visible.
- Ne toucher à `BookingButton` que pour ce qui est nécessaire : il est partagé
  par quatre endroits.

### 3. L'option dans le menu de réglages

- Entrée dans `CHOICES`, onglet `hero`. Attention : les choix de cet onglet ne
  s'affichent aujourd'hui qu'avec le hero 03 (`logo-switcher.tsx`, filtre sur
  `hero === "03"`). Celui-ci doit s'afficher avec **tous** les heros, le hero 04
  par défaut compris, sans changer la règle des autres.
- Premier rendu sans flash : regarder comment `layout.tsx` pose les attributs
  avant la peinture et faire pareil.

### 4. Vérifications, `README.md` et journal

Voir plus bas. `README.md` : une ligne sur l'option, s'il décrit le menu de
réglages.

## Pièges repérés

- **Changements non commités qui ne sont pas à toi**, dans `app/globals.css`,
  `app/logo-switcher.tsx`, `app/layout.tsx` et d'autres (voir `git status`) :
  titres serif, hero 04, textures des blocs, etc. Les laisser dans l'arbre de
  travail et hors des commits. Comme tu modifies les mêmes fichiers, `git add`
  les embarquerait : n'indexer que tes blocs (`git apply --cached` d'un patch),
  puis relire `git diff --cached`. Même chose pour `docs/TODO.md`, dont seule
  ta case cochée doit partir. `docs/AFK-BLOCS-DEFILEMENT.md` : ne pas y toucher.
- **Contraste** : texte blanc sur un métal dont les reflets s'éclaircissent. Le
  ratio doit tenir 4,5:1 sur la zone **la plus claire** passant sous le texte,
  y compris sous la note en petit corps. Mesurer, ne pas estimer.
- **Le survol actuel** (`.button[href]:hover` → `--tone-medium`) écraserait le
  métal : le neutraliser pour la variante métal seulement.
- **Les mises en page 02 et 04** placent le bouton par `grid-area` : le métal ne
  doit rien changer à sa taille ni à sa place.
- **`mix-blend-mode`** est utilisé dans l'en-tête et les dessins : vérifier que le
  bouton n'hérite d'aucun mélange ni d'aucun `isolation` qui fausserait ses
  couleurs sur le tissu.
- **Firefox** : `@property` et les animations de dégradé y ont déjà posé souci
  (`95f803e`). Vérifier dans Zen.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses
  API.

## Vérification

`pnpm exec tsc --noEmit` et `pnpm lint` à chaque point, `pnpm build` à la fin
**dans une copie du projet, dans le scratchpad** (à supprimer ensuite avec
`~/.claude/bin/scratch-rm`).

**Serveur.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Sinon, en lancer un sur un port libre.

**Navigateurs** : Chromium et WebKit via les scripts de `captures/outils-hero-clair/`
(à reprendre), et Zen (`/Applications/Zen.app`) dans une instance à part, profil
temporaire dans le scratchpad. Ne jamais toucher à mon profil ni fermer ma
fenêtre. Bloquer cal.com.

- [ ] **Allure** : captures du bouton au repos (3 instants de la dérive) et au survol (curseur à gauche, au centre, à droite), à côté des images de la référence, dans `captures/cta-metal/`. Le rendu doit se lire comme du métal, pas comme un dégradé.
- [ ] **Mouvement** : une courte vidéo ou une planche de 12 images au survol : le reflet suit sans saut, entrée et sortie comprises.
- [ ] **Contraste** mesuré au point le plus clair sous le libellé et sous la note : 4,5:1 au moins.
- [ ] Heros 01 à 04, à 1920 × 1080, 1440 × 900, 1024 × 768, 820 × 1180 et 390 × 844 : même taille et même place que le bouton plat.
- [ ] Option « Bouton plat » : pixel pour pixel comme `main`.
- [ ] Les trois autres boutons : inchangés.
- [ ] Clic et clavier : le tiroir s'ouvre ; focus visible.
- [ ] Mouvement réduit, sans JavaScript : comme décrit plus haut.
- [ ] Aucune erreur en console ni d'hydratation ; la fluidité du hero (tissu) ne baisse pas pendant le survol.

## Hors périmètre

Les autres boutons, le tissu, les illustrations, les textes, les textures en
cours d'essai, la mise en ligne.

## Fin

- Dans `captures/cta-metal/` : les captures et la planche d'après.
- Journal : la construction retenue, les valeurs finales, ce qui n'a pas pu être
  testé.
- Sous « À valider » : les teintes, la vitesse de la dérive, et s'il faut aussi
  passer les autres boutons au métal.

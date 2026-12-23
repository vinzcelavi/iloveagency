# Brief AFK : l'horizon de l'accueil

Objectif : un effet « waouh » au premier défilement de l'accueil. Le noir
n'arrive plus en fondu. Il monte du bas de l'écran comme un horizon : un arc très
large, bordé d'un halo violet, qui avale le bas du hero. La page reste ensuite
sombre jusqu'à « À propos » inclus. Le même horizon, inversé, la rend au blanc
pour « Qui fait le travail », et elle ne change plus de fond jusqu'à la fin de
page violette.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question). **Ne traiter que la section « L'horizon »
de `docs/TODO.md`.** Nouvelle branche, au label `horizon`, créée depuis le `main`
**local**. Ce fichier et la section de la TODO ne sont pas encore commités : les
ajouter au premier commit.

**Un push sur `main` met le site en ligne.** Ne rien pousser, ne rien déployer,
ne pas fusionner.

## À regarder d'abord

Dans `captures/ref-horizon/` (hors git) :

| Fichier | Ce qu'il montre |
|---|---|
| `video-2-corridor.png` | **La référence du mouvement.** La page défile, l'arc sort du bas presque plat, monte plus vite qu'elle, se bombe, et son halo s'élargit |
| `video-1-coucher-de-soleil.png` | La référence de l'allure : un horizon de planète, son halo, et le même arc inversé à la sortie. Ses couleurs et son hero figé ne sont **pas** repris |
| `avant-1440.png` | L'accueil aujourd'hui : une coupure droite, le noir d'un coup |
| `maquette-*.png`, `maquette.mjs` | Un essai injecté dans la vraie page. La piste marche ; les réglages et les défauts restent à traiter |

Les vidéos d'origine sont dans `~/Desktop/Screenshots/` (23 décembre 2026,
13.36.25 et 13.53.48). En extraire des images avec `ffmpeg` au besoin.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Arrivée | L'horizon monte par-dessus le hero, qui défile normalement. Le hero n'est pas figé |
| Au repos | Défilement à 0 : **rien** de l'horizon n'est visible sur le hero, ni arc, ni halo, ni liseré |
| Couleur du halo | Le violet du cœur : blanc, violet pâle, violet du logo, violet profond, puis `--color-ink`. Pas d'orange |
| Étendue sombre | Du titre « Six métiers, un seul interlocuteur. » à « À propos » **inclus**, « Refonte de site » compris |
| Retour au blanc | Le même horizon, inversé, entre « À propos » et « Qui fait le travail » |
| Ensuite | Tout reste blanc : « Qui fait le travail », Méthode, Carnet, FAQ. La fin de page violette et le pied de page sombre ne changent pas |
| Portée | L'accueil seul. Les pages de métier gardent leur fondu |
| Technique | CSS, piloté par le défilement. Aucune dépendance |

## La piste, essayée

La maquette tourne dans Chromium et WebKit, sans erreur ni débordement, à 1440 px
(et à 390 px dans Chromium). **Zen n'a pas été essayé.**

- Une enveloppe sombre (`.on-dark`, avec un vrai fond `--bg`) réunit `.services`,
  les blocs métiers, « Refonte » et « À propos ». Elle porte une
  `view-timeline`.
- L'horizon est un élément décoratif posé sur le bord haut de l'enveloppe, hors
  flux, en `pointer-events: none` et `aria-hidden`. Son fond est un seul
  `radial-gradient` : l'encre au centre, les violets, puis le transparent, qui
  laisse voir le hero.
- **Tout le mouvement tient dans un `scaleY` de 0 à 1**, `transform-origin` en
  bas. À 0, rien n'est visible. En grandissant, l'arc se bombe et le halo
  s'épaissit, comme dans la vidéo.
- La sortie : le même élément, retourné, sous le bord bas, de 1 à 0.

Valeurs de départ, à régler à l'œil :

```css
.horizon {
  height: 75svh;
  background: radial-gradient(ellipse 120% 100% at 50% 100%,
    #111016 0 56%, #1d1440 60%, #4a2fc4 66%, #896eff 73%, #cdc3ff 83%, #cdc3ff00 100%);
  animation-range: entry 0svh entry 80svh; /* the wrapper's timeline */
}
/* exit: exit-crossing calc(100% - 100svh) exit-crossing 100%, reversed */
```

C'est une piste, pas une obligation. Un vrai `mask` est permis s'il rend mieux
**et** tient la cadence, mais jamais sur l'enveloppe (voir « Pièges »).

## Les points

### 1. L'étendue sombre, sans l'horizon

- Construire l'enveloppe dans `app/page.tsx`. Le sombre de l'accueil devient un
  fond réel, présent dans le HTML : il ne dépend plus de `body.mode-dark`.
- `app/mode-shift.tsx` : retirer l'accueil de la bascule `mode-dark`. Les pages de
  métier l'utilisent encore avec leur `.dark-stretch` : leur comportement ne
  bouge pas. Sur l'accueil, `mode-dark` ne doit plus jamais être posé, sinon il
  assombrit aussi « Qui fait le travail » pendant la sortie.
- « Qui fait le travail » passe en clair : cadre, filets, défilant des
  engagements et bouton de pause compris.
- « Refonte » et « À propos » passent en sombre : filets, bouton, cartes des deux
  portraits, textes atténués. L'image d'attente de « Refonte » se perd dans le
  sombre avec `--fill-faint` : reprendre les 14 % de `.story .placeholder`
  (`applications.css`).
- Espacements : `.section-after-dark` et `.dark-stretch > .section` ont été
  pensés pour des changements de fond qui disparaissent ou se déplacent. Garder
  partout le rythme actuel de la page, et retirer ce qui ne sert plus.

### 2. L'horizon de l'entrée

- L'arc va d'un bord à l'autre, plus haut au centre, sans jamais montrer ses
  extrémités, de 320 à 1920 px de large et au-delà.
- Comparer au moins trois réglages en planche (hauteur, largeur de l'ellipse,
  épaisseur du halo), dont un avec un **liseré clair et fin** au ras du sombre,
  comme le bord de la planète dans la vidéo 1. En retenir un, les autres sous
  « À valider ».
- C'est ce passage qui doit faire « waouh ». Le regarder en mouvement, en vidéo
  ou image par image, pas seulement sur des captures arrêtées.
- **Le bouton du hero ne doit pas être avalé trop tôt.** Dans la maquette, il a
  disparu après 135 px de défilement. Viser : entièrement visible pendant le
  premier cinquième d'écran de défilement, à 1440 × 900 et à 390 × 844. Une
  montée plus lente au départ, puis plus rapide, devrait suffire.
- Le titre « Six métiers » arrive sur le sombre déjà en place, jamais sur le halo.

### 3. L'horizon de la sortie

- Le même, retourné : l'arc pend sous « À propos », puis s'aplatit en remontant.
- **Il ne passe jamais sur le titre de « Qui fait le travail ».** Dans la
  maquette, il le recouvre à 390 px. Réduire l'arc ou augmenter l'espace
  au-dessus du titre, au téléphone.

### 4. L'en-tête sur les deux horizons

- Aujourd'hui, le logo et « Menu » restent en encre tant que le hero passe sous
  eux (`header-hero`). Dans la maquette, ils sont donc noirs sur le violet, puis
  invisibles sur le sombre, avant de revenir.
- Ils doivent être en encre sur le blanc et le violet pâle, en blanc sur le
  violet profond et le sombre, et basculer au passage du bord. Même chose à la
  sortie, dans l'autre sens. Jamais de `difference` sur le violet : il tourne à
  l'olive.
- Le bord est plus bas sur les côtés qu'au centre : régler la bascule là où sont
  le logo et le bouton, pas au milieu de l'écran.
- Le cœur du logo, violet sur violet : reprendre le cœur blanc en deux tons de
  `header-metiers` si besoin.
- Réutiliser `watchPoint`. Pas de second mécanisme.

### 5. Vérifications, documentation et journal

- `design/DESIGN.md` : « Le basculement de mode » et les mentions du mouvement
  réduit. L'accueil et les pages de métier diffèrent désormais.
- Commentaires devenus faux dans `page.tsx`, `mode-shift.tsx` et `globals.css`
  (« back to white », « black again », la signature d'Altum…).
- `README.md` : seulement s'il décrit ce qui change.

## Pièges repérés

- **`position: sticky` des blocs métiers.** Pas d'`overflow: hidden` sur
  l'enveloppe : il casserait leur maintien. Pas non plus de `mask`, `filter`,
  `opacity` ou `transform` sur elle : 7 000 px de page passeraient dans un seul
  calque.
- **Sans `animation-timeline`**, l'animation se termine tout de suite et l'arc
  couvre le hero au repos. La garder dans
  `@supports (animation-timeline: view())` et
  `prefers-reduced-motion: no-preference`, comme `.sheet`. En dehors : un bord
  droit, sans horizon.
- **Bandes et joints** : ni bandes visibles dans le dégradé, ni ligne claire d'un
  pixel entre l'horizon et l'enveloppe (la maquette les fait se chevaucher d'un
  pixel).
- **Hero plus haut que l'écran** (320 × 640, 844 × 390) : la montée doit partir
  de l'arrivée du bas du hero à l'écran, pas du défilement à 0.
- **Les quatre heros du menu de réglages** (`data-hero` 01 à 04) : le 04 est celui
  par défaut, les autres ne doivent pas casser.
- **Fichiers d'une autre session** : `app/booking-button.tsx`, `app/globals.css`
  et `design/DESIGN.md` avaient des changements non commités à l'écriture de ce
  brief. S'ils y sont encore, ne pas les embarquer : ajouter bloc par bloc, puis
  relire `git diff --cached`.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses
  API.

## Vérification

`pnpm exec tsc --noEmit` à chaque point (le projet n'a pas de script `lint`).
`pnpm build` à la fin, **dans une copie du projet placée dans le scratchpad**, à
supprimer ensuite avec `~/.claude/bin/scratch-rm`.

**Serveur.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Sinon, en lancer un sur un port libre.

**Navigateurs** : Chromium et WebKit via les scripts de
`captures/outils-page-applications/` (à reprendre). Zen
(`/Applications/Zen.app`) dans une instance à part, avec un profil temporaire
dans le scratchpad. Ne jamais toucher à mon profil ni fermer ma fenêtre. Bloquer
cal.com. Des scripts courts, lancés en parallèle quand ils ne dépendent pas l'un
de l'autre.

- [ ] **Au repos** : hero identique au pixel à `main`, tissu masqué, aux huit
  tailles.
- [ ] **Entrée et sortie** : planches image par image au défilement, à
  1440 × 900 et 390 × 844, dans les deux sens. Aucun saut, aucun clignotement.
- [ ] **Bouton du hero** : visible et cliquable jusqu'au seuil du point 2. Aucun
  titre de section sous un halo.
- [ ] **En-tête** : « Menu » et le logo mesurés tous les 20 px sur les deux
  passages. Au moins 4,5:1, sauf sur les quelques pixels où ils basculent : y
  noter le minimum.
- [ ] **Contrastes** de « Refonte » et « À propos » en sombre, de « Qui fait le
  travail » en clair : au moins 4,5:1.
- [ ] **Cadence** dans Zen, Chromium et WebKit pendant les deux passages,
  comparée à `main`. Si Zen perd des images, simplifier l'horizon avant de passer
  à la suite.
- [ ] **Blocs métiers** : maintien et bascule identiques à `main`.
- [ ] **Ancres** : « Nos métiers », « Refonte de site » et « À propos », depuis le
  menu et par lien direct, tombent sur une page propre, hors du halo.
- [ ] **Pages de métier et `/contact`** : identiques à `main`.
- [ ] Mouvement réduit, sans JavaScript, sans `animation-timeline` : bord droit,
  textes lisibles, étendue sombre en place.
- [ ] Les huit tailles habituelles (1920 × 1080, 1440 × 900, 1024 × 768,
  992 × 768, 820 × 1180, 390 × 844, 320 × 640 et 844 × 390), sans nouveau
  débordement. Aucune erreur en console ni d'hydratation.

## Hors périmètre

Les textes, le contenu du hero et son tissu, les blocs métiers, la fin de page,
le pied de page, les pages de métier, une option dans le menu de réglages. Les
deux débordements à droite déjà connus (accueil en mouvement réduit à 390 px,
pages de métier dans WebKit) : ne pas les corriger ici.

## Fin

- Dans `captures/horizon/` : les planches de l'entrée et de la sortie, celle des
  réglages comparés, et une vidéo courte de chaque passage si possible.
- Journal : les réglages retenus, la cadence mesurée, ce qui n'a pas pu être
  testé.
- Sous « À valider » : la forme de l'arc et du halo (et ses concurrents), le
  moment où le bouton du hero est recouvert, l'allure de « Refonte » et
  « À propos » en sombre.

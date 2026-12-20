# Brief AFK : cinq blocs métiers en dégradé

Objectif : les trois fiches blanches « Votre site », « Vos clients » et « Vos
outils » deviennent cinq blocs plein écran, un par métier, chacun sur son
dégradé. « Renforcer votre équipe tech » reste à part, sur un sixième dégradé.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (branche
dédiée, journal `docs/AFK-LOG.md`, aucune question). Partir de `main`. Ce fichier
n'est pas encore commité : l'ajouter au premier commit.

**Un push sur `main` met le site en ligne.** Ne rien pousser, ne rien déployer.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Blocs | Cinq, dans l'ordre de `SERVICES.items` : `web`, `seo`, `growth`, `ia`, `outils` |
| Titre de chaque bloc | « I ♥ Design », « I ♥ Ranking », « I ♥ Growth », « I ♥ AI », « I ♥ Apps ». Le cœur est celui du logo, en blanc |
| Métier | Sous le titre, plus petit (« Sites web »). Rien sous « I ♥ Growth » : le même mot se répéterait |
| Effet de défilement | Celui d'aujourd'hui, inchangé (`sheet-back`, `sheet-leave`) |
| Mise en page | Celle des quatre panneaux de fourmula.ai : titre en haut à gauche, grand numéro en haut à droite, cadre à deux colonnes en filets fins, visuel en bas au centre |
| Textes | Ceux qui existent déjà dans `app/content.ts`. Aucun texte commercial nouveau |
| Couleur des textes | Blanc partout. Les dégradés sont assombris là où il y a du texte, et gardent leur éclat en bas |
| Visuels | De petites maquettes en code. Les cartes « Exemple » retirées du hero reviennent ici, en verre clair |
| « Renforcer votre équipe tech » | Toujours après les cinq blocs, sans numéro et sans effet de défilement, sur le sixième dégradé |
| « Six métiers, un seul interlocuteur. » | Ne change pas : cinq blocs et l'équipe font six |
| « Voir le détail » | Petite pilule blanche, sans lien comme aujourd'hui : les pages n'existent pas encore |
| Survols | La couleur seule |

## Les six dégradés

Verticaux, de haut en bas. Ces valeurs sont un **point de départ déjà mesuré** :
blanc à 4,7:1 au moins sur les 60 premiers pour cent. Elles peuvent bouger, pas le
seuil de 4,5:1.

| Bloc | Haut | Fin de la zone de texte | Bas | D'après |
|---|---|---|---|---|
| Design | `#9a0101` | `#c23802` | `#fd7b03` | Figma 160:2216, fourmula 04 |
| Ranking | `#3a54ff` | `#8a4a8f` | `#fd7b03` | Figma 160:2217, fourmula 03 |
| Growth | `#1273a6` | `#2b6a94` | `#fd7b03` | Figma 160:2218, fourmula 02 |
| AI | `#c94100` | `#cf4300` | `#ffb02e` | Figma 160:2219, fourmula 01 |
| Apps | `#0a6be0` | `#5b4be8` | `#b26bff` | Figma 160:2213 |
| Équipe | `#04694a` | `#1f7d4a` | `#e6d92a` | Figma 160:2214 |

Originaux de fourmula, pour l'esprit : `#9a0101` → `#fd7b03`, `#3a54ff` →
`#7a67c5` (23 %) → `#fd7b03`, `#48a3d1` → `#fd7b03`, `#f94a00` → `#fd7b03`.

Le passage du bleu à l'orange de Growth peut virer au gris : si c'est terne,
changer la couleur du milieu ou l'espace de couleur du dégradé (`in oklch`).

## Références

Dans `captures/ref-degrades/` (hors git), à regarder avant de commencer :

- `apercu-degrades.png` : les six dégradés ci-dessus, avec la mise en page visée. Les textes du cadre, la carte vide et le « Growth » répété n'y sont que du remplissage ;
- `figma-*.png` : les cadres Figma, et `fourmula-quatre-panneaux.png`.

Ne pas rappeler Figma : la limite d'appels du forfait est atteinte. Les cadres
160:2212, 160:2215 et 160:2218 n'ont pas pu être lus. Le dégradé de Growth vient
donc du relevé de fourmula, par élimination.

Dans ce dépôt :

- `git show 676e0e6:app/page.tsx` (`HeroCards`), `676e0e6:app/content.ts`
  (`HERO.examples`, `EXAMPLE`) et `676e0e6:app/globals.css` (`.example*`) : les
  quatre cartes à reprendre ;
- `HEART` et `HEART_FOLD` dans `app/logos.ts`, dans une boîte de 200 × 200 ;
- `--clear` dans `.hero` (`app/globals.css`) : un fondu calé sur une hauteur ;
- `~/code/iloveagency-v1/sites/fourmula/app/globals.css`, « Method: gradient
  panels », **en lecture seule** : une version simple de ces panneaux ;
- `design/DESIGN.md` et `app/tokens.css` : le style.

## Points à mettre dans `docs/TODO.md`

1. **Structure** : cinq blocs au lieu de trois fiches, avec leur titre, leur numéro et leur cadre.
2. **Dégradés** : les cinq fonds, les textes blancs, le logo de l'en-tête sur ces fonds.
3. **Maquettes** : les cinq visuels.
4. **Votre équipe** : le sixième dégradé et son visuel.
5. **Vérifications**, `README.md` et journal.

### 1. Structure

- Ajouter à chaque métier le mot qui suit le cœur (`brand: "Design"`…), absent pour `equipe`. Supprimer `SERVICES.groups`, en gardant « À part : votre équipe ».
- À partir de 992 px, un bloc remplit au moins l'écran (`100svh`) et son titre passe sous l'en-tête fixe, dont le bas est à 76 px.
- Cadre : « Avant » à gauche, « Avec nous » à droite, filets d'un pixel en blanc transparent, ouvert en bas comme chez fourmula.
- Titre en `--fontSize-h1`. Le numéro est bien plus grand : noter sa taille parmi les valeurs brutes, en tête de `app/globals.css`.
- Le titre et le métier sont dans le même `h3`. Le cœur se lit « love » pour un lecteur d'écran. Le numéro reste décoratif.
- En dessous de 992 px : une colonne, hauteur selon le contenu, visuel sous les textes.
- Retirer les styles devenus morts (`.sheet-services*`, `.sheet .placeholder`…). `Placeholder` sert encore à la refonte et au carnet : le garder.

### 2. Dégradés

- Une classe ou une variable par bloc, les six au même endroit.
- La partie vive est calée sur la **hauteur du visuel**, en bas, et non sur un pourcentage : sur téléphone, le texte occupe bien plus de 60 % du bloc.
- Sur les blocs, le logo de l'en-tête est entièrement blanc, cœur compris (voir les pièges).

### 3. Maquettes

| Bloc | Contenu, déjà écrit |
|---|---|
| Design | « Refonte de site » : avant et après |
| Ranking | « Google et les IA » : la recherche et la réponse |
| Growth | À composer avec « Lead magnets », « E-mailing » et « Prospection LinkedIn » |
| AI | « Automatisation » : les trois étapes |
| Apps | « Application sur mesure » : l'espace client et sa barre |

- Une seule grande carte par bloc, centrée, coupée par le bas du bloc. Même famille, pas cinq styles.
- Verre clair : blanc assez opaque pour porter un texte **noir** à 4,5:1 au moins. Commencer vers 72 %.
- Étiquette « Exemple » et `aria-hidden`, comme avant. Ni chiffre, ni client, ni résultat inventé.

### 4. Votre équipe

- Il garde sa disposition en trois colonnes, dans un panneau pleine largeur sur son dégradé.
- Visuel : trois pastilles, « PM », « PO » et « Développeurs freelances ».

## Pièges repérés

- **Logo de l'en-tête.** Ses lettres s'inversent selon le fond (`mix-blend-mode: difference`) : sur l'orange, elles deviendraient bleu ciel, et jaunes sur le bleu. Le passage en blanc existe déjà pour la section de fin (`header-closing`, `app/mode-shift.tsx`) : l'étendre aux blocs. Le cœur violet, lui, se perd sur ces fonds (1,0 à 2,4:1) : blanc aussi, mais **seulement sur les blocs**. La section de fin garde ses violets.
- Pendant la bascule d'un bloc, le noir de la page apparaît autour : le logo blanc y reste lisible, ne pas revenir à l'inversion entre deux blocs.
- `.label` et `.subtle` sont à 64 % : trop pâles sur ces dégradés. Petits textes en blanc plein.
- Pas de `backdrop-filter` sur les cartes : flouter un dégradé lisse ne se voit pas, coûte cher dans un élément animé, et assombrit le bord coupé (visible dans l'aperçu).
- Les blocs coupent leur visuel (`overflow: clip`), mais l'effet de défilement ne doit pas être coupé.
- Garder les ancres `web`, `seo`, `growth`, `ia`, `outils` et `equipe`, et les titres de `SERVICES.items` : les métiers du hero et le pied de page s'en servent.
- Les textes contiennent des espaces insécables : un remplacement tapé avec des espaces normales échoue sans rien dire. Vérifier chaque remplacement.
- Commentaires à mettre à jour : « Violet… nowhere else » en tête de `app/globals.css`, et les mentions des fiches blanches de la partie noire.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses API.

## Vérification

Le projet n'a ni lint ni tests : `pnpm exec tsc --noEmit` et `pnpm build` doivent
passer, et `/` doit rester statique.

**Serveurs.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Version de production : `PORT=<port libre> pnpm start`, à arrêter à la
fin. Pour comparer, compiler une copie de `main` dans le scratchpad.

**Outils.** Les scripts de la session précédente sont dans
`captures/outils-hero-clair/` (hors git) : en-tête sur chaque fond, menu,
contrastes au pixel, section de fin. Les copier dans le scratchpad et y remplacer
le chemin écrit en dur. Les fonds de `lib.mjs` (`GROUNDS`) visent `.sheet` : à
adapter. **Bloquer cal.com dans toutes les pages de test** : sa page fige le
WebKit de Playwright.

À contrôler, dans Chromium et WebKit, à 1920 × 1080, 1440 × 900, 1024 × 768,
992 × 768, 820 × 1180, 390 × 844, 320 × 640 et 844 × 390 :

- [ ] Contraste au pixel le moins favorable : 4,5:1 pour les petits textes, 3:1 pour les titres et les numéros, textes des cartes compris.
- [ ] Titre jamais sous l'en-tête quand le bloc est en haut de l'écran, aucun texte coupé, aucun défilement horizontal.
- [ ] Effet de défilement : même mouvement qu'aujourd'hui, sans saut entre deux blocs, fluide à cinq blocs. Le regarder image par image, pas seulement à l'arrêt.
- [ ] Logo, barre et bouton lisibles sur les six dégradés et entre deux blocs.
- [ ] `prefers-reduced-motion`, ou navigateur sans `animation-timeline` : les blocs se suivent simplement.
- [ ] Les ancres du menu arrivent à la bonne hauteur, « Nos métiers » compris.
- [ ] Lecteur d'écran : « I love Design », puis « Sites web », sans numéro ni carte.
- [ ] Hero, refonte, section de fin et pied de page identiques au pixel. La hauteur de page change : comparer chaque section isolée, comme dans `end.mjs`, sinon les fractions de pixel faussent tout.
- [ ] Aucune erreur en console ni d'hydratation.

Regarder vraiment les captures des six blocs, côte à côte : ils doivent former une
famille, et Design et AI ne doivent pas se confondre.

## Hors périmètre

Les pages de détail et leurs liens, le hero, la refonte, le carnet, la section de
fin, `CAL_LINK`, le cœur 3D, et tout réglage exposé « au cas où ».

## Fin

- `README.md` : corriger ce qui parle des fiches, si besoin.
- Journal : les dégradés retenus et leurs contrastes, les chemins des captures des six blocs (1440 et 390 px) et d'une planche du défilement.
- Sous « À valider » : les six dégradés, la carte de Growth, le visuel de l'équipe, la taille des numéros, « Voir le détail » sans lien.
- Rappel à écrire en tête du bilan : `CAL_LINK` vaut toujours `celavi/15min`, à remplacer avant de pousser.

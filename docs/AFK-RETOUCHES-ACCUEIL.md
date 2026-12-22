# Brief AFK : retouches de l'accueil

Objectif : quatre retouches de la page d'accueil. Le bloc « À propos » descend.
Les questions de la FAQ passent en onglets. Le bloc « Nos métiers » retrouve
son espace sous le titre et passe en noir plus tôt. Le noir pur du site devient
un gris très foncé.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question). **Ne traiter que la section « Retouches de
l'accueil » de `docs/TODO.md`.** Nouvelle branche, au label `apropos-faq-gris`,
créée depuis le `main` **local**. Ce fichier et la section de la TODO ne sont
pas encore commités : les ajouter au premier commit.

**Un push sur `main` met le site en ligne.** Ne rien pousser, ne rien déployer,
ne pas fusionner.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Place d'« À propos » | Juste au-dessus de « Qui fait le travail », donc après « Refonte de site » |
| Menu | L'ordre des liens suit celui de la page : Nos métiers, Refonte de site, À propos, Méthode, Le carnet |
| FAQ | Un onglet par groupe (les quatre de `FAQ.groups`), un seul groupe visible, le premier par défaut |
| Technique de la FAQ | CSS seul, aucun JavaScript, toutes les questions et réponses dans le HTML servi |
| Le gris | Un seul jeton, `--color-ink` : les fonds noirs et le texte noir changent ensemble |
| Référence de design | `design/tokens.json` et `design/DESIGN.md` décrivent Altum : ne pas y toucher |

## Les points

### 1. « À propos » au-dessus de « Qui fait le travail »

- Dans `app/page.tsx`, déplacer la `<section id={ANCHORS.about}>` entre la
  section « Refonte » et le `.dark-stretch` de « Qui fait le travail ».
  Mettre à jour les commentaires qui la situent « avant les métiers »
  (`page.tsx`, et `ABOUT` dans `app/content.ts`).
- `NAV` dans `app/content.ts` : l'ordre ci-dessus. La colonne « Agence » du
  pied de page (À propos, Méthode, Le carnet) suit déjà cet ordre : ne pas y
  toucher.
- Espacements : le hero mène désormais directement au titre des métiers, et
  « À propos » se retrouve entre une section blanche (`section-after-dark`) et
  une étendue noire. Vérifier que les écarts restent ceux des autres
  enchaînements de la page. Corriger seulement ce qui détonne.
- L'onglet « À propos » du menu de réglages (forme des avatars) doit continuer
  de fonctionner.

### 2. « Nos métiers » : l'espace sous le titre, le noir plus tôt

- **L'espace** : rendre à `.services` le `padding-bottom` d'avant `eb79b3a`,
  soit `max(160px, 28svh)`, avec son commentaire d'alors. Seul le bas change.
  Le `padding-top` mobile (148 px) reste tel quel.
- **Le noir plus tôt** : aujourd'hui, `ModeShift` (`app/mode-shift.tsx`) passe
  la page en noir quand une `.dark-stretch` couvre le milieu de l'écran
  (`watchPoint([50, 50], …)`). Avec l'espace rendu, le blanc durerait encore
  plus longtemps. Pour **la première étendue seulement**, la bascule doit
  arriver plus tôt : le noir est en place quand le titre « Six métiers, un seul
  interlocuteur. » atteint à peu près le milieu de l'écran. Régler la valeur à
  l'œil et la consigner sous « À valider ».
- Contraintes :
  - la sortie de cette étendue (le retour au blanc avant « Refonte ») ne bouge pas ;
  - la seconde étendue (« Qui fait le travail ») ne bouge pas ;
  - en remontant, le blanc revient au même endroit, sans clignotement ;
  - sans JavaScript, la page reste blanche.
- **Piège** : dans `watchPoint`, un seul point décide à la fois de l'entrée et
  de la sortie. Le descendre pour toute l'étendue avancerait aussi sa sortie.
  Et deux observateurs qui basculent la même classe se contredisent.
- Le titre des métiers passe alors en blanc sur noir avec le reste de la page.
  Vérifier qu'il reste lisible pendant la transition, et que le lien « Nos
  métiers » du menu tombe sur une page propre.

### 3. Le gris très foncé à la place du noir

- Aujourd'hui `--color-ink: #000000` (`app/tokens.css`). Le même noir est écrit
  en dur dans `initial-value` de `@property --fg` (`app/globals.css`) et dans
  `cal-brand` (`app/booking-drawer.tsx`). Les trois changent.
- `app/tokens.css` dit reprendre `design/tokens.json` « sans toucher aux
  valeurs » : noter dans son commentaire d'en-tête que `ink` s'en écarte, et
  pourquoi.
- **Ne pas toucher** aux `#000` des masques (`mask`, `mask-image`, dégradés
  servant de masque dans `hero-illustrations.css`, `sheet-illustrations.css`,
  `globals.css`). Les ombres en `rgba(0, 0, 0, …)` ne changent pas non plus.
- **Le choix** : un gris très foncé qui aille avec la DA. La DA, c'est le
  violet du cœur (`--violet: #896eff`), le blanc, les six dégradés des métiers
  et le bouton graphite du hero. Faire une planche de captures côte à côte :
  étendue noire, question de FAQ ouverte, pied de page, fin de page violette,
  logo de l'en-tête sur le noir. Comparer au moins trois candidats :
  - neutre, autour de `#111111` ;
  - froid, proche du graphite du bouton, autour de `#0f1012` ;
  - teinté de violet, le violet à 3–4 % dans le gris, en `oklch`.

  En retenir un. Mettre les autres sous « À valider », avec la planche. Il doit
  encore se lire comme « le noir » du site, pas comme un gris.
- **Ce qui a été calculé pour du noir pur**, à revoir un par un :
  - les dessins des blocs métiers (`sheet-illustrations.css`, « What `screen`
    makes of the hero's mid and soft on black ») ;
  - les teintes noires des dessins du hero (`[data-tint="black"]`) ;
  - le logo en `mix-blend-mode: difference` : sur du gris, le blanc inversé
    n'est plus blanc pur ;
  - le fond de la fin de page (`--ground` et `--veil` de `.closing`, mélangés
    à `--color-ink`) ;
  - le bouton graphite du hero, qui ne doit pas se fondre dans le nouveau fond.
- `--color-tone-medium` (`#1f1f1f`) et `--color-fill-faint-inverse` (`#141414`)
  semblent inutilisés. Le vérifier, et ne pas y toucher s'ils le sont.

### 4. La FAQ en onglets

- Aujourd'hui, les quatre groupes et leurs 20 `<details>` s'empilent sous un
  `h3` chacun (`page.tsx`, section 9) : la liste est trop longue.
- **Construction, sans JavaScript** :
  - un bouton radio par groupe, au même `name`, propre à la FAQ (le formulaire
    de qualification a ses propres radios) ;
  - un `<label>` par radio, mis en forme comme un onglet ;
  - le groupe dont la radio est cochée s'affiche, par `:has(:checked)` ;
  - le premier groupe est coché par défaut.
- **Accessibilité** :
  - les radios forment un groupe nommé (« Thèmes de la FAQ » ou équivalent,
    dans `UI`) ;
  - pas de `role="tab"` : il promet le comportement clavier des onglets, qui
    demande du JavaScript. Les flèches passent déjà d'une radio à l'autre,
    nativement ;
  - focus visible sur l'onglet, sur le libellé et non sur la radio masquée ;
  - les `h3` des groupes restent dans le HTML (masqués visuellement si
    l'onglet porte le même titre), pour le plan de la page.
- **SEO** :
  - toutes les questions et réponses sont dans le HTML rendu côté serveur ;
  - `FaqSchema` (JSON-LD `FAQPage`) reste inchangé et liste toujours les 20 ;
  - sans CSS, tout s'affiche.

  Limite acceptée : un groupe masqué n'est pas trouvé par la recherche du
  navigateur (Cmd+F). La consigner en commentaire `shortcut:`.
- **Allure** : dans la langue de la FAQ (filets, `h4`, l'item ouvert qui passe
  en noir). Par exemple, l'onglet actif plein et les autres en contour, à la
  façon de `.button-small`. Le choix va sous « À valider ». Sur téléphone, les
  quatre onglets tiennent sans faire déborder la page : ils passent à la ligne,
  ou défilent sur une ligne.
- Le côté gauche (titre, « Une autre question ? » et son bouton, collant) ne
  change pas. La hauteur change d'un onglet à l'autre : vérifier que le collant
  ne saute pas.
- Mettre à jour le commentaire de `FAQ` dans `content.ts` (« all folded so that
  the page stays short »).

### 5. Vérifications, `README.md` et journal

Voir plus bas. `README.md` : une ligne sur la FAQ en onglets et une sur le gris,
s'il décrit ces parties. Ne pas inventer de section.

## Pièges repérés

- `git add` fichier par fichier ou bloc par bloc, puis relire `git diff --cached`.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses
  API.
- `ModeShift` lit la position du logo et du menu au montage. Déplacer
  « À propos » ne change pas ces points, mais vérifier les classes `header-*`
  sur tout le défilement.
- Firefox : `@property` et les transitions de couleur y ont déjà posé souci
  (`95f803e`). Vérifier dans Zen.

## Vérification

`pnpm exec tsc --noEmit` et `pnpm lint` à chaque point. `pnpm build` à la fin,
**dans une copie du projet placée dans le scratchpad**, à supprimer ensuite avec
`~/.claude/bin/scratch-rm`.

**Serveur.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Sinon, en lancer un sur un port libre.

**Navigateurs** : Chromium et WebKit via les scripts de `captures/` des sessions
précédentes (à reprendre). Zen (`/Applications/Zen.app`) dans une instance à
part, avec un profil temporaire dans le scratchpad. Ne jamais toucher à mon
profil ni fermer ma fenêtre. Bloquer cal.com.

- [ ] **Ordre** : la page et le menu dans le nouvel ordre ; chaque lien du menu et du pied de page tombe sur sa section.
- [ ] **Métiers** : captures de la bascule, image par image (planche de 12 au défilement), avant et après, à 1440 × 900 et 390 × 844. L'entrée est plus tôt ; la sortie et la seconde étendue sont identiques à `main`.
- [ ] **Gris** : la planche des candidats ; aucun `#000000` restant hors masques et ombres (`grep`) ; le logo, les dessins, la fin de page et le bouton du hero relus sur le nouveau fond.
- [ ] **FAQ** :
  - les quatre onglets à la souris et au clavier (Tab, puis flèches) ;
  - sans CSS, tout est visible ;
  - les 20 questions dans le HTML servi (`curl` de la page) ;
  - le JSON-LD est inchangé ;
  - aucun débordement à 390 px.
- [ ] Contraste du texte sur le nouveau gris et du gris sur le blanc : mesuré, au moins 4,5:1 partout, petits corps compris.
- [ ] Les huit tailles habituelles (1920 × 1080, 1440 × 900, 1024 × 768, 992 × 768, 820 × 1180, 390 × 844, 320 × 640 et 844 × 390), dans Chromium et WebKit, et la bascule dans Zen.
- [ ] Aucune erreur en console ni d'hydratation ; mouvement réduit et sans JavaScript comme avant.

## Hors périmètre

Les textes, les dessins, les dégradés des métiers, le hero, le menu de
réglages (sauf s'il casse), la mise en ligne.

## Fin

- Dans `captures/retouches-accueil/` : les planches d'avant et d'après.
- Journal : le point de bascule retenu, le gris retenu et sa valeur, la forme
  des onglets, ce qui n'a pas pu être testé.
- Sous « À valider » : le gris (et ses concurrents), le moment de la bascule,
  l'allure des onglets.

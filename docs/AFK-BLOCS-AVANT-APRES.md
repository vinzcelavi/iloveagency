# Brief AFK : « Avant » et « Avec nous », illustrés dans les blocs métiers

Objectif : dans chaque bloc métier, deux illustrations côte à côte à la place de
la carte « Exemple ». À droite, sous « Avec nous », le dessin du hero. À gauche,
sous « Avant », un nouveau dessin qui montre le problème. Deux rendus à comparer
dans le menu de réglages, qui passe en onglets.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question). Nouvelle branche, au label
`blocs-avant-apres`, créée depuis le `main` **local**. Ce fichier n'est pas encore
commité : l'ajouter au premier commit.

**Un push sur `main` met le site en ligne, et les blocs sont vus par tout le
monde.** Ne rien pousser, ne rien déployer, ne pas fusionner.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Place | La carte « Exemple » disparaît. Deux illustrations côte à côte, chacune sous sa colonne : « Avant » à gauche, « Avec nous » à droite |
| Blocs | Les six : `web`, `seo`, `growth`, `ia`, `outils`, et `equipe`, où les deux dessins remplacent les trois pastilles |
| « Avec nous » | Les dessins du hero : `compose` (« Sites web » A) pour `web`, puis `seo`, `growth`, `ia`, `outils` et `equipe`. Même histoire, même rythme |
| « Avant » | Six nouveaux dessins, un par métier |
| Rendu | **Deux, au choix dans le menu** : `panel` (par défaut), un panneau blanc et un dessin dans la teinte du bloc ; `line`, un dessin en blanc, directement sur le dégradé |
| Mouvement | « Avant » bouge peu et lentement, « Avec nous » joue son histoire. Les deux seulement quand ils sont à l'écran |
| Menu de réglages | Redessiné en onglets. La mise en page est à toi, dans le cadre du point 1 |
| Textes des blocs | Inchangés, ainsi que les titres, les numéros, les dégradés, « Voir le détail » et l'effet de défilement |
| Hero | Inchangé, header 03 compris : les dessins restent aussi dans le hero |
| Technique | SVG et CSS, composants serveur, sans dépendance. Seul JavaScript permis : savoir si un bloc est à l'écran |

## Les six « Avant »

Le sujet et l'histoire sont fixés par le texte de la colonne (`before`, dans
`app/content.ts`). La composition est à toi.

| Métier | Texte | Ce qu'on voit | Ce qui bouge |
|---|---|---|---|
| `web` | « Le site existe, mais il amène peu de demandes. » | La même page que A, mais plate : un titre vague (`EXAMPLES.redesign.before.text`), des blocs tous pareils, aucun bouton. En bas à droite, la place de la demande reste en pointillés | Un curseur parcourt la page, hésite, et s'en va. Rien n'arrive |
| `seo` | « Vous êtes absent de Google et des réponses des IA. » | La même recherche. Les premières lignes sont à d'autres, la vôtre est tout en bas, à moitié effacée. La réponse d'IA cite un autre | La réponse s'écrit, sans vous. Votre ligne ne monte pas |
| `growth` | « Vos clients viennent surtout du bouche-à-oreille. » | La même liste, presque vide. À la place des canaux, deux ou trois personnes reliées par une bulle | De loin en loin, un contact passe de l'une à l'autre et arrive. Les autres lignes restent en pointillés |
| `ia` | « On recopie les demandes et on oublie des relances. » | Deux ou trois fenêtres sans lien entre elles, et des pense-bêtes collés autour | Un curseur recopie une ligne d'une fenêtre à l'autre, à la main. Un pense-bête se décolle et tombe |
| `outils` | « Des fichiers partout, et aucun logiciel qui colle à votre métier. » | Les fichiers de « Avec nous », en désordre et bien plus nombreux, sur un écran vide | Un fichier de plus se pose sur le tas, puis un autre |
| `equipe` | « L'équipe est sous l'eau et le projet n'attend pas. » | Les deux mêmes personnes et quatre places vides, au-dessus du même tableau : la première colonne déborde, la dernière est vide | Les tâches s'ajoutent à la première colonne. Aucune n'avance |

- **Une paire se lit comme un avant et un après** : même cadrage, même échelle, mêmes objets aux mêmes places que le dessin d'en face. La différence doit sauter aux yeux sans lire les textes.
- **« Avant » est plus pâle** : `ill-mid` et `ill-soft`, des pointillés, aucun grand aplat `ill-strong`. L'œil doit finir à droite.
- **Montrer le problème, pas se moquer du client.** Ni croix rouge, ni smiley triste, ni point d'exclamation, ni « erreur ».
- Le cœur désigne « votre entreprise » ou « nous ». Dans « Avant », il n'apparaît que sur votre ligne, en SEO, en `ill-soft`.
- Les mots qui existent dans `app/content.ts` s'importent. Au plus trois mots ou groupes de mots par dessin ; en inventer le moins possible (un nom de fichier passe) et les lister sous « À valider ».
- Ni chiffre, ni nom de client, ni visage, ni logo d'une autre marque.

## Le style, tel qu'il est dans le code

Lire en entier `app/hero-illustrations.tsx` et `.css` avant de commencer, puis
`docs/AFK-HERO-ILLUSTRATIONS.md`, « Le style » et « Mouvement » : ces règles
valent ici, sauf la teinte et la grille.

- Les cinq derniers dessins suivent une horloge, `--t`, en secondes : `Beat` (arrive puis part), `Move` et `Bend` (se déplacent), `Plan` (pointillés), `Bar`. Les nouveaux aussi. `compose` a ses propres `@keyframes`, à garder.
- Boucles des « Avant » : 8 à 12 s, un seul petit événement ou deux, aucune arrivée spectaculaire. L'image fixe raconte le problème à elle seule.
- Dans les blocs, recadrer les dessins (`viewBox`, environ `72 40 552 440` dans l'essai) pour que les textes de 13 fassent au moins 10 px à 1440 px.

## Les deux rendus

**Essayés et fonctionnels dans Chromium et WebKit** : voir
`captures/ref-blocs/essai-*.png` et `captures/outils-blocs/essai-rendus.mjs`. Un
attribut sur `<html>`, comme les autres choix, et un cookie `iloveagency-…`.

- **`panel`** : fond blanc. `--violet: var(--from)` et `--violet-light: color-mix(in srgb, var(--from) 62%, #fff)`. `--from` est la couleur foncée de chaque `.ground-…` : les dégradés vifs suivent tout seuls. `equipe` est sur le noir de la page, sans `--from` : teintes noires.
- **`line`** : les surfaces doivent rester opaques entre elles et laisser voir le dégradé. Solution : dessiner en blanc sur **noir** (`--color-canvas: #000; --violet: #fff; --violet-light: #c4c4c4`), puis `mix-blend-mode: screen` sur le SVG. Le noir disparaît, le reste s'ajoute au dégradé.
- Le bas des dégradés est clair (rose, turquoise, orange) : en `line`, les petits textes y tombent sous 4,5:1. Remonter le dessin, renforcer les traits ou mettre ces textes sur un aplat blanc, et mesurer.

## Points à mettre dans `docs/TODO.md`

1. **Menu de réglages** en onglets.
2. **Structure** : les deux places, les six « Avec nous », les deux rendus, le départ à l'écran.
3. **Avant : Sites web**.
4. **Avant : SEO / GEO**.
5. **Avant : Growth**.
6. **Avant : IA et automatisation**.
7. **Avant : Produits et applications**.
8. **Avant : Équipe tech**.
9. **La série** : les six paires, corrections, vérifications, `README.md` et journal.

Un commit par point. Un dessin bloqué ne bloque pas les autres.

### 1. Menu de réglages

- `app/logo-switcher.tsx` et `.css`. Le menu compte 23 lignes et défile : le couper en quatre onglets, **Logo**, **Hero**, **Métiers** et **À propos**.
- *Hero* : la disposition, puis l'illustration et les teintes **seulement si le header 03 est choisi**. *Métiers* : les dégradés, puis le rendu des illustrations (ajouté au point 2, avec ce qu'il règle).
- Proposition : la barre d'onglets en **bas** du panneau, contre le bouton cœur, pour qu'elle ne bouge pas quand la hauteur change d'un onglet à l'autre. Environ 320 px de large.
- Garder l'allure de l'indicateur de Next (clair et sombre), les cookies et les attributs actuels : aucun choix déjà fait ne doit se perdre.
- Clavier : flèches gauche et droite entre les onglets, haut et bas entre les choix, Échap ferme et rend le focus au cœur. Rôles `tablist`, `tab` et `tabpanel`. Rouvrir le menu revient au dernier onglet.
- Plus aucun défilement à 1280 × 720, et utilisable à 390 × 844.

### 2. Structure

- Les deux dessins s'alignent sur les colonnes du cadre et remplissent la hauteur de la carte actuelle (à 1440 × 900 : 907 × 360 px pour les deux). Un bloc tient toujours dans l'écran sur ordinateur.
- En dessous de 992 px : une colonne, chaque dessin **sous son texte** (« Avant », son dessin, « Avec nous », son dessin), puis le bouton.
- **Départ à l'écran** : un petit composant client pose un attribut sur chaque bloc quand son premier pixel entre à l'écran, et le retire quand il en sort. Sans cet attribut, aucune animation, donc l'image finale : c'est aussi ce que voient les visiteurs sans JavaScript. Chaque entrée repart de 0.
- Retirer ce qui ne sert plus : `MOCKUPS` et `Example`, les styles `.example*` et `.team-pills`, les textes devenus orphelins d'`EXAMPLES`. Vérifier chaque usage avant. L'étiquette « Exemple » part avec la carte.

### 9. La série

- Une planche des six paires, dans chaque rendu. Se demander : lit-on un avant et un après **sans** les textes ? L'œil va-t-il à droite ? Même trait, même densité partout ?
- Corriger la paire la plus faible avant de finir.

## Pièges repérés

- **Les `id` de hachures** : un dessin sera deux fois dans la page. Un `pattern` lu dans un SVG caché ne se dessine pas, et c'est celui du hero, caché, que le navigateur trouvera en premier. Un `id` propre à chaque exemplaire.
- **Les règles du hero visent la page entière** : `[data-illustration="seo"] .ill-seo` et `.ill { display: none; position: absolute; translate; mask }` toucheraient aussi les blocs. Les limiter à `.hero-card`.
- **Le masque efface 5 % à droite** : recadré, il rogne la liste de Growth et le téléphone (visible dans l'essai).
- **`app/mode-shift.tsx`** compte sur `.example` pour savoir si le logo et le bouton Menu passent sur du clair (`LIGHT`, `PARTS`). À adapter aux panneaux, dans les deux rendus.
- **Effet de défilement** : `.sheet` est animé au défilement (`transform`, `filter`) alors que les dessins bougent dedans. Contrôler la fluidité **pendant** la bascule d'un bloc, et `line` avec son mode de fusion.
- `--t` recalcule tout un dessin à chaque image : douze dessins qui tournent ensemble hors de l'écran, ce n'est pas acceptable.
- **Poids** : le HTML de la page fait déjà 299 Ko, 46 Ko compressé. Chaque dessin est compté deux fois (HTML et données de React). Mesurer avant et après, et le mettre sous « À valider ».
- Les textes contiennent des espaces insécables : un remplacement tapé avec des espaces normales échoue sans rien dire.
- **zsh ne découpe pas les variables** : `node film.mjs $ids` passe une seule chaîne. Écrire la liste en clair ou passer par un script `sh`.
- Une modification du CSS par script a déjà supprimé des règles : relire `git diff` avant chaque commit.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses API.

## Références

Dans `captures/` (hors git) :

- `ref-blocs/blocs-actuels-1440.png` et `-390.png` : les blocs d'aujourd'hui ;
- `ref-blocs/essai-chromium.png` et `essai-webkit.png` : les deux rendus, `panel` en haut, `line` en bas ;
- `ref-blocs/series-violet.png` et `-black.png` : les six dessins du hero, la qualité à égaler ;
- `outils-blocs/` : `film.mjs` (douze moments), `check.mjs` (tailles, mouvement réduit, couleurs, boucle), `fps.mjs`, `series.mjs`, `same.mjs` (deux builds comparés au pixel), `menu.mjs` et `blocs.mjs`. Écrits pour le hero : les copier dans le scratchpad, y lancer `pnpm add playwright-core`, puis les adapter aux blocs et aux onglets.

## Vérification

Le projet n'a ni lint ni tests : `pnpm exec tsc --noEmit` à chaque point, et
`pnpm build` à la fin, **dans une copie du projet, dans le scratchpad** (à
supprimer ensuite avec `~/.claude/bin/scratch-rm`). `/` doit rester statique.

**Serveur.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Bloquer cal.com dans les pages de test. **WebKit : une page à la
fois.** Mesurer la fluidité seule, sans autre navigateur ouvert.

Pour chaque dessin, dans Chromium et WebKit :

- [ ] Planche relue image par image : rien de coupé, aucun texte recouvert, aucun objet qui apparaît d'un coup.
- [ ] La boucle se referme sans saut. L'image fixe se comprend seule, et rien ne bouge en mouvement réduit.
- [ ] Les deux rendus sont lisibles : 4,5:1 pour les textes, mesuré au pixel le moins favorable, avec les dégradés désaturés et les vifs.

Pour les blocs, à 1920 × 1080, 1440 × 900, 1024 × 768, 820 × 1180 et 390 × 844 :

- [ ] Aucun défilement horizontal, aucun texte coupé, dessins alignés sur les colonnes.
- [ ] Environ 60 images par seconde pendant la bascule d'un bloc, dans les deux rendus.
- [ ] Aucune animation en cours hors de l'écran. Chaque entrée repart de 0, sans saut visible.
- [ ] Logo et bouton Menu lisibles au-dessus des panneaux, dans les deux rendus.
- [ ] Sans JavaScript : les douze images finales, en `panel`.

À la fin :

- [ ] Hero (01, 02, 03 et ses huit dessins) et autres sections identiques à `main` au pixel. En cas d'écart, comparer d'abord `main` à lui-même : le rendu a un peu de bruit.
- [ ] Les choix du menu survivent au rechargement, anciens cookies compris. Aucune erreur en console ni d'hydratation.

**Regarder vraiment le résultat.** Si un « Avant » donne envie, ou si une paire se
confond avec une autre, ce n'est pas fini.

## Hors périmètre

Le carrousel du hero ; le choix du rendu, des dégradés, du logo et du header ;
les textes des blocs ; les pages derrière « Voir le détail » ; la mise en ligne.

## Fin

- `README.md` : les blocs, `app/examples.tsx` s'il disparaît, le menu en onglets et le nouveau choix.
- Copier dans `captures/blocs-avant-apres/` les planches et la série des six paires, dans les deux rendus, et donner leurs chemins dans le journal.
- Journal, pour chaque « Avant » : l'histoire en une phrase, la durée de la boucle, ce qui a été essayé puis écarté.
- Sous « À valider » : le rendu que tu garderais, et pourquoi ; la paire la plus forte et la plus faible ; les mots ajoutés ; le poids de la page avant et après.

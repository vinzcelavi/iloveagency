# Brief AFK : une illustration par métier dans le hero

Objectif : dessiner les cinq illustrations qui manquent au header 03, une par
métier, dans le style de celles de « Sites web ». Une seule par métier. Elles se
choisissent dans le menu de développement ; le carrousel viendra plus tard.

Ce brief complète le skill `/afk`, dont toutes les règles s'appliquent (journal
`docs/AFK-LOG.md`, aucune question). Nouvelle branche, au label
`hero-illustrations`, créée depuis le `main` **local**. Ce fichier n'est pas
encore commité : l'ajouter au premier commit.

**Un push sur `main` met le site en ligne.** Ne rien pousser, ne rien déployer,
ne pas fusionner.

## Décisions prises, à ne pas rouvrir

| Sujet | Choix |
|---|---|
| Nombre | Cinq nouveaux dessins : `seo`, `growth`, `ia`, `outils`, `equipe` (les `ServiceId` de `app/content.ts`) |
| « Sites web » | A, B et C restent tous les trois, sans y toucher. **A (`compose`) est le modèle** de style et de rythme |
| Teintes | Violettes (par défaut) et noires, au choix dans le menu. Les deux doivent marcher pour les cinq |
| Vue | De face, à plat. Ni isométrie, ni perspective, ni ombre |
| Fond | Aucun : le dessin est posé sur le blanc, avec la grille commune en haut, et se dissout à son pied |
| Place et taille | Celles d'aujourd'hui, centrées entre le logo et le texte. Ne pas y toucher |
| Métier au-dessus du h1 | Il continue de défiler à son rythme, sans lien avec le dessin choisi |
| Carrousel | **Pas dans cette session** |
| Technique | SVG et CSS, composant serveur, sans JavaScript ni dépendance |
| En ligne | Toujours en développement seulement, comme aujourd'hui |

## Les cinq dessins

Le sujet, l'histoire et les mots sont fixés. La composition est à toi. **Chacun
doit se reconnaître à sa silhouette** : si les six sont des fenêtres de
navigateur, la série est ratée.

| Métier | Ce qu'on voit | Ce qui bouge | Mots affichés |
|---|---|---|---|
| `seo` SEO / GEO | Une barre de recherche et sa liste de résultats, sans cadre de navigateur | Votre page, repérée par le cœur, monte ligne après ligne jusqu'en tête et les autres descendent. Puis une réponse d'IA se pose à côté et la cite | « logiciel de gestion de flotte » ; « Votre entreprise, dans les réponses » |
| `growth` Growth | Trois canaux à gauche, reliés par des pointillés à une liste de contacts | Un signal part de chaque canal, à tour de rôle, et une ligne s'ajoute à la liste. À la fin, la liste est pleine | « Lead magnets », « E-mailing », « Prospection LinkedIn » ; un titre pour la liste |
| `ia` IA et automatisation | Une chaîne de trois étapes reliées, comme un schéma d'automatisation | Une demande entre, passe d'une étape à la suivante, et chaque étape se coche derrière elle | « Demande reçue », « Fiche client créée », « Relance programmée » |
| `outils` Produits et applications | Des fichiers épars, puis une appli sur ordinateur et la même sur un téléphone devant | Les fichiers se rangent dans l'appli, chacun devient un de ses blocs. La progression avance en même temps sur les deux écrans | « Espace client » |
| `equipe` Renforcer votre équipe tech | Une rangée de places, certaines vides en pointillés, au-dessus d'un tableau de tâches | Les places vides se remplissent une à une. À chaque arrivée, une tâche passe dans la colonne terminée | « PM », « PO », « Développeurs freelances » |

- Les mots qui existent dans `EXAMPLES` (`app/content.ts`) s'importent, ils ne se recopient pas.
- Sept mots ou groupes de mots par dessin au plus. Le reste est en barres.
- **Rien d'inventé qui passe pour une preuve** : ni chiffre, ni pourcentage, ni nom de client, ni prénom, ni visage. Pour l'équipe, des pastilles avec le cœur ou une silhouette au trait.
- Aucun logo d'une autre marque : ni Google, ni LinkedIn, ni assistant d'IA. Pas d'étincelles pour dire « IA » non plus.

## Le style, tel qu'il est dans le code

Dans `app/hero-illustrations.tsx` et `.css`. À lire en entier avant de commencer.

- **Boîte** de 640 × 480. Ce qui dépasse est effacé par un masque : fondu de 78 % (y = 374) à 100 % en bas, et de 5 % sur chaque côté.
- **Calage** : `--x` et `--y`, sur chaque `.ill-…`, amènent le bord gauche du dessin sur la marge des textes, et son bord haut sur la grille. Décalage compris, le haut du sujet principal tombe à y = 40, 56 ou 72 (carreaux de 16) : dans A, il est dessiné à 72, et `--y: -32` le met à 40.
- **Couleurs** : seulement `--violet` et `--violet-light`, et les classes qui en viennent (`ill-strong`, `ill-light`, `ill-mid`, `ill-soft`, `ill-paper`, `ill-sheet`, `ill-edge`, `ill-line`, `ill-guide`). Aucune couleur en dur : c'est ce qui fait marcher les teintes noires.
- **Traits** de 1, pointillés de 4 et 4, hachures par `Hatch` (un `id` propre à chaque dessin), poignées par `Handle`, cœur par `Heart`.
- **Hiérarchie** : `ill-strong` est réservé à ce que l'œil doit trouver en premier. Un ou deux aplats par dessin, pas plus.
- **Surfaces opaques** : la grille ne se voit jamais à travers un objet.
- Les textes font 13 à 16 unités, soit environ 10 à 12 px à l'écran. Pas moins.
- Laisser le sujet dépasser du bas de la boîte plutôt que de l'arrêter juste avant : le fondu fait le reste. Mais **rien d'important sous y = 374**, dans les coordonnées du dessin : le masque se décale avec lui.

### Mouvement

- Une boucle de 10 à 14 s : départ, trois à cinq temps, un résultat tenu 2 à 4 s, sortie rapide. Rien d'immobile plus de 4 s.
- **0 % est le début de l'histoire**, sans délai négatif : le futur carrousel fera démarrer un dessin en l'affichant. Les animations CSS repartent d'elles-mêmes quand on passe de `display: none` à `block`.
- **L'état de base du SVG est l'image finale**, avec le résultat visible : c'est ce que montre le mouvement réduit. Les animations sont toutes dans `prefers-reduced-motion: no-preference`.
- Les courbes de `compose` : `cubic-bezier(0.25, 0.8, 0.25, 1)` pour arriver, `cubic-bezier(0.45, 0, 0.1, 1)` pour se déplacer. Aucun rebond.
- Un objet garde son identité : la ligne qui monte est la même du début à la fin, le fichier devient le bloc. Pas de fondu enchaîné entre deux objets quand un déplacement est possible.
- Animer `transform` et `opacity` d'abord. `x`, `y`, `width` et `height` marchent aussi (dessin B), si c'est nécessaire.

Le skill `stageshow` donne les règles de cadrage et de mouvement
(`references/framing.md`, `craft.md`, `motion.md`). **Ne pas copier son kit** : il
ajoute une dépendance et des milliers de lignes pour de fausses interfaces
réalistes, ce que ces dessins ne sont pas.

## Références

Dans `captures/ref-illustrations/` (hors git), à regarder avant de commencer :

- `1.png` à `5.png` : l'inspiration de départ, en isométrie. En reprendre le trait fin, les pointillés qui prolongent les objets, les hachures, l'unique élément mis en avant. **Pas l'angle, pas le fond sombre, pas les logos** ;
- `chromium-compose-loop.png` et `chromium-pages-loop.png` : douze moments de A et de C ;
- `chromium-compose-still-violet.png` et `-black.png` : le hero avec A, dans les deux teintes.

## Points à mettre dans `docs/TODO.md`

1. **Menu** : les noms des illustrations, prêts pour huit choix.
2. **SEO / GEO**.
3. **Growth**.
4. **IA et automatisation**.
5. **Produits et applications**.
6. **Renforcer votre équipe tech**.
7. **La série** : les six côte à côte, corrections, vérifications, `README.md` et journal.

Un commit par point. Un dessin bloqué ne bloque pas les autres : passer au suivant.

### 1. Menu

- Dans `CHOICES` (`app/logo-switcher.tsx`), clé `illustration` : garder `compose`, `responsive` et `pages`, et leur cookie. Renommer leurs lignes pour qu'on lise « Sites web » A, B et C.
- Les cinq autres s'ajoutent ensuite, chacune sous son `ServiceId` et **dans le commit de son dessin** : jamais d'entrée qui n'affiche rien.
- Le menu défile déjà quand il est trop haut. Vérifier qu'il reste utilisable au clavier à 1280 × 720.

### 7. La série

- Une planche des six images fixes côte à côte (A pour « Sites web »), en violet puis en noir. Se demander : même épaisseur de trait, même densité, même poids à l'œil ? Une silhouette différente pour chacun ? Le sujet se devine-t-il **sans** lire le métier ?
- Corriger le dessin le plus faible avant de finir.

## Pièges repérés

- **Un motif (`pattern`) d'un SVG caché ne se dessine pas ailleurs** : un `id` par dessin.
- **Une modification du CSS par script a supprimé deux règles de placement** : le h1 est parti dans la colonne de droite. Relire `git diff` avant chaque commit, et contrôler la place des textes (tableau ci-dessous).
- **Le titre d'un objet recouvert par un autre** : l'effacer avant que l'autre n'arrive dessus, pas pendant.
- **Des bouts de lignes qui dépassent** d'un objet posé par-dessus : faire tomber son bord dans un espace vide, ou cacher la ligne entière.
- **Les pointillés du plan** qui restent visibles sous un objet arrivé : les effacer une fois l'objet en place.
- **Une autre branche parle d'un « header 03 »** : `afk/2026-12-21-header-03`, un essai de cartes en anneau, jamais fusionné. Ne pas y toucher, ne rien en reprendre. Même nom, même cookie, autre projet.
- Next 16 : consulter `node_modules/next/dist/docs/` avant d'utiliser une de ses API.

## Vérification

Le projet n'a ni lint ni tests : `pnpm exec tsc --noEmit` à chaque point, et
`pnpm build` à la fin, **dans une copie du projet, dans le scratchpad** (à
supprimer ensuite avec `~/.claude/bin/scratch-rm`). `/` doit rester statique, et
son HTML ne doit pas contenir `hero-card`.

**Serveur.** Mon `pnpm dev` tourne peut-être sur 8817 : l'utiliser, ne pas
l'arrêter. Sinon, le lancer et l'arrêter à la fin.

**Outil.** `captures/outils-illustrations/film.mjs` (hors git) : planche de douze
moments, image fixe dans les deux teintes, téléphone, places et fluidité. Le
copier dans le scratchpad, y lancer `pnpm add playwright-core`, puis :

```bash
node film.mjs chromium seo growth
node film.mjs webkit seo
```

Environ 10 s par dessin. Dans Chromium, plusieurs dessins peuvent se filmer en
parallèle, un processus chacun, sauf pour lire la fluidité. **WebKit : une seule
page à la fois**, il se fige avec plusieurs tissus ouverts.

Places à retrouver à l'identique, à 1440 × 900 (haut, bas, gauche, droite) :

| Élément | Place |
|---|---|
| `.hero-card` | 169, 540, 32, 526 |
| `.hero-words` | 652, 836, 32, 939 |
| `.hero-side` | 649, 836, 955, 1408 |

Pour chaque dessin, dans Chromium et WebKit :

- [ ] La planche est relue image par image : rien de coupé, aucun texte recouvert, aucun objet qui apparaît d'un coup, aucun pointillé orphelin.
- [ ] La boucle se referme sans saut, et aucune image n'est vide.
- [ ] L'image fixe (mouvement réduit) raconte l'histoire à elle seule. Zéro animation dans ce mode.
- [ ] Les deux teintes sont lisibles, sans trace de violet dans la noire.
- [ ] 1920 × 1200, 1440 × 900, 1024 × 768 et 390 × 844 : aucun défilement horizontal, textes à leur place.
- [ ] Environ 60 images par seconde, aucune erreur en console ni d'hydratation.

À la fin :

- [ ] A, B et C inchangées, headers 01 et 02 inchangés.
- [ ] Le choix du menu survit au rechargement.

**Regarder vraiment le résultat.** Pour chaque dessin, mettre sa planche à côté de
celle de A. S'il est plus vide, plus chargé ou plus confus, ce n'est pas fini.

## Hors périmètre

Le carrousel, ses contrôles et le calage sur le texte ; une version téléphone
propre à chaque dessin ; la mise en ligne ; le choix entre A, B et C et entre les
teintes ; le tissu, les textes du hero et les blocs métiers plus bas dans la page.

## Fin

- `README.md` : mettre à jour la ligne du header 03.
- Copier dans `captures/hero-illustrations/` les planches et la série des six, dans les deux teintes, et donner leurs chemins dans le journal.
- Journal, pour chaque dessin : l'histoire en une phrase, la durée de la boucle, ce qui a été essayé puis écarté.
- Sous « À valider » : le dessin le plus fort et le plus faible, avec un avis ; la teinte qui rend le mieux sur la série ; les mots ajoutés qui n'étaient pas dans `app/content.ts` ; et, pour le carrousel, la durée à laisser à chaque métier (son texte tourne aujourd'hui toutes les 2,6 s).

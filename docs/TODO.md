# À faire

## Le menu en capsule (brief : [AFK-MENU.md](AFK-MENU.md))

- [x] **Capsule** : le bouton centré en haut, sa version téléphone, le survol, l'en-tête séparé du logo. (fait en AFK : capsule dans son propre calque, logo identique au pixel près)
- [x] **Ouverture et fermeture** : le panneau qui descend, le libellé, les lignes, le filet, le repli, le mouvement réduit. (fait en AFK : `clip-path` piloté par deux nombres, animation conforme à la vidéo)
- [x] **Survol des liens et contrôles** : l'estompage sans trait, puis toutes les vérifications du brief. (fait en AFK : tout est vert dans Chromium et WebKit, détail dans [AFK-LOG.md](AFK-LOG.md))

## Le hero clair (brief : [AFK-HERO-LIGHT.md](AFK-HERO-LIGHT.md))

- [x] **cal.com et bouton avec photo** : le tiroir, le bouton partagé, la fin du formulaire. (fait en AFK : tiroir clair sur `celavi/15min`, un seul composant de bouton, réponses du formulaire dans les notes)
- [x] **En-tête** : logo à gauche, bouton à droite, Menu et « Décrire mon projet » dans la barre, version téléphone. (fait en AFK : trois éléments alignés, à 45 px au moins l'un de l'autre, capsule compacte sous 768 px)
- [x] **Hero allégé** : cartes supprimées, métiers sous le h1, bouton sous la description à 991 px et moins seulement. (fait en AFK : cartes retirées du code, des textes et des styles)
- [x] **Barre et panneau clairs**. (fait en AFK : blanc plein, contour fin, ombres des jetons, animation inchangée)
- [x] **Hero clair**, puis toutes les vérifications du brief et le `README.md`. (fait en AFK : pli de lumière violet pâle sur blanc, contrôles verts dans Chromium et WebKit, détail dans [AFK-LOG.md](AFK-LOG.md))

## Les cinq blocs métiers (brief : [AFK-BLOCS-METIERS.md](AFK-BLOCS-METIERS.md))

- [x] **Structure** : cinq blocs au lieu de trois fiches, avec leur titre, leur numéro et leur cadre. (fait en AFK : un bloc par métier, plein écran dès 992 px)
- [x] **Dégradés** : les cinq fonds, les textes blancs, le logo de l'en-tête sur ces fonds. (fait en AFK : valeurs du brief, Growth mélangé en `oklch`, logo tout blanc)
- [x] **Maquettes** : les cinq visuels. (fait en AFK : une même carte de verre clair, cinq contenus, sans image)
- [x] **Votre équipe** : le sixième dégradé et son visuel. (fait en AFK : panneau pleine largeur, trois pastilles, pied vif vide)
- [x] **Vérifications**, `README.md` et journal. (fait en AFK : contrôles verts dans Chromium et WebKit aux huit tailles, réserves sur le logo dans [AFK-LOG.md](AFK-LOG.md))

## Le tissu du hero (brief : [AFK-HERO-TISSU.md](AFK-HERO-TISSU.md))

- [x] **Tissu** : le canvas, la trame, les plis, la lumière, les couleurs, le fondu et le booléen. (fait en AFK : WebGL sans dépendance, canvas limité au haut du hero, côtes calées sur les pixels)
- [x] **Cœur** : imprimé dans la trame. (fait en AFK : les deux tons du logo, déformé par les plis, traversé par les côtes)
- [x] **Mouvement** : l'ondulation et la souris. (fait en AFK : plis à la vitesse de la vidéo, creux amorti sous le curseur, sans saut)
- [x] **Replis et sobriété** : sans WebGL, sans JavaScript, mouvement réduit, arrêt hors de l'écran. (fait en AFK : repli identique au pixel à `main`, aucun dessin hors de l'écran)
- [x] **Vérifications**, `README.md` et journal. (fait en AFK : contrôles verts dans Chromium et WebKit, aux huit tailles et dans les deux modes, détail dans [AFK-LOG.md](AFK-LOG.md))

## Le header 03, des cartes en anneau (brief : [AFK-HEADER-03.md](AFK-HEADER-03.md))

- [x] **Header 03** dans le menu, mise en page du 01, sans tissu. (fait en AFK : troisième choix « Cartes en anneau », tissu démonté en 03, anneau chargé à la demande et absent du build de production)
- [x] **Cartes** : les quatre anciennes simplifiées et les deux nouvelles. (fait en AFK : six cartes blanches au texte droit dans un cadre qui tourne, textes dans `content.ts`)
- [x] **Anneau** : le cercle, ses points, ses fils et son point central. (fait en AFK : canvas 2D sous les cartes, cinq points par intervalle au plus, fils violet pâle d'un pixel)
- [x] **Mouvement** : la rotation, les cartes qui pivotent, la souris. (fait en AFK : un tour en 60 s, cadres qui tournent avec l'anneau, fils qui s'écartent du curseur, ralenti au survol, sans saut)
- [x] **Replis, sobriété, vérifications**, `README.md` et journal. (fait en AFK : contrôles verts dans Chromium et WebKit aux dix tailles, anneau caché sur téléphone, détail dans [AFK-LOG.md](AFK-LOG.md))

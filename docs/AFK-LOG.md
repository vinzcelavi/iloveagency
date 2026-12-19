# Journal des sessions AFK

## 2026-12-19 : le menu en capsule

- Branche : `afk/2026-12-19-menu-capsule`, partie de `main`
- Début : 18:07
- Périmètre : les trois points de `docs/TODO.md`, d'après `docs/AFK-MENU.md`

### Point 1, la capsule : fait

- Fichiers : `app/menu-toggle.tsx`, `app/page.tsx`, `app/globals.css`, `app/content.ts`.
- L'en-tête a maintenant trois calques dans un même `<header>` : lettres inversées, cœur, menu.
- La pastille a une largeur écrite en dur, 2,875rem (« Fermer », 46 px) plus ses deux marges de 24 px : le `clip-path` du panneau doit connaître la largeur de la capsule. Les deux mots restent empilés dans la même case.
- Pas d'`autofocus` sur la pastille du panneau : essayé, retiré. Safari affichait alors le contour de focus après un simple clic. Le focus reste sur la capsule, et le contour se voit sur la pastille du panneau.
- Vérifié à cinq tailles, dans Chromium et WebKit : place, alignement, écart au logo, marges de la pastille. Logo sans un pixel de différence sur violet, blanc et noir (Chromium).

### Point 2, l'ouverture et la fermeture : fait

- Fichiers : `app/menu-toggle.tsx`, `app/globals.css`.
- Deux nombres enregistrés avec `@property`, `--open-x` et `--open-y`, pilotent tout : le `clip-path`, la pastille, le libellé et le contenu. Rien ne peut donc se désynchroniser.
- Ajout par rapport au brief : le contenu suit le bord gauche du panneau. Sans cela, les textes étaient rognés par la gauche à la fermeture, alors que la vidéo les garde accrochés à ce bord.
- Mouvement réduit : seule l'opacité du panneau change, dans les deux sens.
- WebKit ne tient pas compte de `allow-discrete` sur `display` pour un popover : le menu s'ouvre avec toute l'animation, mais se ferme d'un coup. C'est le repli prévu par le brief.

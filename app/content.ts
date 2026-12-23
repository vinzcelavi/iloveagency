/**
 * The site's copy, copied from the root site's app/content.ts and
 * app/fabrik-copy.ts (docs/TEXTES-ACCUEIL.md is generated from them), so that
 * every string matches word for word. Only the interface words at the end of
 * this file were written for this version.
 *
 * A link without `href` points to a page that does not exist yet: render it as
 * an <a> without href.
 */

export type Link = { label: string; href?: string };

/** Section ids of the home: the links below point at them, from any page. */
export const ANCHORS = {
  top: "accueil",
  services: "services",
  redesign: "refonte",
  method: "methode",
  journal: "carnet",
  about: "a-propos",
} as const;

/** Gaël's V2 (docs/ACCUEIL-V2.md, block 0), word for word but for the offer. */
export const META = {
  title: "L’agence web qui réunit votre site, vos clients et vos outils",
  description:
    "On refait votre site et on le rend visible sur Google et dans les IA. On automatise vos tâches et on crée vos applications. Premier échange offert.",
};

export const CTA: Link = {
  label: "Parlons de votre site",
  href: "/contact",
};

/** Second line of the booking button. */
export const CTA_NOTE = "Premier échange offert";

/** The cal.com event behind every booking button, as `user/event`.
 *  Placeholder: a 15-minute event, until the one-hour one exists. */
export const CAL_LINK = "celavi/15min";

/** Texts of the booking drawer (app/booking-drawer.tsx). */
export const BOOKING = {
  title: CTA.label,
  description: "Premier échange offert, en visio et sans engagement. Choisissez un créneau.",
  close: "Fermer",
};

export const NAV: Link[] = [
  { label: "Nos métiers", href: `/#${ANCHORS.services}` },
  { label: "Refonte de site", href: `/#${ANCHORS.redesign}` },
  { label: "À propos", href: `/#${ANCHORS.about}` },
  { label: "Méthode", href: `/#${ANCHORS.method}` },
  { label: "Le carnet", href: `/#${ANCHORS.journal}` },
];

/** Small links of the menu. Their addresses are still missing. */
export const SOCIAL: Link[] = [{ label: "LinkedIn" }, { label: "Instagram" }];

export const HERO = {
  eyebrow: "Chaque projet est unique, donc tout est fait sur mesure",
  title: "L’agence web qui réunit votre site, vos clients et vos outils.",
  subtitle:
    "On refait votre site et on le rend visible sur Google et dans les IA. On automatise ce qui vous prend du temps et on crée les applications qui vous manquent.",
  /** Over the booking button and Gaël's card, beside it, which carries CTA_NOTE. */
  booking: "Un échange en visio avec Gaël. On vous dit par où commencer.",
  host: "Gaël",
};

/** "À propos", over "Qui fait le travail": Gaël's text (its second sentence is now
 *  hero 04's eyebrow) and his bio, word for word
 *  (his mail of 2026-12-15) but for the last sentence, his own rule (TKNP's
 *  mail of 2026-10-29); then Vincent's, after celavi.fr's about page. */
export const ABOUT = {
  label: "À propos",
  title: "iloveagency est une agence basée à Montpellier.",
  text: "On travaille sur place dans l’Hérault et le Gard, et à distance partout en France, en Belgique et en Suisse.",
  people: [
    {
      name: "Gaël Pons",
      photo: "/gael.jpg",
      text: "Fondateur d’iloveagency. Il a monté des SaaS from scratch et mené la growth de scale-ups SaaS. Sa règle : la complexité, c’est notre travail, pas le vôtre.",
    },
    {
      name: "Vincent Bianciotto",
      photo: "/vincent.jpg",
      text: "Designer et développeur, du design au code. Six ans chez Axeptio, les premières pages de Swile et un passage chez Teads. Il y a aiguisé son goût pour les interfaces simples et bien pensées.",
    },
  ],
};

/** The six métiers of Gaël's V2 (docs/ACCUEIL-V2.md, block 3). `ia`, `outils`
 *  and `equipe` keep the ids of the four-métier page, so their anchors and the
 *  debug menu's drawings do not change. */
export type ServiceId = "web" | "seo" | "growth" | "ia" | "outils" | "equipe";

/** `brand`: the word after the heart, "i ♥ Design".
 *  `subtitle`: the line under it, when the title would repeat the brand.
 *  `href`: the métier's own page, once it has one. */
type Service = {
  id: ServiceId;
  title: string;
  brand: string;
  subtitle?: string;
  before: string;
  after: string;
  href?: string;
};

export const SERVICES: {
  title: string;
  linkLabel: string;
  labels: { before: string; after: string };
  /** The métiers in Gaël's order, a block each: also the order of the hero
   *  tags and the footer. */
  items: Service[];
} = {
  title: "Six métiers, un seul interlocuteur.",
  linkLabel: "Voir le détail",
  labels: { before: "Avant", after: "Avec nous" },
  items: [
    {
      id: "web",
      title: "Sites web",
      brand: "Design",
      before: "Le site existe, mais il amène peu de demandes.",
      after: "Un design à votre image, une offre claire et un parcours qui mène à la prise de contact.",
      href: "/services/sites-web",
    },
    {
      id: "seo",
      title: "SEO / GEO",
      brand: "Ranking",
      before: "Vous êtes absent de Google et des réponses des IA.",
      after: "Des pages qui répondent aux vraies recherches de vos clients.",
    },
    {
      id: "growth",
      title: "Growth",
      brand: "Growth",
      subtitle: "Acquisition de clients",
      before: "Vos clients viennent surtout du bouche-à-oreille.",
      after: "Des lead magnets, de l’e-mailing et de la prospection LinkedIn.",
    },
    {
      id: "ia",
      title: "IA et automatisation",
      brand: "AI",
      before: "On recopie les demandes et on oublie des relances.",
      after: "Des outils reliés, des relances automatiques et des équipes formées.",
    },
    {
      id: "outils",
      title: "Produits et applications",
      brand: "Apps",
      before: "Des fichiers partout, et aucun logiciel qui colle à votre métier.",
      after: "Votre outil interne, votre espace client, votre SaaS ou votre app iOS.",
      href: "/services/produits-et-applications",
    },
    {
      id: "equipe",
      title: "Renforcer votre équipe tech",
      brand: "Staff",
      before: "L’équipe est sous l’eau et le projet n’attend pas.",
      after: "Des PM, des PO et des développeurs freelances de notre réseau.",
    },
  ],
};

/** The words the drawings show (hero-illustrations.tsx and
 *  sheet-illustrations.tsx): what is left of Gaël's four sample cards, then the
 *  words of the Growth and team métiers above. */
export const EXAMPLES = {
  redesign: {
    before: { text: "« Des solutions innovantes pour vos enjeux »" },
  },
  search: {
    query: "« logiciel de gestion de flotte »",
    answer: "Votre entreprise, dans les réponses",
  },
  automation: {
    steps: ["Demande reçue", "Fiche client créée", "Relance programmée"],
  },
  app: {
    screen: "Espace client",
  },
  growth: ["Lead magnets", "E-mailing", "Prospection LinkedIn"],
  team: ["PM", "PO", "Développeurs freelances"],
};

/** "Refonte de site", Gaël's new block after the métiers (block 4): the way
 *  in. Each point is a bold lead, then its sentence. */
export const REDESIGN = {
  title: "Un nouveau site, sans repartir de zéro sur Google.",
  text: "C’est souvent par là qu’on commence. On reprend tout en une fois, SEO et GEO compris.",
  points: [
    { lead: "Le message.", text: "On comprend en quelques secondes ce que vous vendez, et à qui." },
    { lead: "Le design.", text: "Dessiné pour vous, sur téléphone comme sur ordinateur." },
    { lead: "La technique.", text: "Des pages rapides, que Google et les IA peuvent lire." },
    {
      lead: "Le référencement.",
      text: "On garde les pages qui marchent et on redirige les anciennes adresses.",
    },
  ],
  aside: "Votre site vous convient déjà ? On peut travailler uniquement le SEO et le GEO.",
  /** To the form, which asks for the site's address. */
  action: { label: "Montrez-nous votre site", href: "/contact" } satisfies Link,
};

/** "Qui fait le travail", Gaël's new block (block 5): no names, no photos.
 *  Its pledges replace the method's reassurance list on the home. */
export const TEAM = {
  label: "Qui fait le travail",
  title: "Vous parlez à ceux qui font votre site.",
  text: "On a monté des SaaS de A à Z, et on applique les mêmes méthodes à votre entreprise. Pas de commercial entre vous et nous. Ceux qui vous écoutent au premier rendez-vous sont ceux qui font le projet.",
  points: [
    { lead: "Design et développement.", text: "La même personne dessine votre site et le construit." },
    {
      lead: "SEO, GEO et produit.",
      text: "La même personne travaille votre message, vos pages et votre visibilité.",
    },
    { lead: "Notre réseau.", text: "Il nous rejoint quand le projet demande d’autres compétences." },
  ],
  pledges: [
    { text: "Code et données à votre nom", icon: 0 },
    { text: "SEO prévu dès le départ", icon: 4 },
    { text: "Zéro dépendance à la pub", icon: 2 },
    { text: "Premier échange offert", icon: 3 },
  ],
};

/** Gaël's V2 method (block 6): three steps, each a bold lead and its text. */
export const METHOD = {
  title: "Chaque projet est unique. On commence par en parler.",
  steps: [
    {
      lead: "On fait le point.",
      text: "Un premier échange en visio, offert. On regarde votre site et vos outils, et on vous dit par où commencer.",
    },
    { lead: "On chiffre.", text: "Vous recevez un devis avec ce qui est compris et le calendrier." },
    {
      lead: "On construit et on suit.",
      text: "Vous validez les textes et le design avant le développement. Après la mise en ligne, on regarde ce qui fonctionne et on corrige.",
    },
  ],
};

/** Gaël's V2 form (block 7). The titles, options and "Réserver" are his;
 *  the help lines, the step 4 title, the field labels and the note for "no
 *  site yet" are interface words written around them. */
export const FORM = {
  title: "Parlons de votre site. Premier échange offert.",
  duration: "1 min",
  back: "Retour",
  next: "Continuer",
  needs: {
    title: "Je veux…",
    help: "Plusieurs choix possibles.",
    options: [
      "Refaire mon site",
      "Être mieux référencé sur Google et dans les IA",
      "Trouver plus de clients",
      "Automatiser et utiliser l’IA",
      "Créer une application",
      "Trouver un freelance tech",
      "Je ne sais pas encore",
    ],
  },
  site: {
    title: "Mon site actuel",
    help: "Son adresse suffit.",
    placeholder: "monsite.fr",
    none: "Je n’en ai pas encore",
    /** Written in the booking notes for "Je n’en ai pas encore". */
    noneNote: "Pas encore de site",
  },
  profile: {
    title: "Je suis…",
    help: "Un clic suffit, on passe à la suite.",
    options: [
      "Une PME",
      "Une start-up ou un éditeur SaaS",
      "Un cabinet ou une société de services",
      "Autre",
    ],
  },
  contact: {
    title: "Pour vous envoyer le rendez-vous",
    help: "Le créneau se choisit à l’étape suivante.",
    firstName: "Prénom",
    email: "E-mail",
    confirm: "Réserver",
  },
};

/** The /contact page, around FORM: its interface words, written for it. The
 *  title is FORM's, the paragraph the hero's; the two facts come from ABOUT and
 *  FOOTER. */
export const CONTACT = {
  meta: {
    title: "Contacter iloveagency, agence web à Montpellier",
    description:
      "Dites-nous ce que vous voulez faire, puis choisissez un créneau. Premier échange offert, en visio et sans engagement.",
  },
  label: "Contact",
  text: HERO.booking,
  host: "Vous écrivez à Gaël.",
  hostNote: "Fondateur d’iloveagency.",
  facts: [
    { label: "L’agence", text: "À Montpellier, et sur place dans l’Hérault et le Gard" },
    { label: "Les clients", text: "France, Belgique et Suisse à distance" },
  ],
  step: (step: number, count: number) => `Étape ${step} sur ${count}`,
  to: "À : Gaël",
  errors: { firstName: "Indiquez votre prénom.", email: "Indiquez un e-mail valide." },
};

export const JOURNAL: {
  title: string;
  text: string;
  all: Link;
  /** The pill of each card; no href until the articles have pages. */
  read: Link;
  /** `date` is shown in The Patience: the mockup's for the PM article, "À
   *  paraître" for the ones not written yet, which have no reading time
   *  either. `excerpt` is a one-sentence lede. */
  articles: { title: string; category: string; duration?: string; date: string; excerpt: string }[];
} = {
  title: "Le carnet",
  text: "Des réponses simples pour refaire votre site, être trouvé et choisir les bons outils.",
  all: { label: "Tous les articles" },
  read: { label: "Lire l’article" },
  // Gaël's three articles first (V2, block 8), each lede taken word for word
  // from his FAQ answer on the same subject; the PM article after them.
  articles: [
    {
      title: "Refaire son site sans perdre son référencement",
      category: "SEO / GEO",
      date: "À paraître",
      excerpt:
        "On repère vos pages importantes avant de commencer, on conserve leurs contenus utiles et on redirige chaque ancienne adresse vers la nouvelle.",
    },
    {
      title: "Combien coûte la refonte d’un site internet ?",
      category: "Tech",
      date: "À paraître",
      excerpt:
        "Le prix d’une refonte dépend du nombre de pages, du design, des textes à réécrire et des fonctions à développer.",
    },
    {
      title: "Comment apparaître dans les réponses de ChatGPT ?",
      category: "SEO / GEO",
      date: "À paraître",
      excerpt:
        "Il faut que ChatGPT puisse lire votre site, y trouver des réponses précises, et voir votre entreprise citée ailleurs sur le web.",
    },
    {
      title: "Recruter un PM freelance",
      category: "Product",
      duration: "6 min",
      date: "10 décembre 2026",
      excerpt:
        "Un PM freelance se recrute quand le produit avance sans cap clair : il fixe les priorités, fait le lien entre le métier et les développeurs, et repart quand l’équipe est autonome.",
    },
  ],
};

/**
 * Gaël's V2 FAQ (docs/ACCUEIL-V2.md, block 9): 19 questions in four groups,
 * word for word, folded and one group at a time, so that the page stays short.
 */
export const FAQ: {
  label: string;
  /** The headline in two parts: ink, then grey. */
  title: [string, string];
  more: string;
  groups: { title: string; items: { question: string; answer: string }[] }[];
} = {
  label: "FAQ",
  title: ["Refonte, SEO, GEO :", "vos questions."],
  more: "Une autre question ?",
  groups: [
    {
      title: "Refaire son site",
      items: [
        {
          question: "Qu’est-ce que la refonte d’un site internet ?",
          answer:
            "La refonte d’un site internet consiste à reprendre un site existant en profondeur : son message, ses pages, son design et sa technique. Une refonte peut être partielle ou complète. On vous dit laquelle est utile après avoir regardé votre site.",
        },
        {
          question: "Combien coûte la refonte d’un site internet ?",
          answer:
            "Le prix d’une refonte dépend du nombre de pages, du design, des textes à réécrire et des fonctions à développer. On le chiffre après un premier échange, offert. Vous recevez un devis détaillé avant de vous engager.",
        },
        {
          question: "Combien de temps prend une refonte ?",
          answer:
            "La durée d’une refonte dépend surtout du nombre de pages et de la vitesse de validation. Le calendrier est écrit dans le devis. Votre site actuel reste en ligne jusqu’à la bascule.",
        },
        {
          question: "Va-t-on perdre notre référencement avec la refonte ?",
          answer:
            "C’est le principal risque d’une refonte, et il se prépare. On repère vos pages importantes avant de commencer, on conserve leurs contenus utiles et on redirige chaque ancienne adresse vers la nouvelle. On surveille ensuite l’indexation et les positions.",
        },
        {
          question: "Faut-il tout refaire, ou peut-on garder une partie du site ?",
          answer:
            "On garde ce qui marche : une page bien placée sur Google, un texte clair, un outil utile. Si la base technique n’est pas bonne, on repart d’une feuille blanche et on récupère les contenus.",
        },
        {
          question: "Pourra-t-on modifier le site nous-mêmes ?",
          answer:
            "Oui. On forme vos équipes pour changer un texte ou une image sans passer par nous.",
        },
        {
          question: "Vous créez aussi des sites à partir de zéro ?",
          answer:
            "Oui. Si vous n’avez pas encore de site, on part de votre offre et des recherches de vos futurs clients pour construire les premières pages.",
        },
      ],
    },
    {
      title: "SEO et GEO",
      items: [
        {
          question: "Quelle est la différence entre le SEO et le GEO ?",
          answer:
            "Le SEO (référencement naturel) travaille la place de votre site dans les résultats de Google. Le GEO (Generative Engine Optimization) travaille la présence de votre entreprise dans les réponses des IA comme ChatGPT, Gemini ou Perplexity.",
        },
        {
          question: "Le GEO va-t-il remplacer le SEO ?",
          answer:
            "Non, les deux se complètent. Les IA s’appuient souvent sur des pages trouvées sur le web : un site clair, rapide et bien référencé aide donc aussi votre GEO.",
        },
        {
          question: "Comment apparaître dans les réponses de ChatGPT ?",
          answer:
            "Il faut que ChatGPT puisse lire votre site, y trouver des réponses précises, et voir votre entreprise citée ailleurs sur le web. On travaille ces trois points. Personne ne peut garantir une citation, parce que les réponses changent d’une question à l’autre.",
        },
        {
          question: "Peut-on faire seulement du SEO / GEO, sans refaire le site ?",
          answer:
            "Oui. On commence par regarder ce qui bloque : la technique, les contenus ou la réputation. Si le site lui-même est le problème, on vous le dit et on vous propose de le reprendre.",
        },
        {
          question: "Faut-il faire de la publicité en plus ?",
          answer:
            "Ce n’est pas obligatoire. On travaille votre visibilité naturelle, celle qui ne s’arrête pas quand on coupe un budget pub.",
        },
      ],
    },
    {
      title: "Après le site",
      items: [
        {
          question: "Que peut-on automatiser une fois le site en ligne ?",
          answer:
            "Tout ce qui suit une demande : créer la fiche client, prévenir la bonne personne, préparer un devis, relancer. On part de vos outils actuels et on automatise d’abord ce qui vous prend le plus de temps.",
        },
        {
          question: "Vous formez aussi les équipes à l’IA ?",
          answer:
            "Oui, sur vos propres outils et vos propres tâches.",
        },
        {
          question: "Vous développez aussi des applications ?",
          answer:
            "Oui : espaces clients, outils internes, SaaS et applications iOS. On cadre d’abord le besoin, puis on construit par étapes.",
        },
      ],
    },
    {
      title: "Travailler avec nous",
      items: [
        {
          question: "Avec quelles entreprises travaillez-vous ?",
          answer:
            "Avec des PME, des start-up et des sociétés de services qui comptent sur leur site pour trouver des clients.",
        },
        {
          question: "Où est basée l’agence ?",
          answer:
            "iloveagency est une agence web, SEO et GEO basée à Montpellier. On se déplace à Nîmes et dans tout l’Hérault et le Gard. On travaille à distance partout en France, en Belgique et en Suisse.",
        },
        {
          question: "Avec qui signe-t-on le contrat ?",
          answer:
            "Avec iloveagency, pour tous les projets qu’on réalise.",
        },
        {
          question: "Comment se passe le premier rendez-vous ?",
          answer:
            "C’est un échange en visio, offert et sans engagement. On ouvre votre site ensemble, vous nous parlez de vos clients et de vos objectifs, et on vous dit par où on commencerait.",
        },
      ],
    },
  ],
};

/** Gaël's V2 (block 10): the headline, what the FAQ says of the first call, then
 *  the booking pill. */
export const CLOSING = {
  title: "Votre site peut faire mieux. On vous montre comment.",
  text: "On ouvre votre site ensemble, en\u00a0visio, et on vous dit par où commencer.",
};

/** The métiers' pages' waiting words, as long as the clients' are missing. */
export const PROOF = {
  voices: {
    label: "Témoignages",
    title: "Ce qu’en disent nos clients.",
    quote: "Citation à venir.",
    name: "Nom",
    role: "Rôle, entreprise",
  },
  works: {
    label: "Réalisations",
    name: "Nom du projet",
    text: "Ce qu’on a fait, en une ligne.",
  },
};

/** The "Sites web" page (/services/sites-web), written for it after Gaël's copy:
 *  every claim is already made above, in SERVICES, REDESIGN, TEAM, METHOD or
 *  the FAQ. What is used word for word is referenced, not copied. */
export const WEBSITES = {
  meta: {
    title: "Création et refonte de site internet à Montpellier",
    description:
      "On crée votre site ou on refait celui que vous avez : message, design, technique et référencement. Agence web à Montpellier, premier échange offert.",
  },
  hero: {
    // The no-break space keeps "qui" off the end of the first line.
    title: "Un site clair, à votre image, qui\u00a0mène à la prise de contact.",
    text: "On refait votre site en une fois : le message, le design, la technique et le référencement. Et si vous n’en avez pas encore, on construit les premières pages.",
  },
  /** The three kinds of clients of the FAQ and of the form. */
  kinds: {
    label: "Types de sites",
    title: "Pour les entreprises qui comptent sur leur site pour trouver des clients.",
    items: [
      {
        title: "PME",
        text: "Le site existe, mais il amène peu de demandes. On clarifie votre offre, et le parcours mène à la prise de contact.",
      },
      {
        title: "Start-up ou éditeur SaaS",
        text: "On comprend en quelques secondes ce que fait votre produit, et pour qui. On a monté des SaaS de A à Z, et on applique les mêmes méthodes.",
      },
      {
        title: "Cabinet ou société de services",
        text: "Vos services, expliqués dans des pages qui répondent aux vraies recherches de vos clients.",
      },
    ],
  },
  included: {
    label: "Ce qui est compris",
    title: "Le site en entier, SEO et GEO compris.",
    lists: [
      {
        title: "Message et contenus",
        items: [
          "Ce que vous vendez, et à qui, compris en quelques secondes",
          "Les textes, réécrits quand il le faut",
          "Les contenus utiles de votre site actuel, conservés",
        ],
      },
      {
        title: "Design",
        items: [
          "Dessiné pour vous, à votre image",
          "Sur téléphone comme sur ordinateur",
          "Un parcours qui mène à la prise de contact",
        ],
      },
      {
        title: "Développement et mise en ligne",
        items: [
          "Des pages rapides, que Google et les IA peuvent lire",
          "Chaque ancienne adresse redirigée vers la nouvelle",
          "Votre site actuel en ligne jusqu’à la bascule",
          "L’indexation et les positions, surveillées ensuite",
        ],
      },
    ],
  },
  /** METHOD's three steps, told in five: what we do, then the client's part. No
   *  weeks: the quote has the schedule, as the FAQ says. */
  process: {
    label: "Déroulé du projet",
    title: METHOD.title,
    us: "De notre côté",
    you: "De votre côté",
    approve: "Vous validez",
    facts: [CTA_NOTE, "Calendrier écrit dans le devis"],
    steps: [
      {
        title: "Premier échange",
        lane: "On fait le point",
        us: "On regarde votre site et vos outils, et on vous dit par où commencer.",
        you: "Vous nous parlez de vos clients et de vos objectifs. En visio, sans engagement.",
      },
      {
        title: "Devis",
        lane: "On chiffre",
        approval: "le devis",
        us: "On chiffre le projet, avec ce qui est compris et le calendrier.",
        you: "Vous recevez un devis détaillé avant de vous engager.",
      },
      {
        title: "Textes et design",
        lane: "On construit",
        approval: "les textes et le design",
        us: "On travaille votre message et on dessine vos pages, sur téléphone comme sur ordinateur.",
        you: "Vous validez les textes et le design avant le développement.",
      },
      {
        title: "Développement",
        us: "La personne qui a dessiné votre site le construit.",
        you: "Votre site actuel reste en ligne jusqu’à la bascule.",
      },
      {
        title: "Mise en ligne et suivi",
        lane: "On suit",
        us: "On met le site en ligne, puis on regarde ce qui fonctionne et on corrige.",
        you: "Vos équipes sont formées pour modifier le site.",
      },
    ],
  },
  /** The only list that Gaël's copy does not have: to be confirmed. */
  tools: {
    label: "Outils",
    title: "Ce qu’on utilise pour votre site.",
    items: ["Figma", "Next.js", "React", "TypeScript", "Vercel", "Google Search Console"],
  },
  build: {
    label: "Développement",
    title: "Un site à vous, que vos équipes peuvent modifier.",
    points: [
      { lead: "La propriété.", text: "Le code et les données sont à votre nom." },
      { lead: "L’autonomie.", text: "On forme vos équipes pour changer un texte ou une image sans passer par nous." },
      // "La technique." and "Le référencement."
      ...REDESIGN.points.slice(2),
    ],
  },
  works: { title: "Quelques sites qu’on a faits." },
  /** The home's first group, then two questions answered by TEAM. */
  faq: {
    title: [`${FAQ.groups[0].title} :`, FAQ.title[1]],
    items: [
      ...FAQ.groups[0].items,
      {
        question: "Qui va travailler sur notre site ?",
        answer:
          "Ceux que vous rencontrez au premier rendez-vous, sans commercial entre vous et nous. Une personne s’occupe du design et du développement, une autre de votre message, de vos pages et de votre visibilité. Notre réseau nous rejoint quand le projet demande d’autres compétences.",
      },
      {
        question: "À qui appartiendra le site ?",
        answer: "À vous. Le code et les données sont à votre nom.",
      },
    ],
  },
};

/** The "Produits et applications" page (/services/produits-et-applications),
 *  written for it after Gaël's copy. What the agency does, promises or uses is
 *  already said above; only `products` and `needs` also say what is true of any
 *  application. What is used word for word is referenced, not copied. */
export const APPS = {
  meta: {
    title: "Création d’application sur mesure à Montpellier",
    description:
      "Outil interne, espace client, SaaS ou app iOS : on cadre le besoin, puis on construit par étapes. Agence à Montpellier, premier échange offert.",
  },
  /** The booking button's words, on this page only. */
  cta: "Parlons de votre application",
  hero: {
    title: "On crée l’application qui\u00a0manque à votre entreprise.",
    text: "Des fichiers partout, et aucun logiciel qui colle à votre métier ? On construit votre outil interne, votre espace client, votre SaaS ou votre app iOS, étape par étape.",
  },
  /** For each one: whom it serves, and what it takes the place of. */
  products: {
    label: "Quatre produits",
    title: "Ce qu’on construit, et pour qui.",
    items: [
      {
        id: "tool" as const,
        title: "Outil interne",
        text: "Pour votre équipe. Il remplace les fichiers éparpillés et les demandes recopiées à la main.",
      },
      {
        id: "client" as const,
        title: "Espace client",
        text: "Pour vos clients. Ils voient où en est leur dossier, au lieu de vous écrire pour le savoir.",
      },
      {
        id: "saas" as const,
        title: "SaaS",
        text: "Pour les entreprises de votre secteur. Un logiciel en ligne, à la place des fichiers que chacune tient de son côté.",
      },
      {
        id: "ios" as const,
        title: "App iOS",
        text: "Pour ceux qui travaillent avec leur iPhone. Une app qui s’ouvre d’un geste, au lieu d’un site à retrouver.",
      },
    ],
  },
  /** True of any application, but for the third point: SERVICES' `ia` and the
   *  FAQ, "outils reliés" and "vos outils actuels". */
  needs: {
    label: "Ce qu’elle doit réussir",
    title: "Une bonne application sert des gens pressés.",
    points: [
      {
        lead: "Le besoin avant les écrans.",
        text: "Qui s’en sert, pour faire quoi, et à quel moment de la journée. Les écrans viennent après.",
      },
      {
        lead: "Les écrans qu’on oublie.",
        text: "L’inscription, la liste encore vide, l’erreur, le réseau lent : ils se dessinent aussi.",
      },
      {
        lead: "Le lien avec vos outils.",
        text: "Une application isolée oblige à tout saisir deux fois. On part de vos outils actuels.",
      },
      {
        lead: "La mise en ligne, dès le départ.",
        text: "Apple examine chaque app avant de la publier. Ça se prépare dès les premiers écrans.",
      },
    ],
  },
  /** Waiting words, until a project can be told. `device`: the shape of the
   *  picture to come. */
  story: {
    label: "Étude de cas",
    title: PROOF.works.name,
    text: "À raconter, en deux phrases.",
    steps: [
      { title: "L’idée", device: "computer" },
      { title: "Les utilisateurs", device: "phone" },
      { title: "Les écrans", device: "phone" },
      { title: "Le développement", device: "computer" },
      { title: "La mise en ligne", device: "computer" },
    ],
  },
  scope: {
    label: "Ce qu’on prend en charge",
    title: "Du besoin à la mise en ligne, et après.",
    items: [
      // The FAQ's "On cadre d’abord le besoin, puis on construit par étapes."
      { title: "Le cadrage", text: "On met le besoin au clair avec vous, avant de dessiner quoi que ce soit." },
      { title: "Le design", text: REDESIGN.points[1].text },
      { title: "Le développement", text: "On construit par étapes, une fois le design validé." },
      // SERVICES' `ia`, then the FAQ's "Que peut-on automatiser…"
      { title: "Les outils reliés", text: "Ce qui est saisi d’un côté arrive de l’autre, sans rien recopier." },
      { title: "L’automatisation", text: "Créer la fiche client, prévenir la bonne personne, relancer : ça peut se faire tout seul." },
      // METHOD's last step.
      { title: "Le suivi", text: "Après la mise en ligne, on regarde ce qui fonctionne et on corrige." },
    ],
  },
  process: {
    ...WEBSITES.process,
    steps: [
      {
        title: "Premier échange",
        lane: WEBSITES.process.steps[0].lane,
        us: "On regarde les outils et les fichiers que vous utilisez, et on vous dit par où commencer.",
        you: WEBSITES.process.steps[0].you,
      },
      WEBSITES.process.steps[1],
      {
        title: "Cadrage et design",
        lane: WEBSITES.process.steps[2].lane,
        approval: "le design",
        us: "On cadre le besoin, puis on dessine les écrans.",
        you: "Vous validez le design avant le développement.",
      },
      {
        title: "Développement",
        us: "La personne qui a dessiné votre application la construit, étape par étape.",
        you: "Le code et les données sont à votre nom.",
      },
      {
        title: "Mise en ligne et suivi",
        lane: WEBSITES.process.steps[4].lane,
        us: "On met l’application en ligne, puis on regarde ce qui fonctionne et on corrige.",
        you: "Vous nous dites ce qui manque et ce qui gêne, à l’usage.",
      },
    ],
  },
  /** TEAM, for an application; Gaël's line is from ABOUT. The two new pledges
   *  are METHOD's and the FAQ's. */
  team: {
    label: "Travailler ensemble",
    title: "Vous parlez à ceux qui font votre application.",
    points: [
      { lead: TEAM.points[0].lead, text: "La même personne dessine votre application et la construit." },
      { lead: "Produit.", text: "Gaël a monté des SaaS from scratch et mené la growth de scale-ups SaaS." },
      TEAM.points[2],
    ],
    pledges: [
      TEAM.pledges[0].text,
      "Devis avant de vous engager",
      "Design validé avant le code",
      TEAM.pledges[3].text,
    ],
  },
  works: { title: "Quelques applications qu’on a faites." },
  faq: {
    title: ["Créer son app :", FAQ.title[1]],
    items: [
      // "Vous développez aussi des applications ?"
      FAQ.groups[2].items[2],
      {
        question: "Combien coûte une application ?",
        answer:
          "Le prix d’une application dépend du nombre d’écrans, du design et des fonctions à développer. On le chiffre après un premier échange, offert. Vous recevez un devis détaillé avant de vous engager.",
      },
      {
        question: "Combien de temps faut-il pour créer une application ?",
        answer:
          "La durée dépend surtout du nombre d’écrans et de la vitesse de validation. Le calendrier est écrit dans le devis.",
      },
      {
        question: "À qui appartiendra l’application ?",
        answer: "À vous. Le code et les données sont à votre nom.",
      },
      {
        question: "On a déjà une équipe tech. Peut-elle travailler avec vous ?",
        answer:
          "Oui. Et si elle est sous l’eau, des PM, des PO et des développeurs freelances de notre réseau peuvent la renforcer.",
      },
      // "Avec quelles entreprises travaillez-vous ?" and "Avec qui signe-t-on le contrat ?"
      FAQ.groups[3].items[0],
      FAQ.groups[3].items[2],
    ],
  },
  closing: {
    title: "Un outil vous manque ? On vous dit par où commencer.",
    text: "On regarde ensemble, en\u00a0visio, les outils et les fichiers que vous utilisez.",
  },
};

export const FOOTER: {
  tagline: string;
  columns: { title: string; links: Link[] }[];
  copyright: string;
  legal: Link[];
} = {
  tagline: "L’agence web qui réunit votre site, vos clients et vos outils. À Montpellier et partout en France.",
  columns: [
    // Gaël's V2 (block 11): Services, Agence and Zones as he gives them.
    { title: "Services", links: SERVICES.items.map(({ title, href }) => ({ label: title, href })) },
    {
      title: "Agence",
      links: [
        { label: "À propos", href: `/#${ANCHORS.about}` },
        { label: "Méthode", href: `/#${ANCHORS.method}` },
        { label: "Le carnet", href: `/#${ANCHORS.journal}` },
      ],
    },
    {
      title: "Zones",
      links: [
        { label: "Montpellier et Hérault" },
        { label: "Nîmes et Gard" },
        { label: "France, Belgique et Suisse à distance" },
      ],
    },
    { title: "Contact", links: [{ label: "LinkedIn" }, { label: "Visio sur rendez-vous" }] },
  ],
  copyright: "© 2026",
  legal: [
    { label: "Mentions légales" },
    { label: "Confidentialité" },
    { label: "Cookies" },
    { label: "Plan du site" },
    { label: "llms.txt" },
  ],
};

/** Interface words of the root site (app/fabrik-copy.ts), plus those
 *  this version needs (logoHome, closeMenu, pausePledges, faqTopics). */
export const UI = {
  navLabel: "Navigation principale",
  footerNavLabel: "Plan du site",
  menu: "Menu",
  close: "Fermer",
  logoLabel: "iloveagency, retour en haut",
  logoHome: "iloveagency, accueil",
  closeMenu: "Fermer le menu",
  pausePledges: "Arrêter le défilement des engagements",
  faqTopics: "Thèmes de la FAQ",
};

/** Section labels, written for this version (docs/TEXTES-ACCUEIL.md marks them
 *  "(interface)"). */
export const LABELS = {
  services: "Nos métiers",
  redesign: "Refonte de site",
  method: "Méthode",
};

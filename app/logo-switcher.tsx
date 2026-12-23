"use client";

import { useEffect, useRef, useState } from "react";
import { HEART, HEART_FOLD } from "./logos";
import "./logo-switcher.css";

/**
 * Settings menu, in production too, to compare the art directions (logo and
 * titles together), the hero's layouts and button, the métier blocks' gradients,
 * the products' cards, the avatars' shape and hero 03's drawings: the mirror of Next's
 * own indicator, bottom right, with its sizes, colours and behaviour (measured
 * on Next 16.3.1). Four tabs, their bar at the
 * foot, against the button, so that it stays put when the height changes.
 * Native radios, so up and down walk through a group; left and right go from
 * tab to tab. Its first choices are the site's own. Delete this file, its CSS,
 * the logo of logos.ts not kept, and the other layouts, the vivid gradients,
 * the products' other cards and the rounded avatars once the choices are
 * made; hero-illustrations.tsx and its CSS too, if hero 03 is not kept, but
 * for the drawings the blocks reuse.
 */

/** The hero's layouts: globals.css draws them from <html data-hero>. */
const HEROES = [
  { id: "01", name: "Textes en bas" },
  { id: "02", name: "Titre au milieu" },
  { id: "03", name: "Illustration au-dessus" },
  { id: "04", name: "Titre centré" },
];

/** The tabs, in this order; a choice says in which one it is. */
const TABS = [
  { id: "da", name: "DA" },
  { id: "hero", name: "Hero" },
  { id: "metiers", name: "Métiers" },
  { id: "about", name: "À propos" },
] as const;

type TabId = (typeof TABS)[number]["id"];

/* Kept like the logo, in a cookie shared by the local sites. */
const HERO_COOKIE = "iloveagency-hero";

/** Hero 04 by default, also on <html> in layout.tsx, for the first paint. */
const DEFAULT_HERO = "04";

const readHero = () => document.cookie.match(new RegExp(`(?:^|; )${HERO_COOKIE}=(\\d+)`))?.[1] ?? DEFAULT_HERO;

/* Bump when the defaults change: a browser that kept other picks drops its
   art direction, hero and button once, before the page is drawn, and gets the new
   defaults. */
const DEFAULTS = "iloveagency-defaults=4";
if (typeof document !== "undefined" && !document.cookie.split("; ").includes(DEFAULTS)) {
  for (const key of ["da", "hero", "cta"]) document.cookie = `iloveagency-${key}=; path=/; max-age=0`;
  document.cookie = `${DEFAULTS}; path=/; max-age=31536000; samesite=lax`;
}

/** Other choices globals.css draws from an attribute of <html> (`key`), each
 *  kept in its cookie. The first option is the default, the site's own. The
 *  hero's are only shown with hero 03, the one they draw, but for the button's,
 *  which every hero has. */
const CHOICES: { key: string; tab: TabId; label: string; options: { id: string; name: string; note: string }[] }[] = [
  {
    key: "grounds",
    tab: "metiers",
    label: "Dégradés",
    options: [
      { id: "soft", name: "Dégradés désaturés", note: "Par défaut" },
      { id: "vivid", name: "Dégradés vifs", note: "D’origine" },
    ],
  },
  {
    // The four products of /services/produits-et-applications (applications.css).
    key: "cards",
    tab: "metiers",
    label: "Cartes des produits",
    options: [
      { id: "violet", name: "Cartes bleues et violettes", note: "Tissu du hero" },
      { id: "natural", name: "Cartes aux tons sourds", note: "Tissu du hero" },
      { id: "flat", name: "Cartes en aplat", note: "Gris du site" },
      { id: "steps", name: "Cartes en marches", note: "Gris qui s’estompe" },
    ],
  },
  {
    key: "avatars",
    tab: "about",
    label: "Avatars",
    options: [
      { id: "round", name: "Avatars ronds", note: "Par défaut" },
      { id: "rounded", name: "Avatars arrondis", note: "Comme les cartes" },
    ],
  },
  {
    // The logo (agency-logo.tsx) and the titles (globals.css) follow it.
    key: "da",
    tab: "da",
    label: "Direction artistique",
    options: [
      { id: "serif", name: "Serif", note: "Logo et titres en Geist Serif" },
      { id: "sans", name: "Sans", note: "Logo Switzer, titres Inter Tight" },
    ],
  },
  {
    key: "cta",
    tab: "hero",
    label: "Bouton",
    options: [
      { id: "fabric", name: "Bouton tissu", note: "Par défaut" },
      { id: "flat", name: "Bouton plat", note: "Noir uni" },
    ],
  },
  {
    key: "illustration",
    tab: "hero",
    label: "Illustration",
    options: [
      { id: "compose", name: "Sites web A", note: "La page se compose" },
      { id: "responsive", name: "Sites web B", note: "Trois écrans" },
      { id: "pages", name: "Sites web C", note: "Page après page" },
      { id: "seo", name: "SEO / GEO", note: "La page monte" },
      { id: "growth", name: "Growth", note: "La liste se remplit" },
      { id: "ia", name: "IA et automatisation", note: "La chaîne" },
      { id: "outils", name: "Produits et applications", note: "L’appli" },
      { id: "equipe", name: "Équipe tech", note: "Les places vides" },
    ],
  },
  {
    key: "tint",
    tab: "hero",
    label: "Teintes",
    options: [
      { id: "violet", name: "Teintes violettes", note: "Par défaut" },
      { id: "black", name: "Teintes noires", note: "Illustration" },
    ],
  },
];

/** A choice kept in its cookie, unless that option has since been removed. */
const readChoice = (key: string, fallback: string) => {
  const id = document.cookie.match(new RegExp(`(?:^|; )iloveagency-${key}=(\\w+)`))?.[1];
  return CHOICES.find((choice) => choice.key === key)?.options.some((option) => option.id === id) ? id! : fallback;
};

/** Forgets every pick, the site's own cookies only: the page comes back with
 *  the defaults. */
const reset = () => {
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name.startsWith("iloveagency-")) document.cookie = `${name}=; path=/; max-age=0`;
  }
  location.reload();
};

const defaults = () => Object.fromEntries(CHOICES.map(({ key, options }) => [key, options[0].id]));

export function LogoSwitcher() {
  const [hero, setHero] = useState(DEFAULT_HERO);
  // Null until the cookies are read: <html> keeps what layout.tsx gave it
  // before the first paint, instead of the defaults for a moment.
  const [choices, setChoices] = useState<Record<string, string> | null>(null);
  const [open, setOpen] = useState(false);
  // Kept while the menu is closed: it opens again on the last tab.
  const [tab, setTab] = useState<TabId>("da");
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  /** Where the focus goes once the arrows have shown another tab. */
  const arrowed = useRef<"tab" | "choice" | null>(null);

  useEffect(() => {
    setHero(readHero());
    setChoices(Object.fromEntries(Object.entries(defaults()).map(([key, id]) => [key, readChoice(key, id)])));
  }, []);

  useEffect(() => {
    document.documentElement.dataset.hero = hero;
    // The fabric measures the texts again.
    window.dispatchEvent(new Event("resize"));
  }, [hero]);

  const pickHero = (id: string) => {
    document.cookie = `${HERO_COOKIE}=${id}; path=/; max-age=31536000; samesite=lax`;
    setHero(id);
  };

  useEffect(() => {
    if (choices) Object.assign(document.documentElement.dataset, choices);
  }, [choices]);

  const pick = (key: string, id: string) => {
    document.cookie = `iloveagency-${key}=${id}; path=/; max-age=31536000; samesite=lax`;
    setChoices({ ...choices, [key]: id });
  };

  /** The shown tab's checked choice. */
  const focusChoice = () =>
    root.current?.querySelector<HTMLInputElement>("[role=tabpanel]:not([hidden]) input:checked")?.focus({ preventScroll: true });

  useEffect(() => {
    if (!open) return;
    focusChoice();
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (arrowed.current === "tab") document.getElementById(`logo-switch-tab-${tab}`)?.focus();
    if (arrowed.current === "choice") focusChoice();
    arrowed.current = null;
  }, [tab]);

  /** Left and right, from a tab or from a choice, show the next tab: they no
   *  longer walk the radios, which up and down still do. */
  const onArrows = (event: React.KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const index = TABS.findIndex(({ id }) => id === tab);
    arrowed.current = (event.target as HTMLElement).getAttribute("role") === "tab" ? "tab" : "choice";
    setTab(TABS[(index + step + TABS.length) % TABS.length].id);
  };

  const groups = (id: TabId) =>
    CHOICES.filter((choice) => choice.tab === id && (id !== "hero" || hero === "03" || choice.key === "cta")).map(({ key, label, options }) => (
      <div className="logo-switch-group" role="radiogroup" aria-label={label} key={key}>
        {options.map(({ id, name, note }) => (
          <label className="logo-switch-item" key={id}>
            <input
              type="radio"
              name={`${key}-switch`}
              checked={id === choices?.[key]}
              onChange={() => pick(key, id)}
              aria-label={`${name}, ${note.toLowerCase()}`}
            />
            <span>{name}</span>
            <span className="logo-switch-value">{note}</span>
          </label>
        ))}
      </div>
    ));

  const panels: Record<TabId, React.ReactNode> = {
    da: groups("da"),
    hero: (
      <>
        <div className="logo-switch-group" role="radiogroup" aria-label="Hero">
          {HEROES.map(({ id, name }) => (
            <label className="logo-switch-item" key={id}>
              <input
                type="radio"
                name="hero-switch"
                checked={id === hero}
                onChange={() => pickHero(id)}
                aria-label={`Hero ${id}, ${name}`}
              />
              <span>Hero {id}</span>
              <span className="logo-switch-value">{name}</span>
            </label>
          ))}
        </div>
        {groups("hero")}
      </>
    ),
    metiers: groups("metiers"),
    about: groups("about"),
  };

  return (
    <div className="logo-switch" ref={root}>
      {open && (
        <div className="logo-switch-menu" id="logo-switch-menu" onKeyDown={onArrows}>
          {TABS.map(({ id }) => (
            <div
              className="logo-switch-panel"
              role="tabpanel"
              id={`logo-switch-panel-${id}`}
              aria-labelledby={`logo-switch-tab-${id}`}
              hidden={id !== tab}
              key={id}
            >
              {panels[id]}
            </div>
          ))}
          <div className="logo-switch-tabs" role="tablist" aria-label="Réglages">
            {TABS.map(({ id, name }) => (
              <button
                type="button"
                className="logo-switch-tab"
                role="tab"
                id={`logo-switch-tab-${id}`}
                aria-selected={id === tab}
                aria-controls={`logo-switch-panel-${id}`}
                tabIndex={id === tab ? 0 : -1}
                onClick={() => setTab(id)}
                key={id}
              >
                {name}
              </button>
            ))}
          </div>
          <button type="button" className="logo-switch-tab logo-switch-reset" onClick={reset}>
            Réinitialiser les réglages
          </button>
        </div>
      )}
      <button
        type="button"
        className="logo-switch-button"
        ref={button}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="logo-switch-menu"
        aria-label={open ? "Fermer les réglages" : "Ouvrir les réglages"}
      >
        <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
          <path d={HEART} fill="#896EFF" />
          <path d={HEART_FOLD} fill="#AC9AFE" />
        </svg>
      </button>
    </div>
  );
}

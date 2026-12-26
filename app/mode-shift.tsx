"use client";

import { useEffect } from "react";

/** A point of the screen, in % of its width and height. */
type Point = [x: number, y: number];

/** The middle of an element of the header. */
function middle(selector: string): Point {
  const { left, top, width, height } = document.querySelector(selector)!.getBoundingClientRect();
  return [Math.round(((left + width / 2) / innerWidth) * 100), Math.round(((top + height / 2) / innerHeight) * 100)];
}

/** Puts `className` on the body while an element matching `selector` is at
 *  `point`. `among`: elements that slide over one another; only the one on top,
 *  the last still visible, then counts. */
function watchPoint([x, y]: Point, className: string, selector: string, among = selector) {
  const elements = [...document.querySelectorAll(among)];
  // A page without any (/contact has no hero) drops the class the body starts with.
  if (!elements.length) document.body.classList.remove(className);
  const there = new Set<Element>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) there.add(target);
        else there.delete(target);
      }
      // Safari before 17.4 has no checkVisibility, nor the scroll effect that hides them.
      const top = elements
        .filter((element) => there.has(element) && element.checkVisibility?.({ checkOpacity: true }) !== false)
        .at(-1);
      document.body.classList.toggle(className, Boolean(top?.matches(selector)));
    },
    { rootMargin: `-${y}% -${100 - x}% -${100 - y}% -${x}%` },
  );
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}

/* What is too light for a white header: the blocks' feet, except the violet one
   and the team's, black.
   Their drawings, in white on the gradient, darken it under their surfaces: the
   header stays white over them. On a métier page, the hero's foot too, its button,
   as wide as a phone, and the picture of "Sites web", a pale wall; the other
   one is a brown sofa. The parts, in the page's order, are also the order in
   which they are painted. */
const HERO_LIGHT = ".service-hero .booking-button, .ground-web > .service-hero-picture";
const LIGHT = `.sheet:not(.ground-outils, .ground-equipe) > .sheet-foot, .service-hero > .sheet-foot, ${HERO_LIGHT}`;
const PARTS = ".sheet, .sheet-foot, .sheet-picture, .service-hero .booking-button, .service-hero-picture";

/* The products' coloured cards, but not their grey looks (applications.css):
   the header is white over them, as over the métiers. */
const TILES = ':root:not([data-cards="flat"], [data-cards="steps"]) .tiles li';

const LIGHT_GROUND = ".hero, .service-hero, .horizon-rise, .horizon-set";

/**
 * Altum's signature, on the métier pages: the whole page goes black while a dark
 * stretch fills the middle of the screen, then white again. Only the body class
 * changes here; the colours move in globals.css. Without JavaScript the page
 * stays white. The home page never turns: its dark stretch has its own ground
 * (`.night`).
 *
 * The logo and the menu's button invert themselves against black and white
 * (blend mode), but over the violet they would turn olive, and blue over the
 * métiers' oranges: there they stop blending, black on the light hero and on the
 * horizon's halo, heart included, white on its planet's violet rim, white on
 * the closing section and on the métiers, heart included, then black on their
 * bright feet and white panels, each for itself. Over a métier page's picture,
 * a halo sets them off (globals.css). The body starts with the
 * hero's class, which a métier page's hero keeps, in white (globals.css).
 */
export function ModeShift() {
  useEffect(() => {
    const logo = middle(".header-logo");
    const stops = [
      watchPoint([50, 50], "mode-dark", ".dark-stretch"),
      // The horizon's halo is as light as the hero it covers, its planet is not.
      watchPoint(logo, "header-hero", LIGHT_GROUND, `${LIGHT_GROUND}, .horizon-dark`),
      watchPoint(logo, "header-violet", ".horizon-violet"),
      watchPoint(logo, "header-metiers", `.sheets, ${TILES}`, ".sheets, .tiles li"),
      watchPoint(logo, "logo-bright", LIGHT, PARTS),
      watchPoint(middle(".menu-pill"), "menu-bright", LIGHT, PARTS),
      watchPoint(logo, "header-picture", ".service-hero-picture"),
      watchPoint(logo, "header-closing", ".closing"),
    ];
    return () => stops.forEach((stop) => stop());
  }, []);
  return null;
}

"use client";

import { useEffect, useRef } from "react";
import { RING } from "./content";
import "./hero-ring.css";

/** How far the ring keeps from the header and from the texts, in px. */
const MARGIN = 32;

/** The ring's radius, to the cards' centres, in card sides: loose enough for
 *  the circle to show between the cards (their frames 0.43 side apart), or as
 *  tight as their frames allow (a quarter of a side) on a small ring, so that
 *  the cards keep their line longer. */
const RADIUS = { loose: 1.5, tight: 1.3 };

/** How far a turning frame reaches from its centre, in sides: half its
 *  diagonal, less what its rounded corners (28 %, hero-ring.css) cut off. */
const REACH = Math.SQRT1_2 - 0.28 * (Math.SQRT2 - 1);

/** A card's side, in px: at most, under which the cards keep their title
 *  only, and under which the ring goes, its titles under 10.4 px. */
const SIDE = { max: 160, small: 120, least: 80 };

/** Each frame turns with the ring, this much off its own radius: the offset
 *  that keeps neighbours furthest apart, in degrees. */
const TILT = 30;

/** The dots on the circle between two cards, at most: spread over the arc the
 *  cards leave free, `clear` px from their frames, `apart` px apart at least. */
const DOTS = { most: 5, clear: 8, apart: 6 };

/** How far a point is outside a card's frame, in px, the card at the origin
 *  and turned by `turn`: the distance to a square with rounded corners. */
function outside(x: number, y: number, side: number, turn: number) {
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const corner = 0.28 * side;
  const u = Math.abs(x * cos + y * sin) - side / 2 + corner;
  const v = Math.abs(y * cos - x * sin) - side / 2 + corner;
  return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(Math.max(u, v), 0) - corner;
}

/** The ring of header 03, in the empty top of the hero. */
function spin(box: HTMLElement) {
  const hero = box.parentElement!;
  const header = document.querySelector(".header-logo")!;
  const texts = [".hero-words", ".hero-side"].map((selector) => hero.querySelector(selector)!);
  const cards = [...box.querySelectorAll<HTMLElement>(".ring-card")];
  const canvas = box.querySelector("canvas")!;
  const context = canvas.getContext("2d")!;
  const violet = getComputedStyle(hero).getPropertyValue("--violet");

  let size = 0;
  let side = 0;
  let radius = 0;
  let turn = 0;
  /** Where the dots sit, in degrees from the first card, ring at rest. */
  let dots: number[] = [];

  /** The largest square between the header and the texts, centred in both
   *  directions. The header is fixed and the hero starts the page: its bottom
   *  is the same distance from the hero's top whatever the scroll. */
  function resize() {
    const { top: start, width } = hero.getBoundingClientRect();
    const above = header.getBoundingClientRect().bottom + MARGIN;
    const below = Math.min(...texts.map((text) => text.getBoundingClientRect().top)) - start - MARGIN;
    size = Math.max(0, Math.min(below - above, width - 2 * MARGIN));
    const fit = (ratio: number) => size / (2 * (ratio + REACH));
    side = Math.min(Math.max(fit(RADIUS.loose), Math.min(fit(RADIUS.tight), SIDE.small)), SIDE.max);
    radius = size / 2 - REACH * side;
    box.style.cssText = `left: ${(width - size) / 2}px; top: ${(above + below - size) / 2}px; width: ${size}px; height: ${size}px; --side: ${side}px`;
    box.hidden = side < SIDE.least;
    box.toggleAttribute("data-small", side < SIDE.small);
    const density = devicePixelRatio;
    canvas.width = canvas.height = Math.round(size * density);
    context.setTransform(density, 0, 0, density, 0, 0);
    // The arc a card covers: from its centre, along the circle, until the
    // circle is clear of its frame. The ring is rigid, so is the arc.
    const gap = 360 / cards.length;
    const covered = (sign: number) => {
      let angle = 0;
      while (angle < gap / 2) {
        const a = (sign * angle * Math.PI) / 180;
        if (outside(radius * Math.cos(a) - radius, radius * Math.sin(a), side, (TILT * Math.PI) / 180) > DOTS.clear) break;
        angle += 0.25;
      }
      return angle;
    };
    const after = covered(1);
    const free = Math.max(0, gap - after - covered(-1));
    const count = Math.min(DOTS.most, Math.floor((free * Math.PI * radius) / 180 / DOTS.apart) + 1);
    dots = cards.flatMap((_, card) =>
      Array.from({ length: count }, (_, dot) => card * gap + after + (count > 1 ? (dot * free) / (count - 1) : free / 2)),
    );
    draw();
  }

  /** The cards on the circle, the first one at the top, their frames turned
   *  with it and their texts upright; under them, a wire from the centre to
   *  each card and each dot. */
  function draw() {
    const middle = size / 2;
    const at = (angle: number) => {
      const a = ((angle + turn - 90) * Math.PI) / 180;
      return [middle + radius * Math.cos(a), middle + radius * Math.sin(a)];
    };
    context.clearRect(0, 0, size, size);
    context.strokeStyle = violet;
    context.fillStyle = violet;
    context.lineWidth = 1;
    context.globalAlpha = 0.28;
    context.beginPath();
    for (const angle of [...dots, ...cards.map((_, index) => (index * 360) / cards.length)]) {
      context.moveTo(middle, middle);
      context.lineTo(...(at(angle) as [number, number]));
    }
    context.stroke();
    context.globalAlpha = 1;
    context.beginPath();
    for (const angle of dots) {
      const [x, y] = at(angle);
      context.moveTo(x + 1.5, y);
      context.arc(x, y, 1.5, 0, 2 * Math.PI);
    }
    context.moveTo(middle + 3, middle);
    context.arc(middle, middle, 3, 0, 2 * Math.PI);
    context.fill();

    cards.forEach((card, index) => {
      const angle = (index * 360) / cards.length;
      const [x, y] = at(angle);
      card.style.translate = `${x - side / 2}px ${y - side / 2}px`;
      card.style.setProperty("--turn", `${angle + turn - 90 + TILT}deg`);
    });
  }

  const sizes = new ResizeObserver(resize);

  function stop() {
    sizes.disconnect();
    window.removeEventListener("resize", resize);
    delete box.dataset.ready;
  }

  resize();
  box.dataset.ready = "";
  for (const element of [hero, ...hero.children]) if (element !== box) sizes.observe(element);
  window.addEventListener("resize", resize);
  return stop;
}

export function HeroRing() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined;
    const start = () => {
      stop = spin(box.current!);
    };
    // Never before the page itself.
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      stop?.();
    };
  }, []);
  return (
    <div className="hero-ring" ref={box} aria-hidden="true">
      <canvas />
      {RING.map(({ title, text }) => (
        <div className="ring-card" key={title}>
          <p className="ring-title">{title}</p>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

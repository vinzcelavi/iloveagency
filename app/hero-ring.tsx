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

/** One turn of the ring, in seconds: half as fast as Fourmula's (29 s), whose
 *  cards carry no text. Hovering the ring takes this share off its speed. */
const TURN = 60;
const SLOW = 0.7;

/** The cursor parts the wires near it: at most `push` px, for those `reach` px
 *  away, less for those nearer or further. */
const LENS = { reach: 56, push: 12 };

/** Moves `value` to `target` without ever jumping, nor passing it: a critically
 *  damped spring, exact whatever the step (the fabric's, hero-fabric.tsx). */
function spring(value: { at: number; speed: number }, target: number, stiffness: number, step: number) {
  const gap = value.at - target;
  const push = (value.speed + stiffness * gap) * step;
  const left = Math.exp(-stiffness * step);
  value.at = target + (gap + push) * left;
  value.speed = (value.speed - stiffness * push) * left;
}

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
  let ratio = 0;
  let last = 0;
  let frame = 0;
  let visible = false;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const fine = matchMedia("(pointer: fine)");
  /** The pointer, in the window; the lens that follows it, in the ring; and
   *  how much the pointer is over the ring. */
  let pointer: PointerEvent | null = null;
  const lens = { x: { at: 0, speed: 0 }, y: { at: 0, speed: 0 }, depth: { at: 0, speed: 0 } };
  const hover = { at: 0, speed: 0 };

  /** The largest square between the header and the texts, centred in both
   *  directions. The header is fixed and the hero starts the page: its bottom
   *  is the same distance from the hero's top whatever the scroll. */
  function resize() {
    const { top: start, width } = hero.getBoundingClientRect();
    const above = header.getBoundingClientRect().bottom + MARGIN;
    const below = Math.min(...texts.map((text) => text.getBoundingClientRect().top)) - start - MARGIN;
    size = Math.max(0, Math.min(below - above, width - 2 * MARGIN));
    const fit = (radiusInSides: number) => size / (2 * (radiusInSides + REACH));
    side = Math.min(Math.max(fit(RADIUS.loose), Math.min(fit(RADIUS.tight), SIDE.small)), SIDE.max);
    radius = size / 2 - REACH * side;
    box.style.cssText = `left: ${(width - size) / 2}px; top: ${(above + below - size) / 2}px; width: ${size}px; height: ${size}px; --side: ${side}px`;
    box.hidden = side < SIDE.least;
    box.toggleAttribute("data-small", side < SIDE.small);
    const density = (ratio = devicePixelRatio);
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
      const [x, y] = at(angle);
      context.moveTo(middle, middle);
      // Pushed away from the lens, across the wire: not at all right under
      // it, so that nothing jumps when it crosses, most `reach` px away. The
      // bend is a curve through the wire's point nearest to the lens.
      const length = Math.hypot(x - middle, y - middle);
      const [dx, dy] = [(x - middle) / length, (y - middle) / length];
      const [right, down] = [lens.x.at - middle, lens.y.at - middle];
      const on = right * dx + down * dy;
      const off = (down * dx - right * dy) / LENS.reach;
      const beyond = Math.max(0, -on, on - length) / LENS.reach;
      const push = -LENS.push * lens.depth.at * off * Math.exp(0.5 - off ** 2 / 2 - beyond ** 2);
      const t = Math.min(Math.max(on / length, 0.25), 0.75);
      const bend = push / (2 * t * (1 - t));
      context.quadraticCurveTo(
        middle + t * (x - middle) - dy * bend,
        middle + t * (y - middle) + dx * bend,
        x,
        y,
      );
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
      card.style.transform = `translate(${x - side / 2}px, ${y - side / 2}px)`;
      card.style.setProperty("--turn", `${angle + turn - 90 + TILT}deg`);
    });
  }

  function follow(step: number) {
    let depth = 0;
    let over = 0;
    if (pointer) {
      const corner = box.getBoundingClientRect();
      const x = pointer.clientX - corner.left;
      const y = pointer.clientY - corner.top;
      const away = Math.hypot(x - size / 2, y - size / 2);
      over = away < size / 2 ? 1 : 0;
      // A new lens forms where the pointer is. One that is still there goes to
      // it, never in a rush: too far behind, it fades and forms again. Off
      // the ring, it fades where it is, rather than sweep the wires.
      if (away < size / 2 + LENS.reach) {
        if (lens.depth.at < 0.01) Object.assign(lens, { x: { at: x, speed: 0 }, y: { at: y, speed: 0 } });
        const right = x - lens.x.at;
        const down = y - lens.y.at;
        const reach = Math.min(1, 160 / Math.hypot(right, down));
        depth = reach ** 2;
        spring(lens.x, lens.x.at + right * reach, 6, step);
        spring(lens.y, lens.y.at + down * reach, 6, step);
      }
    }
    spring(lens.depth, depth, 4, step);
    spring(hover, over, 4, step);
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    // After a pause the ring picks up where it was.
    const step = Math.min((now - last) / 1000, 0.05);
    last = now;
    follow(step);
    turn = (turn + (360 / TURN) * (1 - SLOW * hover.at) * step) % 360;
    if (devicePixelRatio !== ratio) resize();
    else draw();
  }

  /** Runs while the ring is on screen (a hidden tab has no frames). With
   *  reduced motion, one still image, without the cursor. */
  function play() {
    cancelAnimationFrame(frame);
    if (reduced.matches) {
      lens.depth = { at: 0, speed: 0 };
      hover.at = hover.speed = 0;
      draw();
    } else if (visible) frame = requestAnimationFrame(tick);
  }

  const move = (event: PointerEvent) => {
    pointer = fine.matches && event.pointerType !== "touch" ? event : null;
  };
  const leave = () => {
    pointer = null;
  };

  const sizes = new ResizeObserver(resize);
  const screen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });

  function stop() {
    cancelAnimationFrame(frame);
    sizes.disconnect();
    screen.disconnect();
    reduced.removeEventListener("change", play);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", move);
    document.documentElement.removeEventListener("pointerleave", leave);
    delete box.dataset.ready;
  }

  resize();
  box.dataset.ready = "";
  for (const element of [hero, ...hero.children]) if (element !== box) sizes.observe(element);
  screen.observe(box);
  reduced.addEventListener("change", play);
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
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

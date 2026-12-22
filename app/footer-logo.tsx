"use client";

import { useRef, type PointerEvent } from "react";
import { AgencyLogo, useLogo } from "./agency-logo";
import { LOGOS, type LogoId } from "./logos";

/** The grid's step: an eighth of the capitals, so that the heart's square is
 *  eight cells wide and its lines fall on the grid. */
const STEP = 25;

/** What the construction lines are set on, in the units of logos.ts, whose
 *  outlines they are measured from (the browser gave each subpath's box).
 *  `dot`: the i's; `bowls`: e and c, their left, top and bottom extremes. */
const MEASURES: Record<LogoId, { xHeight: number; dot: { left: number; right: number; bottom: number }; bowls: [number, number, number][] }> = {
  sans: {
    xHeight: 42.48,
    dot: { left: 0.96, right: 38.61, bottom: 24.71 },
    bowls: [
      [758.94, 37.99, 204.31],
      [1101.88, 37.99, 204.31],
    ],
  },
  serif: {
    xHeight: 50.7,
    dot: { left: 19.15, right: 50.7, bottom: 29.01 },
    bowls: [
      [760.28, 47.32, 203.38],
      [1075.49, 46.48, 203.1],
    ],
  },
};

/** The grid, then how the logo was drawn: its four heights, the i's dot, the
 *  heart's square with its axis and the line of its two facing cuts, both at 45
 *  degrees, and a circle in the bowls of e and c. All go past the logo. */
function Construction({ id }: { id: LogoId }) {
  const { width, height, top, heartX } = LOGOS[id];
  const { xHeight, dot, bowls } = MEASURES[id];
  const start = (heartX % STEP) - 12 * STEP;
  /** Every other line, or the ones between them, which a phone leaves out. */
  const grid = (offset: number) => {
    let d = "";
    for (let x = start + offset; x < width + 300; x += 2 * STEP) d += `M${x.toFixed(2)} -400V300`;
    for (let y = offset - 400; y < 300; y += 2 * STEP) d += `M-300 ${y}H${width + 300}`;
    return d;
  };
  const x = (n: number) => heartX + n;
  return (
    <svg viewBox={`0 ${top} ${width} ${height - top}`} fill="none" focusable="false">
      <path className="footer-grid" d={grid(0)} />
      <path className="footer-grid footer-grid-fine" d={grid(STEP)} />
      <g className="footer-guides">
        {[0, xHeight, 200, height].map((y) => (
          <path key={y} d={`M-300 ${y}H${width + 300}`} />
        ))}
        <path d={`M${dot.left} -50V250M${dot.right} -50V250M-50 ${dot.bottom}H100`} />
        <path d={`M${x(0)} -50V250M${x(200)} -50V250M${x(-50)} 250L${x(250)} -50M${x(26.92)} -50L${x(276.92)} 200`} />
        {bowls.map(([left, from, to]) => (
          <circle key={left} cx={left + (to - from) / 2} cy={(from + to) / 2} r={(to - from) / 2} />
        ))}
      </g>
    </svg>
  );
}

/** The footer's logo, dark, on its grid. Under the mouse, a halo lights the
 *  outlines up: a bright copy of every line, that globals.css only shows around
 *  --x and --y. Nothing is rendered again while it moves. */
export function FooterLogo() {
  const id = useLogo();
  const frame = useRef(0);

  function follow({ currentTarget: box, clientX, clientY }: PointerEvent<HTMLDivElement>) {
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const { left, top } = box.getBoundingClientRect();
      box.style.setProperty("--x", `${clientX - left}px`);
      box.style.setProperty("--y", `${clientY - top}px`);
    });
  }

  return (
    <div className="footer-logo" onPointerMove={follow} aria-hidden="true">
      <div className="footer-lines">
        <Construction id={id} />
      </div>
      <AgencyLogo />
      <div className="footer-lines footer-glow">
        <Construction id={id} />
        <AgencyLogo />
      </div>
    </div>
  );
}

"use client";

import { useRef, type PointerEvent } from "react";
import { AgencyLogo, useLogo } from "./agency-logo";
import { LOGOS, type LogoId } from "./logos";

/** The grid's step: a sixteenth of the capitals, so that the heart's square is
 *  sixteen cells wide and its lines fall on the grid. */
const STEP = 12.5;

/** The bottom of the i's dot, in the units of logos.ts, measured on its outline. */
const DOT_BOTTOM: Record<LogoId, number> = { sans: 24.71, serif: 29.01 };

/** The grid, then how the logo was drawn: its four heights, the bottom of the
 *  i's dot, the heart's square with its axis and the line of its two facing
 *  cuts, both at 45 degrees. All go past the logo. */
function Construction({ id }: { id: LogoId }) {
  const { width, height, top, heartX, xHeight } = LOGOS[id];
  const start = (heartX % STEP) - 300;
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
        <path d={`M-50 ${DOT_BOTTOM[id]}H100`} />
        <path d={`M${x(0)} -50V250M${x(200)} -50V250M${x(-50)} 250L${x(250)} -50M${x(26.92)} -50L${x(276.92)} 200`} />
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

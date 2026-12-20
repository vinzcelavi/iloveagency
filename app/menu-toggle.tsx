"use client";

import { useRef, type CSSProperties } from "react";
import { BookingButton } from "./booking-button";
import { NAV, SOCIAL, UI, type Link } from "./content";

/** Two bars that cross and a word that changes; --open-x moves them. Drawn
 *  twice, on the page and in the panel that covers it. */
function Pill({ label }: { label: string }) {
  return (
    <button type="button" className="menu-pill" popoverTarget="menu-panel" aria-label={label}>
      <span className="menu-label">
        <span>{UI.menu}</span>
        <span>{UI.close}</span>
      </span>
      <span className="menu-icon" />
    </button>
  );
}

/**
 * The button and the panel that opens right over it, with a button of its own.
 * The panel is a native popover: Escape, a click outside and its pill all close
 * it, and it opens without JavaScript. Only closing it from a link needs a
 * script.
 */
export function MenuToggle() {
  const panel = useRef<HTMLElement>(null);
  const close = () => panel.current?.hidePopover();
  /** `first`: the rank of the list's first line in the opening cascade. */
  const lines = (links: Link[], first: number) =>
    links.map(({ label, href }, index) => (
      <li key={label} style={{ "--line": first + index } as CSSProperties}>
        <a href={href} onClick={href ? close : undefined}>
          <span>{label}</span>
        </a>
      </li>
    ));

  return (
    <>
      <Pill label={UI.menu} />
      <nav className="menu-panel on-light" id="menu-panel" popover="auto" aria-label={UI.navLabel} ref={panel}>
        <div className="menu-sheet">
          <Pill label={UI.closeMenu} />
          <div className="menu-body">
            <ul className="menu-links">{lines(NAV, 0)}</ul>
            <ul className="menu-social">{lines(SOCIAL, 2)}</ul>
            <BookingButton />
          </div>
        </div>
      </nav>
    </>
  );
}

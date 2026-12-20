"use client";

import { useRef, type CSSProperties } from "react";
import { BookingButton } from "./booking-button";
import { ANCHORS, NAV, SOCIAL, UI, type Link } from "./content";

/** The pill, with two bars that cross and a word that changes, then the way to
 *  the form; --open-x moves them all. Drawn twice, in the bar and in the panel
 *  that covers it. */
function Bar({ label, onLeave }: { label: string; onLeave: () => void }) {
  return (
    <div className="menu-bar on-light">
      <button type="button" className="menu-pill" popoverTarget="menu-panel" aria-label={label}>
        <span className="menu-icon" />
        <span className="menu-label">
          <span>{UI.menu}</span>
          <span>{UI.close}</span>
        </span>
      </button>
      <a className="menu-action" href={`#${ANCHORS.form}`} onClick={onLeave}>
        {UI.project}
      </a>
    </div>
  );
}

/**
 * The bar and the panel that opens right over it, with a bar of its own.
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
      <Bar label={UI.menu} onLeave={close} />
      <nav className="menu-panel on-light" id="menu-panel" popover="auto" aria-label={UI.navLabel} ref={panel}>
        <div className="menu-sheet">
          <Bar label={UI.closeMenu} onLeave={close} />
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

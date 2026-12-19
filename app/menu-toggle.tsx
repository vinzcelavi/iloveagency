"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { CTA, CTA_NOTE, NAV, SOCIAL, UI, type Link } from "./content";

/** A text above its own copy, in a mask: on hover it leaves by the top while
 *  the copy comes from below. */
function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

/** Both words in one masked cell: the pill is as wide as the longer one, and
 *  --open-x slides them. The buttons carry the accessible name. */
function PillLabel() {
  return (
    <Roll>
      <span className="menu-label">
        <span>{UI.menu}</span>
        <span>{UI.close}</span>
      </span>
    </Roll>
  );
}

/**
 * The capsule and the dark panel that opens right over it, with a pill of its
 * own. The panel is a native popover: Escape, a click outside and its pill all
 * close it, and it opens without JavaScript. Only closing it from a link needs
 * a script.
 */
export function MenuToggle() {
  const panel = useRef<HTMLElement>(null);
  const close = () => panel.current?.hidePopover();
  /** `first`: the rank of the list's first line in the opening cascade. */
  const lines = (links: Link[], first: number) =>
    links.map(({ label, href }, index) => (
      <li key={label} style={{ "--line": first + index } as CSSProperties}>
        <a href={href} onClick={href ? close : undefined}>
          <Roll>{label}</Roll>
        </a>
      </li>
    ));

  return (
    <>
      <button type="button" className="menu-bar" popoverTarget="menu-panel" aria-label={UI.menu}>
        <span className="menu-pill">
          <PillLabel />
        </span>
      </button>
      <nav className="menu-panel on-dark" id="menu-panel" popover="auto" aria-label={UI.navLabel} ref={panel}>
        <button
          type="button"
          className="menu-pill menu-close"
          popoverTarget="menu-panel"
          aria-label={UI.closeMenu}
        >
          <PillLabel />
        </button>
        <div className="menu-body">
          <ul className="menu-links">{lines(NAV, 0)}</ul>
          <ul className="menu-social">{lines(SOCIAL, 2)}</ul>
          <a className="button" href={CTA.href} onClick={close}>
            {CTA.label}
            <span className="button-note">{CTA_NOTE}</span>
          </a>
        </div>
      </nav>
    </>
  );
}

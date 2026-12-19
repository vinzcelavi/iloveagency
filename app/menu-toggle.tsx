"use client";

import { useRef, type CSSProperties } from "react";
import { AgencyLogo } from "./agency-logo";
import { ANCHORS, CTA, CTA_NOTE, NAV, SOCIAL, UI, type Link } from "./content";

/** The logo, then the pill: two bars that cross and a word that changes, all
 *  moved by --open-x. Drawn twice, in the bar and in the panel that covers it. */
function Bar({ label, onHome }: { label: string; onHome: () => void }) {
  return (
    <div className="menu-bar">
      <a className="header-logo" href={`#${ANCHORS.top}`} aria-label={UI.logoLabel} onClick={onHome}>
        <AgencyLogo className="logo" letterColor="currentColor" capitals />
      </a>
      <button type="button" className="menu-pill" popoverTarget="menu-panel" aria-label={label}>
        <span className="menu-icon" />
        <span className="menu-label">
          <span>{UI.menu}</span>
          <span>{UI.close}</span>
        </span>
      </button>
    </div>
  );
}

/**
 * The bar and the dark panel that opens right over it, with a bar of its own.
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
      <Bar label={UI.menu} onHome={close} />
      <nav className="menu-panel on-dark" id="menu-panel" popover="auto" aria-label={UI.navLabel} ref={panel}>
        <Bar label={UI.closeMenu} onHome={close} />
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

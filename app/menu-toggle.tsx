"use client";

import { useRef } from "react";
import { CTA, CTA_NOTE, NAV, UI } from "./content";

/** Altum's plus sign, made of five dots. */
function Dots() {
  return (
    <svg className="menu-dots" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <circle cx="6" cy="1.5" r="1.3" />
      <circle cx="1.5" cy="6" r="1.3" />
      <circle cx="6" cy="6" r="1.3" />
      <circle cx="10.5" cy="6" r="1.3" />
      <circle cx="6" cy="10.5" r="1.3" />
    </svg>
  );
}

/**
 * The MENU trigger and the dark panel it unfolds over the corner. The panel is
 * a native popover: Escape, a click outside and the trigger all close it, and
 * it opens without JavaScript. Only closing it from a link needs a script.
 */
export function MenuToggle() {
  const panel = useRef<HTMLElement>(null);
  const close = () => panel.current?.hidePopover();

  return (
    <>
      <button type="button" className="menu-button" popoverTarget="menu-panel">
        {UI.menu}
        <Dots />
      </button>
      <nav className="menu-panel on-dark" id="menu-panel" popover="auto" aria-label={UI.navLabel} ref={panel}>
        <button
          type="button"
          className="menu-button menu-close"
          popoverTarget="menu-panel"
          popoverTargetAction="hide"
          aria-label={UI.closeMenu}
        >
          {UI.menu}
          <Dots />
        </button>
        <ul>
          {NAV.map(({ label, href }) => (
            <li key={label}>
              <a href={href} onClick={href ? close : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a className="button" href={CTA.href} onClick={close}>
          {CTA.label}
          <span className="button-note">{CTA_NOTE}</span>
        </a>
      </nav>
    </>
  );
}

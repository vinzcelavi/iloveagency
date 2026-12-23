"use client";

import type { MouseEvent } from "react";
import { useBookingDrawer } from "./booking-drawer";
import { ButtonFabric } from "./button-fabric";
import { CTA, CTA_NOTE } from "./content";

/** Straight, its head open, as thick as the letters' stems. The head runs past
 *  the box, which cuts its ends level. */
const ARROW = (
  <svg viewBox="0 0 13 11" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
    <path d="M0 5.5H11.7M5.2-1L11.7 5.5L5.2 12" />
  </svg>
);

/**
 * The booking button: Gaël's photo, then the label over its note. It opens the
 * cal.com drawer; without JavaScript, or in a new tab, its link leads to
 * /contact. `cloth`: the hero's and the closing section's, the label and an arrow
 * (the photo and the note are on the card beside it), which can wear that cloth
 * (settings menu); the first arrow only shows on hover. `label`: other words
 * than the site's, also the drawer's title.
 */
export function BookingButton({ cloth, label = CTA.label }: { cloth?: "graphite" | "pearl"; label?: string }) {
  const { open, warm } = useBookingDrawer();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // Safari does not focus a clicked link, and the drawer gives the focus back
    // to the element that had it.
    event.currentTarget.focus({ preventScroll: true });
    open({}, label);
  }

  return (
    <a
      className="button booking-button"
      href={CTA.href}
      onClick={handleClick}
      onPointerEnter={warm}
      onFocus={warm}
      aria-haspopup="dialog"
    >
      {cloth ? (
        <>
          <ButtonFabric cloth={cloth} />
          <span className="booking-slide">
            {ARROW}
            <span>{label}</span>
            {ARROW}
          </span>
        </>
      ) : (
        <>
          <img src="/gael.jpg" alt="" width={40} height={40} />
          <span className="booking-words">
            {label}
            <span className="button-note">{CTA_NOTE}</span>
          </span>
        </>
      )}
    </a>
  );
}

"use client";

import type { MouseEvent, PointerEvent } from "react";
import { useBookingDrawer } from "./booking-drawer";
import { CTA, CTA_NOTE } from "./content";

/**
 * The booking button: Gaël's photo, then the label over its note. It opens the
 * cal.com drawer; without JavaScript, or in a new tab, its link leads to the
 * form.
 */
export function BookingButton() {
  const { open, warm } = useBookingDrawer();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    // Safari does not focus a clicked link, and the drawer gives the focus back
    // to the element that had it.
    event.currentTarget.focus({ preventScroll: true });
    open();
  }

  /** Where the pointer is, for the hero's metal light (globals.css). */
  function handlePointerMove(event: PointerEvent<HTMLAnchorElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--metal-x", `${((event.clientX - box.left) / box.width) * 100}%`);
  }

  return (
    <a
      className="button booking-button"
      href={CTA.href}
      onClick={handleClick}
      onPointerEnter={warm}
      onPointerMove={handlePointerMove}
      onFocus={warm}
      aria-haspopup="dialog"
    >
      <img src="/gael.jpg" alt="" width={40} height={40} />
      <span className="booking-words">
        {CTA.label}
        <span className="button-note">{CTA_NOTE}</span>
      </span>
    </a>
  );
}

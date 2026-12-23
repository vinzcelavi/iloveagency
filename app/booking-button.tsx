"use client";

import type { MouseEvent } from "react";
import { useBookingDrawer } from "./booking-drawer";
import { ButtonFabric } from "./button-fabric";
import { CTA, CTA_NOTE } from "./content";

/**
 * The booking button: Gaël's photo, then the label over its note. It opens the
 * cal.com drawer; without JavaScript, or in a new tab, its link leads to
 * /contact. `cloth`: the hero's and the closing section's, the label alone (the
 * photo and the note are on the card beside it), which can wear that cloth
 * (settings menu). `label`: other words than the site's, also the drawer's title.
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
      {cloth && <ButtonFabric cloth={cloth} />}
      {!cloth && <img src="/gael.jpg" alt="" width={40} height={40} />}
      <span className="booking-words">
        {label}
        {!cloth && <span className="button-note">{CTA_NOTE}</span>}
      </span>
    </a>
  );
}

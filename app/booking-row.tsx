import { BookingButton } from "./booking-button";
import { CTA_NOTE, HERO } from "./content";

/** Gaël's card, then the booking button beside it: the hero's and, in negative,
 *  the closing section's and a métier page's. */
export function BookingRow({ cloth }: { cloth: "graphite" | "pearl" }) {
  return (
    <div className="hero-booking-row">
      <div className="hero-host">
        <img src="/gael.jpg" alt="" width={40} height={40} />
        <p>
          {HERO.host}
          <span className="label">{CTA_NOTE}</span>
        </p>
      </div>
      <BookingButton cloth={cloth} />
    </div>
  );
}

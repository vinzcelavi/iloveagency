import { BookingRow } from "./booking-row";
import { ClosingFabric } from "./closing-fabric";
import { CLOSING } from "./content";

/** The end of a page: the violet comes back, full screen, the hero's cloth in
 *  its corner. `title` and `cta`, the button's words: the site's by default. */
export function Closing({ title = CLOSING.title, cta }: { title?: string; cta?: string }) {
  return (
    <section className="closing violet on-dark" aria-labelledby="closing-title">
      <ClosingFabric />
      <h2 className="h2" id="closing-title">
        {title}
      </h2>
      <BookingRow cloth="pearl" label={cta} />
    </section>
  );
}

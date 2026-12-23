import { BookingRow } from "./booking-row";
import { ClosingFabric } from "./closing-fabric";
import { CLOSING } from "./content";

/** The end of a page: the violet comes back, full screen, the hero's cloth in
 *  its corner. */
export function Closing() {
  return (
    <section className="closing violet on-dark" aria-labelledby="closing-title">
      <ClosingFabric />
      <h2 className="h2" id="closing-title">
        {CLOSING.title}
      </h2>
      <BookingRow cloth="pearl" />
    </section>
  );
}

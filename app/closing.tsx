import { BookingRow } from "./booking-row";
import { ClosingFabric } from "./closing-fabric";
import { CLOSING } from "./content";

/** The end of a page: the violet comes back, full screen, the hero's cloth in
 *  its corner. `title`, `text` and `cta`, the button's words: the site's by
 *  default. */
export function Closing({ title = CLOSING.title, text = CLOSING.text, cta }: { title?: string; text?: string; cta?: string }) {
  return (
    <section className="closing violet on-dark" aria-labelledby="closing-title">
      <ClosingFabric />
      <div className="heading">
        <h2 className="h2" id="closing-title">
          {title}
        </h2>
        <p className="subtle">{text}</p>
      </div>
      <BookingRow cloth="pearl" label={cta} />
    </section>
  );
}

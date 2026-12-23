import { BookingRow } from "../booking-row";
import type { SERVICES } from "../content";

type Props = {
  service: (typeof SERVICES.items)[number];
  title: string;
  text: string;
  /** The booking button's words, when they are not the site's. */
  cta?: string;
};

/** The top of a métier's page: on its gradient, the text in the dark part; the
 *  picture starts on the first screen. */
export function ServiceHero({ service, title, text, cta }: Props) {
  return (
    <section className={`service-hero on-dark ground-${service.id}`} aria-labelledby="page-title">
      {/* Where the gradient is light, for the header (mode-shift.tsx). */}
      <div className="sheet-foot" />
      <div className="split">
        <p className="label">{service.title}</p>
        <div className="service-hero-words">
          <h1 className="h1" id="page-title">
            {title}
          </h1>
          <p className="h6">{text}</p>
          <BookingRow cloth="pearl" label={cta} />
        </div>
      </div>
      <div className="service-hero-picture" aria-hidden="true" />
    </section>
  );
}

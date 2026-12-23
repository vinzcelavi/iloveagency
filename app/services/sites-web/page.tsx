import type { Metadata } from "next";
import { BookingRow } from "../../booking-row";
import { Closing } from "../../closing";
import { SERVICES, WEBSITES } from "../../content";
import { Placeholder } from "../../placeholder";
import { SiteFooter } from "../../site-footer";
import { SiteHeader } from "../../site-header";
import "./sites-web.css";

export const metadata: Metadata = WEBSITES.meta;

const service = SERVICES.items.find(({ id }) => id === "web")!;

/** A section's label, in the first third, then its title. */
function SectionHead({ id, label, title }: { id: string; label: string; title: string }) {
  return (
    <div className="split">
      <p className="label">{label}</p>
      <h2 className="h2" id={id}>
        {title}
      </h2>
    </div>
  );
}

/** The clients' logos to come: their widths, in units of their height. */
const LOGOS = [3.4, 4.6, 2.8, 5.2, 3.8, 4.2];

/** /services/sites-web: the first métier, on its own page. Every picture is still
 *  a grey stand-in. */
export default function Websites() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* 1. On the métier's gradient, the text in its dark part; the picture
            starts on the first screen. */}
        <section className={`service-hero on-dark ground-${service.id}`} aria-labelledby="page-title">
          {/* Where the gradient is light, for the header (mode-shift.tsx). */}
          <div className="sheet-foot" />
          <div className="split">
            <p className="label">{service.title}</p>
            <div className="service-hero-words">
              <h1 className="h1" id="page-title">
                {WEBSITES.hero.title}
              </h1>
              <p className="h6">{WEBSITES.hero.text}</p>
              <BookingRow cloth="pearl" />
            </div>
          </div>
          <div className="service-hero-picture" aria-hidden="true" />
        </section>

        {/* 2. The clients' logos, still. */}
        <div className="logos" aria-hidden="true">
          {LOGOS.map((width) => (
            <span className="placeholder" style={{ aspectRatio: width }} key={width} />
          ))}
        </div>

        {/* 3. Types de sites: the method's cards, a picture in the number's place. */}
        <section className="section kinds" aria-labelledby="kinds-title">
          <SectionHead id="kinds-title" label={WEBSITES.kinds.label} title={WEBSITES.kinds.title} />
          <ul className="steps">
            {WEBSITES.kinds.items.map(({ title, text }) => (
              <li key={title}>
                <Placeholder ratio="4 / 3" />
                <h3 className="h4">{title}</h3>
                <p className="subtle">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Ce qui est compris: three lists, a row each. */}
        <section className="section" aria-labelledby="included-title">
          <SectionHead id="included-title" label={WEBSITES.included.label} title={WEBSITES.included.title} />
          <div className="split included">
            <ul className="rows">
              {WEBSITES.included.lists.map(({ title, items }) => (
                <li key={title}>
                  <h3 className="h4">{title}</h3>
                  <ul className="bullets">
                    {items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 11. */}
        <Closing />
      </main>

      <SiteFooter />
    </>
  );
}

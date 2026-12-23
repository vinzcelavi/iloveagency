import type { Metadata } from "next";
import { BookingRow } from "../../booking-row";
import { Closing } from "../../closing";
import { SERVICES, WEBSITES } from "../../content";
import { HEART, HEART_FOLD } from "../../logos";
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

        {/* 5. Déroulé: on the page's black, a row per step, in thirds: the step,
            our side, the client's. */}
        <div className="dark-stretch">
          <section className="section" aria-labelledby="process-title">
            <SectionHead id="process-title" label={WEBSITES.process.label} title={WEBSITES.process.title} />
            <ol className="process">
              {WEBSITES.process.steps.map(({ title, us, you }, index) => (
                <li key={title}>
                  <h3 className="h4">
                    <span className="label" aria-hidden="true">
                      0{index + 1}
                    </span>
                    {title}
                  </h3>
                  <dl className="process-us">
                    <dt>
                      {/* The logo's heart in the bullet's place, as in "Avec nous". */}
                      <svg className="sheet-heart" viewBox="0 0 200 200" aria-hidden="true">
                        <path d={HEART} fill="currentColor" fillOpacity="0.72" />
                        <path d={HEART_FOLD} fill="currentColor" />
                      </svg>
                      {WEBSITES.process.us}
                    </dt>
                    <dd>{us}</dd>
                  </dl>
                  <dl className="process-you">
                    <dt>{WEBSITES.process.you}</dt>
                    <dd>{you}</dd>
                  </dl>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* 6. Outils: back to white, the names, a grey square for each logo. */}
        <section className="section section-after-dark" aria-labelledby="tools-title">
          <SectionHead id="tools-title" label={WEBSITES.tools.label} title={WEBSITES.tools.title} />
          <div className="split">
            <ul className="tools">
              {WEBSITES.tools.items.map((name) => (
                <li className="h4" key={name}>
                  <span className="placeholder" aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Développement: the refonte's rows, a picture beside. */}
        <section className="section" aria-labelledby="build-title">
          <SectionHead id="build-title" label={WEBSITES.build.label} title={WEBSITES.build.title} />
          <div className="split redesign">
            <ul className="rows">
              {WEBSITES.build.points.map(({ lead, text }) => (
                <li key={lead}>
                  <strong className="h4">{lead}</strong> <span className="subtle">{text}</span>
                </li>
              ))}
            </ul>
            <div className="redesign-side">
              <Placeholder ratio="4 / 5" />
            </div>
          </div>
        </section>

        {/* 11. */}
        <Closing />
      </main>

      <SiteFooter />
    </>
  );
}

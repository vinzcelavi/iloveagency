import type { Metadata } from "next";
import { BookingRow } from "../../booking-row";
import { Closing } from "../../closing";
import { SERVICES, WEBSITES } from "../../content";
import { SiteFooter } from "../../site-footer";
import { SiteHeader } from "../../site-header";
import "./sites-web.css";

export const metadata: Metadata = WEBSITES.meta;

const service = SERVICES.items.find(({ id }) => id === "web")!;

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

        {/* 11. */}
        <Closing />
      </main>

      <SiteFooter />
    </>
  );
}

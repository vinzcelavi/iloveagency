import type { Metadata } from "next";
import { Closing } from "../../closing";
import { APPS, SERVICES } from "../../content";
import { Placeholder } from "../../placeholder";
import { SiteFooter } from "../../site-footer";
import { SiteHeader } from "../../site-header";
import { ClientLogos } from "../client-logos";
import { SectionHead } from "../section-head";
import { ServiceHero } from "../service-hero";
import "../services.css";
import "./applications.css";

export const metadata: Metadata = APPS.meta;

const service = SERVICES.items.find(({ id }) => id === "outils")!;

/** /services/produits-et-applications: the fifth métier, on its own page. Every
 *  picture is still a grey stand-in, but for Gaël's photo. */
export default function Applications() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* 1. */}
        <ServiceHero service={service} {...APPS.hero} cta={APPS.cta} />

        {/* 2. */}
        <ClientLogos />

        {/* 3. Quatre produits: the method's cards, a picture in the number's place. */}
        <section className="section products" aria-labelledby="products-title">
          <SectionHead id="products-title" label={APPS.products.label} title={APPS.products.title} />
          <ul className="steps">
            {APPS.products.items.map(({ title, text }) => (
              <li key={title}>
                <Placeholder ratio="4 / 3" />
                <h3 className="h4">{title}</h3>
                <p className="subtle">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Ce qu'une bonne application doit réussir: rows between rules. */}
        <section className="section" aria-labelledby="needs-title">
          <SectionHead id="needs-title" label={APPS.needs.label} title={APPS.needs.title} />
          <div className="split needs">
            <ul className="rows">
              {APPS.needs.points.map(({ lead, text }) => (
                <li key={lead}>
                  <strong className="h4">{lead}</strong> <span className="subtle">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Étude de cas: on the page's black, the pictures in the shapes they
            will have, computers and phones at the same height. */}
        <div className="dark-stretch">
          <section className="section" aria-labelledby="story-title">
            <SectionHead id="story-title" label={APPS.story.label} title={APPS.story.title} />
            <ol className="story">
              {APPS.story.steps.map(({ title, device }, index) => (
                <li className={`story-${device}`} key={title}>
                  <div className="placeholder" aria-hidden="true" />
                  <h3 className="h4">
                    <span className="label" aria-hidden="true">
                      0{index + 1}
                    </span>
                    {title}
                  </h3>
                  <p className="subtle">{APPS.story.text}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* 12. */}
        <Closing title={APPS.closing} cta={APPS.cta} />
      </main>

      <SiteFooter />
    </>
  );
}

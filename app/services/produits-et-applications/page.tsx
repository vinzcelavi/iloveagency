import type { Metadata } from "next";
import { Closing } from "../../closing";
import { APPS, SERVICES, TEAM } from "../../content";
import { SiteFooter } from "../../site-footer";
import { SiteHeader } from "../../site-header";
import { ClientLogos } from "../client-logos";
import { ProjectSteps } from "../project-steps";
import { SectionHead } from "../section-head";
import { ServiceFaq } from "../service-faq";
import { ServiceHero } from "../service-hero";
import { Testimonials } from "../testimonials";
import { Works } from "../works";
import picture from "./hero-applications.jpg";
import { ProductIcon } from "./product-icon";
import { TileFabric } from "./tile-fabric";
import "../services.css";
import "./applications.css";

export const metadata: Metadata = APPS.meta;

const service = SERVICES.items.find(({ id }) => id === "outils")!;

/** /services/produits-et-applications: the fifth métier, on its own page. But for
 *  the hero's and Gaël's photo, every picture is still a grey stand-in. */
export default function Applications() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* 1. */}
        <ServiceHero service={service} {...APPS.hero} cta={APPS.cta} picture={picture} focus="50% 57%" />

        {/* 2. */}
        <ClientLogos />

        {/* 3. Quatre produits: cards of colour, a picto each. */}
        <section className="section products" aria-labelledby="products-title">
          <SectionHead id="products-title" label={APPS.products.label} title={APPS.products.title} />
          <div className="tiles">
            <TileFabric />
            <ul>
              {APPS.products.items.map(({ id, title, text }) => (
                <li key={id}>
                  <span className="tile-icon">
                    <ProductIcon id={id} />
                  </span>
                  <h3 className="h4">{title}</h3>
                  <p className="subtle">{text}</p>
                </li>
              ))}
            </ul>
          </div>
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

        {/* 6. Ce qu'on prend en charge: back to white, columns between rules. */}
        <section className="section section-after-dark" aria-labelledby="scope-title">
          <SectionHead id="scope-title" label={APPS.scope.label} title={APPS.scope.title} />
          <ul className="scope">
            {APPS.scope.items.map(({ title, text }) => (
              <li key={title}>
                <h3 className="h4">{title}</h3>
                <p className="subtle">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* 7. */}
        <ProjectSteps {...APPS.process} />

        {/* 8. */}
        <Testimonials />

        {/* 9. Travailler ensemble: the home's frame, its pledges still. */}
        <section className="section" aria-labelledby="team-title">
          <div className="split">
            <p className="label">{APPS.team.label}</p>
            <div className="heading">
              <h2 className="h2" id="team-title">
                {APPS.team.title}
              </h2>
              <p className="subtle">{TEAM.text}</p>
            </div>
          </div>
          <div className="frame team-frame">
            <ul className="frame-side team-points">
              {APPS.team.points.map(({ lead, text }) => (
                <li key={lead}>
                  <strong className="h4">{lead}</strong> <span className="subtle">{text}</span>
                </li>
              ))}
            </ul>
            <ul className="pledges">
              {APPS.team.pledges.map((text) => (
                <li className="h2" key={text}>
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 10. */}
        <Works title={APPS.works.title} />

        {/* 11. */}
        <ServiceFaq {...APPS.faq} cta={APPS.cta} />

        {/* 12. */}
        <Closing title={APPS.closing} cta={APPS.cta} />
      </main>

      <SiteFooter />
    </>
  );
}

import type { Metadata } from "next";
import { Closing } from "../../closing";
import { SERVICES, WEBSITES } from "../../content";
import { Placeholder } from "../../placeholder";
import { SiteFooter } from "../../site-footer";
import { SiteHeader } from "../../site-header";
import { ClientLogos } from "../client-logos";
import { ProjectSteps } from "../project-steps";
import { SectionHead } from "../section-head";
import { ServiceFaq } from "../service-faq";
import { ServiceHero } from "../service-hero";
import { Testimonials } from "../testimonials";
import { Works } from "../works";
import picture from "./hero-sites-web.jpg";
import "../services.css";
import "./sites-web.css";

export const metadata: Metadata = WEBSITES.meta;

const service = SERVICES.items.find(({ id }) => id === "web")!;

/** /services/sites-web: the first métier, on its own page. But for the
 *  hero's, every picture is still a grey stand-in. */
export default function Websites() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* 1. */}
        <ServiceHero service={service} {...WEBSITES.hero} picture={picture} focus="38% 50%" />

        {/* 2. */}
        <ClientLogos />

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

        {/* 5. Déroulé: on the page's black. */}
        <div className="dark-stretch">
          <ProjectSteps {...WEBSITES.process} />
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

        {/* 8. */}
        <Testimonials />

        {/* 9. */}
        <Works title={WEBSITES.works.title} />

        {/* 10. */}
        <ServiceFaq {...WEBSITES.faq} />

        {/* 11. */}
        <Closing />
      </main>

      <SiteFooter />
    </>
  );
}

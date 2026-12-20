import { AgencyLogo } from "./agency-logo";
import { BookingButton } from "./booking-button";
import {
  ANCHORS,
  CLOSING,
  EXAMPLES,
  FAQ,
  FOOTER,
  FORM,
  HERO,
  JOURNAL,
  LABELS,
  METHOD,
  REDESIGN,
  SERVICES,
  TEAM,
  UI,
  type Link,
} from "./content";
import { Example } from "./examples";
import { FaqSchema } from "./faq-schema";
import { HEART } from "./logos";
import { MenuToggle } from "./menu-toggle";
import { QualificationForm } from "./qualification-form";

/** A link to a page that may not exist yet: no href, no link. */
function MaybeLink({ link, className }: { link: Link; className?: string }) {
  return (
    <a className={className} href={link.href}>
      {link.label}
    </a>
  );
}

/** Grey stand-in for a missing picture: never a generated or found image. */
function Placeholder({ ratio }: { ratio: string }) {
  return <div className="placeholder" style={{ aspectRatio: ratio }} aria-hidden="true" />;
}

type Service = (typeof SERVICES.items)[number];

const sheets = SERVICES.items.filter(({ brand }) => brand);
const team = SERVICES.items.find(({ id }) => id === "equipe")!;
const [apartLead, apartName] = SERVICES.apart.split(" : ");
const [servicesLead, servicesEnd] = SERVICES.title.split(", ");

/** "Avant" and "Avec nous". */
function Lines({ service, className }: { service: Service; className: string }) {
  return (
    <dl className={className}>
      <div>
        <dt className="label">{SERVICES.labels.before}</dt>
        <dd>{service.before}</dd>
      </div>
      <div>
        <dt className="label">{SERVICES.labels.after}</dt>
        <dd>{service.after}</dd>
      </div>
    </dl>
  );
}

export default function Home() {
  return (
    <>
      {/* 1. The header floats over everything. The logo is drawn in two layers:
          the letters are blended, so they invert by themselves; the heart sits
          apart and keeps its violets. */}
      <header className="header">
        <a className="header-logo" href={`#${ANCHORS.top}`} aria-label={UI.logoLabel}>
          <AgencyLogo className="logo logo-letters" letterColor="currentColor" capitals />
        </a>
        <div className="header-logo header-heart" aria-hidden="true">
          <AgencyLogo className="logo logo-heart" capitals />
        </div>
        <MenuToggle />
        <BookingButton className="header-booking" />
      </header>

      <main id={ANCHORS.top}>
        {/* 2. First screen: everything at the bottom, under the light. */}
        <section className="hero violet on-light" aria-labelledby="hero-title">
          <div className="hero-words">
            <h1 className="h1" id="hero-title">
              {HERO.title}
            </h1>
            <ul className="bullets hero-tags">
              {SERVICES.items.map(({ title }) => (
                <li key={title}>{title}</li>
              ))}
            </ul>
          </div>
          <div className="hero-side">
            <p>{HERO.subtitle}</p>
            <BookingButton />
          </div>
        </section>

        {/* 3. Métiers: the title in light mode, then the page goes black. */}
        <section className="services" id={ANCHORS.services} aria-labelledby="services-title">
          <div className="split services-head">
            <p className="label">{LABELS.services}</p>
            <h2 className="h2" id="services-title">
              {servicesLead}, <span className="unit">{servicesEnd}</span>
            </h2>
          </div>
        </section>

        <div className="dark-stretch">
          <div className="sheets">
            {/* The anchor is on the article, which stays put while its sheet moves. */}
            {sheets.map((service, index) => (
              <article id={service.id} key={service.id}>
                <div className={`sheet on-dark ground-${service.id}`}>
                  <div className="sheet-text">
                    <div className="sheet-head">
                      <h3>
                        <span className="h1 sheet-brand">
                          I{" "}
                          <svg viewBox="0 0 200 200" role="img" aria-label="love">
                            <path d={HEART} fill="currentColor" />
                          </svg>{" "}
                          {service.brand}
                        </span>{" "}
                        {service.title !== service.brand && <span className="h6">{service.title}</span>}
                      </h3>
                      <p className="sheet-number" aria-hidden="true">
                        0{index + 1}
                      </p>
                    </div>
                    <Lines service={service} className="sheet-lines" />
                    <a className="button button-small">{SERVICES.linkLabel}</a>
                  </div>
                  <div className="sheet-visual">
                    <Example id={service.id} />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className={`apart on-dark ground-${team.id}`} id={team.id}>
            <div className="sheet-text apart-columns">
              <h3 className="h2">
                <span className="unit">{apartLead} :</span> {apartName}
              </h3>
              <ul className="team-pills on-light" aria-hidden="true">
                {EXAMPLES.team.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
              <div className="service">
                <div className="service-head">
                  <h4 className="h4">{team.title}</h4>
                  <a className="button button-small">{SERVICES.linkLabel}</a>
                </div>
                <Lines service={team} className="service-lines" />
              </div>
            </div>
            <div className="sheet-visual apart-foot" />
          </div>

          {/* 4. Refonte: rows between rules, the aside and its button beside. */}
          <section className="section" id={ANCHORS.redesign} aria-labelledby="redesign-title">
            <div className="split">
              <p className="label">{LABELS.redesign}</p>
              <div className="heading">
                <h2 className="h2" id="redesign-title">
                  {REDESIGN.title}
                </h2>
                <p className="subtle">{REDESIGN.text}</p>
              </div>
            </div>
            <div className="split redesign">
              <ul className="rows">
                {REDESIGN.points.map(({ lead, text }) => (
                  <li key={lead}>
                    <strong className="h4">{lead}</strong> <span className="subtle">{text}</span>
                  </li>
                ))}
              </ul>
              <div className="redesign-side">
                <Placeholder ratio="4 / 3" />
                <p>{REDESIGN.aside}</p>
                <a className="button" href={REDESIGN.action.href}>
                  {REDESIGN.action.label}
                </a>
              </div>
            </div>
          </section>

          {/* 5. Qui fait le travail: the pledges are Altum's marquee block. */}
          <section className="section" aria-labelledby="team-title">
            <div className="split">
              <p className="label">{TEAM.label}</p>
              <div className="heading">
                <h2 className="h2" id="team-title">
                  {TEAM.title}
                </h2>
                <p className="subtle">{TEAM.text}</p>
              </div>
            </div>
            <div className="frame team-frame">
              <ul className="frame-side team-points">
                {TEAM.points.map(({ lead, text }) => (
                  <li key={lead}>
                    <strong className="h4">{lead}</strong> <span className="subtle">{text}</span>
                  </li>
                ))}
              </ul>
              <div className="marquee">
                <div className="marquee-window">
                  <div className="marquee-track">
                    {[false, true].map((copy) => (
                      <ul key={String(copy)} aria-hidden={copy || undefined}>
                        {TEAM.pledges.map(({ text }) => (
                          <li className="h2" key={text}>
                            {text}
                          </li>
                        ))}
                      </ul>
                    ))}
                  </div>
                </div>
                <label className="marquee-pause">
                  <input type="checkbox" aria-label={UI.pausePledges} />
                </label>
              </div>
            </div>
          </section>
        </div>

        {/* 6. Méthode: back to white, the three numbered cards. */}
        <section className="section section-after-dark" id={ANCHORS.method} aria-labelledby="method-title">
          <div className="split">
            <p className="label">{LABELS.method}</p>
            <div>
              <h2 className="h2" id="method-title">
                {METHOD.title}
              </h2>
              <ol className="steps">
                {METHOD.steps.map(({ lead, text }, index) => (
                  <li key={lead}>
                    <span className="label" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <strong className="h4">{lead}</strong> <span className="subtle">{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* 7. Formulaire */}
        <section className="section" id={ANCHORS.form} aria-labelledby="form-title">
          <div className="split">
            <p className="label">{LABELS.form}</p>
            <div>
              <h2 className="h2" id="form-title">
                {FORM.title}
              </h2>
              <QualificationForm />
            </div>
          </div>
        </section>

        {/* 8. Le carnet: the client stories, a sheet per article. */}
        <section className="section" id={ANCHORS.journal} aria-labelledby="journal-title">
          <div className="split">
            <h2 className="label" id="journal-title">
              {JOURNAL.title}
            </h2>
            <div className="heading">
              <p className="h2">{JOURNAL.text}</p>
              <MaybeLink link={JOURNAL.all} className="button button-small" />
            </div>
          </div>
          <div className="articles">
            {JOURNAL.articles.map((article) => (
              <article className="article" key={article.title}>
                <div className="article-meta">
                  <p className="label">{article.date}</p>
                  <p className="subtle">
                    {article.category}
                    {article.duration ? ` · ${article.duration}` : ""}
                  </p>
                </div>
                <Placeholder ratio="16 / 10" />
                <div className="article-body">
                  <h3 className="h4">{article.title}</h3>
                  <p className="subtle">{article.excerpt}</p>
                  <MaybeLink link={JOURNAL.read} className="text-link" />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 9. FAQ: rows between rules, an open one turns black. */}
        <section className="section" aria-labelledby="faq-title">
          <p className="label faq-label">{FAQ.label}</p>
          <div className="frame">
            <div className="frame-side">
              <div className="faq-side">
                <h2 className="h2" id="faq-title">
                  <span className="unit">{FAQ.title[0]}</span> {FAQ.title[1]}
                </h2>
                <div className="faq-more">
                  <p>{FAQ.more}</p>
                  <BookingButton />
                </div>
              </div>
            </div>
            <div>
              {FAQ.groups.map(({ title, items }) => (
                <div className="faq-group" key={title}>
                  <h3 className="label">{title}</h3>
                  {items.map(({ question, answer }) => (
                    <details className="faq-item" key={question}>
                      <summary>
                        <span className="h4">{question}</span>
                        <span className="faq-icon" aria-hidden="true" />
                      </summary>
                      <p className="faq-answer">{answer}</p>
                    </details>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <FaqSchema />
        </section>

        {/* 10. Fin de page: the violet comes back, full screen. */}
        <section className="closing violet on-dark" aria-labelledby="closing-title">
          <h2 className="h2" id="closing-title">
            {CLOSING.title}
          </h2>
          <BookingButton />
        </section>
      </main>

      {/* 11. Pied de page */}
      <footer className="footer on-dark">
        <div className="footer-inner">
          <div className="split">
            <div className="footer-body">
              <p className="h4">{FOOTER.tagline}</p>
              <nav className="footer-columns" aria-label={UI.footerNavLabel}>
                {FOOTER.columns.map(({ title, links }) => (
                  <div key={title}>
                    <p className="h6">{title}</p>
                    <ul>
                      {links.map((link) => (
                        <li key={link.label}>
                          <MaybeLink link={link} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
              <div className="footer-legal">
                <span>{FOOTER.copyright}</span>
                {FOOTER.legal.map((link) => (
                  <MaybeLink link={link} key={link.label} />
                ))}
              </div>
            </div>
          </div>
          <div className="footer-logo">
            <AgencyLogo letterColor="#ffffff" />
          </div>
        </div>
      </footer>
    </>
  );
}

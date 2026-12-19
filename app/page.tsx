import { AgencyLogo } from "./agency-logo";
import {
  ANCHORS,
  CLOSING,
  CTA,
  CTA_NOTE,
  EXAMPLE,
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
  type ServiceId,
} from "./content";
import { FaqSchema } from "./faq-schema";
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

/** The booking button: Altum's large pill, on two lines. */
function CtaButton() {
  return (
    <a className="button" href={CTA.href}>
      {CTA.label}
      <span className="button-note">{CTA_NOTE}</span>
    </a>
  );
}

/** Grey stand-in for a missing picture: never a generated or found image. */
function Placeholder({ ratio }: { ratio: string }) {
  return <div className="placeholder" style={{ aspectRatio: ratio }} aria-hidden="true" />;
}

const EX = HERO.examples;

/** The four samples of the first screen: dark glass over the violet light. */
function HeroCards() {
  return (
    <div className="hero-cards" aria-hidden="true">
      <div className="example">
        <p className="label">{EXAMPLE}</p>
        <div className="example-body">
          <p className="h6">{EX.redesign.title}</p>
          <p className="subtle">{EX.redesign.client}</p>
          <p className="label">{EX.redesign.before.label}</p>
          <p className="subtle">
            <s>{EX.redesign.before.text}</s>
          </p>
          <p className="label">{EX.redesign.after.label}</p>
          <p>{EX.redesign.after.text}</p>
        </div>
      </div>
      <div className="example">
        <p className="label">{EXAMPLE}</p>
        <div className="example-body">
          <p className="h6">{EX.search.title}</p>
          <p className="example-query">{EX.search.query}</p>
          <p>{EX.search.answer}</p>
        </div>
      </div>
      <div className="example">
        <p className="label">{EXAMPLE}</p>
        <div className="example-body">
          <p className="h6">{EX.automation.title}</p>
          <ol className="bullets example-steps">
            {EX.automation.steps.map((step, index) => (
              <li key={step} data-next={index === 2 || undefined}>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="example">
        <p className="label">{EXAMPLE}</p>
        <div className="example-body">
          <p className="h6">{EX.app.title}</p>
          <p className="subtle">{EX.app.screen}</p>
          <p>{EX.app.text}</p>
          <div className="example-progress" />
        </div>
      </div>
    </div>
  );
}

const services = new Map(SERVICES.items.map((item) => [item.id, item]));
const sheets = SERVICES.groups.slice(0, 3);
const apart = SERVICES.groups[3];
const [apartLead, apartName] = apart.title.split(" : ");
const [servicesLead, servicesEnd] = SERVICES.title.split(", ");

/** One métier: its name and its link, then "Avant" and "Avec nous". */
function Service({ id }: { id: ServiceId }) {
  const service = services.get(id)!;
  return (
    <>
      <div className="service-head">
        <h4 className="h4">{service.title}</h4>
        <a className="button button-small">{SERVICES.linkLabel}</a>
      </div>
      <dl className="service-lines">
        <div>
          <dt className="label">{SERVICES.labels.before}</dt>
          <dd>{service.before}</dd>
        </div>
        <div>
          <dt className="label">{SERVICES.labels.after}</dt>
          <dd>{service.after}</dd>
        </div>
      </dl>
    </>
  );
}

export default function Home() {
  return (
    <>
      {/* 1. The header floats over everything, in three layers. The letters'
          ink is blended, so it inverts by itself; the heart sits apart and
          keeps its violets, the menu keeps its black capsule. */}
      <header>
        <div className="header header-ink">
          <a className="header-logo" href={`#${ANCHORS.top}`} aria-label={UI.logoLabel}>
            <AgencyLogo className="logo logo-letters" letterColor="currentColor" capitals />
          </a>
        </div>
        <div className="header header-heart" aria-hidden="true">
          <AgencyLogo className="logo logo-heart" capitals />
        </div>
        <div className="header header-menu on-dark">
          <MenuToggle />
        </div>
      </header>

      <main id={ANCHORS.top}>
        {/* 2. First screen: everything at the bottom, the samples in the light. */}
        <section className="hero violet on-dark" aria-labelledby="hero-title">
          <div className="hero-text">
            <div className="hero-words">
              <ul className="bullets hero-tags">
                {SERVICES.items.map(({ title }) => (
                  <li key={title}>{title}</li>
                ))}
              </ul>
              <h1 className="h1" id="hero-title">
                {HERO.title}
              </h1>
            </div>
            <div className="hero-side">
              <p>{HERO.subtitle}</p>
              <CtaButton />
            </div>
          </div>
          <HeroCards />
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
            {sheets.map(({ title, ids }, index) => (
              <article className="sheet on-light" key={title}>
                <p className="h2 sheet-number" aria-hidden="true">
                  0{index + 1}
                </p>
                <div className="sheet-body">
                  <h3 className="h2">{title}</h3>
                  <div className={`sheet-services sheet-services-${ids.length}`}>
                    {ids.map((id) => (
                      <div className="service" id={id} key={id}>
                        <Service id={id} />
                        <Placeholder ratio={ids.length === 1 ? "907 / 400" : "445 / 300"} />
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="apart">
            <h3 className="h2">
              <span className="unit">{apartLead} :</span> {apartName}
            </h3>
            <Placeholder ratio="4 / 5" />
            <div className="service" id={apart.ids[0]}>
              <Service id={apart.ids[0]} />
            </div>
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
                  <CtaButton />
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
          <CtaButton />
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

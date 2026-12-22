import { AgencyLogo } from "./agency-logo";
import { BookingButton } from "./booking-button";
import {
  ABOUT,
  ANCHORS,
  CLOSING,
  CTA_NOTE,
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
import { FaqSchema } from "./faq-schema";
import { HeroFabric } from "./hero-fabric";
import { HeroIllustrations } from "./hero-illustrations";
import { HoldSheets } from "./hold-sheets";
import { HEART, HEART_FOLD } from "./logos";
import { MenuToggle } from "./menu-toggle";
import { PlayOnScreen } from "./play-on-screen";
import { QualificationForm } from "./qualification-form";
import { SheetPicture } from "./sheet-illustrations";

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

const [servicesLead, servicesEnd] = SERVICES.title.split(", ");

/** The link, level with the title; then "Avant" and "Avec nous" in their
 *  frame, each with its drawing under it. In the order of the phone; side by
 *  side, the grid puts the texts in a row and the drawings in another. */
function Lines({ service }: { service: Service }) {
  return (
    <>
      <a className="sheet-link">
        {SERVICES.linkLabel}
        {/* The arrow alone, cut out of its 46 by 28 box, thinned to the
            letters' stems: shaft 1.7 thick instead of 3, head likewise. */}
        <svg viewBox="3.14 7.22 38.86 13.56" aria-hidden="true">
          <path
            d="M31.92 20.78C32.41 19.66 32.91 18.67 33.43 17.81C33.96 16.91 34.48 16.15 35 14.85H3.14V13.15H35C34.48 11.85 33.96 11.09 33.43 10.19C32.91 9.3 32.41 8.31 31.92 7.22H33.55C36.2 10.15 39.05 12.2 42 13.58V14.42C39.05 15.8 36.2 17.85 33.55 20.78H31.92Z"
            fill="currentColor"
          />
        </svg>
      </a>
      <div className="sheet-lines">
        <dl className="sheet-line sheet-line-before">
          <dt>{SERVICES.labels.before}</dt>
          <dd>{service.before}</dd>
        </dl>
        <SheetPicture id={service.id} side="before" />
        <dl className="sheet-line sheet-line-after">
          <dt>
            {/* The logo's heart in the bullet's place: "nous" is the brand. */}
            <svg className="sheet-heart" viewBox="0 0 200 200" aria-hidden="true">
              <path d={HEART} fill="currentColor" fillOpacity="0.72" />
              <path d={HEART_FOLD} fill="currentColor" />
            </svg>
            {SERVICES.labels.after}
          </dt>
          <dd>{service.after}</dd>
        </dl>
        <SheetPicture id={service.id} side="after" />
      </div>
    </>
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
      </header>

      <main id={ANCHORS.top}>
        {/* 2. First screen: everything at the bottom, under the light. */}
        <section className="hero on-light" aria-labelledby="hero-title">
          <HeroFabric />
          <HeroIllustrations />
          <div className="hero-words">
            {/* The métiers take turns, each one in its own slot (--i), letter by
                letter (--c); the whole word is what is read out. */}
            <ul className="bullets hero-tags">
              {SERVICES.items.map(({ title }, index) => (
                <li key={title} style={{ "--i": index } as React.CSSProperties}>
                  <span className="visually-hidden">{title}</span>
                  <span aria-hidden="true">
                    {[...title].map((char, c) =>
                      char === " " ? " " : (
                        <span key={c} style={{ "--c": c } as React.CSSProperties}>
                          {char}
                        </span>
                      ),
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="label hero-eyebrow">{HERO.eyebrow}</p>
            <h1 className="h1" id="hero-title">
              {HERO.title}
            </h1>
          </div>
          <div className="hero-side">
            <p className="h6">{HERO.subtitle}</p>
            <div className="hero-booking">
              <p className="subtle">{HERO.booking}</p>
              <div className="hero-booking-row">
                <div className="hero-host">
                  <img src="/gael.jpg" alt="" width={40} height={40} />
                  <p>
                    {HERO.host}
                    <span className="label">{CTA_NOTE}</span>
                  </p>
                </div>
                <BookingButton hero />
              </div>
            </div>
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
            {SERVICES.items.map((service, index) => (
              <article id={service.id} key={service.id}>
                <div className="sheet-track">
                  <div className={`sheet on-dark ground-${service.id}`}>
                    {/* Where the gradient is light, for the header (mode-shift.tsx). */}
                    <div className="sheet-foot" />
                    <div className="sheet-text">
                      <p className="sheet-number" aria-hidden="true">
                        0{index + 1}
                      </p>
                      <h3>
                        <span className="h1 sheet-brand">
                          i{" "}
                          <svg viewBox="0 0 200 200" role="img" aria-label="love">
                            <path d={HEART} fill="currentColor" fillOpacity="0.72" />
                            <path d={HEART_FOLD} fill="currentColor" />
                          </svg>{" "}
                          {service.brand}
                        </span>{" "}
                        <span className="h6">{service.subtitle ?? service.title}</span>
                      </h3>
                      <Lines service={service} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <HoldSheets />
          <PlayOnScreen />
        </div>

        {/* 4. Refonte: back to white, rows between rules, the aside and its button
            beside. */}
        <section className="section section-after-dark" id={ANCHORS.redesign} aria-labelledby="redesign-title">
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

        {/* À propos, over "Qui fait le travail": the agency in a sentence, then
            the two of us, in the method's cards, a photo in the number's place. */}
        <section className="section" id={ANCHORS.about} aria-labelledby="about-title">
          <div className="split">
            <h2 className="label" id="about-title">
              {ABOUT.label}
            </h2>
            <div>
              <div className="heading">
                <p className="h2">{ABOUT.title}</p>
                <p className="subtle">{ABOUT.text}</p>
              </div>
              <ul className="steps people">
                {ABOUT.people.map(({ name, photo, text }) => (
                  <li key={name}>
                    <img className="avatar" src={photo} alt="" width={96} height={96} />
                    <strong className="h4">{name}</strong> <span className="subtle">{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Qui fait le travail: black again, the pledges are Altum's marquee
            block. */}
        <div className="dark-stretch">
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

        {/* 9. FAQ: a group at a time, picked by radios dressed as the form's
            pills, rows between rules, an open one turns black. No JavaScript:
            every answer is in the HTML. */}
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
            <div className="faq-groups">
              <div className="qf-options faq-tabs" role="radiogroup" aria-label={UI.faqTopics}>
                {FAQ.groups.map(({ title }, index) => (
                  <label className="qf-option" key={title}>
                    <input type="radio" name="faq-group" defaultChecked={index === 0} />
                    <span>{title}</span>
                  </label>
                ))}
              </div>
              {FAQ.groups.map(({ title, items }) => (
                <div className="faq-group" key={title}>
                  <h3 className="visually-hidden">{title}</h3>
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

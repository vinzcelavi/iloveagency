import { AgencyLogo } from "./agency-logo";
import { FOOTER, UI } from "./content";
import { MaybeLink } from "./maybe-link";

/** The footer of every page. */
export function SiteFooter() {
  return (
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
  );
}

import { AgencyLogo } from "./agency-logo";
import { ANCHORS, UI } from "./content";
import { MenuToggle } from "./menu-toggle";

/** The header floats over everything, on every page. The logo is drawn in two
 *  layers: the letters are blended, so they invert by themselves; the heart sits
 *  apart and keeps its violets. `home`: the logo goes back up instead of home. */
export function SiteHeader({ home = false }: { home?: boolean }) {
  return (
    <header className="header">
      <a className="header-logo" href={home ? `#${ANCHORS.top}` : "/"} aria-label={home ? UI.logoLabel : UI.logoHome}>
        <AgencyLogo className="logo logo-letters" letterColor="currentColor" capitals />
      </a>
      <div className="header-logo header-heart" aria-hidden="true">
        <AgencyLogo className="logo logo-heart" capitals />
      </div>
      <MenuToggle />
    </header>
  );
}

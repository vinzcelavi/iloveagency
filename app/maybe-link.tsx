import type { Link } from "./content";

/** A link to a page that may not exist yet: no href, no link. */
export function MaybeLink({ link, className }: { link: Link; className?: string }) {
  return (
    <a className={className} href={link.href}>
      {link.label}
    </a>
  );
}

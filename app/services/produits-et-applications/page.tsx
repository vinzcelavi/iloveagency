import type { Metadata } from "next";
import { Closing } from "../../closing";
import { APPS, SERVICES } from "../../content";
import { SiteFooter } from "../../site-footer";
import { SiteHeader } from "../../site-header";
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

        {/* 12. */}
        <Closing title={APPS.closing} cta={APPS.cta} />
      </main>

      <SiteFooter />
    </>
  );
}

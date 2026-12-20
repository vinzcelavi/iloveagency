"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { HeroFabric } from "./hero-fabric";
import { readHero } from "./logo-switcher";

/* Fetched the first time header 03 is picked, never before. */
const HeroRing = dynamic(() => import("./hero-ring").then((module) => module.HeroRing), { ssr: false });

/** Development only (page.tsx): behind the hero's texts, the fabric of headers
 *  01 and 02 or the ring of header 03. The menu writes its cookie, then fires
 *  `resize`; the cookie, not <html data-hero>, which the menu sets to 01 before
 *  reading it, so that the fabric never starts in header 03. */
export function HeroBackdrop() {
  const [hero, setHero] = useState<string>();
  useEffect(() => {
    const pick = () => setHero(readHero());
    pick();
    window.addEventListener("resize", pick);
    return () => window.removeEventListener("resize", pick);
  }, []);
  if (!hero) return null;
  return hero === "03" ? <HeroRing /> : <HeroFabric />;
}

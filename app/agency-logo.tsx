"use client";

import { useSyncExternalStore } from "react";
import { HEART, HEART_FOLD, LOGOS, REGISTERED, type LogoId } from "./logos";

/* The logo follows the art direction on <html data-da>, set before the first
   paint by layout.tsx and then by the settings menu (logo-switcher.tsx). */
const DEFAULT_LOGO: LogoId = "serif";

const readLogo = (): LogoId => (document.documentElement.dataset.da === "sans" ? "sans" : "serif");

function subscribe(onChange: () => void) {
  const watch = new MutationObserver(onChange);
  watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-da"] });
  return () => watch.disconnect();
}

export function useLogo(): LogoId {
  return useSyncExternalStore(subscribe, readLogo, () => DEFAULT_LOGO);
}

type LogoProps = {
  className?: string;
  /** Accessible name. Leave it out to hide the logo from assistive tech. */
  title?: string;
  /** White on a dark ground; the heart always keeps its two violets. */
  letterColor?: string;
  /** Box the capitals only, so that the logo is centred on them: the i's dot
   *  then rises above the box, the tails of g and y hang below it (needs
   *  `overflow: visible`). */
  capitals?: boolean;
};

/** One given logo. The paths' order matters: 2 and 3 are the heart. */
export function LogoMark({ id, className, title, letterColor = "#020108", capitals }: LogoProps & { id: LogoId }) {
  const { width, height, top, xHeight, letterI, word, heartX, registeredX } = LOGOS[id];
  return (
    <svg
      className={className}
      viewBox={capitals ? `0 0 ${width} 200` : `0 ${top} ${width} ${height - top}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path d={letterI} fill={letterColor} />
      <path d={HEART} transform={`translate(${heartX} 0)`} fill="#896EFF" />
      <path d={HEART_FOLD} transform={`translate(${heartX} 0)`} fill="#AC9AFE" />
      <path d={word} fill={letterColor} fillRule="evenodd" clipRule="evenodd" />
      {/* 60 units tall: down to the x-height. */}
      <path d={REGISTERED} transform={`translate(${registeredX} 0) scale(${xHeight / 60})`} fill={letterColor} />
    </svg>
  );
}

/** The site's logo: the one of the art direction picked in the settings menu. */
export function AgencyLogo(props: LogoProps) {
  return <LogoMark id={useLogo()} {...props} />;
}

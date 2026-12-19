"use client";

import { useSyncExternalStore } from "react";
import { HEART, HEART_FOLD, LOGOS, REGISTERED, type LogoId } from "./logos";

/** The logo the production site shows, and the first one in development. */
const DEFAULT_LOGO: LogoId = "lower-700";

/* The pick of the development menu (logo-switcher.tsx) lives in a cookie:
   localhost shares its cookies between ports, so the three sites follow it. */
const COOKIE = "iloveagency-logo";
const CHANGE = "iloveagency-logo-change";

function readLogo(): LogoId {
  if (process.env.NODE_ENV !== "development") return DEFAULT_LOGO;
  const id = document.cookie.match(new RegExp(`(?:^|; )${COOKIE}=([\\w-]+)`))?.[1];
  return id && id in LOGOS ? (id as LogoId) : DEFAULT_LOGO;
}

/** `focus`: coming back to a tab picks up what was chosen on another site. */
function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("focus", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("focus", onChange);
  };
}

export function useLogo(): LogoId {
  return useSyncExternalStore(subscribe, readLogo, () => DEFAULT_LOGO);
}

export function pickLogo(id: LogoId) {
  document.cookie = `${COOKIE}=${id}; path=/; max-age=31536000; samesite=lax`;
  window.dispatchEvent(new Event(CHANGE));
}

type LogoProps = {
  className?: string;
  /** Accessible name. Leave it out to hide the logo from assistive tech. */
  title?: string;
  /** White on a dark ground; the heart always keeps its two violets. */
  letterColor?: string;
  /** Box the capitals only, so that the logo is centred on them: the tails of
   *  g and y then hang below the box (needs `overflow: visible`). */
  capitals?: boolean;
};

/** One given logo. The paths' order matters: 2 and 3 are the heart. */
export function LogoMark({ id, className, title, letterColor = "#020108", capitals }: LogoProps & { id: LogoId }) {
  const { width, height, capTop, letterI, word, heartX, registeredX } = LOGOS[id];
  return (
    <svg
      className={className}
      viewBox={capitals ? `0 ${capTop} ${width} 200` : `0 0 ${width} ${height}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path d={letterI} fill={letterColor} />
      <path d={HEART} transform={`translate(${heartX} ${capTop})`} fill="#896EFF" />
      <path d={HEART_FOLD} transform={`translate(${heartX} ${capTop})`} fill="#AC9AFE" />
      <path d={word} fill={letterColor} fillRule="evenodd" clipRule="evenodd" />
      <path d={REGISTERED} transform={`translate(${registeredX} ${capTop})`} fill={letterColor} />
    </svg>
  );
}

/** The site's logo: the one picked in the development menu. */
export function AgencyLogo(props: LogoProps) {
  return <LogoMark id={useLogo()} {...props} />;
}

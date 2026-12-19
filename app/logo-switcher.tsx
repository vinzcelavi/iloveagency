"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark, pickLogo, useLogo } from "./agency-logo";
import { HEART, HEART_FOLD, LOGOS, type LogoId } from "./logos";
import "./logo-switcher.css";

/**
 * Development menu to compare the logos: the mirror of Next's own indicator,
 * bottom right, with its sizes, colours and behaviour (measured on Next
 * 16.3.1). Native radios, so the arrows walk through the logos. Delete this
 * file, its CSS and the unused entries of logos.ts once a logo is chosen.
 */

const GROUPS: { name: string; ids: LogoId[] }[] = [
  { name: "AGENCY", ids: ["caps-600", "caps-800"] },
  { name: "Agency", ids: ["lower-500", "lower-600", "lower-700", "lower-800"] },
];

export function LogoSwitcher() {
  const current = useLogo();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    root.current?.querySelector<HTMLInputElement>("input:checked")?.focus({ preventScroll: true });
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="logo-switch" ref={root}>
      {open && (
        <div className="logo-switch-menu" id="logo-switch-menu" role="radiogroup" aria-label="Logo">
          {GROUPS.map(({ name, ids }) => (
            <div className="logo-switch-group" key={name}>
              {ids.map((id) => (
                <label className="logo-switch-item" key={id}>
                  <input
                    type="radio"
                    name="logo-switch"
                    checked={id === current}
                    onChange={() => pickLogo(id)}
                    aria-label={`${name}, ${LOGOS[id].weight}`}
                  />
                  <LogoMark id={id} className="logo-switch-preview" letterColor="currentColor" capitals />
                  <span className="logo-switch-value">{LOGOS[id].weight}</span>
                </label>
              ))}
            </div>
          ))}
        </div>
      )}
      <button
        type="button"
        className="logo-switch-button"
        ref={button}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="logo-switch-menu"
        aria-label={open ? "Fermer le choix du logo" : "Choisir le logo"}
      >
        <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
          <path d={HEART} fill="#896EFF" />
          <path d={HEART_FOLD} fill="#AC9AFE" />
        </svg>
      </button>
    </div>
  );
}

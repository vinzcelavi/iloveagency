import type { ServiceId } from "./content";
import { ILLUSTRATIONS, type Drawing } from "./hero-illustrations";
import "./sheet-illustrations.css";

/**
 * The two drawings of a métier block, under "Avant" and "Avec nous": the
 * problem, then the hero's drawing of the métier, with the same framing and the
 * same objects in the same places. On a white panel in the block's colour, or
 * in white on its gradient (<html data-render="line">). They move while the
 * block is on screen (play-on-screen.tsx); what is drawn here is their last
 * picture, as in the hero.
 */

/** The hero's drawing of each métier: "Sites web" is A. */
const AFTER: Record<ServiceId, keyof typeof ILLUSTRATIONS> = {
  web: "compose",
  seo: "seo",
  growth: "growth",
  ia: "ia",
  outils: "outils",
  equipe: "equipe",
};

const BEFORE: Partial<Record<ServiceId, Drawing>> = {};

/** The subjects, in the drawings' 640 by 480: texts of 13 are 10px at 1440px.
 *  Anchored at the top, their foot fades out. */
const VIEW_BOX = "72 40 552 440";

export function SheetPicture({ id, side }: { id: ServiceId; side: "before" | "after" }) {
  const Drawing = side === "after" ? ILLUSTRATIONS[AFTER[id]] : BEFORE[id];
  return (
    <div className={`sheet-picture sheet-picture-${side}`} aria-hidden="true">
      <svg className={`ill ill-${side === "after" ? AFTER[id] : `before-${id}`}`} viewBox={VIEW_BOX} preserveAspectRatio="xMidYMin meet">
        {Drawing && <Drawing hatch={`hatch-${side}-${id}`} />}
      </svg>
    </div>
  );
}

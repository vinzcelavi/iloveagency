import type { ReactNode } from "react";
import { EXAMPLES, type ServiceId } from "./content";
import { Bar, Beat, Hatch, ILLUSTRATIONS, Move, Result, type Drawing, type Vars } from "./hero-illustrations";
import { HEART, HEART_FOLD } from "./logos";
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

/* ---------- "Avant": the same places, paler, and the problem in them ---------- */

/* Each on its clock, `--t`, as the hero's last five (hero-illustrations.css):
   a slow loop, one or two small events, and a still that tells the problem by
   itself. In `ill-mid` and `ill-soft`, dotted, without a strong flat. */

/** A pointer, its tip on 0 0. */
function Pointer() {
  return <path className="ill-pointer" d="M0 0V17.5L4.6 13.4L7.6 20.4L10.6 19.1L7.7 12.2H13.8Z" />;
}

/** Travels through `stops`, leaving each at its time in `at`: one more stop
 *  than times. Drawn at the last stop, each leg a Move. */
function Route({ stops, at, children }: { stops: [number, number][]; at: number[]; children: ReactNode }) {
  const [x, y] = stops[stops.length - 1];
  return at.reduce<ReactNode>(
    (inner, time, leg) => (
      <Move at={time} from={[stops[leg][0] - stops[leg + 1][0], stops[leg][1] - stops[leg + 1][1]]}>
        {inner}
      </Move>
    ),
    <g transform={`translate(${x} ${y})`}>{children}</g>,
  );
}

/* ---------- Sites web. The same page, flat: a visitor reads, and leaves ---------- */

const [VAGUE_LEAD, VAGUE_END] = (() => {
  const title = EXAMPLES.redesign.before.text;
  const cut = title.indexOf(" pour");
  return [title.slice(0, cut), title.slice(cut + 1)];
})();

/** The pointer's stops: in from the side, the title, a hesitation, the cards,
 *  the empty place of the request, a hesitation, then out. */
const VISIT: [number, number][] = [
  [616, 446],
  [268, 202],
  [298, 218],
  [204, 380],
  [434, 362],
  [452, 348],
  [664, 296],
];
const VISIT_AT = [1, 2.6, 3.7, 5.1, 6.4, 7.9];

function WebBefore({ hatch }: { hatch: string }) {
  return (
    <>
      <Hatch id={hatch} />
      <path className="ill-guide" d="M88 0V480M552 0V480M0 72H640M320 0V72M0 312H88M552 312H640" />
      <rect className="ill-sheet" x="88" y="72" width="464" height="480" rx="10" />
      <path className="ill-line" d="M88 106H552" />
      {[106, 120, 134].map((x) => (
        <circle className="ill-line" key={x} cx={x} cy="89" r="4" />
      ))}
      <rect className="ill-soft" x="250" y="82" width="140" height="14" rx="7" />

      {/* A logo without a face, three links, a title that says nothing. */}
      <rect className="ill-soft" x="116" y="122" width="18" height="18" rx="4" />
      {[420, 458, 496].map((x) => (
        <Bar key={x} x={x} y={128} width={28} />
      ))}
      <text className="ill-text" x="116" y="174" fontSize="14">
        {VAGUE_LEAD}
      </text>
      <text className="ill-text" x="116" y="193" fontSize="14">
        {VAGUE_END}
      </text>
      {[[214, 168], [227, 146], [240, 96]].map(([y, width]) => (
        <Bar key={y} x={116} y={y} width={width} />
      ))}
      <rect className="ill-paper" x="330" y="146" width="194" height="150" />
      <rect fill={`url(#${hatch})`} x="330" y="146" width="194" height="150" />
      <rect className="ill-line" x="330" y="146" width="194" height="150" />

      {/* The same block three times, and no button. */}
      {[116, 256, 396].map((x) => (
        <g key={x}>
          <rect className="ill-sheet" x={x} y="324" width="128" height="190" />
          <rect fill={`url(#${hatch})`} x={x + 12} y="336" width="104" height="40" />
          <Bar x={x + 12} y={392} width={70} />
          <Bar x={x + 12} y={408} width={104} />
          <Bar x={x + 12} y={421} width={84} />
        </g>
      ))}

      {/* Where a request would come in. */}
      <rect className="ill-paper" x="390" y="318" width="218" height="62" rx="12" />
      <rect className="ill-guide" x="390" y="318" width="218" height="62" rx="12" />

      <Beat at={0.2} until={8.5} from={[0, 0]}>
        <Route stops={VISIT} at={VISIT_AT}>
          <Pointer />
        </Route>
      </Beat>
    </>
  );
}

/* ---------- SEO / GEO. Others first, you last, and the answer quotes another ---------- */

/** The logo's heart, faint: only on your own line. */
function FaintHeart({ size }: { size: number }) {
  return (
    <g transform={`scale(${size / 200})`}>
      <path className="ill-soft" d={HEART} />
      <path className="ill-mid" d={HEART_FOLD} />
    </g>
  );
}

/** Written from left to right at `at`, gone at the drawing's `--until`. */
function Write({ at, children }: { at: number; children: ReactNode }) {
  return (
    <g className="write" style={{ "--at": at } as Vars}>
      {children}
    </g>
  );
}

/** The four results above yours, in the hero's places: their two bars. */
const AHEAD = [
  [130, 180],
  [120, 176],
  [148, 190],
  [104, 164],
];

function SeoBefore({ hatch }: { hatch: string }) {
  return (
    <>
      <Hatch id={hatch} />
      <path className="ill-guide" d="M88 0V72M520 0V72M0 72H640" />
      <rect className="ill-sheet" x="88" y="72" width="432" height="48" rx="24" />
      <text className="ill-text" x="112" y="101" fontSize="15">
        {EXAMPLES.search.query}
      </text>
      <circle className="ill-sheet" cx="496" cy="96" r="17" />
      <path className="ill-icon ill-icon-light" d="M500 100L504 104M501.5 95.5a6 6 0 1 1-12 0a6 6 0 0 1 12 0Z" />

      {AHEAD.map(([title, text], slot) => (
        <Result key={slot} y={136 + slot * 60} title={title} text={text} hatch={hatch} />
      ))}
      {/* Yours, at the foot, where the fade takes half of it. */}
      <rect className="ill-paper" x="88" y="376" width="432" height="50" rx="8" />
      <rect className="ill-guide" x="88" y="376" width="432" height="50" rx="8" />
      <g transform="translate(103 390)">
        <FaintHeart size={22} />
      </g>
      <Bar x={138} y={389} width={168} height={9} />
      <Bar x={138} y={407} width={214} />

      {/* The answer, in the same place, writes itself and quotes the first. */}
      <Beat at={2.6} from={[0, 0]}>
        <path className="ill-guide" d="M520 161H568V191" />
        <rect className="ill-mid" x="517" y="158" width="6" height="6" />
        <rect className="ill-mid" x="565" y="188" width="6" height="6" />
      </Beat>
      <path className="ill-sheet" d="M358 191H594a14 14 0 0 1 14 14V297a14 14 0 0 1-14 14H344V205a14 14 0 0 1 14-14Z" />
      <Beat at={0.5} until={1.5} from={[0, 0]}>
        {[367, 381, 395].map((x) => (
          <circle className="ill-mid" key={x} cx={x} cy="214" r="3.5" />
        ))}
      </Beat>
      <Write at={1.5}>
        <Bar x={362} y={210} width={214} tone="mid" />
      </Write>
      <Write at={2}>
        <Bar x={362} y={223} width={168} tone="mid" />
      </Write>
      <Write at={2.6}>
        <rect className="ill-soft" x="358" y="240" width="236" height="30" rx="15" />
        <circle className="ill-paper" cx="375" cy="255" r="8" />
        <Bar x={391} y={252} width={104} height={6} tone="mid" />
      </Write>
      <Write at={3.4}>
        <Bar x={362} y={284} width={190} tone="mid" />
      </Write>
    </>
  );
}

const BEFORE: Partial<Record<ServiceId, Drawing>> = {
  web: WebBefore,
  seo: SeoBefore,
};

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

import type { ReactNode } from "react";
import { EXAMPLES, type ServiceId } from "./content";
import { Bar, Beat, Bend, CHANNEL_ICONS, Hatch, ILLUSTRATIONS, Move, Plan, Result, type Drawing, type Vars } from "./hero-illustrations";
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

/* ---------- Growth. Word of mouth: now and then, a contact comes ---------- */

const rowY = (row: number) => 138 + row * 44;
/** The contact's face, and a person's, line icons centred on 0. */
const FACE = "M-3 -3a3 3 0 0 1 6 0a3 3 0 0 1-6 0ZM-6 7a6 5.5 0 0 1 12 0";
const PERSON = "M-7 -6a7 7 0 0 1 14 0a7 7 0 0 1-14 0ZM-13 17a13 11 0 0 1 26 0";
/** Three people where the channels are, the last nearest the list. */
const PEOPLE: [number, number][] = [
  [128, 128],
  [128, 304],
  [248, 216],
];

/** A speech bubble, its tail on 0 0, pointing down (1) or up (-1). */
function Bubble({ x, y, side }: { x: number; y: number; side: 1 | -1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1 ${side})`}>
      <path className="ill-sheet" d="M0 0L2 -8H-12a6 6 0 0 1-6-6V-26a6 6 0 0 1 6-6H24a6 6 0 0 1 6 6V-14a6 6 0 0 1-6 6H10Z" />
      {[-4, 6, 16].map((dot) => (
        <circle className="ill-mid" key={dot} cx={dot} cy="-20" r="2.5" />
      ))}
    </g>
  );
}

/** A contact in the list: its face, its two bars, how it came. */
function Contact({ row, bars }: { row: number; bars: [number, number] }) {
  const y = rowY(row);
  return (
    <>
      <circle className="ill-sheet" cx="382" cy={y} r="12" />
      <path className="ill-icon ill-icon-light" transform={`translate(382 ${y})`} d={FACE} />
      <Bar x={404} y={y - 10} width={bars[0]} height={7} tone="mid" />
      <Bar x={404} y={y + 4} width={bars[1]} />
      <path className="ill-icon ill-icon-light" transform={`translate(584 ${y}) scale(0.8)`} d={CHANNEL_ICONS[2]} />
    </>
  );
}

/** The dotted place of a contact that has not come. */
const place = (row: number) => {
  const y = rowY(row);
  return `M404 ${y - 11}h96v8h-96ZM404 ${y + 4}h124v6h-124ZM370 ${y}a12 12 0 0 1 24 0a12 12 0 0 1-24 0Z`;
};

function GrowthBefore({ hatch }: { hatch: string }) {
  const [, , [lastX, lastY]] = PEOPLE;
  return (
    <>
      <Hatch id={hatch} />
      <path className="ill-guide" d="M88 0V72M288 0V72M352 0V72M608 0V72M0 72H640" />

      {/* The list, nearly empty. */}
      <rect className="ill-sheet" x="352" y="72" width="256" height="480" rx="10" />
      {/* Its title on the surface, which carries a white text in either rendering. */}
      <text className="ill-text" x="370" y="97" fontSize="14">
        Contacts
      </text>
      <path className="ill-line" d={[-1, 0, 1, 2, 3, 4, 5].map((row) => `M352 ${rowY(row) + 22}H608`).join("")} />
      <rect fill={`url(#${hatch})`} x="352" y="380" width="256" height="172" />
      <Contact row={0} bars={[92, 124]} />
      <path className="ill-guide" d={[2, 3, 4, 5].map(place).join("")} />

      {/* Three people who talk, where the channels are. */}
      <path className="ill-guide" d={`M146 141L230 203M146 291L230 229M${lastX + 24} ${lastY}H316V${rowY(1)}H352`} />
      <Bubble x={176} y={150} side={1} />
      <Bubble x={176} y={282} side={-1} />
      {PEOPLE.map(([x, y]) => (
        <g key={`${x} ${y}`}>
          <circle className="ill-sheet" cx={x} cy={y} r="22" />
          <path className="ill-icon ill-icon-light" transform={`translate(${x} ${y}) scale(0.85)`} d={PERSON} />
        </g>
      ))}

      {/* Once in a while, one of them sends someone, who finds the list. */}
      <g style={{ "--until": 11 } as Vars}>
        <Plan at={6.6} d={place(1)} />
        <Beat at={7.1} from={[-16, 0]}>
          <Bar x={404} y={rowY(1) - 10} width={120} height={7} tone="mid" />
          <Bar x={404} y={rowY(1) + 4} width={88} />
          <path className="ill-icon ill-icon-light" transform={`translate(584 ${rowY(1)}) scale(0.8)`} d={CHANNEL_ICONS[2]} />
        </Beat>
        {/* Along the first link, past the last person, then the list's line. */}
        <Beat at={0.8} from={[0, 0]}>
          <Move at={3} from={[152 - 222, 146 - 198]}>
            <Move at={4.2} from={[222 - lastX - 36, 198 - lastY]}>
              <Bend at={5.6} across={[316 - lastX - 36, 382 - 316]} from={lastY - rowY(1)}>
                <circle className="ill-sheet" cx="382" cy={rowY(1)} r="12" />
                <path className="ill-icon ill-icon-light" transform={`translate(382 ${rowY(1)})`} d={FACE} />
              </Bend>
            </Move>
          </Move>
        </Beat>
      </g>
    </>
  );
}

const BEFORE: Partial<Record<ServiceId, Drawing>> = {
  web: WebBefore,
  seo: SeoBefore,
  growth: GrowthBefore,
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

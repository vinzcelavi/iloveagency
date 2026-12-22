import { Fragment, type CSSProperties, type ReactNode } from "react";
import { EXAMPLES } from "./content";
import { HEART, HEART_FOLD } from "./logos";
import "./hero-illustrations.css";

/**
 * Hero 03 (settings menu): a drawing above the title, one per métier, and
 * three candidates for "Sites web". All are in the page, the menu shows one
 * (<html data-illustration>). Flat, in the logo's violets only; the CSS moves
 * them, and what is drawn here is the still of reduced motion. Once a "Sites
 * web" is picked, delete the two others here and in hero-illustrations.css.
 * The métier blocks show them again under "Avec nous" (sheet-illustrations.tsx),
 * which is why each takes the id of its hatching: a pattern is looked up by id,
 * and a hidden SVG lends nothing to the others.
 */

export type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** A drawing, given the id of its hatching. */
export type Drawing = (props: { hatch: string }) => ReactNode;

/** The logo's heart, `size` px wide. */
export function Heart({ size }: { size: number }) {
  return (
    <g transform={`scale(${size / 200})`}>
      <path className="ill-light" d={HEART} />
      <path className="ill-strong" d={HEART_FOLD} />
    </g>
  );
}

/** Patterns are looked up by id: each drawing has its own, since a hidden SVG
 *  lends nothing to the others. */
export function Hatch({ id }: { id: string }) {
  return (
    <pattern id={id} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path className="ill-hatch" d="M0 0V7" />
    </pattern>
  );
}

/** A square handle centred on a corner. */
export function Handle({ x, y }: { x: number; y: number }) {
  return <rect className="ill-strong" x={x - 3} y={y - 3} width="6" height="6" />;
}

/* ---------- A. The page put together on its plan ---------- */

/** One piece of the page: it comes `from` a little further, in its turn. */
function Piece({ turn, from = "0, 12px", children }: { turn: number; from?: string; children: ReactNode }) {
  return (
    <g className="compose-piece" style={{ "--turn": turn, "--from": from } as Vars}>
      {children}
    </g>
  );
}

const CARDS_A = [116, 256, 396];

function Compose({ hatch }: { hatch: string }) {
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

      {/* The plan: it shows while the pieces are away. */}
      <path
        className="ill-guide compose-plan"
        d={`M116 164H296V252H116ZM116 264H214V296H116ZM330 146H524V296H330Z${CARDS_A.map((x) => `M${x} 324h128v190h-128Z`).join("")}`}
      />

      <Piece turn={0}>
        <g transform="translate(116 122)">
          <Heart size={18} />
        </g>
        {[420, 458, 496].map((x) => (
          <rect className="ill-mid" key={x} x={x} y="128" width="28" height="5" rx="2.5" />
        ))}
      </Piece>
      <Piece turn={1} from="64px, 0">
        <rect className="ill-paper" x="330" y="146" width="194" height="150" />
        <rect fill={`url(#${hatch})`} x="330" y="146" width="194" height="150" />
        <rect className="ill-edge" x="330" y="146" width="194" height="150" />
        <circle className="ill-paper" cx="427" cy="221" r="46" />
        <g transform="translate(400 194)">
          <Heart size={54} />
        </g>
        {[330, 524].map((x) => [146, 296].map((y) => <Handle key={`${x} ${y}`} x={x} y={y} />))}
      </Piece>
      <Piece turn={3}>
        <rect className="ill-light" x="116" y="164" width="180" height="16" rx="3" />
        <rect className="ill-light" x="116" y="188" width="132" height="16" rx="3" />
      </Piece>
      <Piece turn={4}>
        <rect className="ill-mid" x="116" y="220" width="168" height="5" rx="2.5" />
        <rect className="ill-mid" x="116" y="233" width="146" height="5" rx="2.5" />
        <rect className="ill-mid" x="116" y="246" width="96" height="5" rx="2.5" />
      </Piece>
      {CARDS_A.map((x, index) => (
        <Piece key={x} turn={5 + index}>
          <rect className="ill-sheet" x={x} y="324" width="128" height="190" />
          <rect fill={`url(#${hatch})`} x={x + 12} y="336" width="104" height="40" />
          <rect className="ill-mid" x={x + 12} y="390" width="70" height="7" rx="3.5" />
          <rect className="ill-soft" x={x + 12} y="408" width="104" height="5" rx="2.5" />
          <rect className="ill-soft" x={x + 12} y="421" width="84" height="5" rx="2.5" />
        </Piece>
      ))}
      <Piece turn={9}>
        <rect className="ill-strong" x="116" y="264" width="98" height="32" rx="16" />
        <text className="ill-text ill-on-strong" x="165" y="284.5" textAnchor="middle" fontSize="13">
          Contact
        </text>
      </Piece>
      {/* What the page is for: a request comes in. */}
      <g className="compose-request">
        <rect className="ill-sheet ill-front" x="390" y="318" width="218" height="62" rx="12" />
        <g transform="translate(410 338)">
          <Heart size={22} />
        </g>
        <text className="ill-text" x="448" y="354.5" fontSize="16">
          Nouvelle demande
        </text>
      </g>
    </>
  );
}

/* ---------- B. The same page on three screens ---------- */

/** x, y, width, height on the computer, the tablet and the phone. */
type Box = [number, number, number, number];
type Boxes = [Box, Box, Box];

const SCREENS: Boxes = [
  [60, 84, 520, 460],
  [150, 84, 340, 460],
  [240, 84, 160, 460],
];

const PHOTO: Boxes = [
  [330, 156, 226, 128],
  [366, 150, 102, 112],
  [256, 258, 128, 84],
];

const CARDS_B: Boxes[] = [
  [[84, 308, 146, 200], [172, 286, 140, 88], [256, 356, 128, 72]],
  [[247, 308, 146, 200], [328, 286, 140, 88], [256, 440, 128, 72]],
  [[410, 308, 146, 200], [172, 390, 296, 120], [256, 524, 128, 72]],
];

const BARS_B: { tone: string; boxes: Boxes }[] = [
  /* The three links, which become the menu's three lines. */
  { tone: "ill-mid", boxes: [[454, 101, 26, 5], [386, 101, 22, 5], [366, 97, 18, 2.5]] },
  { tone: "ill-mid", boxes: [[492, 101, 26, 5], [416, 101, 22, 5], [366, 102.5, 18, 2.5]] },
  { tone: "ill-mid", boxes: [[530, 101, 26, 5], [446, 101, 22, 5], [366, 108, 18, 2.5]] },
  { tone: "ill-light", boxes: [[84, 156, 210, 16], [172, 150, 172, 14], [256, 146, 128, 12]] },
  { tone: "ill-light", boxes: [[84, 180, 156, 16], [172, 171, 126, 14], [256, 165, 92, 12]] },
  { tone: "ill-mid", boxes: [[84, 213, 190, 5], [172, 201, 150, 5], [256, 189, 120, 4]] },
  { tone: "ill-mid", boxes: [[84, 226, 150, 5], [172, 213, 120, 5], [256, 199, 100, 4]] },
  { tone: "ill-strong", boxes: [[84, 252, 104, 32], [172, 234, 96, 28], [256, 216, 128, 28]] },
  /* Its label. */
  { tone: "ill-paper", boxes: [[114, 265.5, 44, 5], [198, 245.5, 44, 5], [298, 227.5, 44, 5]] },
];

/** A box that goes from one screen to the next; drawn on the phone. */
function Reflow({ boxes, ...rest }: { boxes: Boxes; className?: string; fill?: string; rx?: number }) {
  const [x, y, width, height] = boxes[2];
  const style: Vars = {};
  boxes.forEach((box, screen) =>
    box.forEach((value, side) => {
      style[`--${"xywh"[side]}${screen + 1}`] = `${value}px`;
    }),
  );
  return <rect {...rest} data-reflow="" style={style} x={x} y={y} width={width} height={height} />;
}

const around = (boxes: Boxes, place: (box: Box) => Box) => boxes.map(place) as Boxes;

function Responsive({ hatch }: { hatch: string }) {
  return (
    <>
      <Hatch id={hatch} />
      {/* The three widths, always there, and the ruler that names them. */}
      <path className="ill-guide" d="M60 84V0M580 84V0M0 84H60M580 84H640" />
      <rect className="ill-paper" x="60" y="84" width="520" height="460" rx="12" />
      <rect fill={`url(#${hatch})`} x="60" y="84" width="520" height="460" rx="12" />
      {SCREENS.map(([x, y, width, height]) => (
        <rect className="ill-guide ill-guide-strong" key={x} x={x} y={y} width={width} height={height} rx="12" />
      ))}
      <path className="ill-line" d="M60 56H580M60 50V62M580 50V62M150 50V62M490 50V62M240 50V62M400 50V62" />
      {["1440", "768", "390"].map((label, index) => {
        const [x, , width] = SCREENS[index];
        return (
          <text className={`ill-text reflow-label reflow-label-${index + 1}`} key={label} x={x + width} y="38" textAnchor="middle" fontSize="15">
            {label}
          </text>
        );
      })}
      <Reflow className="ill-strong" boxes={around(SCREENS, ([x, , width]) => [x, 55, width, 2])} />

      <Reflow className="ill-sheet ill-front" boxes={SCREENS} rx={12} />
      <Reflow className="ill-mid" boxes={around(SCREENS, ([x, , width]) => [x, 122, width, 1])} />
      <g className="reflow-heart">
        <Heart size={18} />
      </g>
      <Reflow className="ill-paper" boxes={PHOTO} />
      <Reflow fill={`url(#${hatch})`} boxes={PHOTO} />
      <Reflow className="ill-edge" boxes={PHOTO} />
      {CARDS_B.map((boxes, index) => (
        <g key={index}>
          <Reflow className="ill-sheet" boxes={boxes} rx={6} />
          <Reflow className="ill-mid" boxes={around(boxes, ([x, y, width]) => [x + 14, y + 14, width * 0.45, 6])} rx={3} />
          <Reflow className="ill-soft" boxes={around(boxes, ([x, y, width]) => [x + 14, y + 30, width - 28, 5])} rx={2.5} />
          {/* A picture, for which only the tall cards have room. */}
          <Reflow fill={`url(#${hatch})`} boxes={around(boxes, ([x, y, width, height]) => [x + 14, y + 50, width - 28, Math.max(height - 88, 0)])} />
        </g>
      ))}
      {BARS_B.map(({ tone, boxes }, index) => (
        <Reflow className={tone} key={index} boxes={boxes} rx={tone === "ill-strong" ? 16 : 2.5} />
      ))}
      {/* The hands on the edges. */}
      <Reflow className="ill-strong" boxes={around(SCREENS, ([x]) => [x - 2, 250, 4, 40])} rx={2} />
      <Reflow className="ill-strong" boxes={around(SCREENS, ([x, , width]) => [x + width - 2, 250, 4, 40])} rx={2} />
    </>
  );
}

/* ---------- C. The pages of the site, one after the other ---------- */

const PAGES = ["Accueil", "Services", "Tarifs", "Réalisations", "À propos", "Carnet", "Contact"];
/** From one page to the next, a page's width, the low pages' top and how much
 *  higher the front one stands: hero-illustrations.css has STEP and RISE too. */
const STEP = 62;
const PAGE = 204;
const LOW = 238;
const RISE = 150;

/** The wave the corners follow, one crest every seven pages: over two pages it
 *  climbs to the front one's left corner, then falls from its right corner. The
 *  control points make a sine of it, as the CSS does. */
const SLOPE = 2 * STEP;
const NEAR = 0.3642 * SLOPE;
const WAVE = [-2, -1, 0, 1]
  .map((turn) => {
    const x = 32 + turn * PAGES.length * STEP;
    return `M${x - SLOPE} ${LOW}c${NEAR} 0 ${SLOPE - NEAR} ${-RISE} ${SLOPE} ${-RISE}h${PAGE}c${NEAR} 0 ${SLOPE - NEAR} ${RISE} ${SLOPE} ${RISE}`;
  })
  .join("");

function Pages({ hatch }: { hatch: string }) {
  return (
    <g className="pages">
      <Hatch id={hatch} />
      <path className="ill-guide" d="M0 88H640M0 238H640" />
      <g className="pages-wave">
        <path className="ill-guide ill-guide-strong" d={WAVE} />
      </g>
      {PAGES.map((page, index) => (
        <g className="page" key={page} style={{ "--i": index } as Vars}>
          <g transform={`translate(${32 + index * STEP} ${LOW})`}>
            <rect className="ill-sheet" width={PAGE} height="420" rx="10" />
            {[16, 29, 42].map((x) => (
              <circle className="ill-line" key={x} cx={x} cy="18" r="4" />
            ))}
            <path className="ill-line" d={`M0 36H${PAGE}`} />
            <rect className="ill-light" x="14" y="51" width="36" height="10" rx="3" />
            <rect className="ill-soft" x="14" y="92" width="36" height="5" rx="2.5" />
            <rect className="ill-soft" x="14" y="105" width="26" height="5" rx="2.5" />
            <rect fill={`url(#${hatch})`} x="14" y="126" width={PAGE - 28} height="110" />
            <rect className="ill-edge" x="14" y="126" width={PAGE - 28} height="110" />
            <rect className="ill-soft" x="14" y="254" width="36" height="5" rx="2.5" />
            <rect className="ill-soft" x="14" y="267" width="26" height="5" rx="2.5" />
            <g className="page-front">
              <rect className="ill-edge ill-edge-strong" width={PAGE} height="420" rx="10" />
              <text className="ill-text" x="58" y="23.5" fontSize="16">
                {page}
              </text>
              <rect className="ill-light" x="40" y="51" width="92" height="10" rx="3" />
              <g transform={`translate(${PAGE - 30} 10)`}>
                <Heart size={16} />
              </g>
              <Handle x={0} y={0} />
              <Handle x={PAGE} y={0} />
            </g>
          </g>
        </g>
      ))}
    </g>
  );
}

/* ---------- The other métiers: each drawing is told by its clock ---------- */

/* `--t`, in seconds, runs on the drawing (hero-illustrations.css); each part
   knows when it comes, and what is written here is where it ends up. */

type Told = { at: number; children: ReactNode };

/** Comes at `at` from `from` a little further, and goes at `until`: by default
 *  the drawing's own `--until`. */
export function Beat({ at, until, from = [0, 12], children }: Told & { until?: number; from?: [number, number] }) {
  return (
    <g className="beat" style={{ "--at": at, "--until": until, "--dx": from[0], "--dy": from[1] } as Vars}>
      {children}
    </g>
  );
}

/** Stands `from` away until `at`, then travels home. */
export function Move({ at, from, children }: Told & { from: [number, number] }) {
  return (
    <g className="move" style={{ "--at": at, "--dx": from[0], "--dy": from[1] } as Vars}>
      {children}
    </g>
  );
}

/** Travels home along a bent line: across, up or down, across again. It starts
 *  `from` lower than home (higher when negative). */
export function Bend({ at, across, from, children }: Told & { across: [number, number]; from: number }) {
  const style: Vars = { "--at": at, "--first": across[0], "--last": across[1], "--fall": Math.abs(from), "--side": Math.sign(from) };
  return (
    <g className="bend" style={style}>
      {children}
    </g>
  );
}

/** The dotted plan of what comes at `at`. */
export function Plan({ at, d }: { at: number; d: string }) {
  return <path className="ill-guide plan" style={{ "--at": at } as Vars} d={d} />;
}

/** A line of text, as a bar. */
export function Bar({ x, y, width, height = 5, tone = "soft" }: { x: number; y: number; width: number; height?: number; tone?: string }) {
  return <rect className={`ill-${tone}`} x={x} y={y} width={width} height={height} rx={height / 2} />;
}

/* ---------- SEO / GEO. The page climbs, then the answer quotes it ---------- */

const RESULT = 60;
/** The answer's card, over the results, its sources at its foot. */
export const ANSWER = "M358 191H594a14 14 0 0 1 14 14V337a14 14 0 0 1-14 14H344V205a14 14 0 0 1 14-14Z";
/** The three it overtakes, from the top: its first bar, its second. */
const RESULTS = [
  [120, 176],
  [148, 190],
  [104, 164],
];

export function Result({ y, title, text, hatch }: { y: number; title: number; text: number; hatch: string }) {
  return (
    <>
      <rect className="ill-sheet" x="88" y={y} width="432" height="50" rx="8" />
      <circle className="ill-soft" cx="114" cy={y + 25} r="11" />
      <Bar x={138} y={y + 14} width={title} height={7} tone="mid" />
      <Bar x={138} y={y + 31} width={text} />
      <rect fill={`url(#${hatch})`} x="452" y={y + 9} width="56" height="32" />
    </>
  );
}

function Seo({ hatch }: { hatch: string }) {
  return (
    <>
      <Hatch id={hatch} />
      <path className="ill-guide" d="M88 0V72M520 0V72M0 72H640" />
      <rect className="ill-sheet ill-front" x="88" y="72" width="432" height="48" rx="24" />
      <text className="ill-text write" style={{ "--at": 0.1 } as Vars} x="112" y="101" fontSize="15">
        {EXAMPLES.search.query}
      </text>
      <circle className="ill-strong" cx="496" cy="96" r="17" />
      <path className="ill-icon ill-icon-on-strong" d="M500 100L504 104M501.5 95.5a6 6 0 1 1-12 0a6 6 0 0 1 12 0Z" />

      <Plan at={1} d={[0, 1, 2, 3, 4, 5, 6].map((slot) => `M88 ${136 + slot * RESULT}h432v50h-432Z`).join("")} />
      {/* The list goes on below, into the fade. */}
      {[
        [130, 180],
        [112, 170],
        [140, 150],
      ].map(([title, text], index) => (
        <Beat key={title} at={1.4 + index * 0.1}>
          <Result y={136 + (4 + index) * RESULT} title={title} text={text} hatch={hatch} />
        </Beat>
      ))}
      {RESULTS.map(([title, text], index) => (
        <Beat key={title} at={1 + index * 0.1}>
          {/* Down one line, the last one first. */}
          <Move at={4.9 - index * 1.1} from={[0, -RESULT]}>
            <Result y={136 + (index + 1) * RESULT} title={title} text={text} hatch={hatch} />
          </Move>
        </Beat>
      ))}
      <Beat at={1.3}>
        {/* Three lines, one at a time. */}
        <Move at={2.7} from={[0, RESULT]}>
          <Move at={3.8} from={[0, RESULT]}>
            <Move at={4.9} from={[0, RESULT]}>
              <rect className="ill-sheet ill-front" x="88" y="136" width="432" height="50" rx="8" />
              <g transform="translate(103 150)">
                <Heart size={22} />
              </g>
              <Bar x={138} y={149} width={168} height={9} tone="light" />
              <Bar x={138} y={167} width={214} tone="mid" />
              <rect fill={`url(#${hatch})`} x="452" y="145" width="56" height="32" />
              <rect className="ill-edge" x="452" y="145" width="56" height="32" />
            </Move>
          </Move>
        </Move>
      </Beat>

      {/* The answer, over the lines below, quotes the page and gives it as its source. */}
      <Beat at={6.2} until={11.5} from={[0, -16]}>
        <path className="ill-guide ill-guide-strong" d="M520 161H568V191" />
        <path className="ill-sheet ill-front" d={ANSWER} />
        <Handle x={520} y={161} />
        <Handle x={568} y={191} />
        <Beat at={6.4} until={6.9} from={[0, 0]}>
          {[367, 381, 395].map((x) => (
            <circle className="ill-light" key={x} cx={x} cy="214" r="3.5" />
          ))}
        </Beat>
        <Beat at={7.1}>
          <Bar x={362} y={210} width={214} tone="mid" />
          <Bar x={362} y={223} width={168} tone="mid" />
        </Beat>
        <Beat at={7.5}>
          <rect className="ill-strong" x="358" y="240" width="236" height="30" rx="15" />
          <text className="ill-text ill-on-strong" x="476" y="259.5" textAnchor="middle" fontSize="13">
            {EXAMPLES.search.answer}
          </text>
        </Beat>
        <Beat at={7.8}>
          <Bar x={362} y={284} width={190} tone="mid" />
        </Beat>
        <Beat at={8.2} from={[0, 8]}>
          <path className="ill-line" d="M358 301H594" />
          <rect className="ill-sheet ill-front" x="358" y="312" width="124" height="26" rx="13" />
          <g transform="translate(368 319)">
            <Heart size={12} />
          </g>
          <Bar x={386} y={322.5} width={82} tone="mid" />
          <rect className="ill-sheet" x="490" y="312" width="104" height="26" rx="13" />
          <circle className="ill-soft" cx="504" cy="325" r="6" />
          <Bar x={516} y={322.5} width={64} />
        </Beat>
      </Beat>
    </>
  );
}

/* ---------- Growth. Each channel sends contacts to the list ---------- */

/** Line icons, 20 wide, centred on 0: a magnet, an envelope, a message. */
export const CHANNEL_ICONS = [
  "M-8 -8V0a8 8 0 0 0 16 0V-8H3V0a3 3 0 0 1-6 0V-8ZM-8 -4H-3M3 -4H8",
  "M-10 -7H10V7H-10ZM-10 -6L0 2L10 -6",
  "M-9 -8H9a1 1 0 0 1 1 1V4a1 1 0 0 1-1 1H-2L-7 9V5H-9a1 1 0 0 1-1-1V-7a1 1 0 0 1 1-1ZM-5 -3.5H5M-5 0.5H1",
];
const channelY = (channel: number) => 112 + channel * 104;
const contactY = (contact: number) => 138 + contact * 44;
/** The bus between the two, and where a contact ends up. */
const BUS = 320;
const FACE = 382;

/** Each contact's two bars; the channels take turns. */
const CONTACTS = [
  [92, 124],
  [120, 88],
  [76, 132],
  [108, 104],
  [88, 128],
  [116, 92],
];

function Growth({ hatch }: { hatch: string }) {
  return (
    <>
      <Hatch id={hatch} />
      <path className="ill-guide" d="M88 0V72M288 0V72M352 0V72M608 0V72M0 72H640" />
      <path
        className="ill-guide ill-guide-strong"
        d={`M${BUS} ${channelY(0)}V${contactY(5)}${[0, 1, 2].map((channel) => `M288 ${channelY(channel)}H${BUS}`).join("")}${CONTACTS.map((_, index) => `M${BUS} ${contactY(index)}H352`).join("")}`}
      />

      <rect className="ill-sheet ill-front" x="352" y="72" width="256" height="480" rx="10" />
      <path className="ill-strong" d="M352 82a10 10 0 0 1 10-10H598a10 10 0 0 1 10 10V112H352Z" />
      <text className="ill-text ill-on-strong" x="370" y="97" fontSize="14">
        Contacts
      </text>
      <path className="ill-line" d={CONTACTS.map((_, index) => `M352 ${contactY(index) + 22}H608`).join("")} />
      <rect fill={`url(#${hatch})`} x="352" y="380" width="256" height="172" />
      {CONTACTS.map((bars, index) => {
        const y = contactY(index);
        const at = 0.7 + index * 1.05;
        const until = 10.9 - index * 0.06;
        const fall = channelY(index % 3) - y;
        return (
          <g key={index} style={{ "--until": until } as Vars}>
            <Plan at={at - 0.2} d={`M404 ${y - 11}h${bars[0]}v8h${-bars[0]}ZM404 ${y + 4}h${bars[1]}v6h${-bars[1]}ZM${FACE - 12} ${y}a12 12 0 0 1 24 0a12 12 0 0 1-24 0Z`} />
            <Beat at={at + 0.9} from={[-16, 0]}>
              <Bar x={404} y={y - 10} width={bars[0]} height={7} tone="light" />
              <Bar x={404} y={y + 4} width={bars[1]} />
              <path className="ill-icon ill-icon-light" transform={`translate(584 ${y}) scale(0.8)`} d={CHANNEL_ICONS[index % 3]} />
            </Beat>
            {/* It comes out of its channel, and follows the dots to its line. */}
            <Beat at={at - 0.3} from={[0, 0]}>
              <Bend at={at} across={[50, 62]} from={fall}>
                <circle className="ill-sheet ill-front" cx={FACE} cy={y} r="12" />
                <path className="ill-icon" d={`M${FACE - 3} ${y - 3}a3 3 0 0 1 6 0a3 3 0 0 1-6 0ZM${FACE - 6} ${y + 7}a6 5.5 0 0 1 12 0`} />
              </Bend>
            </Beat>
          </g>
        );
      })}
      {/* The list is full. */}
      <Beat at={7.2} until={10.4}>
        <path className="ill-icon ill-icon-on-strong" d="M578 92L583 97L592 87" />
      </Beat>

      {EXAMPLES.growth.map((channel, index) => {
        const y = channelY(index);
        return (
          <g key={channel}>
            <rect className="ill-sheet" x="88" y={y - 40} width="200" height="80" rx="10" />
            {[0, 3.15].map((turn) => (
              <Beat key={turn} at={0.4 + index * 1.05 + turn} until={1.5 + index * 1.05 + turn} from={[0, 0]}>
                <rect className="ill-edge ill-edge-strong" x="88" y={y - 40} width="200" height="80" rx="10" />
              </Beat>
            ))}
            <rect fill={`url(#${hatch})`} x="100" y={y - 20} width="40" height="40" />
            <rect className="ill-edge" x="100" y={y - 20} width="40" height="40" />
            <circle className="ill-paper" cx="120" cy={y} r="15" />
            <path className="ill-icon" transform={`translate(120 ${y})`} d={CHANNEL_ICONS[index]} />
            <text className="ill-text" x="152" y={y - 4} fontSize="13">
              {channel}
            </text>
            <Bar x={152} y={y + 9} width={[96, 112, 84][index]} />
            <Handle x={288} y={y} />
          </g>
        );
      })}
    </>
  );
}

/* ---------- IA et automatisation. A request goes down the chain ---------- */

/** Line icons, 20 wide, centred on 0: a tray, a card, a clock. */
const STEP_ICONS = [
  "M-10 1V8H10V1L6 -8H-6ZM-10 1H-4L-2 4H2L4 1H10",
  "M-10 -8H10V8H-10ZM-6.5 4a3.5 3.5 0 0 1 7 0M-5 -2.5a2 2 0 0 1 4 0a2 2 0 0 1-4 0ZM4 -2H7M4 2H7",
  "M-9 0a9 9 0 0 1 18 0a9 9 0 0 1-18 0ZM0 -5V0L3.5 2",
];
/** When the request gets into each step, and how long it stays. */
const STEP_AT = [1, 3.3, 5.6];
const STAY = 1.2;
const OUT_AT = STEP_AT.map((at) => at + STAY);

function Ia({ hatch }: { hatch: string }) {
  return (
    <>
      <Hatch id={hatch} />
      <path className="ill-guide" d="M88 0V72M336 0V72M384 0V72M560 0V72M0 72H640M0 176H200M448 176H640" />
      <path className="ill-guide ill-guide-strong" d="M144 0V72M144 148V214H200M256 252V318H312M560 318H640M336 110H384M216 252V280M464 356V384" />

      {/* What each step leaves behind: the message, the client's file, the date. */}
      <Plan at={OUT_AT[0] - 0.3} d="M394 72H550a10 10 0 0 1 10 10V138a10 10 0 0 1-10 10H394a10 10 0 0 1-10-10V82a10 10 0 0 1 10-10Z" />
      <Beat at={OUT_AT[0]} from={[-24, 0]}>
        <rect className="ill-sheet" x="384" y="72" width="176" height="76" rx="10" />
        <Bar x={400} y={90} width={92} height={7} tone="mid" />
        <Bar x={400} y={108} width={144} />
        <Bar x={400} y={122} width={112} />
      </Beat>
      <Plan at={OUT_AT[1] - 0.3} d="M88 480V290a10 10 0 0 1 10-10H222a10 10 0 0 1 10 10V480" />
      <Beat at={OUT_AT[1]} from={[0, -24]}>
        <rect className="ill-sheet" x="88" y="280" width="144" height="260" rx="10" />
        <rect fill={`url(#${hatch})`} x="102" y="294" width="44" height="44" />
        <rect className="ill-edge" x="102" y="294" width="44" height="44" />
        <circle className="ill-paper" cx="124" cy="316" r="16" />
        <path className="ill-icon" d="M120 312a4 4 0 0 1 8 0a4 4 0 0 1-8 0ZM116 325a8 7 0 0 1 16 0" />
        <Bar x={158} y={305} width={58} height={7} tone="light" />
        <Bar x={158} y={321} width={42} tone="mid" />
        {[354, 370, 386, 402, 418].map((y, index) => (
          <Bar key={y} x={102} y={y} width={[116, 88, 104, 72, 96][index]} />
        ))}
      </Beat>
      <Plan at={OUT_AT[2] - 0.3} d="M312 480V394a10 10 0 0 1 10-10H550a10 10 0 0 1 10 10V480" />
      <Beat at={OUT_AT[2]} from={[0, -24]}>
        <rect className="ill-sheet" x="312" y="384" width="248" height="160" rx="10" />
        <path className="ill-line" d="M312 408H560M312 440H560M312 472H560M361.5 408V544M411 408V544M461 408V544M510.5 408V544" />
        <rect className="ill-light" x="411" y="408" width="50" height="32" />
      </Beat>

      {/* It goes under each step, and comes out once the step is done. */}
      <Beat at={0} until={10.7} from={[0, 0]}>
        <Move at={0.4} from={[0, -94]}>
          <Bend at={OUT_AT[0]} across={[0, 112]} from={-104}>
            <Bend at={OUT_AT[1]} across={[0, 112]} from={-104}>
              <Move at={OUT_AT[2]} from={[-224, 0]}>
                <rect className="ill-strong" x="576" y="302" width="32" height="32" rx="8" />
                <path className="ill-icon ill-icon-on-strong" d="M584 312H600V325H584ZM584 312.5L592 319L600 312.5" />
              </Move>
            </Bend>
          </Bend>
        </Move>
      </Beat>

      {EXAMPLES.automation.steps.map((step, index) => {
        const x = 88 + index * 112;
        const y = 72 + index * 104;
        const at = STEP_AT[index];
        return (
          <g key={step} style={{ "--until": 11.2 - index * 0.1 } as Vars}>
            <rect className="ill-sheet" x={x} y={y} width="248" height="76" rx="10" />
            <Beat at={at} from={[0, 0]}>
              <rect className="ill-edge ill-edge-strong" x={x} y={y} width="248" height="76" rx="10" />
            </Beat>
            <rect fill={`url(#${hatch})`} x={x + 14} y={y + 16} width="44" height="44" />
            <rect className="ill-edge" x={x + 14} y={y + 16} width="44" height="44" />
            <circle className="ill-paper" cx={x + 36} cy={y + 38} r="16" />
            <path className="ill-icon" transform={`translate(${x + 36} ${y + 38})`} d={STEP_ICONS[index]} />
            <text className="ill-text" x={x + 70} y={y + 35} fontSize="14">
              {step}
            </text>
            <Bar x={x + 70} y={y + 47} width={118} height={6} />
            <g className="write" style={{ "--at": at + 0.2 } as Vars}>
              <Bar x={x + 70} y={y + 47} width={118} height={6} tone="light" />
            </g>
            <Plan at={at + STAY - 0.4} d={`M${x + 213} ${y + 38}a11 11 0 0 1 22 0a11 11 0 0 1-22 0Z`} />
            <Beat at={at + STAY} from={[0, 6]}>
              <circle className="ill-strong" cx={x + 224} cy={y + 38} r="11.5" />
              <path className="ill-icon ill-icon-on-strong" d={`M${x + 219} ${y + 38.5}l3.5 3.5l6.5 -7`} />
            </Beat>
          </g>
        );
      })}
      {[[144, 72], [144, 148], [200, 214], [256, 252], [312, 318], [560, 318], [336, 110], [216, 252], [464, 356]].map(([x, y]) => (
        <Handle key={`${x} ${y}`} x={x} y={y} />
      ))}
    </>
  );
}

/* ---------- Produits et applications. The files become the app ---------- */

/** A file is 68 by 84. Where it lies and leans, when it leaves, and the block
 *  it becomes in the app: x, y, width, height. */
const FILES: { from: [number, number]; lean: number; at: number; block: Box }[] = [
  { from: [458, 152], lean: -7, at: 1.6, block: [194, 124, 250, 46] },
  { from: [540, 104], lean: 8, at: 2.2, block: [194, 182, 119, 76] },
  { from: [444, 32], lean: -4, at: 2.8, block: [325, 182, 119, 76] },
  { from: [522, 252], lean: -6, at: 3.4, block: [194, 270, 250, 64] },
];

/** The project's four stages: they light up on both screens at once. */
function Progress({ x, y, width }: { x: number; y: number; width: number }) {
  const stage = (width - 3 * 5) / 4;
  return [0, 1, 2, 3].map((index) => (
    <g key={index}>
      <Bar x={x + index * (stage + 5)} y={y} width={stage} height={8} />
      <g className="write" style={{ "--at": 5.7 + index * 0.8 } as Vars}>
        <Bar x={x + index * (stage + 5)} y={y} width={stage} height={8} tone="strong" />
      </g>
    </g>
  ));
}

/** Done, once the four stages are. */
function Done({ x, y }: { x: number; y: number }) {
  return (
    <Beat at={8.8} from={[0, 4]}>
      <path className="ill-icon" d={`M${x - 5} ${y}l3.5 3.5l6.5 -7`} />
    </Beat>
  );
}

function Outils({ hatch }: { hatch: string }) {
  /** What each block shows once in place, from its corner. */
  const blocks = [
    <Fragment key="progress">
      <Progress x={12} y={27} width={226} />
      <Done x={233} y={14} />
    </Fragment>,
    <Fragment key="picture">
      <rect fill={`url(#${hatch})`} x="12" y="28" width="95" height="36" />
      <rect className="ill-edge" x="12" y="28" width="95" height="36" />
    </Fragment>,
    <Fragment key="list">
      {[34, 48, 62].map((y, index) => (
        <Fragment key={y}>
          <circle className="ill-line" cx="16" cy={y} r="4" />
          <Bar x={28} y={y - 2.5} width={[74, 56, 66][index]} />
        </Fragment>
      ))}
    </Fragment>,
    <Fragment key="table">
      <path className="ill-line" d="M0 26H250M0 45H250M150 26V64" />
      {[33, 52].map((y, index) => (
        <Fragment key={y}>
          <Bar x={12} y={y} width={[96, 76][index]} />
          <Bar x={162} y={y} width={[54, 68][index]} />
        </Fragment>
      ))}
    </Fragment>,
  ];
  return (
    <>
      <Hatch id={hatch} />
      <path className="ill-guide" d="M104 0V72M536 0V72M0 72H640M0 370H88M552 370H640" />

      {/* The computer, with the app's frame. */}
      <rect className="ill-sheet" x="104" y="72" width="432" height="290" rx="14" />
      <rect className="ill-sheet" x="114" y="82" width="412" height="270" rx="6" />
      <path className="ill-sheet" d="M88 356H552V360a12 12 0 0 1-12 12H100a12 12 0 0 1-12-12Z" />
      <path className="ill-line" d="M284 356a6 6 0 0 0 6 6H350a6 6 0 0 0 6-6M178 82V352" />
      <g transform="translate(135 98)">
        <Heart size={20} />
      </g>
      {[142, 164, 186, 208].map((y, index) => (
        <Bar key={y} x={128} y={y} width={[36, 28, 34, 24][index]} tone={index ? "soft" : "mid"} />
      ))}
      <text className="ill-text" x="194" y="109" fontSize="14">
        {EXAMPLES.app.screen}
      </text>
      <Bar x={452} y={102} width={36} />
      <circle className="ill-line" cx="506" cy="104.5" r="8" />

      {FILES.map(({ from, lean, at, block: [x, y, width, height] }, index) => (
        <g key={index}>
          <Plan at={at + 0.1} d={`M${x} ${y}h${width}v${height}h${-width}Z`} />
          <Beat at={0.1 + index * 0.1}>
            <g transform={`translate(${x} ${y})`}>
              <g
                className="file"
                style={{ "--at": at, "--dx": from[0] - x, "--dy": from[1] - y, "--lean": lean, "--wide": width, "--high": height } as Vars}
              >
                <rect className="ill-sheet" width={width} height={height} rx="4" />
                <g className="file-only">
                  <path className="ill-line" d="M54 0V14H68Z" />
                  {[30, 42, 54, 66].map((line, row) => (
                    <Bar key={line} x={12} y={line} width={[44, 34, 40, 26][(row + index) % 4]} />
                  ))}
                </g>
                <Bar x={12} y={12} width={32} height={6} tone="light" />
              </g>
              <Beat at={at + 0.8} from={[0, 0]}>
                {blocks[index]}
              </Beat>
            </g>
          </Beat>
        </g>
      ))}

      {/* The same app on the phone, in front. */}
      <Beat at={4.5} until={11.7} from={[0, 40]}>
        <rect className="ill-sheet ill-front" x="456" y="140" width="152" height="400" rx="22" />
        <path className="ill-strong" d="M456 162a22 22 0 0 1 22-22H586a22 22 0 0 1 22 22V192H456Z" />
        <Bar x={514} y={150} width={36} tone="paper" />
        <text className="ill-text ill-on-strong" x="532" y="180" textAnchor="middle" fontSize="14">
          {EXAMPLES.app.screen}
        </text>
        <rect className="ill-sheet" x="468" y="202" width="128" height="46" rx="4" />
        <Bar x={478} y={212} width={32} height={6} tone="light" />
        <Progress x={478} y={229} width={108} />
        <Done x={583} y={215} />
        <rect className="ill-sheet" x="468" y="258" width="128" height="76" rx="4" />
        <Bar x={478} y={268} width={32} height={6} tone="light" />
        <rect fill={`url(#${hatch})`} x="478" y="284" width="108" height="40" />
        <rect className="ill-edge" x="478" y="284" width="108" height="40" />
        <rect className="ill-sheet" x="468" y="344" width="128" height="80" rx="4" />
        <Bar x={478} y={354} width={32} height={6} tone="light" />
        {[376, 390, 404].map((y, index) => (
          <Fragment key={y}>
            <circle className="ill-line" cx="482" cy={y} r="4" />
            <Bar x={494} y={y - 2.5} width={[74, 56, 66][index]} />
          </Fragment>
        ))}
      </Beat>
    </>
  );
}

/* ---------- Renforcer votre équipe tech. Seats fill up, tasks get done ---------- */

/** The empty seats, and when each is taken: the two last ones share a name. */
const SEATS = [286, 374, 478, 566];
const JOIN_AT = [0.9, 2.6, 4.3, 6];

const COLUMN = 171;
const taskAt = (column: number, row: number) => [100 + column * COLUMN, 212 + row * 48];
/** One task per newcomer: its column and its row before it is done. */
const TASKS = [
  [1, 1],
  [1, 2],
  [0, 1],
  [0, 2],
];

export function Task({ x, y, width }: { x: number; y: number; width: number }) {
  return (
    <>
      <rect className="ill-sheet" x={x} y={y} width="147" height="38" rx="6" />
      <circle className="ill-line" cx={x + 18} cy={y + 19} r="7" />
      <Bar x={x + 34} y={y + 11} width={width} height={6} tone="mid" />
      <Bar x={x + 34} y={y + 23} width={width - 22} />
    </>
  );
}

function Equipe({ hatch }: { hatch: string }) {
  return (
    <>
      <Hatch id={hatch} />
      <path className="ill-guide" d="M88 0V480M600 0V480M0 72H640M0 98H640" />
      {[114, 190].map((x) => (
        <Fragment key={x}>
          <circle className="ill-sheet" cx={x} cy="98" r="26" />
          <path className="ill-icon ill-icon-light" d={`M${x - 7} 92a7 7 0 0 1 14 0a7 7 0 0 1-14 0ZM${x - 13} 115a13 11 0 0 1 26 0`} />
          <Bar x={x - 18} y={137} width={36} tone="mid" />
        </Fragment>
      ))}
      {SEATS.map((x, index) => (
        <Fragment key={x}>
          <circle className="ill-paper" cx={x} cy="98" r="26" />
          <Plan at={JOIN_AT[index]} d={`M${x - 26} 98a26 26 0 0 1 52 0a26 26 0 0 1-52 0Z`} />
          <Beat at={JOIN_AT[index]} until={11.1 - index * 0.07} from={[0, -40]}>
            <circle className="ill-sheet ill-front" cx={x} cy="98" r="26" />
            {/* Centred on the smallest circle around it, not on its box: that
                circle's centre is 6.8% of the heart left of and below the box's. */}
            <g transform={`translate(${x - 10.8} 83.8)`}>
              <Heart size={25} />
            </g>
          </Beat>
        </Fragment>
      ))}
      {EXAMPLES.team.map((role, index) => {
        const x = [286, 374, 522][index];
        const width = [32, 32, 156][index];
        return (
          <Fragment key={role}>
            <rect className="ill-paper" x={x - width / 2} y="131" width={width} height="18" />
            <text className="ill-text" x={x} y="144" textAnchor="middle" fontSize="13">
              {role}
            </text>
          </Fragment>
        );
      })}

      {/* The board: to do, in progress, done. */}
      <rect className="ill-sheet" x="88" y="168" width="512" height="400" rx="10" />
      <rect fill={`url(#${hatch})`} x="430" y="200" width="170" height="368" />
      <path className="ill-line" d="M88 200H600M259 168V568M430 168V568" />
      {[0, 1, 2].map((column) => (
        <Fragment key={column}>
          <Bar x={100 + column * COLUMN} y={175} width={64} height={18} tone={column === 2 ? "strong" : "soft"} />
          <Bar x={112 + column * COLUMN} y={181.5} width={40} tone={column === 2 ? "paper" : "mid"} />
        </Fragment>
      ))}
      {/* The slots they go to, then the ones they leave behind. */}
      {TASKS.map(([column, row], index) => {
        const [x, y] = taskAt(2, index);
        const [fromX, fromY] = taskAt(column, row);
        return (
          <Fragment key={index}>
            <rect className="ill-guide" x={fromX} y={fromY} width="147" height="38" rx="6" />
            <rect className="ill-paper" x={x} y={y} width="147" height="38" rx="6" />
            <Plan at={JOIN_AT[index] + 1.2} d={`M${x} ${y}h147v38h-147Z`} />
          </Fragment>
        );
      })}
      <Task x={100} y={212} width={84} />
      <Task x={271} y={212} width={70} />
      {TASKS.map(([column, row], index) => {
        const [x, y] = taskAt(2, index);
        const [fromX, fromY] = taskAt(column, row);
        const at = JOIN_AT[index];
        const width = [78, 60, 72, 80][index];
        return (
          <Beat key={index} at={0.05 + index * 0.08} from={[0, 8]}>
            <Move at={at + 0.8} from={[fromX - x, fromY - y]}>
              <Task x={x} y={y} width={width} />
              {/* Taken by the newcomer, then done. */}
              <Beat at={at + 0.4} from={[0, 0]}>
                <rect className="ill-edge ill-edge-strong" x={x} y={y} width="147" height="38" rx="6" />
                <g transform={`translate(${x + 126} ${y + 13})`}>
                  <Heart size={12} />
                </g>
              </Beat>
              <Beat at={at + 1.6} from={[0, 0]}>
                <circle className="ill-strong" cx={x + 18} cy={y + 19} r="8" />
                <path className="ill-icon ill-icon-on-strong" d={`M${x + 14.5} ${y + 19.5}l2.5 2.5l4.5 -5`} />
              </Beat>
            </Move>
          </Beat>
        );
      })}
    </>
  );
}

/** Keyed by their class, `ill-…`, in hero-illustrations.css. */
export const ILLUSTRATIONS = {
  compose: Compose,
  responsive: Responsive,
  pages: Pages,
  seo: Seo,
  growth: Growth,
  ia: Ia,
  outils: Outils,
  equipe: Equipe,
} satisfies Record<string, Drawing>;

export function HeroIllustrations() {
  return (
    <div className="hero-card" aria-hidden="true">
      {Object.entries(ILLUSTRATIONS).map(([id, Drawing]) => (
        <svg className={`ill ill-${id}`} key={id} viewBox="0 0 640 480">
          <Drawing hatch={`hatch-${id}`} />
        </svg>
      ))}
    </div>
  );
}

import type { ReactNode } from "react";
import { EXAMPLE, EXAMPLES, type ServiceId } from "./content";

const { redesign, search, growth, automation, app } = EXAMPLES;

/** Grey lines standing for text, one per width in %. */
function Bars({ widths }: { widths: number[] }) {
  return (
    <div className="example-bars">
      {widths.map((width, index) => (
        <span key={index} style={{ width: `${width}%` }} />
      ))}
    </div>
  );
}

function Icon({ path }: { path: string }) {
  return (
    <svg className="example-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d={path} />
    </svg>
  );
}

const CHECK = "M6 12.5l4 4 8-9";
const MAGNIFIER = "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5";
/** A page to download, an envelope, a message: in the order of EXAMPLES.growth. */
const CHANNELS = [
  "M5 2.5h9l5 5v14H5zM14 2.5v5h5M12 10.5v7M9 14.5l3 3 3-3",
  "M2.5 5h19v14h-19zM2.5 6l9.5 7 9.5-7",
  "M3 4h18v12.5H11L6 21v-4.5H3zM7.5 8.5h9M7.5 12h5",
];

const MOCKUPS: Partial<Record<ServiceId, ReactNode>> = {
  web: (
    <>
      <p className="h6">
        {redesign.title} <span className="subtle">{redesign.client}</span>
      </p>
      <div className="example-body example-halves">
        <div className="example-tile example-past">
          <p className="label">{redesign.before.label}</p>
          <p className="h4">
            <s>{redesign.before.text}</s>
          </p>
          <Bars widths={[90, 70]} />
        </div>
        <div className="example-tile">
          <p className="label">{redesign.after.label}</p>
          <p className="h4">{redesign.after.text}</p>
          <span className="example-button" />
        </div>
      </div>
    </>
  ),
  seo: (
    <>
      <p className="h6">{search.title}</p>
      <p className="h6 example-query">
        <Icon path={MAGNIFIER} />
        {search.query}
      </p>
      <div className="example-body example-tile">
        <p className="h4">{search.answer}</p>
        <Bars widths={[90, 100, 60]} />
      </div>
    </>
  ),
  growth: (
    <div className="example-body example-thirds">
      {growth.map((channel, index) => (
        <div className="example-tile" key={channel}>
          <Icon path={CHANNELS[index]} />
          <p className="h6">{channel}</p>
          <Bars widths={[90, 100, 60]} />
        </div>
      ))}
    </div>
  ),
  ia: (
    <>
      <p className="h6">{automation.title}</p>
      <ol className="example-body example-tile example-steps">
        {automation.steps.map((step, index) => (
          <li className="h6" key={step}>
            {/* The last one is still to come. */}
            <span className="example-check">{index < 2 && <Icon path={CHECK} />}</span>
            {step}
          </li>
        ))}
      </ol>
    </>
  ),
  outils: (
    <>
      <p className="h6">{app.title}</p>
      <div className="example-body example-app">
        <div className="example-tile example-past">
          <p className="h6">{app.screen}</p>
          <Bars widths={[80, 60, 70]} />
        </div>
        <div className="example-tile">
          <p className="h4">{app.text}</p>
          <div className="example-progress" />
          <Bars widths={[90, 60]} />
        </div>
      </div>
    </>
  ),
};

/** The picture of a métier block: a mock-up in code, hidden from assistive tech. */
export function Example({ id }: { id: ServiceId }) {
  return (
    <div className="example on-light" aria-hidden="true">
      <p className="label">{EXAMPLE}</p>
      {MOCKUPS[id]}
    </div>
  );
}

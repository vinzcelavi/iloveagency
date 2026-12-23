import type { WEBSITES } from "../content";
import { HEART, HEART_FOLD } from "../logos";
import { SectionHead } from "./section-head";

/** A project from the first call on, a row per step, in thirds: the step, our
 *  side, the client's. */
export function ProjectSteps({ label, title, us, you, steps }: typeof WEBSITES.process) {
  return (
    <section className="section" aria-labelledby="process-title">
      <SectionHead id="process-title" label={label} title={title} />
      <ol className="process">
        {steps.map((step, index) => (
          <li key={step.title}>
            <h3 className="h4">
              <span className="label" aria-hidden="true">
                0{index + 1}
              </span>
              {step.title}
            </h3>
            <dl className="process-us">
              <dt>
                {/* The logo's heart in the bullet's place, as in "Avec nous". */}
                <svg className="sheet-heart" viewBox="0 0 200 200" aria-hidden="true">
                  <path d={HEART} fill="currentColor" fillOpacity="0.72" />
                  <path d={HEART_FOLD} fill="currentColor" />
                </svg>
                {us}
              </dt>
              <dd>{step.us}</dd>
            </dl>
            <dl className="process-you">
              <dt>{you}</dt>
              <dd>{step.you}</dd>
            </dl>
          </li>
        ))}
      </ol>
    </section>
  );
}

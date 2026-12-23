import { HEART, HEART_FOLD } from "../logos";
import { SectionHead } from "./section-head";

type Props = {
  label: string;
  title: string;
  us: string;
  you: string;
  /** The row of the client's approvals, a heart each. */
  approve: string;
  steps: {
    title: string;
    us: string;
    you: string;
    /** The row's name, on its first step. */
    lane?: string;
    /** What the client approves at the end of the step. */
    approval?: string;
  }[];
  facts: string[];
};

/** A project from the first call on: a column per step, in rows that go down as
 *  it moves on, and the detail of the picked one below, by radios alone. On a
 *  phone, a plain list down a line, every detail open. */
export function ProjectSteps({ label, title, us, you, approve, steps, facts }: Props) {
  return (
    <section className="section" aria-labelledby="process-title">
      <SectionHead id="process-title" label={label} title={title} />
      <div className="timeline" role="radiogroup" aria-labelledby="process-title">
        <ol>
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="label timeline-number" aria-hidden="true">
                0{index + 1}
              </span>
              {step.lane && <span className="label timeline-lane">{step.lane}</span>}
              <label className="h6 timeline-bar">
                <input type="radio" name="process" defaultChecked={index === 0} />
                {step.title}
              </label>
              <div className="timeline-detail">
                <h3 className="h4">{step.title}</h3>
                <dl>
                  <dt className="label">{us}</dt>
                  <dd>{step.us}</dd>
                </dl>
                <dl>
                  <dt className="label">{you}</dt>
                  <dd>{step.you}</dd>
                </dl>
              </div>
              {step.approval && (
                <p className="timeline-approval">
                  <svg viewBox="0 0 200 200" aria-hidden="true">
                    <path d={HEART} fill="var(--violet)" />
                    <path d={HEART_FOLD} fill="var(--violet-light)" />
                  </svg>
                  <span>
                    <span className="timeline-approve">{approve}</span> {step.approval}
                  </span>
                </p>
              )}
            </li>
          ))}
        </ol>
        <span className="label timeline-lane" aria-hidden="true">
          {approve}
        </span>
      </div>
      <ul className="timeline-facts">
        {facts.map((fact) => (
          <li key={fact}>{fact}</li>
        ))}
      </ul>
    </section>
  );
}

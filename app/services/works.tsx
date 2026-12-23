import { PROOF } from "../content";
import { SectionHead } from "./section-head";

/** The projects to come: a large one, two small ones, without frames. */
export function Works({ title }: { title: string }) {
  return (
    <section className="section" aria-labelledby="works-title">
      <SectionHead id="works-title" label={PROOF.works.label} title={title} />
      <ul className="works">
        {[1, 2, 3].map((n) => (
          <li key={n}>
            <div className="placeholder" aria-hidden="true" />
            <h3 className="h4">{PROOF.works.name}</h3>
            <p className="subtle">{PROOF.works.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

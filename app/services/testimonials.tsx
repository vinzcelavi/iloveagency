import { PROOF } from "../content";

/** The clients' words to come: the cards of "À propos", all grey. */
export function Testimonials() {
  return (
    <section className="section" aria-labelledby="voices-title">
      <div className="split">
        <p className="label">{PROOF.voices.label}</p>
        <div>
          <h2 className="h2" id="voices-title">
            {PROOF.voices.title}
          </h2>
          <ul className="steps people voices">
            {[1, 2, 3].map((n) => (
              <li key={n}>
                <span className="placeholder avatar" aria-hidden="true" />
                <p className="h4">{PROOF.voices.quote}</p>
                <p>
                  {PROOF.voices.name}
                  <span className="subtle">{PROOF.voices.role}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

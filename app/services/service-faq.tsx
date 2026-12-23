import { BookingButton } from "../booking-button";
import { FAQ } from "../content";
import { FaqItem } from "../faq-item";

type Props = {
  /** The headline in two parts, as FAQ's. */
  title: string[];
  items: { question: string; answer: string }[];
  /** The booking button's words, when they are not the site's. */
  cta?: string;
};

/** A métier's questions: a single group, so no tabs; no schema either, the
 *  home's has the answers they share. */
export function ServiceFaq({ title, items, cta }: Props) {
  return (
    <section className="section" aria-labelledby="faq-title">
      <p className="label faq-label">{FAQ.label}</p>
      <div className="frame">
        <div className="frame-side">
          <div className="faq-side">
            <h2 className="h2" id="faq-title">
              <span className="unit">{title[0]}</span> {title[1]}
            </h2>
            <div className="faq-more">
              <p>{FAQ.more}</p>
              <BookingButton label={cta} />
            </div>
          </div>
        </div>
        <div className="faq-list">
          {items.map((item) => (
            <FaqItem {...item} key={item.question} />
          ))}
        </div>
      </div>
    </section>
  );
}

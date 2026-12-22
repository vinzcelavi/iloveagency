import type { Metadata } from "next";
import { BookingButton } from "../booking-button";
import { CONTACT, FORM } from "../content";
import { QualificationForm } from "../qualification-form";
import { SiteFooter } from "../site-footer";
import { SiteHeader } from "../site-header";
import "./contact.css";

export const metadata: Metadata = CONTACT.meta;

/** /contact: who reads the form on the left, the form in its card on the right. */
export default function Contact() {
  return (
    <>
      <SiteHeader />

      <main className="contact">
        <div className="contact-side">
          <p className="label">{CONTACT.label}</p>
          <h1 className="h2">{FORM.title}</h1>
          <p className="h6 subtle">{CONTACT.text}</p>
          <BookingButton />
          <div className="contact-host">
            <img src="/gael.jpg" alt="" width={56} height={56} />
            <p>
              {CONTACT.host}
              <span className="subtle">{CONTACT.hostNote}</span>
            </p>
          </div>
          <dl className="contact-facts">
            {CONTACT.facts.map(({ label, text }) => (
              <div key={label}>
                <dt className="label">{label}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <QualificationForm />
      </main>

      <SiteFooter />
    </>
  );
}

"use client";

import { useEffect, useId, useRef, useState } from "react";
import { FORM, FORM_DONE } from "./content";

const STEP_COUNT = 4;

/**
 * The four screens of the root site's form (app/qualification-form.tsx), kept
 * in local state: what the visitor wants (several choices), their current
 * site (any address, or none yet), who they are (one click moves on), then
 * first name and email. No cal.com here: "Réserver" swaps the form for a
 * one-sentence confirmation. Nothing is sent.
 *
 * Hooks for CSS: the `qf-*` classes, `data-step` on the form, and
 * `aria-pressed` / `:checked` on the options.
 */
export function QualificationForm({ className = "" }: { className?: string }) {
  const id = useId();
  const [step, setStep] = useState(1);
  const [needs, setNeeds] = useState<string[]>([]);
  const [site, setSite] = useState("");
  const [noSite, setNoSite] = useState(false);
  const [profile, setProfile] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  // Move focus to the new question (or the confirmation), so keyboard and
  // screen reader users follow the change. Never on load.
  const heading = useRef<HTMLHeadingElement>(null);
  const confirmation = useRef<HTMLParagraphElement>(null);
  const shownStep = useRef(step);
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    heading.current?.focus({ preventScroll: true });
  }, [step]);
  useEffect(() => {
    if (done) confirmation.current?.focus({ preventScroll: true });
  }, [done]);

  if (done) {
    return (
      <div className={`qf qf-done ${className}`}>
        <p className="qf-confirmation" ref={confirmation} tabIndex={-1} role="status">
          {FORM_DONE}
        </p>
      </div>
    );
  }

  const question = [FORM.needs, FORM.site, FORM.profile, FORM.contact][step - 1];
  const titleId = `${id}-title`;
  const helpId = `${id}-help`;

  function toggleNeed(need: string) {
    setNeeds((current) =>
      current.includes(need) ? current.filter((n) => n !== need) : [...current, need],
    );
  }

  return (
    <form
      className={`qf ${className}`}
      data-step={step}
      aria-labelledby={titleId}
      onSubmit={(event) => {
        event.preventDefault();
        if (step === STEP_COUNT) setDone(true);
        else setStep(step + 1);
      }}
    >
      <div className="qf-bar">
        {step > 1 && (
          <button type="button" className="qf-back" onClick={() => setStep(step - 1)}>
            {FORM.back}
          </button>
        )}
        <p className="qf-progress" aria-label={`Question ${step} sur ${STEP_COUNT}`}>
          {step} / {STEP_COUNT}
        </p>
        <p className="qf-duration">{FORM.duration}</p>
      </div>

      <h3 className="qf-title" id={titleId} ref={heading} tabIndex={-1}>
        {question.title}
      </h3>
      <p className="qf-help" id={helpId}>
        {question.help}
      </p>

      {step === 1 && (
        <>
          <div className="qf-options" role="group" aria-labelledby={titleId} aria-describedby={helpId}>
            {FORM.needs.options.map((option) => (
              <label key={option} className="qf-option">
                <input
                  type="checkbox"
                  checked={needs.includes(option)}
                  onChange={() => toggleNeed(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
          <div className="qf-end">
            <button type="submit" className="qf-next">
              {FORM.next}
            </button>
          </div>
        </>
      )}

      {step === 2 && (
        <>
          {/* No strict validation: "monsite.fr" is an answer too. */}
          <input
            className="qf-input"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder={FORM.site.placeholder}
            value={site}
            onChange={(event) => {
              setSite(event.target.value);
              setNoSite(false);
            }}
            aria-labelledby={titleId}
            aria-describedby={helpId}
          />
          <div className="qf-end">
            <button type="submit" className="qf-next">
              {FORM.next}
            </button>
            <button
              type="button"
              className="qf-leave"
              aria-pressed={noSite}
              onClick={() => {
                setNoSite(true);
                setSite("");
                setStep(3);
              }}
            >
              {FORM.site.none}
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        // Buttons, not radios: arrow keys would pick a radio and jump ahead.
        <div className="qf-options" role="group" aria-labelledby={titleId} aria-describedby={helpId}>
          {FORM.profile.options.map((option) => (
            <button
              key={option}
              type="button"
              className="qf-option"
              aria-pressed={profile === option}
              onClick={() => {
                setProfile(option);
                setStep(4);
              }}
            >
              {option}
            </button>
          ))}
        </div>
      )}

      {step === 4 && (
        <>
          <div className="qf-fields">
            <label className="qf-label">
              {FORM.contact.firstName}
              <input
                className="qf-input"
                type="text"
                name="given-name"
                autoComplete="given-name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </label>
            <label className="qf-label">
              {FORM.contact.email}
              <input
                className="qf-input"
                type="email"
                name="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
          </div>
          <div className="qf-end">
            <button type="submit" className="qf-confirm">
              {FORM.contact.confirm}
            </button>
          </div>
        </>
      )}
    </form>
  );
}

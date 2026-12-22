"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useBookingDrawer } from "./booking-drawer";
import { CONTACT, FORM } from "./content";

const STEPS = [FORM.needs, FORM.site, FORM.profile, FORM.contact];

/** How long a step takes to give way to the next, in ms: the animations of
 *  contact.css read it as --slide. */
const SLIDE = 300;

/**
 * The four screens of the root site's form (app/qualification-form.tsx), kept
 * in local state: what the visitor wants (several choices), their current
 * site (any address, or none yet), who they are (one click moves on), then
 * first name and email. "Réserver" opens the cal.com drawer with the name and
 * email prefilled and the three answers on one line in the booking notes; the
 * slot is picked in cal.com. Nothing else is sent.
 *
 * The step that leaves stays rendered, inert, over the new one, for as long as
 * it slides out (contact/contact.css).
 */
export function QualificationForm() {
  const id = useId();
  const [step, setStep] = useState(1);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [needs, setNeeds] = useState<string[]>([]);
  const [site, setSite] = useState("");
  const [noSite, setNoSite] = useState(false);
  const [profile, setProfile] = useState<string | null>(null);
  const [contact, setContact] = useState({ "given-name": "", email: "" });
  /** The names of the fields whose error shows: set by "Réserver", taken off as
   *  soon as the field is valid. */
  const [wrong, setWrong] = useState<string[]>([]);
  const booking = useBookingDrawer();

  const stage = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const change = useRef({ at: -SLIDE, height: 0 });

  const focusHeading = () => heading.current?.focus({ preventScroll: true });

  function go(next: number) {
    // The second click of a double one would skip a question; it has only taken
    // the focus.
    if (performance.now() - change.current.at < SLIDE) return focusHeading();
    change.current = { at: performance.now(), height: stage.current!.offsetHeight };
    setLeaving(step);
    setStep(next);
  }

  // The card goes from the old step's height to the new one's.
  useLayoutEffect(() => {
    if (!change.current.height || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { height } = change.current;
    stage.current!.animate(
      { height: [`${height}px`, `${stage.current!.offsetHeight}px`] },
      { duration: SLIDE, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }, // --easing-base
    );
  }, [step]);

  // Move focus to the new question, so keyboard and screen reader users follow
  // the change. Never on load.
  const shownStep = useRef(step);
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    focusHeading();
    // Only when the taller step before it left it above a small screen.
    heading.current?.scrollIntoView({ block: "nearest" });
  }, [step]);

  function submit(form: HTMLFormElement) {
    // "Je suis…" has no button, but for the fading one: a choice moves on.
    if (step === 3) return focusHeading();
    if (step < STEPS.length) return go(step + 1);
    const invalid = [...form.querySelectorAll<HTMLInputElement>("input:invalid")];
    setWrong(invalid.map((input) => input.name));
    if (invalid.length) return invalid[0].focus();
    const siteAnswer = noSite ? FORM.site.noneNote : site.trim();
    const notes = [needs.join(", "), siteAnswer, profile].filter(Boolean).join(" · ");
    booking.open({ notes, name: contact["given-name"].trim(), email: contact.email.trim() });
  }

  function toggleNeed(need: string) {
    setNeeds((current) =>
      current.includes(need) ? current.filter((n) => n !== need) : [...current, need],
    );
  }

  /** An underlined field, its label inside until it is focused or filled. */
  const field = (name: keyof typeof contact, type: string, label: string, error: string) => {
    const shown = wrong.includes(name);
    return (
      <div className="qf-field">
        <input
          className="qf-input"
          id={`${id}-${name}`}
          type={type}
          name={name}
          autoComplete={name}
          // Only for CSS: it tells an empty field from a filled one.
          placeholder=" "
          required
          aria-invalid={shown || undefined}
          aria-describedby={shown ? `${id}-${name}-error` : undefined}
          value={contact[name]}
          onChange={({ target }) => {
            setContact((current) => ({ ...current, [name]: target.value }));
            if (target.validity.valid) setWrong((current) => current.filter((n) => n !== name));
          }}
        />
        <label htmlFor={`${id}-${name}`}>{label}</label>
        <div className="qf-error" data-shown={shown || undefined}>
          <p id={`${id}-${name}-error`}>{error}</p>
        </div>
      </div>
    );
  };

  const panel = (shown: number) => {
    const titleId = `${id}-title-${shown}`;
    const helpId = `${id}-help-${shown}`;
    const { title, help } = STEPS[shown - 1];
    const group = { className: "qf-options", role: "group", "aria-labelledby": titleId, "aria-describedby": helpId };
    const out = shown !== step;
    return (
      <div
        className="qf-panel"
        key={shown}
        data-move={leaving === null ? undefined : out ? "out" : "in"}
        inert={out}
        onAnimationEnd={(event) => {
          if (out && event.target === event.currentTarget) setLeaving(null);
        }}
      >
        <h2 className="h4 qf-title" id={titleId} ref={out ? undefined : heading} tabIndex={-1}>
          {title}
        </h2>
        <p className="subtle" id={helpId}>
          {help}
        </p>

        {shown === 1 && (
          <div {...group}>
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
        )}

        {shown === 2 && (
          // No strict validation: "monsite.fr" is an answer too.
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
        )}

        {shown === 3 && (
          // Buttons, not radios: arrow keys would pick a radio and jump ahead.
          <div {...group}>
            {FORM.profile.options.map((option) => (
              <button
                key={option}
                type="button"
                className="qf-option"
                aria-pressed={profile === option}
                onClick={() => {
                  setProfile(option);
                  go(4);
                }}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {shown === 4 && (
          <div className="qf-fields">
            {field("given-name", "text", FORM.contact.firstName, CONTACT.errors.firstName)}
            {field("email", "email", FORM.contact.email, CONTACT.errors.email)}
          </div>
        )}
      </div>
    );
  };

  const last = step === STEPS.length;

  return (
    <form
      className="qf"
      data-back={(leaving !== null && leaving > step) || undefined}
      style={{ "--slide": `${SLIDE}ms` } as React.CSSProperties}
      aria-labelledby={`${id}-title-${step}`}
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        submit(event.currentTarget);
      }}
    >
      <div className="qf-head label">
        <p>
          {CONTACT.step(step, STEPS.length)} · {FORM.duration}
        </p>
        <p>{CONTACT.to}</p>
        <div className="qf-bar" aria-hidden="true">
          {STEPS.map(({ title }, index) => (
            <span key={title} data-done={index < step || undefined} />
          ))}
        </div>
      </div>

      <div className="qf-stage" ref={stage} data-moving={leaving !== null || undefined}>
        {/* In the page's order, so that a step keeps its element on its way out. */}
        {STEPS.map((_, index) => index + 1)
          .filter((shown) => shown === step || shown === leaving)
          .map(panel)}
      </div>

      <div className="qf-end">
        <button type="button" className="qf-back" data-hidden={step === 1 || undefined} onClick={() => go(step - 1)}>
          {FORM.back}
        </button>
        {step === 2 && (
          <button
            type="button"
            className="qf-leave"
            aria-pressed={noSite}
            onClick={() => {
              setNoSite(true);
              setSite("");
              go(3);
            }}
          >
            {FORM.site.none}
          </button>
        )}
        <button
          type="submit"
          className="button qf-next"
          data-hidden={step === 3 || undefined}
          // Safari does not focus a clicked button: see booking-button.tsx.
          onClick={last ? (event) => event.currentTarget.focus() : undefined}
          onPointerEnter={last ? booking.warm : undefined}
          onFocus={last ? booking.warm : undefined}
          aria-haspopup={last ? "dialog" : undefined}
        >
          {last ? FORM.contact.confirm : FORM.next}
          {last && (
            // A calendar: what the button opens.
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M2 6.5H14M5 1V4M11 1V4M3.5 2.75H12.5A1.5 1.5 0 0 1 14 4.25V12.5A1.5 1.5 0 0 1 12.5 14H3.5A1.5 1.5 0 0 1 2 12.5V4.25A1.5 1.5 0 0 1 3.5 2.75Z" />
            </svg>
          )}
        </button>
      </div>
    </form>
  );
}

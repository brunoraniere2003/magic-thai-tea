"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import PhoneInput from "react-phone-number-input";
import flags from "react-phone-number-input/flags";
import en from "react-phone-number-input/locale/en.json";
import "react-phone-number-input/style.css";
import { SITE } from "@/content/site";
import { HOME } from "@/content/home";
import { buttonClasses } from "@/components/ui/Button";
import { buildSmsHref } from "@/lib/contact/sms";
import { CalLink } from "./CalLink";
import { PRESET_EVENT } from "./PresetEventLink";
import {
  EVENT_TYPES,
  HEARD_FROM,
  validateContactForm,
  hasErrors,
  type ContactValues,
  type ContactErrors,
} from "@/lib/contact/validateContactForm";

const EMPTY: ContactValues = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  location: "",
  guests: "",
  date: "",
  message: "",
  heard: "",
};
type Status = "idle" | "submitting" | "success" | "error";

// Leads go straight to Ethan's Flying Dragon Tea inbox via FormSubmit, sent from
// the browser (their server-side endpoint blocks datacenter IPs). Account-free.
// Recipient is the single source of truth in SITE.contact.email.
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${SITE.contact.email}`;

const fieldClasses =
  "w-full rounded-xl border border-stone/25 bg-stage px-4 py-3 font-sans text-base text-cream outline-none transition-colors placeholder:text-stone/80 focus:border-cream/60 focus-visible:ring-2 focus-visible:ring-jade/70";

const selectClasses = `${fieldClasses} appearance-none [&_option]:text-ink bg-[url("data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2012%208'%3E%3Cpath%20d='M1%201l5%205%205-5'%20fill='none'%20stroke='%23a39b8e'%20stroke-width='1.5'/%3E%3C/svg%3E")] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10`;

// The package still carries the country's old name.
const countryLabels = { ...en, SZ: "Eswatini" };

function Field({
  id,
  label,
  error,
  optional = false,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2 text-left">
      <label htmlFor={id} className="font-sans text-sm text-cream">
        {label}
        {optional ? (
          <>
            {" "}
            <span className="ml-0.5 text-xs text-stone">(optional)</span>
          </>
        ) : null}
      </label>
      {children}
      {error ? (
        <span id={`${id}-error`} role="alert" className="font-sans text-xs text-alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

/**
 * Contact form (brief 2026-10-20): name and email required;
 * phone, event type, location, guest count, date, message and source optional. Sends the lead to the owner's inbox via
 * FormSubmit (account-free, from the browser). A hidden honeypot (`_honey`)
 * blocks bots. "Text Ethan" (SMS) is always offered too.
 */
export function ContactForm() {
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");

  const smsHref = buildSmsHref(SITE.contact.sms);

  function update(field: keyof ContactValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
  }

  // "Or send me the details" (and any other PresetEventLink) presets the event type.
  useEffect(() => {
    const onPreset = (event: Event) => {
      const type = (event as CustomEvent<string>).detail;
      if ((EVENT_TYPES as readonly string[]).includes(type)) {
        setValues((prev) => ({ ...prev, eventType: type }));
      }
    };
    window.addEventListener(PRESET_EVENT, onPreset);
    return () => window.removeEventListener(PRESET_EVENT, onPreset);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContactForm(values);
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) return;

    setStatus("submitting");
    try {
      const response = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          Name: values.name.trim(),
          Email: values.email.trim(),
          Phone: values.phone.trim() || "(not given)",
          "Event type": values.eventType || "(not given)",
          "Event location": values.location.trim() || "(not given)",
          "Guest count": values.guests.trim() || "(not given)",
          "Event date": values.date || "(not given)",
          Message: values.message.trim() || "(none)",
          "Heard about me": values.heard || "(not given)",
          _replyto: values.email.trim(),
          _subject: `New enquiry from ${values.name.trim()} (The Red Flying Dragon)`,
          _template: "table",
          _captcha: "false",
          _honey: honeypot,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        success?: string;
      };
      if (response.ok && data.success === "true") {
        setValues(EMPTY);
        setStatus("success");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-xl flex-col gap-6">
      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Field id="name" label="Your name" error={errors.name}>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className={fieldClasses}
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={fieldClasses}
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
        </Field>

        <Field id="phone" label="Phone" error={errors.phone} optional>
          {/* Country-aware phone mask: pick a country (flag dropdown), and the
              number formats as you type for THAT country. Defaults to US (+1).

              countryCallingCodeEditable={false} pins that "+1": without it, a
              visitor who clears the field by reflex and retypes "(415) 699-1715"
              silently gets "+41 56 991 71 5" - a Swiss number that still has 10
              digits, so validation waves it through and the lead arrives wrong.
              The country now changes only through the flag dropdown.

              flags={flags} serves the flag artwork from the package instead of
              the library's default CDN (a personal GitHub Pages host), so the
              page makes no third-party request. */}
          <PhoneInput
            id="phone"
            international
            countryCallingCodeEditable={false}
            flags={flags}
            labels={countryLabels}
            defaultCountry="US"
            value={values.phone || undefined}
            onChange={(value) => update("phone", value ?? "")}
            placeholder="(415) 699-1715"
            className="phone-field"
            numberInputProps={{
              className:
                "w-full bg-transparent font-sans text-base text-cream outline-none placeholder:text-stone/80",
              "aria-invalid": Boolean(errors.phone),
              "aria-describedby": errors.phone ? "phone-error" : undefined,
            }}
          />
        </Field>

        <Field id="eventType" label="Event type" optional>
          <select
            id="eventType"
            name="eventType"
            className={selectClasses}
            value={values.eventType}
            onChange={(event) => update("eventType", event.target.value)}
          >
            <option value="">Choose one</option>
            {EVENT_TYPES.filter(
              (type) => type !== "Virtual" || HOME.book.virtual.enabled,
            ).map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>

        <Field id="location" label="Event location" optional>
          <input
            id="location"
            name="location"
            type="text"
            autoComplete="off"
            placeholder="Venue name, or city and neighborhood"
            className={fieldClasses}
            value={values.location}
            onChange={(event) => update("location", event.target.value)}
          />
        </Field>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="guests" label="Approximate guest count" error={errors.guests} optional>
            <input
              id="guests"
              name="guests"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              placeholder="e.g. 40"
              className={fieldClasses}
              value={values.guests}
              onChange={(event) => update("guests", event.target.value)}
              aria-invalid={Boolean(errors.guests)}
              aria-describedby={errors.guests ? "guests-error" : undefined}
            />
          </Field>
          <Field id="date" label="Event date" optional>
            <input
              id="date"
              name="date"
              type="date"
              className={`${fieldClasses} [color-scheme:dark]`}
              value={values.date}
              onChange={(event) => update("date", event.target.value)}
            />
          </Field>
        </div>

        <Field id="message" label="Message" error={errors.message} optional>
          <textarea
            id="message"
            name="message"
            rows={4}
            autoComplete="off"
            placeholder="What are you planning? A retreat, a wedding, a class..."
            className={`${fieldClasses} min-h-28 resize-y`}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
        </Field>

        <Field id="heard" label="How did you hear about me?" optional>
          <select
            id="heard"
            name="heard"
            className={selectClasses}
            value={values.heard}
            onChange={(event) => update("heard", event.target.value)}
          >
            <option value="">Choose one</option>
            {HEARD_FROM.map((source) => (
              <option key={source} value={source}>
                {source}
              </option>
            ))}
          </select>
        </Field>

        {/* Honeypot: off-screen, hidden from assistive tech and tab order. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <button
          type="submit"
          className={buttonClasses("primary")}
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending..." : "Send message"}
        </button>
      </form>

      <p aria-live="polite" className="min-h-5 text-center font-sans text-sm text-stone">
        {status === "success" ? HOME.contact.successMessage : null}
        {status === "error"
          ? "Something went wrong. Please text Ethan instead."
          : null}
      </p>

      {/* The ways around the form: a call, a text or the WhatsApp assistant. */}
      <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12">
        <div className="flex flex-col items-center gap-2">
          <span className="font-sans text-xs uppercase tracking-[0.3em] text-stone/80">
            Prefer to talk?
          </span>
          <CalLink href={SITE.cal.introCall} className={buttonClasses("primary")}>
            Book a 15-min call
          </CalLink>
        </div>
        {smsHref ? (
          <div className="flex flex-col items-center gap-2">
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-stone/80">
              Prefer to text?
            </span>
            <a href={smsHref} className={buttonClasses("secondary")}>
              Text Ethan
            </a>
          </div>
        ) : null}
        {SITE.contact.whatsapp ? (
          <div className="flex flex-col items-center gap-2">
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-stone/80">
              Quick question?
            </span>
            <a
              href={`https://wa.me/${SITE.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("secondary")}
            >
              Ask on WhatsApp
              <span className="sr-only"> (automated assistant, opens in a new tab)</span>
            </a>
          </div>
        ) : null}
      </div>
    </div>
  );
}

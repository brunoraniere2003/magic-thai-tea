"use client";

import { useState, type FormEvent } from "react";
import { HOME } from "@/content/home";
import { SITE } from "@/content/site";
import { buttonClasses } from "@/components/ui/Button";
import { rememberJoined } from "@/lib/newsletter/popupMemory";
import { subscribe } from "@/lib/newsletter/subscribe";
import {
  validateSignup,
  hasSignupErrors,
  type SignupErrors,
} from "@/lib/newsletter/validateSignup";

type Status = "idle" | "submitting" | "success" | "error";

export interface TeaListFormProps {
  /** Leave gatheringsLabel out and the tick box isn't shown. */
  copy?: {
    nameLabel: string;
    emailLabel: string;
    gatheringsLabel?: string;
    buttonLabel: string;
    successMessage: string;
    errorMessage: string;
  };
  /** Prefix for the field ids, so two of these can share a page. */
  idPrefix?: string;
  onJoined?: () => void;
}

const fieldClasses =
  "w-full rounded-xl border border-stone/40 bg-stage/60 px-4 py-3 font-sans text-base text-cream outline-none transition-colors placeholder:text-stone/80 focus:border-cream/60 focus-visible:ring-2 focus-visible:ring-jade/70";

/**
 * "Join the Tea List": email, an optional name and a gatherings tick, into the one list both sites share
 * (SITE.newsletter). The 10% popup is this same form with its own copy.
 */
export function TeaListForm({ copy = HOME.teaList, idPrefix = "tea-list", onJoined }: TeaListFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gatherings, setGatherings] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<SignupErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateSignup({ email });
    setErrors(nextErrors);
    if (hasSignupErrors(nextErrors)) return;

    setStatus("submitting");
    const result = await subscribe(
      { email, name, gatherings: copy.gatheringsLabel ? gatherings : undefined, honeypot },
      SITE.newsletter,
    );
    if (result.ok) {
      setName("");
      setEmail("");
      setGatherings(false);
      setStatus("success");
      rememberJoined();
      onJoined?.();
      return;
    }
    setStatus("error");
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex w-full flex-col items-stretch gap-4"
    >
      <div className="flex w-full flex-col gap-4">
        <div className="flex flex-col gap-2 text-left">
          <label htmlFor={`${idPrefix}-name`} className="font-sans text-sm text-cream">
            {copy.nameLabel} <span className="ml-0.5 text-xs text-stone">(optional)</span>
          </label>
          <input
            id={`${idPrefix}-name`}
            name={`${idPrefix}-name`}
            type="text"
            autoComplete="name"
            className={fieldClasses}
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2 text-left">
          <label
            htmlFor={`${idPrefix}-email`}
            className="font-sans text-sm text-cream"
          >
            {copy.emailLabel}
          </label>
          <input
            id={`${idPrefix}-email`}
            name={`${idPrefix}-email`}
            type="email"
            autoComplete="email"
            required
            className={fieldClasses}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${idPrefix}-email-error` : undefined}
          />
          {errors.email ? (
            <span
              id={`${idPrefix}-email-error`}
              role="alert"
              className="font-sans text-xs text-alert"
            >
              {errors.email}
            </span>
          ) : null}
        </div>
        {copy.gatheringsLabel ? (
          <label className="flex min-h-11 cursor-pointer items-center gap-3 self-start font-sans text-sm text-cream">
            <input
              type="checkbox"
              name={`${idPrefix}-gatherings`}
              className="size-5 shrink-0 accent-gold outline-none [color-scheme:dark] focus-visible:ring-2 focus-visible:ring-jade/70"
              checked={gatherings}
              onChange={(event) => setGatherings(event.target.checked)}
            />
            {copy.gatheringsLabel}
          </label>
        ) : null}
      </div>

      {/* Honeypot: off-screen, hidden from assistive tech and tab order. */}
      <div
        aria-hidden
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
      >
        <label htmlFor={`${idPrefix}-company`}>Company</label>
        <input
          id={`${idPrefix}-company`}
          name={`${idPrefix}-company`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <button
        type="submit"
        className={buttonClasses("primary", "self-start")}
        disabled={status === "submitting"}
      >
        {status === "submitting" ? "Joining..." : copy.buttonLabel}
      </button>

      <p aria-live="polite" className="min-h-5 font-sans text-sm text-stone">
        {status === "success" ? copy.successMessage : null}
        {status === "error" ? copy.errorMessage : null}
      </p>
    </form>
  );
}

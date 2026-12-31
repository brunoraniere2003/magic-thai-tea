import { validateSignup, hasSignupErrors } from "./validateSignup";

/**
 * The one Tea List signup, used by the form and the 10% popup.
 *
 * With SITE.newsletter.mailerlite set, it posts to MailerLite's hosted form.
 * That address needs no key and answers other sites (CORS *), so "ok" means
 * MailerLite accepted the signup.
 *
 * Until then it posts to The Tea Temple's Netlify form, which sends no CORS
 * headers: the browser can't read the answer (mode "no-cors"), so there "ok"
 * only means the request left. Netlify drops headless test browsers.
 */

export interface SignupInput {
  email: string;
  /** Optional. */
  name?: string;
  /** "Tell me about upcoming gatherings". Undefined = the form didn't ask. */
  gatherings?: boolean;
  /** Hidden field. Anything here means a bot filled the form. */
  honeypot?: string;
}

export interface NewsletterConfig {
  /** MailerLite's hosted form address. Empty = still on Netlify. */
  mailerlite: string;
  /** The Tea Temple path where Netlify accepts the form. */
  url: string;
  /** The Netlify form's name. */
  formName: string;
}

export type SubscribeResult =
  | { ok: true }
  | { ok: false; reason: "invalid" | "rejected" | "network" };

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

/**
 * The body Netlify expects; `company` is the shared honeypot field. Every key
 * here must also be a field of the form in tea-temple-site/index.html.
 */
export function signupBody(input: SignupInput, formName: string): string {
  return new URLSearchParams({
    "form-name": formName,
    email: input.email.trim(),
    name: input.name?.trim() ?? "",
    gatherings: input.gatherings ? "yes" : "no",
    company: input.honeypot ?? "",
  }).toString();
}

/**
 * The body MailerLite's hosted form expects. The first word of the name goes in
 * `name`, because the welcome email says "Hi {name}". What the visitor didn't
 * give is left out, so a second signup never blanks what MailerLite has.
 */
export function mailerliteBody(input: SignupInput): string {
  const [first = "", ...rest] = (input.name ?? "").trim().split(/\s+/);
  const body = new URLSearchParams({ "fields[email]": input.email.trim() });
  if (first) body.set("fields[name]", first);
  if (rest.length) body.set("fields[last_name]", rest.join(" "));
  if (input.gatherings !== undefined) body.set("fields[gatherings]", input.gatherings ? "yes" : "no");
  body.set("ml-submit", "1");
  body.set("anticsrf", "true");
  return body.toString();
}

/**
 * Validates, then posts the signup. Never throws: every failure comes back as
 * a typed reason so the form can speak plainly to the visitor.
 */
export async function subscribe(
  input: SignupInput,
  config: NewsletterConfig,
  fetchImpl: FetchLike = fetch,
): Promise<SubscribeResult> {
  if (input.honeypot?.trim()) {
    // Drop it silently: a bot that sees "success" stops retrying.
    return { ok: true };
  }
  if (hasSignupErrors(validateSignup({ email: input.email }))) {
    return { ok: false, reason: "invalid" };
  }

  const post = {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  };

  try {
    if (!config.mailerlite) {
      await fetchImpl(config.url, { ...post, mode: "no-cors", body: signupBody(input, config.formName) });
      return { ok: true };
    }
    const response = await fetchImpl(config.mailerlite, { ...post, body: mailerliteBody(input) });
    const answer: unknown = await response.json().catch(() => null);
    const accepted =
      response.ok && (answer as { success?: unknown } | null)?.success === true;
    return accepted ? { ok: true } : { ok: false, reason: "rejected" };
  } catch {
    return { ok: false, reason: "network" };
  }
}

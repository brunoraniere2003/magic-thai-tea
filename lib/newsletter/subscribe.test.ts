import { describe, expect, it, vi } from "vitest";
import { SITE } from "@/content/site";
import { subscribe, signupBody, mailerliteBody } from "./subscribe";

const CONFIG = { ...SITE.newsletter, mailerlite: "" };
const ML = { ...CONFIG, mailerlite: "https://assets.mailerlite.com/jsonp/1/forms/2/subscribe" };

describe("subscribe (one Tea List, on The Tea Temple)", () => {
  it("posts the email to The Tea Temple's Netlify form", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null));
    const result = await subscribe({ email: " jane@example.com " }, CONFIG, fetchImpl);

    expect(result).toEqual({ ok: true });
    const [url, init] = fetchImpl.mock.calls[0];
    // The one Temple path its netlify.toml keeps alive once the rest of the
    // domain 301s here (ADR 0020): a redirect would drop the POST body.
    expect(url).toBe("https://entertheteatemple.com/tea-list");
    expect(init.mode).toBe("no-cors");
    expect(new URLSearchParams(init.body)).toEqual(
      new URLSearchParams({ "form-name": "tea-list", email: "jane@example.com", name: "", gatherings: "no", company: "" }),
    );
  });

  it("refuses a malformed email without sending anything", async () => {
    const fetchImpl = vi.fn();
    expect(await subscribe({ email: "not-an-email" }, CONFIG, fetchImpl)).toEqual({
      ok: false,
      reason: "invalid",
    });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("drops a bot silently", async () => {
    const fetchImpl = vi.fn();
    expect(await subscribe({ email: "a@b.co", honeypot: "Acme" }, CONFIG, fetchImpl)).toEqual({ ok: true });
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("reports a network failure", async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError("offline"));
    expect(await subscribe({ email: "a@b.co" }, CONFIG, fetchImpl)).toEqual({
      ok: false,
      reason: "network",
    });
  });

  it("uses the field names the Tea Temple form registered", () => {
    expect([...new URLSearchParams(signupBody({ email: "a@b.co" }, "tea-list")).keys()]).toEqual([
      "form-name",
      "email",
      "name",
      "gatherings",
      "company",
    ]);
  });
});

describe("subscribe (MailerLite)", () => {
  const answer = (body: unknown, status = 200) =>
    vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));

  it("is on the list only when MailerLite says so", async () => {
    const yes = answer({ success: true });
    expect(await subscribe({ email: "a@b.co" }, ML, yes)).toEqual({ ok: true });
    expect(yes.mock.calls[0][0]).toBe(ML.mailerlite);
    expect(yes.mock.calls[0][1].mode).toBeUndefined();

    const rejected = { ok: false, reason: "rejected" };
    expect(await subscribe({ email: "a@b.co" }, ML, answer({ success: false, errors: {} }))).toEqual(rejected);
    expect(await subscribe({ email: "a@b.co" }, ML, answer({ success: true }, 429))).toEqual(rejected);
    const html = vi.fn().mockResolvedValue(new Response("<html>", { status: 200 }));
    expect(await subscribe({ email: "a@b.co" }, ML, html)).toEqual(rejected);
  });

  it("greets by first name and carries the gatherings choice", () => {
    expect(Object.fromEntries(new URLSearchParams(mailerliteBody({ email: " a@b.co ", name: "Jane van Dyk", gatherings: true })))).toMatchObject({
      "fields[email]": "a@b.co",
      "fields[name]": "Jane",
      "fields[last_name]": "van Dyk",
      "fields[gatherings]": "yes",
    });
  });

  it("leaves out what the visitor didn't give", () => {
    const keys = [...new URLSearchParams(mailerliteBody({ email: "a@b.co", name: " " })).keys()];
    expect(keys).toEqual(["fields[email]", "ml-submit", "anticsrf"]);
  });
});

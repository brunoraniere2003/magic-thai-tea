// @vitest-environment node
import { createHmac } from "node:crypto";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HOME } from "@/content/home";
import { SITE } from "@/content/site";
import { askClaude, GUEST_LIMIT, handleMessage, isFromMeta, parseWebhook, toWhatsApp } from "./bot";
import { buildSystemPrompt, GREETING } from "./knowledge";

const create = vi.hoisted(() => vi.fn());
vi.mock("@anthropic-ai/sdk", () => ({
  default: class {
    beta = { messages: { create } };
  },
}));

const says = (text: string, stop_reason = "end_turn") => ({ stop_reason, content: [{ type: "text", text }] });
const webhook = (message: object) => ({
  entry: [{ changes: [{ field: "messages", value: { metadata: { phone_number_id: "biz" }, messages: [message] } }] }],
});
let counter = 0;
const text = (from: string, body: string, extra: object = {}) =>
  parseWebhook(
    webhook({ id: `m${counter++}`, from, timestamp: String(Date.now() / 1000), type: "text", text: { body }, ...extra }),
  )[0];

let sent: { to?: string; recipient?: string; type?: string; text?: { body: string } }[];
const replies = () => sent.filter((body) => body.type === "text");

beforeEach(() => {
  sent = [];
  create.mockReset().mockResolvedValue(says("Sure."));
  vi.stubGlobal("fetch", async (_url: string, init: RequestInit) => {
    sent.push(JSON.parse(init.body as string));
    return new Response("{}");
  });
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => vi.restoreAllMocks());

describe("what it knows", () => {
  const prompt = buildSystemPrompt();
  it("carries every live price, booking link and policy line from content/", () => {
    for (const t of HOME.book.privateResidences.tastings) {
      expect(prompt).toContain(`${t.name}: $${t.price}`);
      expect(prompt).toContain(SITE.cal[t.cal]);
    }
    expect(prompt).toContain(`$${SITE.gathering.perGuest} per guest`);
    for (const item of HOME.bookingPolicy.groups.flatMap((group) => group.items)) expect(prompt).toContain(item);
    expect(prompt).not.toMatch(/undefined|\[object/);
  });
  it("does not sell virtual sessions while they are hidden on the site", () => {
    expect(prompt.includes(SITE.cal.virtual)).toBe(HOME.book.virtual.enabled);
  });
});

describe("webhook", () => {
  it("accepts only bodies signed with the app secret", () => {
    const sign = (body: string) => `sha256=${createHmac("sha256", "s").update(body).digest("hex")}`;
    expect(isFromMeta("{}", sign("{}"), "s")).toBe(true);
    expect(isFromMeta("{ }", sign("{}"), "s")).toBe(false);
    expect(isFromMeta("{}", null, "s")).toBe(false);
  });
  it("ignores status updates, reactions and junk", () => {
    expect(parseWebhook(null)).toEqual([]);
    expect(parseWebhook({ entry: [{ changes: [{ field: "messages", value: { statuses: [{}] } }] }] })).toEqual([]);
    expect(parseWebhook(webhook({ id: "r", from: "1", type: "reaction" }))).toEqual([]);
  });
  it("answers a guest who hides their phone number by user id", async () => {
    await handleMessage(text("", "hi", { from: undefined, from_user_id: "US.1" }));
    expect(replies()[0].recipient).toBe("US.1");
    expect(replies()[0]).not.toHaveProperty("to");
  });
});

describe("chat", () => {
  it("says it is automated once, then remembers the conversation in order", async () => {
    await Promise.all([handleMessage(text("100", "one")), handleMessage(text("100", "two"))]);
    expect(replies().map((r) => r.text!.body)).toEqual([`${GREETING}\n\nSure.`, "Sure."]);
    expect(create.mock.calls[1][0].messages.map((m: { content: string }) => m.content)).toEqual(["one", "Sure.", "two"]);
  });
  it("answers a redelivered message once, and a day-old one never", async () => {
    const message = text("101", "hi");
    await handleMessage(message);
    await handleMessage(message);
    await handleMessage(text("101", "old", { timestamp: String(Date.now() / 1000 - 86_400) }));
    expect(replies()).toHaveLength(1);
  });
  it("hands over Ethan's contact when Claude fails or declines", async () => {
    create.mockRejectedValueOnce(new Error("down"));
    await handleMessage(text("102", "hi"));
    create.mockResolvedValueOnce(says("half an ans", "refusal"));
    await handleMessage(text("102", "hi"));
    expect(replies()).toHaveLength(2);
    for (const reply of replies()) expect(reply.text!.body).toContain(SITE.contact.sms);
  });
  it("asks for text when it gets a voice note, without calling Claude", async () => {
    await handleMessage(text("103", "", { type: "audio" }));
    expect(replies()[0].text!.body).toContain("text messages");
    expect(create).not.toHaveBeenCalled();
  });
  it("stops at the daily limit after saying so once", async () => {
    for (let i = 0; i < GUEST_LIMIT + 5; i++) await handleMessage(text("104", "hi"));
    expect(create).toHaveBeenCalledTimes(GUEST_LIMIT);
    expect(replies()).toHaveLength(GUEST_LIMIT + 1);
  });
  it("turns Markdown into WhatsApp formatting", async () => {
    expect(toWhatsApp("## Hi\n**Settle In** [book](https://x.co/a)")).toBe("Hi\n*Settle In* book: https://x.co/a");
    create.mockResolvedValueOnce(says("**a**"));
    expect(await askClaude([])).toBe("*a*");
  });
});

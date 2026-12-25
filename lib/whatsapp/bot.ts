import { createHmac, timingSafeEqual } from "node:crypto";
import Anthropic from "@anthropic-ai/sdk";
import { buildSystemPrompt, GREETING, HUMAN } from "./knowledge";

/** Meta's current Graph API version (Nov 2026). Each one lives about two years. */
const GRAPH = "https://graph.facebook.com/v27.0";
const HOUR = 60 * 60 * 1000;
/** WhatsApp only lets a business reply freely for 24 h after a guest writes. */
const WINDOW = 23 * HOUR;
/** Messages remembered per guest (guest + bot). */
const HISTORY = 20;
/** Spending limits per rolling 24 h: one chatty guest, and everyone together. */
export const GUEST_LIMIT = 40;
export const TOTAL_LIMIT = 500;

const TROUBLE = `Sorry, I can't answer right now. Ethan can help you directly:\n${HUMAN}`;
const TEXT_ONLY = "I can only read text messages. Could you type your question?";
const UNREADABLE = ["audio", "image", "video", "document", "sticker", "location", "contacts"];

export interface Incoming {
  id: string;
  /** Milliseconds. */
  sentAt: number;
  /** The business number that received it; replies go out from the same one. */
  businessNumberId: string;
  /** Stable per guest: Meta's user id, or the phone number without one. */
  guest: string;
  /** Guests with a username can hide their phone: then we answer the user id. */
  address: { to: string } | { recipient: string };
  /** null = something other than text (a photo, a voice note). */
  text: string | null;
}

/** True only if Meta signed this exact body with our app secret. */
export function isFromMeta(body: string, signature: string | null, secret: string): boolean {
  const expected = Buffer.from(`sha256=${createHmac("sha256", secret).update(body).digest("hex")}`);
  const received = Buffer.from(signature ?? "");
  return expected.length === received.length && timingSafeEqual(expected, received);
}

/** The guest messages in a webhook. Status updates and reactions are dropped. */
export function parseWebhook(payload: unknown): Incoming[] {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- signed by Meta; every field is checked below
  const entries = (payload as any)?.entry ?? [];
  const found: Incoming[] = [];
  for (const entry of entries) {
    for (const change of entry?.changes ?? []) {
      const businessNumberId = change?.value?.metadata?.phone_number_id;
      if (change?.field !== "messages" || !businessNumberId) continue;
      for (const message of change.value.messages ?? []) {
        const { id, from, from_user_id: userId, type } = message;
        const text = type === "text" ? message.text?.body?.trim() : null;
        if (!id || !(from || userId)) continue;
        if (!text && !UNREADABLE.includes(type)) continue;
        found.push({
          id,
          sentAt: Number(message.timestamp) * 1000,
          businessNumberId,
          guest: userId ?? from,
          address: from ? { to: from } : { recipient: userId },
          text,
        });
      }
    }
  }
  return found;
}

/** Claude writes Markdown now and then; WhatsApp shows it raw. */
export function toWhatsApp(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "*$1*")
    .replace(/^#+\s+/gm, "")
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, "$1: $2")
    .slice(0, 4096) // WhatsApp's own limit
    .trim();
}

async function post(message: Incoming, body: object): Promise<void> {
  const response = await fetch(`${GRAPH}/${message.businessNumberId}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ messaging_product: "whatsapp", ...body }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    const error = (await response.json().catch(() => null))?.error;
    throw new Error(`WhatsApp ${response.status} (code ${error?.code}): ${error?.message}`);
  }
}

const sendText = (message: Incoming, body: string) =>
  post(message, { recipient_type: "individual", ...message.address, type: "text", text: { body } });

/** One question, with the chat so far, to one answer. */
export async function askClaude(messages: Anthropic.Beta.BetaMessageParam[]): Promise<string> {
  const response = await new Anthropic({ timeout: 45_000, maxRetries: 1 }).beta.messages.create({
    model: "claude-opus-5-6",
    max_tokens: 4000,
    output_config: { effort: "low" },
    system: [{ type: "text", text: buildSystemPrompt(), cache_control: { type: "ephemeral" } }],
    messages,
    // If a safety filter wrongly declines, another model answers in the same call.
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
  });
  const text = response.content.flatMap((block) => (block.type === "text" ? [block.text] : [])).join("");
  if (response.stop_reason !== "end_turn" || !text.trim()) {
    throw new Error(`Claude stopped with ${response.stop_reason}`);
  }
  return toWhatsApp(text);
}

interface Chat {
  messages: { role: "user" | "assistant"; content: string }[];
  /** When each message answered in the last 24 h came in. */
  asked: number[];
  lastAt: number;
  /** The guest's previous message, so answers go out one at a time, in order. */
  queue: Promise<void>;
}

// ponytail: chats live in this one server process, so a deploy or restart forgets
// them (the guest just gets greeted again). Move to a database if the site ever
// runs more than one process or Ethan wants to read past chats.
const chats = new Map<string, Chat>();
const seen = new Map<string, number>();
let allAsked: number[] = [];

function forgetOld(now: number) {
  for (const [guest, chat] of chats) if (now - chat.lastAt > 24 * HOUR) chats.delete(guest);
  for (const [id, at] of seen) if (now - at > 24 * HOUR) seen.delete(id);
  allAsked = allAsked.filter((at) => now - at < 24 * HOUR);
}

/** Answers one guest message. Never throws: a failure is logged and apologized for. */
export function handleMessage(message: Incoming): Promise<void> {
  const now = Date.now();
  forgetOld(now);
  // Meta repeats deliveries for days; answer each message once, and only while
  // the 24-hour reply window is open.
  if (seen.has(message.id) || !(now - message.sentAt < WINDOW)) return Promise.resolve();
  seen.set(message.id, now);

  const chat = chats.get(message.guest) ?? { messages: [], asked: [], lastAt: now, queue: Promise.resolve() };
  chat.lastAt = now;
  chats.set(message.guest, chat);
  chat.queue = chat.queue.then(() => answer(message, chat)).catch((error) => {
    // Message only: never log what a guest wrote or their number.
    console.error("[whatsapp]", error instanceof Error ? error.message : "unknown error");
  });
  return chat.queue;
}

async function answer(message: Incoming, chat: Chat): Promise<void> {
  const now = Date.now();
  chat.asked = chat.asked.filter((at) => now - at < 24 * HOUR);
  if (chat.asked.length >= GUEST_LIMIT || allAsked.length >= TOTAL_LIMIT) {
    // Say it once, then go quiet for a day: replies past Meta's free tier cost money.
    if (chat.asked.length > GUEST_LIMIT) return;
    chat.asked = Array(GUEST_LIMIT + 1).fill(now);
    return sendText(message, TROUBLE);
  }
  chat.asked.push(now);
  allAsked.push(now);
  if (message.text === null) return sendText(message, TEXT_ONLY);

  // Blue ticks and "typing…". Cosmetic, so a failure here must not cost the answer.
  void post(message, { status: "read", message_id: message.id, typing_indicator: { type: "text" } }).catch(() => {});

  const isFirst = chat.messages.length === 0;
  const messages = [...chat.messages, { role: "user" as const, content: message.text }];
  let reply: string;
  try {
    reply = await askClaude(messages);
  } catch (error) {
    await sendText(message, TROUBLE);
    throw error;
  }
  // Remembered only once sent. Even length, so it always starts with the guest.
  await sendText(message, isFirst ? `${GREETING}\n\n${reply}`.slice(0, 4096) : reply);
  chat.messages = [...messages, { role: "assistant" as const, content: reply }].slice(-HISTORY);
}

import { after } from "next/server";
import { handleMessage, isFromMeta, parseWebhook } from "@/lib/whatsapp/bot";

/**
 * Meta's WhatsApp webhook (docs/whatsapp-bot.md). Without its four keys in the
 * environment, it answers 503 and does nothing.
 */
const KEYS = ["ANTHROPIC_API_KEY", "WHATSAPP_TOKEN", "WHATSAPP_APP_SECRET", "WHATSAPP_VERIFY_TOKEN"];
const isOn = () => KEYS.every((key) => process.env[key]);
const off = () => new Response("WhatsApp assistant is not set up", { status: 503 });

/** Meta calls this once, when the webhook is saved in its dashboard. */
export function GET(request: Request) {
  if (!isOn()) return off();
  const query = new URL(request.url).searchParams;
  const ok =
    query.get("hub.mode") === "subscribe" &&
    query.get("hub.verify_token") === process.env.WHATSAPP_VERIFY_TOKEN;
  return ok
    ? new Response(query.get("hub.challenge") ?? "", { headers: { "Content-Type": "text/plain" } })
    : new Response("Forbidden", { status: 403 });
}

export async function POST(request: Request) {
  if (!isOn()) return off();
  const body = await request.text();
  if (!isFromMeta(body, request.headers.get("x-hub-signature-256"), process.env.WHATSAPP_APP_SECRET!)) {
    return new Response("Forbidden", { status: 403 });
  }
  let messages;
  try {
    messages = parseWebhook(JSON.parse(body));
  } catch {
    return new Response("Bad request", { status: 400 });
  }
  // Tell Meta "got it" right away, then think: slow answers make it redeliver.
  after(() => Promise.all(messages.map(handleMessage)));
  return new Response("ok");
}

# The WhatsApp assistant

Answers booking questions and FAQs on WhatsApp, day and night, and sends people to the right Cal.com link. It runs inside this website; there is no other server or service to look after.

- **What it knows** comes from `content/home.ts`, `content/site.ts` and `content/gongfu.ts`, the same text the site shows. Change a price or policy there and the bot knows it in the same deploy.
- **Its rules** (tone, what it must never promise) are in `lib/whatsapp/knowledge.ts`.
- **What it can't do:** see the calendar, book, move, cancel or refund. It sends the booking link, or Ethan's number, email and intro call.
- It is off until the four keys below exist.

## Turning it on

Meta's screens change often; the names below are from December 2026.

**You need:** a phone number for the bot that is **not in use on WhatsApp** (a number already on WhatsApp must first be deleted from it, so don't use Ethan's own), a payment card, and a Claude Console account with credit.

1. **Publish the site** with this code. The privacy page, https://theredflyingdragon.com/privacy, must be live before step 2.
2. **Create the Meta app.** developers.facebook.com → My Apps → Create App → "Connect with customers through WhatsApp". Pick or create the business portfolio. In App settings → Basic, paste the privacy page address.
3. **Collect the keys** and save each as a secret in GitHub: repo → Settings → Secrets and variables → Actions → New repository secret. Never paste them in a chat or a file.

   | Secret | Where it comes from |
   |---|---|
   | `ANTHROPIC_API_KEY` | platform.claude.com → API keys. Set a monthly spend limit there too. |
   | `WHATSAPP_APP_SECRET` | Meta app → App settings → Basic → App secret |
   | `WHATSAPP_TOKEN` | business.facebook.com → Settings → System users → add one, give it full control of the app and of the WhatsApp account → Generate token with `whatsapp_business_messaging`, `whatsapp_business_management` and `business_management`. Choose "never expires" if it is offered. If only 60 days is, set a reminder: the bot goes silent when it expires. |
   | `WHATSAPP_VERIFY_TOKEN` | Make one up: a long password of letters and numbers only |

4. **Send the keys to the server.** GitHub → Actions → `deploy` → Run workflow, on `main`. (It must be a run after the one that first published this code, which installs the new key handling.)
5. **Connect the webhook.** Meta app → WhatsApp → Configuration. Callback URL `https://theredflyingdragon.com/api/whatsapp`, verify token as above, Verify and save, then subscribe to **messages**.
6. **Try it with Meta's free test number** (API Setup page): add your own phone as a recipient and write to the test number.
7. **Go live.** Add the real number and verify it by text or call, add the card in WhatsApp Manager, and publish the app. Since October 1, 2026, Meta stops delivering replies for businesses with no card on file, even inside the free 1,000 a month.
8. **Show it on the site.** Put the number in `SITE.contact.whatsapp` (`content/site.ts`), digits only. The "Ask on WhatsApp" links then appear in the footer and under the contact form.

## Costs

- **WhatsApp:** 1,000 replies a month free per number, then Meta's published rate per message.
- **Claude (Opus 5.6):** $4 per million tokens read, $20 per million written. Billed to the Claude Console account.
- Built-in brakes: 40 messages a day per guest and 500 a day in total (`lib/whatsapp/bot.ts`).

## If it goes quiet

| Look at | Meaning |
|---|---|
| https://theredflyingdragon.com/api/whatsapp says "not set up" | A key is missing: redo step 4. "Forbidden" is normal. |
| Guests get "I can't answer right now" | Claude's side: credit, spend limit or key |
| No reply at all | Meta's side: token expired, no card on file, or not subscribed to **messages** |
| On the server: `pm2 logs tai-tea` lines starting `[whatsapp]` | The exact error, without the guest's words or number |

## Checking it

```bash
npx vitest run lib/whatsapp
```

With `ANTHROPIC_API_KEY` set, that also asks the real Claude nine typical and tricky questions (a few cents) and prints the answers.

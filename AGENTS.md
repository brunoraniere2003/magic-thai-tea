<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Editing and publishing this site

See `../CLAUDE.md` (in ~/Projects) for how this site and entertheteatemple.com fit together, and the facts both must agree on.

This repo is the live site **theredflyingdragon.com**. Ethan edits it with Claude.

## Publishing

- **Edit on `main`, commit, and `git push origin main`.** That's it: the site updates by itself in about a minute (at most ~5 if GitHub is slow: the server also checks `main` on its own). No branches, no pull requests.
- If the new version fails to build or start, the server keeps the previous one online and the error shows in GitHub, Actions, `deploy`. Fix it and push again.
- To undo something that went live: `git revert <commit>` and push.

## Where things live

| To change | Edit |
|---|---|
| Home page text: hero, Why me, the three ways to book and their prices, How booking works + policy, reviews (with their experience tags), Taste it first, About, contact, Tea List, tea starter kits (hidden until `enabled: true`) | `content/home.ts` |
| Site name, header links + phone menu, the "Pick a time" button, the Cal.com booking links (`SITE.cal`), the team-event price, the Silk & Jade lines, the disclaimer and 988 line, the Tea List destination, contact email/SMS, Instagram and The Third Steep links, SEO | `content/site.ts` |
| The 10%-off popup: words and on/off (`HOME.teaPopup`). See it while it's off: add `?popup=preview` to any address | `content/home.ts` |
| Where Tea List signups go: MailerLite once `SITE.newsletter.mailerlite` is filled in, Netlify until then | `content/site.ts` |
| The gongfu tea page | `content/gongfu.ts` |
| Easter eggs (dragon, secret word, gong, third steep, console teapot) and the family-and-friends page | `components/eggs/`, `app/inner-room/page.tsx` |
| Button look (brass line, slow glow, sheen) | `.btn-lux` / `.link-lux` in `app/globals.css` |
| The WhatsApp assistant: its rules (its facts come from `content/`) and how to turn it on | `lib/whatsapp/knowledge.ts`, `docs/whatsapp-bot.md` |
| Photo captions | `content/captions.ts` |
| Photos | `public/images/` (then point to them from `content/`) |

## Booking (spec 039)

Every "Pick a time" opens a paid Cal.com event (pick a time, then pay). The links live in `SITE.cal`. A link still pointing at the intro call means that paid event isn't set up yet.

## Please don't

- Put a `book.stripe.com` link on the site (those are private, sent after a conversation).
- Put a secret key in the code. Payment happens on Cal.com (sessions) and, once the starter kits are on, on Stripe payment links.
- Publish anything private from the calendar: client names, private sessions, addresses.
- Link to entertheteatemple.com. It redirects here; everything it sold is on this site now.
- Put the discounted booking links, the postal address or anyone's email address in this repo. It is public.
- Turn the popup on before the MailerLite welcome email has passed its test (a unit test also blocks it while `mailerlite` is empty).
- Start a second newsletter list. The Tea List form here posts to the Tea Temple's Netlify form `tea-list` at `/tea-list`, the one Temple path kept out of its redirect.

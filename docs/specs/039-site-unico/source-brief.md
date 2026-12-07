# Fonte: brief do Ethan, 2026-12-07 (cópia integral, imutável)

> Colado pelo Ethan na sessão de 2026-12-07. Origem declarada: auditoria de marca da Hannah Vhugen + plano de integração dele. Não editar: mudanças de rumo entram em `requirements.md` ou num ADR.

---

# Website merge: one site for The Red Flying Dragon

**From:** Ethan · **Date:** Dec 7, 2026
**Source:** a brand audit by Hannah Vhugen (social media / inbound marketing) plus my integration plan built from it. Treat this prompt as the copy and content spec for this build. Copy wording in here is final unless it is marked as a placeholder.

---

## 1. The goal

Merge **entertheteatemple.com** into **theredflyingdragon.com** so there is one website, one booking flow, and one offer story. Right now people land on my dot.card or Instagram, see two sites, and don't know which one to click. After this build:

- theredflyingdragon.com is the only site.
- Everything people can book is on it, and booking works as **pick a time, then pay**.
- The page leads with one offer: **Private & executive tea and movement immersion.**
- entertheteatemple.com 301-redirects to theredflyingdragon.com.

Who I'm selling to (use this to judge every copy and design choice): founders, managing partners, creative directors and affluent wellness hosts, ages 35–58, mostly SF/Bay Area. They value depth over flash, they're tired of alcohol-centered networking and generic spa wellness, and they collect rare cultural experiences. They care about **saving time, long-term value, and real credibility.** They and their assistants should never have to hunt for a price or fill out a clunky form.

## 2. How to work

- Follow your usual process in this repo: open a new spec folder (next number after the latest) with requirements and tasks, and record an ADR for the merge and for the booking change.
- **Deploy:** I've approved pushing to `main` once lint, typecheck, unit tests, build and E2E all pass. Every push to `main` goes live, so only push complete, working states. Send me desktop and mobile screenshots of the live page when it's up.
- **Keep the deploy health check working.** It looks for the text "Join the Tea List" on the homepage. Keep that heading, or update the check in the same commit.
- **Design:** use the frontend-design approach we've used before. Keep the existing dark, warm, oak-toned look. Avoid template tells: no 01/02/03 numbering on things that aren't steps (the menu overlay has this now), no identical card grids, no gradient washes, and no "↗" or "→" on every button. Sentence case. Mobile first. Visible focus states, accessible contrast, reduced motion respected.
- **Copy voice:** a thoughtful college student. Clear, warm, human. No hype, no wellness-guru words, nothing that sounds AI-written.
- **No negatives.** Rewrite every "no…", "don't…" and "if you want…" as a plain positive statement. The one exception is the legal disclaimer in section 4.9.
- **Privacy:** never show guest faces unless I've confirmed consent. Use setup, hands, tea and space shots.
- When something below depends on me (a link, a photo, a tag), build the slot, keep it hidden or use the stated fallback, and list it in a "Needs Ethan" note at the end. Don't block the build on it.

## 3. What exists today (verify against the code)

**theredflyingdragon.com (this repo):** nav (Teams, Tea, Tai Chi, Shop → Tea Temple, Contact, Newsletter); a numbered menu overlay with a "Book an intimate session" box; a team-events hero; "Tea for your team" with a Cal.com 15-min intro call (`cal.com/redflyingdragon/intro-call-with-the-red-flying-dragon`); team testimonials; About; "Two ways in"; Tea Ceremony; Tai Chi; Yin & Yang; more testimonials; Shop (links out to the Tea Temple); contact form with booking policy; Upcoming Tai Chi Sessions; Join the Tea List; Connect (IG embed, The Third Steep link currently pointing to the guest intake form); footer; extra pages `/gongfu-tea-san-francisco` and `/inner-room`.

**entertheteatemple.com:** tastings for 1–5 guests (Quiet Cup / Settle In / The Full Temple); online sessions; a shop with 15g single teas and glass teaware; gatherings; About; testimonials; questions and policies; a "Pay and pick a time" Stripe flow (pay first, then pick a time); a 988 crisis notice. Pull from this site anything the merged site needs before redirecting it.

## 4. The merged page, section by section

Build one page in this order. Anchors are suggestions.

### 4.1 Hero (`#top`)

- **Headline:** Private & executive tea and movement immersion
- **Subline:** Taiwanese gongfu tea and Yang 37 Tai Chi from a Taipei-trained practitioner. I bring the full ceremony to your home, office or retreat. You leave calmer, sharper, and with a practice you keep.
- **Primary button:** Pick a time → `#book`
- **Secondary text link:** Planning for a team? Book a 15-min call → the Cal.com intro call
- One strong image of a tea setup, cropped horizontal. Spend the page's single bold design move here.

### 4.2 Why me (`#lineage`)

Credentials written for someone who has never heard of any of this:

- **5th-generation Yang 37 Tai Chi.** Yang-style Tai Chi is one of the main family lineages of the art. "5th generation" means I learned it in an unbroken teacher-to-student line. Trained in Taipei under my teacher, Sifu Chen.
- **4th-generation Whooping White Crane.** A Southern Chinese martial art from Fujian, learned from the same teacher.
- **Gongfu tea apprentice** in Taiwan and Los Angeles. I work directly with growers and importers of high-mountain Taiwanese oolong.
- **East Asian Studies** background, so I can explain the history and culture behind every cup, not just pour it.
- **Tea partner badge** (see 4.2a).

Check these one-line lineage explanations against existing site copy. If anything conflicts, keep the existing wording and flag it for me.

#### 4.2a Tea partner badge

The owner of Silk & Jade Teahouse has given me written approval to show his endorsement on the website and in public. Present it as a quiet mark of quality, not a sales badge. Use a small, refined treatment: a thin rule or seal-like mark, small caps or a light serif, set near the lineage list and repeated once in the footer.

- **Badge line:** Endorsed by Silk & Jade Teahouse
- **Supporting line (under the badge or in the lineage list):** Every tea I pour is sourced from Silk & Jade Teahouse and served with the house's blessing.
- **Footer version:** Teas sourced from Silk & Jade Teahouse, with their endorsement.

Spell it exactly "Silk & Jade Teahouse". Add a "Needs Ethan" item for a logo file, in case the teahouse wants its mark shown. Text only until then.

### 4.3 Three tracks (`#book`)

One section, three tracks, each with its own button. Virtual sits underneath as a quieter fourth option.

Lead-in line: I bring the entire ceremonial setup, rare teas and instruction to you. Nothing for you to plan.

**Private Residences** (1–5 guests, at my tea room in SF or your home)
> A gongfu tea ceremony at home, for you and up to four guests. An hour of real stillness that leaves your attention sharper for the rest of the week.

| Tasting | Length | What's poured | Price (whole group) |
| --- | --- | --- | --- |
| Quiet Cup | 45 min | One oolong | $130 |
| Settle In | 90 min | Two oolongs, plus 15g of tea to take home | $220 |
| The Full Temple | 2 hrs | Unlimited oolongs, rare ones included, plus 15g to take home | $320 |

Button: **Pick a time** → the matching Cal.com paid event (see section 5).

**Executive Retreats** (teams and offsites, 6+ guests)
> A high-trust alternative to the usual team dinner or golf day. Shared stillness, guided Tai Chi and rare oolongs break down status barriers and keep a team aligned long after the retreat ends.

About 2 hours · 6 guests minimum · $125 per guest · Tai Chi optional
Button: **Book a 15-min call** → Cal.com intro call. Then I send a written proposal.

**Bespoke Events** (weddings, milestone dinners, venue residencies)
> A grounding ritual your guests will talk about for years, paired with rare single-origin teas they can't simply buy online.

Quoted per event.
Button: **Plan your event** → contact form (`#contact`), with event type preset to the matching option.

**Virtual (secondary, smaller treatment)**
> From anywhere: a private video session of 1–2 hours, with a tasting set mailed ahead so we brew the same tea. $210 for up to 5 screens. Book at least 7 days ahead so your tea arrives in time.

Button: **Pick a time** → Cal.com paid virtual event.

### 4.4 How it works

Three steps, a real sequence, so numbering is fine here:
1. Pick a time that works for you.
2. Pay securely to confirm.
3. I arrive with everything. Blankets and pillows provided for a comfortable rest.

Booking policy, worded as stated:
- Cancel 72 hours or more ahead for a full refund.
- Inside 72 hours, you get one free reschedule.
- Missed sessions are non-refundable.
- For locations beyond 15 miles of San Francisco, a travel fee of $25 plus $1 per mile applies.
- Everyone is welcome; tea knowledge is optional.

### 4.5 Testimonials (`#testimonials`)

Replace the two separate testimonial blocks with **one swipeable slider**: arrows, swipe on mobile, keyboard accessible, no autoplay.

Each card carries: the quote · name · role · an **experience tag** (Private Residence / Executive / Event or Wedding / Virtual / Travel).

Current testimonials to carry over, with their existing quotes:
- Cathy Cao, Founder (tag: Executive)
- Lucy Shen, Brand Marketing Manager (tag: Executive)
- Sydney Devlin, Social Media Manager (tag: Needs Ethan)
- Doug Richard, Brand Designer (tag: Needs Ethan)
- Dana (role and tag: Needs Ethan)
- Mary T. (role and tag: Needs Ethan)

Store testimonials as content data so I can add new ones without touching components. Hide the tag when it's empty. I'm collecting more now.

### 4.6 Taste it first (`#free`)

This replaces the Tea Temple's "If cost is in the way" block. Don't port that block.

> **Taste it first.** Sit in on a free session anytime: steep along with me on Instagram, or pull up a chair at The Third Steep.

Buttons: **Watch on Instagram** → instagram.com/theredflyingdragon · **Watch The Third Steep** → https://www.youtube.com/@TheThirdSteep

### 4.7 About (`#about`)

Use this text as written:

> I'm Ethan Holtzman, a 5th-generation Yang 37 Tai Chi and 4th-generation Whooping White Crane practitioner. I trained in Taipei under my teacher, Sifu Chen, apprenticed in gongfu tea in Taiwan and Los Angeles, and studied East Asian Studies.
>
> I didn't come to this as a hobby. For a long time my body and my emotions felt out of sync, and peace was hard to find. Tai Chi was the first thing that helped, and martial arts led me to tea. When I brought the two together, I found contentment, community, and a practice I can come back to anywhere.
>
> Now I get to watch the same thing happen for other people: guests who tear up mid-session because they haven't felt that calm in years. That's why I do this. Heal myself first, then share what worked.

Keep the existing About photo, or use a horizontal tea-room shot if it reads better.

### 4.8 Practice with me (Tai Chi classes)

Keep the existing Upcoming Tai Chi Sessions block and its "Ask to join a class" link. Move it below About so it doesn't compete with the three tracks. Keep the Yin & Yang (Tea + Tai Chi) idea, folded into Executive Retreats and Private Residences as "Tai Chi optional". It no longer needs its own section.

### 4.9 Contact, newsletter, footer

- **Contact form:** keep the existing form. Event type options must line up with the tracks: Private Residence, Executive Retreat, Bespoke Event / Wedding, Virtual, Other.
- **Join the Tea List:** keep as is.
- **Footer:** Instagram · The Third Steep (YouTube channel; add a small secondary "Be a guest on the show" link to the intake form at forms.gle/XpMsct5TxJ4aDL8b6) · email flyingdragontea@gmail.com · Text Ethan · the Silk & Jade footer line.
- **Disclaimer:** carry over the Tea Temple notice that sessions aren't therapy, medical treatment or crisis care, plus the 988 crisis line. This is the one allowed negative. Because the copy talks about recovery and focus, keep this visible in the footer.
- **Every platform links to every other:** website ↔ Instagram ↔ The Third Steep, all one tap away.

### 4.10 Shop

**Hide the shop entirely for now.** Remove the Shop nav item, the "Take the tea home" section and every link to entertheteatemple.com/#shop. Leave the Stripe products alone in Stripe; just stop linking to them.

Prepare a **Tea Starter Kits** section in content data, not rendered, behind a flag I can switch on later. It has three tiers:
1. **The Daily Practice Kit**: teaware set, curated teas, a brewing card
2. **The Lineage Kit**: the premium vessels and bottles I brew with, plus teas
3. **The Turnkey Kit**: everything from zero (kettle, gaiwan, cups, tea tray, teas), with a virtual session included

Each tier has fields for price, photo, Stripe link and an optional "+ virtual session" price. Leave all of them empty until I send them.

### 4.11 Navigation

Short and clear: **Book** (`#book`) · **Why me** (`#lineage`) · **Reviews** (`#testimonials`) · **About** (`#about`) · **Contact** (`#contact`), with a persistent **Pick a time** button. Drop the numbered menu overlay and the Tea Temple box.

## 5. Booking: Cal.com + Stripe

Booking order is **pick a time → pay → confirmed**. Remove every "pay first, then pick a time" flow.

- Use my existing Cal.com account (`cal.com/redflyingdragon`) and its Stripe payment app. Check in Cal.com that paid event types work with my connected Stripe account before wiring anything.
- Event types needed (create them if you have access; otherwise give me exact setup steps):
  - Quiet Cup, 45 min, $130
  - Settle In, 90 min, $220
  - The Full Temple, 2 hrs, $320
  - Virtual Session, up to 2 hrs, $210, minimum notice 7 days
  - Intro Call, 15 min, free (already exists)
- Each paid event asks for: number of guests (1–5), address or "your tea room", phone, notes. Cancellation policy text as in 4.4.
- Use an inline Cal.com embed or popup on the page, whichever loads lighter and doesn't hurt LCP/CLS. Fallback: plain links.
- If the paid event links don't exist yet when you build, point every **Pick a time** button at the intro call and list the setup steps under "Needs Ethan".

## 6. Redirect the old domain (after the merged site is live)

1. Confirm the merged page is live and working, Cal.com links included.
2. Find where entertheteatemple.com is registered and hosted, and set a **301 redirect** for the root and all paths, www included, to https://theredflyingdragon.com/. If it runs on the same VPS, do it in Caddy and **touch nothing else on that server**. Other projects' containers live there.
3. Point the extra pages `/gongfu-tea-san-francisco` and `/inner-room` at the new anchors, and apply the same copy rules to them.
4. Update SEO title and description to the new positioning, e.g. "Private tea and Tai Chi immersion in San Francisco | The Red Flying Dragon".
5. Tell me when it's done so I can update my dot.card and Instagram link.

## 7. Copy fixes checklist (apply everywhere, including the extra pages)

| Find | Replace with |
| --- | --- |
| "No travel fee within 15 miles of SF. Past that it's $25 plus $1 per extra mile, so text me before you book…" | "For locations beyond 15 miles of San Francisco, a travel fee of $25 plus $1 per mile applies." |
| "Blanket, pillows, rest, if you want them" | "Blankets and pillows provided for a comfortable rest." |
| "If cost is in the way… I don't want money to be the reason you don't come." | Remove; replaced by section 4.6 |
| "Pay first (have a code? enter it at checkout), then pick a time…" | "Pick a time" (payment happens inside Cal.com) |
| "Talk, or don't" | "Talk as much or as little as you like" |
| "No tea knowledge needed" | "Tea knowledge optional" |
| Words like nourishing, relaxing, pamper | Recovery, focus, clarity, lineage, ritual |

## 8. Done means

- [ ] One page at theredflyingdragon.com, in the section order above, live
- [ ] Every booking button follows pick a time → pay (or the intro-call fallback)
- [ ] No link anywhere points to entertheteatemple.com
- [ ] entertheteatemple.com 301-redirects here
- [ ] Shop hidden; Starter Kits ready in content behind a flag
- [ ] Testimonial slider with tags
- [ ] Silk & Jade endorsement shown in lineage and footer
- [ ] All copy fixes applied; no stray negatives besides the disclaimer
- [ ] Lint, typecheck, tests, build, E2E green; LCP/CLS no worse than before
- [ ] Desktop and mobile screenshots sent to me
- [ ] A short "Needs Ethan" list: Cal.com paid links (if not created), testimonial tags and roles, Silk & Jade logo (optional), Starter Kit details, any photos you want swapped

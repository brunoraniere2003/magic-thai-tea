# 040 · Outreach upgrade: inventory, sections, change plan

Status: **plan approved 2026-12-18**, with hero H1, About A1 and the defaults in E1-E4. In preview; nothing on the live site, the Tea Temple or Cal.com has changed. Nothing goes live before "ship it".

---

## A. Design inventory (what every change must reuse)

### Colors
| Token | Value | Used for |
|---|---|---|
| stage | `#14100d` | page ground |
| ink | `#1f1813` | panels, review cards, "Taste it first" band |
| crimson | `#4a0f0e` | Executive band, 茶 tile |
| cream | `#f1e9d8` | headings, main text |
| stone | `#b8aa93` | secondary text, hairlines (10-45% opacity) |
| gold | `#d9a253` | primary button line, prices, rules |
| jade | `#8fb59a` | focus ring on form fields |
| seal | `#a3261b` | 紅飛龍 seal only |
| alert | `#f0b9a8` | form errors |
| tea, amber, tea-cream, mist | `#6e8b6a` `#c99a4e` `#ede3d0` `#9daab2` | accents; tea-cream is the button label |
| Silk & Jade green | `#13241b` | partner section and footer band |
| Paper card | ground `#ede4d3`, panel `#e6dcc8`, text `#1f150e`, secondary `#5a4a3a`, gold `#7a4e10`, jade `#3f6b4e` | private tastings card |

Textures: film grain at 3.5% over the page, steam over the hero photo, a dark fade on the Tea List photo.

### Type
| Role | Font | Size (phone / desktop) |
|---|---|---|
| Hero h1 | Fraunces 300, SOFT 50 | 2.6rem / 5.25rem, line height 1.02 |
| Section h2 | Fraunces 400 | text-3xl / text-5xl (Tai Chi and Taste it first: 3xl / 4xl; Tea List: 4xl / 5xl) |
| Booking h3 | Fraunces 400 | text-3xl / text-4xl (Virtual: xl / 2xl) |
| Quotes | Fraunces 300 italic | text-lg |
| Prices, terms | Fraunces 400 | text-2xl (prices), text-3xl (terms) |
| Body | Inter 400 | text-base / text-lg, relaxed |
| Small notes | Inter 400 | text-sm |
| Labels (`.label`) | IBM Plex Mono 400 | 0.8125rem, uppercase, 0.12em tracking |
| Buttons | Inter 500 | 0.75rem, uppercase, 0.2em tracking |

### Components
- **Buttons:** `.btn-lux` (brass line), `.btn-lux-quiet` (stone line), `.link-lux` (text link with a hairline). Pill shape, 44px minimum height.
- **Form fields:** `rounded-xl`, thin stone line, stage ground, jade focus ring; one select with a chevron; phone field with flags. **There is no checkbox on the site today.**
- **Blocks:** SectionHeading, paper ledger, oxblood band with a terms grid, brass left-rule block, review card, PhotoGallery rail with full-screen viewer, hairline list, dot list (footer policy), Figure, round arrow buttons.
- **Corners:** full (buttons), xl (fields), 2xl (Tea List photo), sm (cards and photos).

### Spacing
Gutter `px-6`. Sections `py-20` phone, `py-28` desktop (Contact 24 / 32). Widths: 7xl hero, header and footer; 6xl sections; 4xl Tai Chi; 3xl Contact; 2xl prose. Gaps on the 4px scale.

### Motion
Easing `cubic-bezier(0.22, 1, 0.36, 1)`. Fade and 24px rise on scroll, once. Line-by-line headings. About photo parallax. Button hover 400ms with one sheen. 12s hero steam. All of it stops under reduced motion.

---

## B. Sections, in current order

| # | Section | Anchor | Notes |
|---|---|---|---|
| 0 | Header | - | seven links + "Pick a time" |
| 1 | Hero | `#top` | |
| 2 | Why Me | `#lineage` | |
| 3 | Book | `#book` | Private residences, Executive retreats, Bespoke events, Virtual sessions |
| 4 | Reviews | `#testimonials` | six reviews |
| 5 | Tales from the tea table | `#tales` | ten photos |
| 6 | Silk & Jade | `#silk-and-jade` | story, six oolongs, six photos |
| 7 | Taste it first | `#free` | |
| - | Starter kits | `#kits` | hidden by a switch |
| 8 | About | `#about` | |
| 9 | Tai Chi classes | `#classes` | already directly above Contact |
| 10 | Contact | `#contact` | |
| 11 | Tea List | `#tea-list` | |
| 12 | Footer | `#booking-policy` | Silk & Jade band, links, booking policy, disclaimer + 988 |

The order stays exactly as it is. No section moves.

---

## C. Change plan

Types: **T** text only · **N** new block or field from existing styles · **M** moved or removed · **I** invisible to visitors · **OK** already done, no change

### Part 1: must-fix

**1. Booking policy (T, N).** Footer policy becomes three groups in the same three columns and dot list, each under an existing `.label`: "Private and virtual sessions" (your 5 lines), "Team sessions, weddings and events" (your 4 lines), "Travel". Your wording, word for word. "Everyone is welcome; tea knowledge is optional." stays, at the end of the Travel column.

Other places that state the old 72-hour refund rule:
- Under the tastings. New: "Pick a time, then pay securely to confirm. With 48 hours' notice, reschedule free or cancel for a full credit."
- Cal.com descriptions of Quiet Cup, Settle In, The Full Temple and Virtual. New last line: "Reschedule free with 48+ hrs' notice, or cancel for a full credit, good for 6 months. Inside 48 hrs, sessions are non-refundable and can't be rescheduled, but you can send a friend."
- Cal.com **settings** on the same four events: automatic refund at 3+ days ahead is on, and there is no reschedule cutoff. Refund goes off; reschedule notice becomes 48 hours.

**2. Bespoke (T).** "Quoted per event." becomes "Weddings, milestone dinners and venue residencies from $1,500. Every event gets a custom quote." The button becomes "Plan an event" and opens the 15-minute call (today it goes to the contact form). The small label above it repeats "Weddings, milestone dinners, venue residencies", so it becomes "San Francisco & the Bay Area".

**3. Executive (T).** The label becomes "Groups of 6–40, at your office or a venue". Under the terms: "A team of 12 is $1,500." The button already reads "Book a 15-min call".

**4. Health and outcome claims (T).** Seven found:

| Where | Now | Proposed |
|---|---|---|
| Hero | "You leave calmer, sharper, and with a practice you keep." | see the two options in D |
| Private residences | "An hour of real stillness that leaves your attention sharper for the rest of the week." | "A gongfu tea ceremony, poured for you and your friends. People put their phones down, talk, and leave calmer than they arrived." |
| Executive | "...break down status barriers and keep a team aligned long after the retreat ends." | "An alternative to the usual team dinner or golf day. Rare oolongs, guided Tai Chi and two hours away from screens give your team time to actually talk." |
| About, 2 | "improved focus and cognition" | removed from the sentence |
| About, 3 | "a clear head that is more resilient to daily distractions" | "Now I get to share that with other people." |
| About, 4 | "where a spa day wears off by Monday... a lifelong toolkit for stress, balance and focus" | "For hosts and teams, a session is time away from screens, with no awkward small talk, rooted in a lineage your guests will remember." |
| Gallery caption, photo 6 | "Left and Right brain coherence? Count me in!" | removed (see 5) |

The disclaimer and 988 line stay as they are.

**5. Copy errors (T).**
- Photo 6: "Allow me to demonstrate the special technique."
- Photo 7: "Tea service at a private gathering in Atherton."
- "Phone (optional)": a real space in every optional label. It already looks spaced on screen; copied text and screen readers run it together.
- **Eswatini, not a City field.** The dropdown is the phone number's country code, so swapping it would break the phone field, and "Event location" already asks for the city.

**6. Reviews (M).** Remove Doug Richard from the paper card and Cathy Cao from the Executive band; both stay in Reviews. Cathy and Lucy are already first. Dana and Mary T. stay last, unchanged, until you send details.

**7. Galleries (I, T).** There is one "Tales" gallery on screen. The second copy is its full-screen viewer, which sits hidden in the page code. It will load only when someone taps a photo: same look, no duplicate. The Silk & Jade photo row stays, as part of the endorsement. Every photo already has alt text; photo 3 is wrong (says four guests, shows three and you) and gets fixed, and photo 9 will mention the tea bags.

**8. Tai Chi classes (T).** Already under "Practice with me", directly above Contact, so nothing moves. Labels become "In person (location shared on signup)" and "Online". The intro's "Dates, times, and locations below" becomes "Days and times below." "(Online Class)" comes off the Daily 10 title, since the label says it. The signup link stays. Friday: see E3.

### Part 2: merge
- **Redirect (I).** Every old URL, `/book` included, already 301s here, but to the top of the page. It will go to `/#book`. `/tea-list` stays outside the redirect or Tea List signups stop arriving.
- **Booking flow (OK).** Each tasting button opens its own Cal.com calendar in one click; payment is Stripe inside Cal.com. I have not run a paid test booking.
- **Prices (OK).** Visible in Book. None added to the hero.
- **Shop (OK).** Hidden by one switch (`enabled: false` in `content/home.ts`), easier to turn back on than commented-out code.
- **About (T).** See D.
- **Silk & Jade (OK).** Untouched.

### Part 3: content
- **Helper line (N)** above the three tiers, in the small note style: "For you and up to 4 friends, at my SF tea room or your home. Prices are for the whole group." The note below then only says "Tea snacks are always on the table."
- **"What a session feels like" (N)** goes where Doug's quote was in the paper card, as a label and body text:
  > I warm the pot, rinse the leaf, and pass it around so you can smell it open up. Then I pour small cups, one short steep after another, and you taste the same tea change each time. Ask me anything, or just sit with your cup. There's nothing you need to know beforehand.
- **Hero buttons (T).** "Book a session" and "Book a 15-min call".
- **Why Me (OK).** No line runs long. No change.

### Part 4: outreach
- **Anchors (I).** `/#teams`, `/#events`, `/#reviews` added; `/#book` exists; the old `/#testimonials` keeps working.
- **Event types (T).** Private session, Team / corporate, Wedding or event, Virtual, Other.
- **"How did you hear about me?" (N).** Optional; same select style; arrives in your lead email.
- **Tea List (N).** Adds name (optional) and the checkbox. The Temple's form needs the same two fields first, or Netlify may not record them.
- **Events line (N).** "Planners and venues: ask about referral partnerships." in the small note style.
- **Search and sharing (I).**
  - Title: "The Red Flying Dragon · Private gongfu tea ceremony San Francisco" (keeps the brand first, as you set it)
  - Description: "Private gongfu tea ceremony San Francisco and the Bay Area, with Ethan Holtzman. Taiwanese oolong and Yang 37 Tai Chi at your home, office or event, from $130."
  - Share image exists at the right size but is 732 KB; same picture, compressed.
  - LocalBusiness schema: none today; added with service area and email, no street address.
  - Images: 40 of 41 are lazy-loaded and the hero loads first, which is right. Photos are already resized per screen.

---

## D. Pick one of each

**Hero subheadline** (same length or shorter than today)
- **H1:** "Taiwanese gongfu tea and Yang 37 Tai Chi from a Taipei-trained practitioner. I bring the full ceremony to your home, office or retreat. You leave calmer, with a practice you can keep."
- **H2:** "I brew Taiwanese oolong the slow way and teach the Yang 37 Tai Chi I learned in Taipei. I bring everything to your home, office or retreat. You bring the people."

**About opening**
- **A1, story first:** "For a long time my body and my emotions felt out of sync, and peace was hard to find. Tai Chi was the first practice that helped me reconnect. I trained in Taipei under my teacher, Sifu Chen, and martial arts led me to tea."
- **A2, credentials first:** "I'm Ethan Holtzman. In Taipei I trained under Sifu Chen in Yang 37 Tai Chi (5th generation) and Whooping White Crane (4th generation). I apprenticed in gongfu tea in Taiwan and Los Angeles, and studied East Asian Studies at Occidental College."

Whichever you pick, the other half follows as the second paragraph.

---

## E. Open items for Ethan

1. **Values.** No [DECIDE] blanks were left in the brief. I read them as $1,500 for events and 6-40 for groups.
2. **Hero "Book a session".** It goes to the Book section, where each session has its own one-click calendar. It can't open one calendar without choosing the session for the visitor.
3. **Friday.** Your calendar has two Friday classes: Tai Chi Training at 9:00 am (Mon/Wed/Fri) and Tai Chi Training + Cultivation at 6:15 pm. If both run, both stay. If one ended, delete it in Google Calendar and the site follows within about an hour.
4. **Checkbox.** The site has none, so it would be the browser's own checkbox in the site's brass, with the fields' focus ring.
5. **Reviews.** Full name or role for Dana and Mary T.
6. **Photo permissions.**
   - Tales 3: three guests, faces clear
   - Tales 8: woman on the park bench ("Pwo Pwo"), face clear
   - Tales 5: no face, but the caption names @Millay
   - Tales 4: part of a guest at the left edge
   - Silk & Jade 2: five people with you, **including a young child**
   - Silk & Jade 1 and 4: Joe
   - Silk & Jade 3, 5, 6: people partly in frame
   - Why Me: Sifu Chen
7. **Credits are manual.** As far as I can tell Cal.com won't issue a 6-month credit by itself; you would track them and rebook by hand.
8. **Existing bookings.** Anyone who already paid did so under the 72-hour refund rule. I suggest honoring it for them.
9. **If you cancel.** The new policy doesn't say what the guest gets. Suggested line: "If I have to cancel, you get a full refund."
10. **Virtual.** The site says "From anywhere"; Cal.com says the tasting set ships in the US only. Suggest adding "US addresses" to the site.
11. **Bespoke copy.** It says guests "can't simply buy online" the teas, while every cup comes from Silk & Jade. If they sell them online, that line should change.

## F. Suggestions only (not in the plan unless you say so)
- Make "Event location" optional: today it blocks anyone asking about a virtual session.
- `/book` on theredflyingdragon.com is a 404; point it at `/#book`.
- `public/images/worlds/magic.jpg` is unused but still reachable by its URL. Delete it.

## G. Build and release
1. Build on a local branch, unpushed. Update the tests that pin the old wording.
2. Before and after screenshots, desktop and mobile, of every touched section. The "before" set is taken.
3. After "ship it", in this order: Temple form fields and redirect, the Dragon site, then the four Cal.com events, so the policy matches everywhere within minutes.

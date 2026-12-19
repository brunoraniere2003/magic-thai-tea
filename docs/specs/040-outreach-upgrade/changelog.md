# 040 · Changelog

Built on the local branch `outreach-upgrade`. Not live until "ship it".

## Part 1: must-fix
- **Booking policy:** the new wording, word for word, in three groups in the footer. The line under the tastings matches it.
- **Bespoke events:** from $1,500; "Plan an event" opens the 15-minute call.
- **Executive retreats:** "Groups of 6–40, at your office or a venue".
- **Health and outcome claims:** removed from the hero, Private residences, Executive, About and one photo caption.
- **Copy errors:** demonstrate, Atherton, "Phone (optional)", Eswatini.
- **Reviews:** each one shows once. Doug Richard and Cathy Cao are no longer repeated in Book.
- **Gallery:** each photo is in the page once; the large copies load when someone opens the viewer. Alt text fixed on photos 3 and 9.
- **Tai Chi classes:** the whole section is removed (Ethan, 2026-12-18), including the "Ask to join a class" button. The calendar reader stays in `lib/calendar`, and the section is in git history.

## Part 2: merge
- **Tea Temple:** old links go to `/#book` (in `tea-temple-site`, not pushed). `/tea-list` stays outside the redirect.
- **About:** story first, then credentials.
- Unchanged: Silk & Jade, prices, hidden shop, Cal.com then Stripe.

## Part 3: content
- Helper line above the three tiers.
- "What a session feels like", now in Executive retreats.
- Hero: "Book a session", "Book a 15-min call", and subheadline H1.

## Part 4: outreach
- `/#teams`, `/#events` and `/#reviews` work; `/#book` and the old `/#testimonials` still do.
- Contact form: new event types ("Virtual" hidden for now), "How did you hear about me?", and an optional event location.
- Tea List: optional name and the gatherings checkbox.
- Page title, description, LocalBusiness schema, and a lighter share image (732 KB to 134 KB).

## Added by Ethan during the build
- `/book` on theredflyingdragon.com goes to `/#book`.
- `magic.jpg` deleted.

## Second round (Ethan, 2026-12-18)
- Removed: "A team of 12 is $1,500.", "Then I send a written proposal.", the planners and venues line, and "they can't simply buy online".
- Virtual sessions hidden everywhere: booking strip, policy, contact form, gongfu page description. One switch brings them back: `VIRTUAL_SESSIONS` in `content/home.ts`.
- "What a session feels like" has Ethan's new text, moved from Private residences to Executive retreats because it speaks to teams.
- Policy: "If I have to cancel, you get a full refund." (deposit included for events).
- "Mary T." is now "Mary". Dana stays. Ethan has permission for every photo.
- Fixed: with "Reduce motion" on, a section link could send the visitor back to the top when the page finished loading late (`lib/animations/MotionProvider.tsx`).

## To do at "ship it", in this order
1. Push `tea-temple-site` (form fields, redirect).
2. Merge to `main` and push the Dragon site.
3. Cal.com, on Quiet Cup, Settle In, The Full Temple and Virtual: new policy line (with the full refund if Ethan cancels), automatic refund off, 48-hour reschedule notice.

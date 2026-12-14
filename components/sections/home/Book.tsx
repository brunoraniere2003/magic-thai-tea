import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { CalLink } from "@/components/shared/CalLink";
import { PresetEventLink } from "@/components/shared/PresetEventLink";
import { buttonClasses } from "@/components/ui/Button";
import { HOME } from "@/content/home";
import { SITE } from "@/content/site";

/** One real review, by name, set beside a way to book. */
function BookingQuote({ name, className = "" }: { name: string; className?: string }) {
  const review = HOME.testimonials.find((item) => item.name === name);
  if (!review) return null;
  return (
    <figure className={`border-l border-gold/40 pl-5 ${className}`.trim()}>
      <blockquote className="font-display text-base font-light italic leading-relaxed text-cream/90 sm:text-lg">
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <figcaption className="label mt-3">
        {review.name}
        {review.role ? `, ${review.role}` : ""}
      </figcaption>
    </figure>
  );
}

/**
 * The ways to book (spec 039 R7-R11). Four different surfaces on purpose: a
 * paper ledger for private tastings, an oxblood band for teams, running text
 * for bespoke events, and a low strip for virtual sessions. Every "Pick a
 * time" opens a paid Cal.com event: time first, then payment.
 *
 * The ledger and the team band are what people come here for, so they are on
 * the page the moment you land, with no scroll fade (audit 2026-12-13, #5).
 */
export function Book() {
  const { book } = HOME;
  const { privateResidences: home, executive, bespoke, virtual } = book;
  const { perGuest, minGuests, hours } = SITE.gathering;
  const terms = [
    { figure: `$${perGuest}`, label: "per guest" },
    { figure: `${minGuests}`, label: "guests minimum" },
    { figure: `About ${hours}`, label: "hours" },
    executive.extraTerm,
  ];

  return (
    <section id="book" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading eyebrow={book.eyebrow} title={book.title} intro={book.intro} />
      </div>

      {/* Private residences: the tasting ledger, on paper. */}
      <div className="mx-auto mt-12 max-w-6xl px-6">
        <div className="paper rounded-sm px-5 py-8 sm:px-10 sm:py-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-x-12">
            <div>
              <h3 className="font-display text-3xl text-cream sm:text-4xl">{home.name}</h3>
              <p className="label mt-3">{home.meta.join(" · ")}</p>
              <p className="mt-5 font-sans text-base leading-relaxed text-cream/85">{home.body}</p>
            </div>
            <div className="lg:row-span-2">
              <ul className="divide-y divide-cream/15 border-y border-cream/15" aria-label="Tastings">
                {home.tastings.map((tasting) => (
                  // Phone: name and price on one line, what's poured beside a
                  // compact button. Wider: one row of four.
                  <li
                    key={tasting.name}
                    className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 py-5 sm:grid-cols-[1fr_1.2fr_auto_auto] sm:gap-x-6"
                  >
                    {/* Phone: name and price share the first line. Wider:
                        `contents`, so both become cells of the row. */}
                    <div className="col-span-2 flex items-end justify-between gap-4 sm:contents">
                      <div>
                        {tasting.pick ? (
                          <p className="label mb-2 inline-block whitespace-nowrap rounded-sm border border-gold/50 px-2 py-0.5 text-gold">
                            {tasting.pick}
                          </p>
                        ) : null}
                        <p className="flex flex-wrap items-baseline gap-x-3 sm:block">
                          <span className="font-display text-xl text-cream">{tasting.name}</span>
                          <span className="label sm:mt-1 sm:block">{tasting.length}</span>
                        </p>
                      </div>
                      <p className="font-display text-2xl text-gold sm:col-start-3 sm:row-start-1">
                        ${tasting.price}
                      </p>
                    </div>
                    <p className="col-start-1 row-start-2 font-sans text-sm leading-relaxed text-stone sm:col-start-2 sm:row-start-1">
                      {tasting.poured}
                    </p>
                    <CalLink
                      href={SITE.cal[tasting.cal]}
                      preload
                      className={buttonClasses(
                        "primary",
                        "col-start-2 row-start-2 justify-self-end px-4 tracking-[0.14em] sm:col-start-4 sm:row-start-1 sm:px-7 sm:tracking-[0.2em]",
                      )}
                    >
                      Pick a time<span className="sr-only"> for {tasting.name}</span>
                    </CalLink>
                  </li>
                ))}
              </ul>
              <p className="mt-4 font-sans text-sm text-stone">{home.note}</p>
              <p className="mt-1 font-sans text-sm text-stone">{home.reassurance}</p>
            </div>
            <BookingQuote name={home.review} className="lg:self-end" />
          </div>
        </div>
      </div>

      {/* Executive retreats: a solid oxblood band, the terms set large. */}
      <div className="mt-16 bg-crimson">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-x-16">
          <div>
            <h3 className="font-display text-3xl text-cream sm:text-4xl">{executive.name}</h3>
            <p className="label mt-3 text-cream/80">{executive.meta}</p>
            <p className="mt-5 max-w-xl font-sans text-base leading-relaxed text-cream/90 sm:text-lg">
              {executive.body}
            </p>
          </div>
          <div className="flex flex-col gap-8 lg:row-span-2">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
              {terms.map((term) => (
                <div key={term.label} className="flex flex-col-reverse border-t border-gold/40 pt-3">
                  <dt className="label mt-1 text-cream/75">{term.label}</dt>
                  <dd className="font-display text-3xl text-cream">{term.figure}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-col items-start gap-3">
              <CalLink href={executive.cta.href} className={buttonClasses("primary")}>
                {executive.cta.label}
              </CalLink>
              <p className="font-sans text-sm text-cream/80">{executive.after}</p>
              <PresetEventLink eventType={executive.writeLink.eventType} className="link-lux text-cream/80">
                {executive.writeLink.label}
              </PresetEventLink>
            </div>
          </div>
          <BookingQuote name={executive.review} className="max-w-xl lg:self-end [&_.label]:text-cream/75" />
        </div>
      </div>

      {/* Bespoke events: running text, a brass rule, one button. */}
      <Reveal className="mx-auto mt-16 grid max-w-6xl gap-6 px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
        <div>
          <h3 className="font-display text-3xl text-cream sm:text-4xl">{bespoke.name}</h3>
          <p className="label mt-3">{bespoke.meta}</p>
        </div>
        <div className="border-l border-gold/40 pl-6">
          <p className="max-w-xl font-sans text-base leading-relaxed text-stone sm:text-lg">{bespoke.body}</p>
          <p className="mt-3 font-display text-lg italic text-cream">{bespoke.price}</p>
          <PresetEventLink eventType={bespoke.eventType} className={buttonClasses("primary", "mt-6")}>
            {bespoke.cta.label}
          </PresetEventLink>
        </div>
      </Reveal>

      {/* Virtual: the quiet fourth option. */}
      <Reveal className="mx-auto mt-16 max-w-6xl px-6">
        <div className="flex flex-col gap-5 border-t border-stone/20 pt-8 md:flex-row md:items-center md:justify-between md:gap-10">
          <div>
            <h3 className="font-display text-xl text-cream sm:text-2xl">{virtual.name}</h3>
            <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-stone sm:text-base">
              {virtual.body}
            </p>
          </div>
          <CalLink href={SITE.cal[virtual.cta.cal]} className={buttonClasses("secondary", "shrink-0 self-start md:self-auto")}>
            {virtual.cta.label}
            <span className="sr-only"> for a virtual session</span>
          </CalLink>
        </div>
      </Reveal>
    </section>
  );
}

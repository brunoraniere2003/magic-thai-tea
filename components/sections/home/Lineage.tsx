import Image from "next/image";
import { Reveal, Stagger } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { HOME } from "@/content/home";
import { SITE } from "@/content/site";
import { buttonClasses } from "@/components/ui/Button";

/**
 * "Why me" (spec 039 R5-R6): the lineage as a ruled list (credentials, not
 * steps, so no numbers), and the Silk & Jade collaboration with their logo.
 */
export function Lineage() {
  const { lineage } = HOME;
  const { partner } = SITE;

  return (
    <section id="lineage" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28">
      <div className="grid gap-10 sm:gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionHeading eyebrow={lineage.eyebrow} title={lineage.title} />
          <Reveal as="figure" className="flex flex-col gap-3">
            <div className="relative aspect-[723/419] w-full overflow-hidden rounded-sm">
              <Image
                src={lineage.image.src}
                alt={lineage.image.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="label">{lineage.caption}</figcaption>
          </Reveal>
        </div>

        <div>
          {/* Phones: the four credentials as rows that open on a tap, so the
              prices are two screens closer (audit 2026-12-13). */}
          <ul className="border-t border-stone/20 sm:hidden">
            {lineage.items.map((item) => (
              <li key={item.term} className="border-b border-stone/20">
                <details className="group">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-xl text-cream [&::-webkit-details-marker]:hidden">
                    {item.term}
                    <span
                      aria-hidden
                      className="shrink-0 font-sans text-xl leading-none text-gold transition-transform duration-200 ease-[var(--ease-lux)] group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-5 font-sans text-base leading-relaxed text-stone">{item.text}</p>
                </details>
              </li>
            ))}
          </ul>

          <Stagger as="dl" className="hidden border-t border-stone/20 sm:block">
            {lineage.items.map((item) => (
              <div key={item.term} className="border-b border-stone/20 py-6">
                <dt className="font-display text-xl text-cream sm:text-2xl">{item.term}</dt>
                <dd className="mt-2 max-w-prose font-sans text-base leading-relaxed text-stone">
                  {item.text}
                </dd>
              </div>
            ))}
          </Stagger>

          {/* The tea partner: their marks, one line and a link, so guests can
              see the source is real (brief §4.2a). */}
          <Reveal className="mt-8 flex items-start gap-6 border-t border-gold/30 pt-6 sm:mt-12 sm:pt-8">
            <Image src={partner.logo} alt="" width={52} height={50} className="shrink-0" />
            <div className="flex flex-col items-start">
              <p className="label text-gold">{partner.badge}</p>
              <span
                role="img"
                aria-label={partner.name}
                className="mt-3 block aspect-[439/47] w-48 bg-cream"
                style={{
                  mask: `url(${partner.wordmark}) center / contain no-repeat`,
                  WebkitMask: `url(${partner.wordmark}) center / contain no-repeat`,
                }}
              />
              <p className="mt-3 font-display text-base italic leading-relaxed text-stone">
                {partner.line}
              </p>
              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("secondary", "mt-6")}
              >
                Visit Silk &amp; Jade
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

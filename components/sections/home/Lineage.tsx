import Image from "next/image";
import { Reveal, Stagger } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { HOME } from "@/content/home";
import { SITE } from "@/content/site";

/**
 * "Why me" (spec 039 R5-R6): the lineage as a ruled list (credentials, not
 * steps, so no numbers), and a pointer to the Silk & Jade section.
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

          {/* The tea partner: their marks and a pointer to their own section
              below, where they get the space they deserve. */}
          <Reveal className="mt-8 flex items-center gap-5 border-t border-gold/30 pt-6 sm:mt-12 sm:pt-8">
            <Image src={partner.logo} alt="" width={44} height={42} className="shrink-0" />
            <div className="flex flex-col items-start">
              <p className="label text-gold">{partner.badge}</p>
              <p className="mt-2 font-display text-base italic leading-relaxed text-stone">
                {partner.line}
              </p>
              <a href="#silk-and-jade" className="link-lux mt-2 font-sans text-sm text-cream">
                Meet Silk &amp; Jade
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

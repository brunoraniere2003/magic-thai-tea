import Image from "next/image";
import { Reveal, Stagger } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { HOME } from "@/content/home";
import { SITE } from "@/content/site";

/**
 * "Why me" (spec 039 R5-R6): the lineage as a ruled list (credentials, not
 * steps, so no numbers), and the Silk & Jade collaboration with their logo.
 */
export function Lineage() {
  const { lineage } = HOME;
  const { partner } = SITE;

  return (
    <section id="lineage" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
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
          <Stagger as="dl" className="border-t border-stone/20">
            {lineage.items.map((item) => (
              <div key={item.term} className="border-b border-stone/20 py-6">
                <dt className="font-display text-xl text-cream sm:text-2xl">{item.term}</dt>
                <dd className="mt-2 max-w-prose font-sans text-base leading-relaxed text-stone">
                  {item.text}
                </dd>
              </div>
            ))}
          </Stagger>

          {/* The tea partner: their own marks and a link, so guests can see the
              source is real (brief §4.2a). */}
          <Reveal className="mt-10 flex items-start gap-5">
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${partner.name} (opens in a new tab)`}
              className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-jade"
            >
              <Image src={partner.logo} alt="" width={56} height={54} />
            </a>
            <div>
              <p className="font-display text-lg tracking-[0.06em] text-cream [font-variant-caps:small-caps]">
                {partner.badge}
              </p>
              <span
                role="img"
                aria-label="Silk & Jade logo"
                className="mt-3 block aspect-[439/47] w-44 bg-cream"
                style={{
                  mask: `url(${partner.wordmark}) center / contain no-repeat`,
                  WebkitMask: `url(${partner.wordmark}) center / contain no-repeat`,
                }}
              />
              <p className="mt-3 max-w-md font-display text-base italic leading-relaxed text-stone">
                {partner.line}
              </p>
              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-sans text-sm text-jade underline decoration-jade/40 underline-offset-4 transition-colors hover:decoration-jade focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
              >
                Visit silkandjade.com
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

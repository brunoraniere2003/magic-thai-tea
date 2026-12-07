import Image from "next/image";
import { Reveal, Stagger } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { HOME } from "@/content/home";
import { SITE } from "@/content/site";

/**
 * "Why me" (spec 039 R5-R6): the lineage as a ruled list (credentials, not
 * steps, so no numbers), and the Silk & Jade endorsement as a quiet seal.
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

          {/* The tea partner: a mark of quality, kept small (brief §4.2a). */}
          <Reveal className="mt-10 flex items-start gap-5">
            {partner.logo ? (
              <Image src={partner.logo} alt="" width={56} height={56} className="shrink-0" />
            ) : (
              <span
                aria-hidden
                className="flex size-14 shrink-0 items-center justify-center border border-gold/60 outline outline-1 outline-offset-[3px] outline-gold/30 font-display text-xl text-gold"
                lang="zh-Hant"
              >
                茶
              </span>
            )}
            <div>
              <p className="font-display text-lg tracking-[0.06em] text-cream [font-variant-caps:small-caps]">
                {partner.badge}
              </p>
              <p className="mt-2 max-w-md font-display text-base italic leading-relaxed text-stone">
                {partner.line}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

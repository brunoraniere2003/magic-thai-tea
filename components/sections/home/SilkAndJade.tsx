"use client";

import Image from "next/image";
import { Reveal, Stagger } from "@/components/motion";
import { PhotoGallery, SectionHeading } from "@/components/shared";
import { buttonClasses } from "@/components/ui/Button";
import { HOME } from "@/content/home";
import { SITE } from "@/content/site";

/**
 * Silk & Jade, the tea partner, given its own band: their marks, who they
 * are (only what they publish), their six oolongs and photos with them.
 * The deep green is their banner's; the brass lines are the site's.
 */
export function SilkAndJade() {
  const { eyebrow, title, intro, pillars, teasTitle, teas, galleryLabel, cta, photos } = HOME.silkAndJade;
  const { partner } = SITE;

  return (
    <section
      id="silk-and-jade"
      className="scroll-mt-24 border-y border-gold/35 bg-[#13241b] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="flex flex-col items-start">
          <Reveal className="flex items-center gap-5">
            <Image src={partner.logo} alt="" width={64} height={62} className="shrink-0" />
            <span
              role="img"
              aria-label={partner.name}
              className="block aspect-[439/47] w-56 bg-cream sm:w-72"
              style={{
                mask: `url(${partner.wordmark}) center / contain no-repeat`,
                WebkitMask: `url(${partner.wordmark}) center / contain no-repeat`,
              }}
            />
          </Reveal>
          <SectionHeading className="mt-10" eyebrow={eyebrow} title={title} intro={intro} />
          <Reveal delay={0.15}>
            <a
              href={partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses("secondary", "mt-8")}
            >
              {cta}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </Reveal>
        </div>

        <Stagger as="dl" className="flex flex-col border-t border-gold/30 lg:mt-2">
          {pillars.map((pillar) => (
            <div key={pillar.term} className="border-b border-gold/30 py-6 sm:py-8">
              <dt className="font-display text-2xl text-cream sm:text-3xl">{pillar.term}</dt>
              <dd className="mt-3 max-w-prose font-sans text-base leading-relaxed text-stone sm:text-lg">
                {pillar.text}
              </dd>
            </div>
          ))}
        </Stagger>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-6 sm:mt-20">
        <Reveal as="h3" className="label text-gold">
          {teasTitle}
        </Reveal>
        <Stagger
          as="ul"
          className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-gold/30 bg-gold/30 sm:grid-cols-3 lg:grid-cols-6"
        >
          {teas.map((tea) => (
            <li key={tea.name} className="flex flex-col items-center bg-[#13241b] px-3 py-6 text-center">
              <span lang="zh-Hant" className="font-display text-2xl text-gold">
                {tea.zh}
              </span>
              <span className="mt-3 font-sans text-sm text-cream">{tea.name}</span>
              {tea.origin ? <span className="label mt-1 text-stone">{tea.origin}</span> : null}
            </li>
          ))}
        </Stagger>
      </div>

      <div className="mt-16 sm:mt-20">
        <PhotoGallery
          photos={photos}
          label={galleryLabel}
          header={
            <Reveal as="h3" className="label text-gold">
              {galleryLabel}
            </Reveal>
          }
        />
      </div>
    </section>
  );
}

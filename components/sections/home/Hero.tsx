import Image from "next/image";
import { AnchorLink } from "@/components/shared/AnchorLink";
import { CalLink } from "@/components/shared/CalLink";
import { buttonClasses } from "@/components/ui/Button";
import { HOME } from "@/content/home";

/**
 * The hero (spec 039 R4): the offer in large type, then the page's one bold
 * move, a tea setup in a full-bleed band between two brass rules. 5:3 on
 * tablets and laptops keeps the whole photo, hat to tea tray, in frame.
 * Server-rendered; the photo is the LCP image, so it loads with priority.
 */
export function Hero() {
  const { eyebrow, title, subtitle, cta, teamLink, image } = HOME.hero;

  return (
    <section id="top" className="relative pt-28 sm:pt-36">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:[align-items:last_baseline]">
        <div>
          <p className="label text-gold">{eyebrow}</p>
          {/* Same lines before and after Fraunces loads, so nothing jumps: the
              width is in em (ch changes with the font), and phones under 414px,
              where the title takes 4 lines, keep room for all 4. */}
          <h1 className="mt-5 max-w-[9em] max-[414px]:min-h-[4lh] text-balance font-display text-[2.6rem] font-light leading-[1.02] tracking-[-0.015em] text-cream sm:text-6xl lg:text-[5.25rem]">
            {title}
          </h1>
        </div>
        <div className="flex flex-col gap-8">
          <p className="max-w-md font-sans text-base leading-relaxed text-stone sm:text-lg">
            {subtitle}
          </p>
          {/* The buttons share the paragraph's measure (max-w-md), so text and
              actions make one block with one left and one right edge: two
              equal halves side by side, or stacked full width on a phone.
              Brass for the booking, stone for the call: rank by colour,
              not size. */}
          <div className="grid w-full max-w-md gap-3 sm:grid-cols-2">
            <AnchorLink href={cta.href} className={buttonClasses("primary", "px-4")}>
              {cta.label}
            </AnchorLink>
            <CalLink href={teamLink.href} className={buttonClasses("secondary", "px-4")}>
              {teamLink.label}
            </CalLink>
          </div>
        </div>
      </div>

      {/* The bold move: one wide film still, edge to edge. */}
      <figure className="relative mt-12 border-y border-gold/35 sm:mt-16">
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink sm:aspect-[5/3]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_40%]"
          />
          <div aria-hidden className="hero-steam" />
        </div>
        <figcaption className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <span className="label">Gongfu tea · Yang 37 Tai Chi</span>
          <span className="label hidden sm:inline">Taipei-trained · San Francisco</span>
        </figcaption>
      </figure>
    </section>
  );
}

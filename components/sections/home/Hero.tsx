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
      <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:gap-16">
        <div>
          <p className="label text-gold">{eyebrow}</p>
          {/* Same lines before and after Fraunces loads, so nothing jumps: the
              width is in em (ch changes with the font), and phones under 414px,
              where the title takes 4 lines, keep room for all 4. */}
          <h1 className="mt-5 max-w-[9em] max-[414px]:min-h-[4lh] text-balance font-display text-[2.6rem] font-light leading-[1.02] tracking-[-0.015em] text-cream sm:text-6xl lg:text-[5.25rem]">
            {title}
          </h1>
        </div>
        <div className="flex flex-col gap-6 lg:pb-3">
          <p className="max-w-md font-sans text-base leading-relaxed text-stone sm:text-lg">
            {subtitle}
          </p>
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6">
            <AnchorLink href={cta.href} className={buttonClasses("primary", "px-10")}>
              {cta.label}
            </AnchorLink>
            <p className="font-sans text-sm text-stone">
              {teamLink.lead}{" "}
              <CalLink
                href={teamLink.href}
                className="text-jade underline decoration-jade/40 underline-offset-4 transition-colors hover:decoration-jade focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-jade"
              >
                {teamLink.label}
              </CalLink>
            </p>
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

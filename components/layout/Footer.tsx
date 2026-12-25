import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/content/site";
import { HOME } from "@/content/home";
import { GONGFU } from "@/content/gongfu";
import { buildSmsHref } from "@/lib/contact/sms";
import { CalLink } from "@/components/shared/CalLink";
import { FooterEggs } from "@/components/eggs/FooterEggs";
import { buttonClasses } from "@/components/ui/Button";

const linkClasses =
  "inline-flex min-h-11 items-center font-sans text-sm text-stone transition-colors duration-[400ms] hover:text-cream";

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * Footer (spec 039 R19): the tea partner first, in its own green band, then
 * every platform one tap away, the booking policy, and the disclaimer with
 * the 988 line.
 */
export function Footer() {
  const smsHref = buildSmsHref(SITE.contact.sms);
  const { social, partner } = SITE;

  return (
    <footer className="relative z-10 border-t border-stone/15 bg-stage">
      {/* Silk & Jade, on every page: their marks, the line and two ways in. */}
      <div className="border-b border-gold/35 bg-[#13241b]">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 sm:py-14 xl:flex-row xl:items-center xl:justify-between xl:gap-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <div className="flex items-center gap-4">
              <Image src={partner.logo} alt="" width={56} height={54} className="shrink-0" />
              <span
                role="img"
                aria-label={partner.name}
                className="block aspect-[439/47] w-56 shrink-0 bg-cream sm:w-64"
                style={{
                  mask: `url(${partner.wordmark}) center / contain no-repeat`,
                  WebkitMask: `url(${partner.wordmark}) center / contain no-repeat`,
                }}
              />
            </div>
            <div className="sm:border-l sm:border-gold/30 sm:pl-8">
              <p className="label text-gold">{partner.badge}</p>
              <p className="mt-2 max-w-md font-display text-lg italic leading-snug text-cream sm:text-xl">
                {partner.footerLine.replace("Silk & Jade", "Silk\u00a0&\u00a0Jade")}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/#silk-and-jade" className={buttonClasses("primary")}>
              Meet Silk &amp; Jade
            </Link>
            <a href={partner.url} {...newTab} className={buttonClasses("secondary")}>
              Visit silkandjade.com
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <p className="flex items-center gap-3 font-display text-2xl text-cream">
            <span lang="zh-Hant" aria-hidden className="seal">
              紅飛龍
            </span>
            {SITE.name}
          </p>
          <p className="mt-3 font-sans text-sm leading-relaxed text-stone">{SITE.tagline}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="label mb-2">On this page</h2>
          <ul>
            {SITE.nav.map((item) => (
              <li key={item.href}>
                <Link href={`/${item.href}`} className={linkClasses}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="label mb-2">Watch</h2>
          <ul>
            <li>
              <a href={social.instagram} {...newTab} className={linkClasses}>
                Instagram<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={social.thirdSteep} {...newTab} className={linkClasses}>
                The Third Steep<span className="sr-only"> on YouTube (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a href={social.guestForm} {...newTab} className={linkClasses}>
                Be a Guest on the Show<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="label mb-2">Say hello</h2>
          <ul>
            <li>
              <a href={`mailto:${SITE.contact.email}`} className={`${linkClasses} [overflow-wrap:anywhere]`}>
                {SITE.contact.email}
              </a>
            </li>
            {smsHref ? (
              <li>
                <a href={smsHref} className={linkClasses}>
                  Text Ethan
                </a>
              </li>
            ) : null}
            {SITE.contact.whatsapp ? (
              <li>
                <a href={`https://wa.me/${SITE.contact.whatsapp}`} {...newTab} className={linkClasses}>
                  Ask on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ) : null}
            <li>
              <CalLink href={SITE.cal.introCall} className={linkClasses}>
                Book a 15-min call
              </CalLink>
            </li>
          </ul>
        </div>
      </div>

      {/* The booking policy, on every page: lined up with the columns above,
          one column each for sessions, events and travel. */}
      <div id="booking-policy" className="border-t border-stone/10">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 py-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-12">
          <h2 className="label text-gold">{HOME.bookingPolicy.title}</h2>
          <div className="grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:col-span-3 lg:grid-cols-3">
            {HOME.bookingPolicy.groups.map((group) => (
              <div key={group.title}>
                <h3 className="label">{group.title}</h3>
                <ul className="mt-3 flex flex-col gap-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3 font-sans text-sm leading-relaxed text-stone">
                      <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-gold/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-stone/10">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <p className="max-w-3xl font-sans text-xs leading-relaxed text-stone">
            {SITE.disclaimer}{" "}
            {SITE.crisisLine.split("988").map((part, index) =>
              index === 0 ? (
                <span key={index}>{part}</span>
              ) : (
                <span key={index}>
                  <a href="tel:988" className="text-cream underline underline-offset-2">
                    988
                  </a>
                  {part}
                </span>
              ),
            )}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p className="font-sans text-xs text-stone">
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
            <Link href={GONGFU.path} className="font-sans text-xs text-stone transition-colors duration-[400ms] hover:text-cream">
              Gongfu tea ceremony in San Francisco
            </Link>
            <Link href="/privacy" className="font-sans text-xs text-stone transition-colors duration-[400ms] hover:text-cream">
              Privacy
            </Link>
            <FooterEggs />
          </div>
        </div>
      </div>
    </footer>
  );
}

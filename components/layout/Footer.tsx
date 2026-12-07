import Link from "next/link";
import { SITE } from "@/content/site";
import { GONGFU } from "@/content/gongfu";
import { buildSmsHref } from "@/lib/contact/sms";
import { CalLink } from "@/components/shared/CalLink";
import { FooterEggs } from "@/components/eggs/FooterEggs";

const linkClasses =
  "inline-flex min-h-11 items-center font-sans text-sm text-stone transition-colors duration-[400ms] hover:text-cream";

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * Footer (spec 039 R19): every platform one tap away, the tea partner, and the
 * disclaimer with the 988 line, always visible.
 */
export function Footer() {
  const smsHref = buildSmsHref(SITE.contact.sms);
  const { social, partner } = SITE;

  return (
    <footer className="relative z-10 border-t border-stone/15 bg-stage">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <p className="flex items-center gap-3 font-display text-2xl text-cream">
            <span lang="zh-Hant" aria-hidden className="seal">
              紅飛龍
            </span>
            {SITE.name}
          </p>
          <p className="mt-3 font-sans text-sm leading-relaxed text-stone">{SITE.tagline}</p>
          <p className="mt-6 border-t border-gold/30 pt-4 font-display text-sm italic leading-relaxed text-cream/90">
            {partner.footerLine}
          </p>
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
              <a
                href={social.guestForm}
                {...newTab}
                className="inline-flex min-h-11 items-center font-sans text-xs text-stone/90 underline decoration-stone/40 underline-offset-4 transition-colors hover:text-cream"
              >
                Be a guest on the show<span className="sr-only"> (opens in a new tab)</span>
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
            <li>
              <CalLink href={SITE.cal.introCall} className={linkClasses}>
                Book a 15-min call
              </CalLink>
            </li>
          </ul>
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
            <FooterEggs />
          </div>
        </div>
      </div>
    </footer>
  );
}

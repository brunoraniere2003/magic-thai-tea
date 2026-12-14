"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE } from "@/content/site";
import { buildSmsHref } from "@/lib/contact/sms";
import { scrollToAnchor, scrollToTop } from "@/lib/smoothScroll";

const SECTION_IDS = SITE.nav.map((item) => item.href.slice(1));

/**
 * Which section the reader is in: the last one whose top has passed 40% of the
 * viewport. Empty above the first one.
 */
function currentSection(): string {
  const line = window.innerHeight * 0.4;
  const atBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  let current = "";
  let lastTop = -Infinity;
  for (const id of SECTION_IDS) {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= line && top > lastTop) {
      current = id;
      lastTop = top;
    }
  }
  // The contact form sits near the end: at the very bottom it is where you are.
  return atBottom ? "contact" : current;
}

/**
 * Fixed header (spec 039 R22). Transparent over the hero, then a solid ground
 * once scrolled, with a brass hairline that fills as you read.
 *
 * Desktop: five links that light up for the section you are in, and "Pick a
 * time". Phone: "Pick a time" and a Menu button that opens a plain sheet with
 * the same five links. Esc closes it; the page does not scroll behind it.
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const progressRef = useRef<HTMLSpanElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const smsHref = buildSmsHref(SITE.contact.sms);

  const onAnchorClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setOpen(false);
    setActive(href.slice(1));
    scrollToAnchor(href);
  };

  const onBrandClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setOpen(false);
    scrollToTop();
  };

  // Background, reading progress and the active section, once per frame.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 64);
      setActive(currentSection());
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // While the phone menu is open: no page scroll behind it, Esc closes it.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => active !== "" && href === `#${active}`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        scrolled || open ? "border-stone/10 bg-stage/95 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:gap-6 sm:px-6">
        <Link
          href="/"
          data-brand
          className="relative -my-2 max-w-[8.5rem] py-2 font-display text-[0.95rem] leading-tight text-cream min-[420px]:max-w-none sm:text-lg"
          onClick={onBrandClick}
        >
          {SITE.name}
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {SITE.nav.map((item) => {
            const current = isActive(item.href);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={current ? "location" : undefined}
                  onClick={(event) => onAnchorClick(event, item.href)}
                  className={`group relative -my-2 block py-2 font-sans text-sm tracking-wide transition-colors duration-[400ms] hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                    current ? "text-cream" : "text-stone"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden
                    className={`absolute bottom-0.5 left-0 h-px w-full origin-left bg-gold transition-transform duration-[400ms] ease-[var(--ease-lux)] group-hover:scale-x-100 ${
                      current ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href={SITE.headerCta.href}
            onClick={(event) => onAnchorClick(event, SITE.headerCta.href)}
            className="btn-lux whitespace-nowrap px-3 tracking-[0.14em] sm:px-5 sm:tracking-[0.2em]"
          >
            {SITE.headerCta.label}
          </a>
          {/* 44px tap area, pulled back with a negative margin. */}
          <button
            ref={menuButtonRef}
            type="button"
            className="-m-3 p-3 font-sans text-sm text-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {/* Reading progress: a brass hairline along the bottom of the header. */}
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-x-0 -bottom-px h-px overflow-hidden transition-opacity duration-500 ${
          scrolled && !open ? "opacity-100" : "opacity-0"
        }`}
      >
        <span ref={progressRef} className="block h-full w-full origin-left scale-x-0 bg-gold/70" />
      </span>

      {/* Phone menu: a plain sheet under the bar. */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-stone/10 bg-stage px-6 pb-10 pt-4 lg:hidden"
      >
        <ul className="flex flex-col">
          {SITE.nav.map((item) => (
            <li key={item.href} className="border-b border-stone/10">
              <a
                href={item.href}
                aria-current={isActive(item.href) ? "location" : undefined}
                onClick={(event) => onAnchorClick(event, item.href)}
                className={`block py-4 font-display text-2xl ${isActive(item.href) ? "text-gold" : "text-cream"}`}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex items-center gap-6 font-sans text-sm text-stone">
          {smsHref ? (
            <a href={smsHref} className="inline-flex min-h-11 items-center hover:text-cream">
              Text Ethan
            </a>
          ) : null}
          <a href={`mailto:${SITE.contact.email}`} className="inline-flex min-h-11 items-center hover:text-cream">
            Email
          </a>
        </div>
      </div>
    </header>
  );
}

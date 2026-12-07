"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type WheelEvent } from "react";
import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { HOME } from "@/content/home";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

const arrowClasses =
  "flex size-11 items-center justify-center rounded-full border border-gold/50 text-cream transition-colors hover:border-gold hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent";

/**
 * Every review in one slider (spec 039 R13): native scroll-snap (so a phone
 * swipes for free), arrows that move one card, Left/Right keys on the focused
 * track, no autoplay. The experience tag shows only when it is filled in.
 */
export function Testimonials() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const reducedMotion = useReducedMotion();
  const { testimonials, testimonialsHeading } = HOME;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const update = () =>
      setEdges({
        start: track.scrollLeft <= 4,
        end: track.scrollLeft + track.clientWidth >= track.scrollWidth - 4,
      });
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    const card = track?.querySelector("li");
    if (!track || !card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === "ArrowRight") move(1);
    else if (event.key === "ArrowLeft") move(-1);
    else return;
    event.preventDefault();
  };

  // A trackpad's sideways swipe scrolls the slider natively; keep the page's
  // smooth-scroll library from taking it. Vertical scrolling stays the page's.
  const onWheel = (event: WheelEvent<HTMLUListElement>) => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) event.stopPropagation();
  };

  return (
    <section id="testimonials" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-6">
        <SectionHeading eyebrow={testimonialsHeading.eyebrow} title={testimonialsHeading.title} />
        <div className="hidden shrink-0 gap-3 sm:flex">
          <button type="button" className={arrowClasses} onClick={() => move(-1)} disabled={edges.start} aria-label="Previous review">
            <span aria-hidden>‹</span>
          </button>
          <button type="button" className={arrowClasses} onClick={() => move(1)} disabled={edges.end} aria-label="Next review">
            <span aria-hidden>›</span>
          </button>
        </div>
      </div>

      <Reveal>
        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label="Reviews, use the left and right arrow keys to move"
          onKeyDown={onKeyDown}
          onWheel={onWheel}
          className="reviews-rail mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-6 px-6 pb-6 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold sm:scroll-px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] sm:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
        >
          {testimonials.map((review, index) => (
            <li
              key={review.name}
              aria-label={`${index + 1} of ${testimonials.length}`}
              className="flex w-[85vw] shrink-0 snap-start flex-col rounded-sm border border-stone/20 bg-ink p-7 sm:w-[400px] sm:p-8"
            >
              {review.tag ? (
                <p className="label self-start border border-gold/40 px-2 py-1 text-gold">{review.tag}</p>
              ) : null}
              <blockquote className="mt-5 flex-1 font-display text-lg font-light italic leading-relaxed text-cream">
                &ldquo;{review.quote}&rdquo;
              </blockquote>
              <footer className="mt-6">
                <p className="label text-cream">{review.name}</p>
                {review.role ? <p className="mt-1 font-sans text-sm text-stone">{review.role}</p> : null}
              </footer>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Phones: arrows under the cards, where the thumb is. */}
      <div className="mt-2 flex justify-center gap-3 sm:hidden">
        <button type="button" className={arrowClasses} onClick={() => move(-1)} disabled={edges.start} aria-label="Previous review">
          <span aria-hidden>‹</span>
        </button>
        <button type="button" className={arrowClasses} onClick={() => move(1)} disabled={edges.end} aria-label="Next review">
          <span aria-hidden>›</span>
        </button>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { flushSync } from "react-dom";
import { useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";
import { Reveal } from "@/components/motion";
import type { TalePhoto } from "@/content/home";
import { railArrowClasses, useRail } from "@/lib/hooks/useRail";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

export interface PhotoGalleryProps {
  photos: TalePhoto[];
  /** Names the rail and the full-screen viewer for screen readers. */
  label: string;
  /** Shown on the left of the arrows row (a section heading, or a label). */
  header: ReactNode;
}

/**
 * Photos on a swipeable rail (the galleries: Tales, Silk & Jade). A tap opens
 * the photo full screen in a native <dialog> (Esc, focus and the top layer
 * for free), where the photos sit on their own scroll-snap track: swipe on a
 * phone, arrows or Left/Right keys anywhere, tap outside to close.
 */
export function PhotoGallery({ photos, label, header }: PhotoGalleryProps) {
  const { ref: railRef, edges, move, onKeyDown, onWheel } = useRail<HTMLUListElement>();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const viewerRef = useRef<HTMLUListElement>(null);
  const [current, setCurrent] = useState(0);
  // The large copies exist only once someone opens the viewer, so the page
  // carries each photo once.
  const [opened, setOpened] = useState(false);
  const reducedMotion = useReducedMotion();

  const open = (index: number) => {
    const dialog = dialogRef.current;
    const viewer = viewerRef.current;
    if (!dialog || !viewer) return;
    // Rendered before the dialog shows, so the track can scroll to the photo.
    flushSync(() => {
      setOpened(true);
      setCurrent(index);
    });
    dialog.showModal();
    viewer.scrollTo({ left: index * viewer.clientWidth, behavior: "instant" });
  };

  const step = (direction: 1 | -1) => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    viewer.scrollBy({ left: direction * viewer.clientWidth, behavior: reducedMotion ? "auto" : "smooth" });
  };

  const onViewerScroll = () => {
    const viewer = viewerRef.current;
    if (viewer) setCurrent(Math.round(viewer.scrollLeft / viewer.clientWidth));
  };

  const onDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowRight") step(1);
    else if (event.key === "ArrowLeft") step(-1);
    else return;
    event.preventDefault();
  };

  // A tap on the dark around the photo closes it; the photo and buttons stay.
  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (!(event.target as HTMLElement).closest("img, button, figcaption")) dialogRef.current?.close();
  };

  return (
    <div>
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-6">
        {header}
        <div className="hidden shrink-0 gap-3 sm:flex">
          <button type="button" className={railArrowClasses} onClick={() => move(-1)} disabled={edges.start} aria-label="Previous photos">
            <span aria-hidden>‹</span>
          </button>
          <button type="button" className={railArrowClasses} onClick={() => move(1)} disabled={edges.end} aria-label="Next photos">
            <span aria-hidden>›</span>
          </button>
        </div>
      </div>

      <Reveal>
        <ul
          ref={railRef}
          tabIndex={0}
          aria-label={`${label}, use the left and right arrow keys to move`}
          onKeyDown={onKeyDown}
          onWheel={onWheel}
          className="reviews-rail mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-4 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold sm:gap-6 sm:scroll-px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] sm:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
        >
          {photos.map((photo, index) => (
            <li key={photo.src} className="w-min shrink-0 snap-start">
              <button
                type="button"
                onClick={() => open(index)}
                aria-label={`View larger: ${photo.caption}`}
                className="group block h-56 overflow-hidden rounded-sm border border-stone/20 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold sm:h-96"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="(min-width: 640px) 512px, 300px"
                  className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.03]"
                />
              </button>
              <p className="mt-3 text-balance text-center font-sans text-sm leading-snug text-stone">{photo.caption}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      {/* Phones: arrows under the photos, where the thumb is. */}
      <div className="mt-2 flex justify-center gap-3 sm:hidden">
        <button type="button" className={railArrowClasses} onClick={() => move(-1)} disabled={edges.start} aria-label="Previous photos">
          <span aria-hidden>‹</span>
        </button>
        <button type="button" className={railArrowClasses} onClick={() => move(1)} disabled={edges.end} aria-label="Next photos">
          <span aria-hidden>›</span>
        </button>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={label}
        data-lenis-prevent
        className="tales-viewer"
        onKeyDown={onDialogKeyDown}
        onClick={onDialogClick}
      >
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close"
          className={`${railArrowClasses} absolute right-4 top-4 z-10 text-xl sm:right-6 sm:top-6`}
        >
          <span aria-hidden>×</span>
        </button>

        <ul ref={viewerRef} onScroll={onViewerScroll} className="reviews-rail flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain">
          {opened && photos.map((photo, index) => (
            <li key={photo.src} className="flex h-full w-full shrink-0 snap-center snap-always items-center justify-center px-4 pb-24 pt-20 sm:px-20">
              <figure className="flex max-h-full flex-col items-center">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  sizes="100vw"
                  aria-hidden={index !== current}
                  className="max-h-[calc(100dvh-13rem)] w-auto rounded-sm object-contain"
                />
                <figcaption className="mt-4 max-w-md text-balance text-center font-sans text-sm leading-snug text-stone">{photo.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-6">
          <button type="button" className={railArrowClasses} onClick={() => step(-1)} disabled={current === 0} aria-label="Previous photo">
            <span aria-hidden>‹</span>
          </button>
          <p className="label w-16 text-center tabular-nums text-cream" aria-live="polite">
            {current + 1} / {photos.length}
          </p>
          <button type="button" className={railArrowClasses} onClick={() => step(1)} disabled={current === photos.length - 1} aria-label="Next photo">
            <span aria-hidden>›</span>
          </button>
        </div>
      </dialog>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type WheelEvent } from "react";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";

/**
 * A sideways scroll-snap rail (reviews, gallery): native swipe, arrows that
 * move about one item, Left/Right keys on the focused track, and a trackpad's
 * sideways swipe kept from the page's smooth-scroll library.
 */
export function useRail<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const track = ref.current;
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
    const track = ref.current;
    const item = track?.querySelector("li");
    if (!track || !item) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({
      left: direction * (item.offsetWidth + gap),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  const onKeyDown = (event: KeyboardEvent<T>) => {
    if (event.key === "ArrowRight") move(1);
    else if (event.key === "ArrowLeft") move(-1);
    else return;
    event.preventDefault();
  };

  const onWheel = (event: WheelEvent<T>) => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) event.stopPropagation();
  };

  return { ref, edges, move, onKeyDown, onWheel };
}

export const railArrowClasses =
  "flex size-11 items-center justify-center rounded-full border border-gold/50 text-cream transition-colors hover:border-gold hover:bg-gold/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent";

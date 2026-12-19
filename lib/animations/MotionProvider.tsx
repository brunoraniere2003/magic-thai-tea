"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/hooks/useReducedMotion";
import { useDeviceTier } from "@/lib/hooks/useDeviceTier";
import { shouldEnableSmoothScroll } from "./motionMode";

/** ScrollTrigger's own default. */
const AUTO_REFRESH = "visibilitychange,DOMContentLoaded,load,resize";

/**
 * Global motion provider: smooth scroll (Lenis) + GSAP ScrollTrigger, driven by
 * a SINGLE gsap ticker (no competing rAF). Gated off for reduced-motion /
 * low-tier devices (native scroll, zero animation). Touches scroll ONLY - never
 * the Hero's own pointer / IntersectionObserver handlers.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  const tier = useDeviceTier();
  const enabled = shouldEnableSmoothScroll({ reducedMotion, tier });

  // Reduced motion leaves ScrollTrigger with nothing to drive, but it would
  // still re-measure when the page finishes loading, from an outdated scroll
  // position, and drop the visitor back at the top. Turn that off.
  useEffect(() => {
    if (!reducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ autoRefreshEvents: "none" });
    return () => ScrollTrigger.config({ autoRefreshEvents: AUTO_REFRESH });
  }, [reducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    // Scroll-driven scenes (the card deck, etc.) must always play from their
    // start. Don't let the browser restore a mid-page scroll on reload - that
    // would resume with the deck already spread/flipped. Pin to the top before
    // Lenis reads the initial scroll position. A link to a section (/#reviews)
    // stays where the browser put it.
    const hashTarget = window.location.hash
      ? document.getElementById(window.location.hash.slice(1))
      : null;
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    if (!hashTarget) window.scrollTo(0, 0);

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    // Expose lenis on window so client components can lock/unlock scroll
    // (e.g. the mobile flip cards pause page scrolling while a card flips).
    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("resize", refresh);
    // A link to a section (/#contact, e.g. from /gongfu-tea-san-francisco)
    // still lands on it: jump there once the layout has settled.
    let active = true;
    (document.fonts?.ready ?? Promise.resolve())
      .then(() => {
        if (!active) return;
        refresh();
        if (hashTarget) lenis.scrollTo(hashTarget, { immediate: true });
      })
      .catch(() => {});

    return () => {
      active = false;
      gsap.ticker.remove(tick);
      window.removeEventListener("resize", refresh);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      delete (window as unknown as { lenis?: Lenis }).lenis;
      lenis.destroy();
    };
  }, [enabled]);

  return <>{children}</>;
}

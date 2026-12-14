"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { openCalPopup, preloadCal } from "@/lib/booking/calLink";

export interface CalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  /** Warm Cal.com when this link comes near the screen (the tastings). */
  preload?: boolean;
}

/**
 * A booking link to Cal.com. A plain click opens the event in Cal.com's popup
 * (its script loads on that first click, or when a `preload` link comes near
 * the screen, never with the page). Cmd/Ctrl/Shift
 * clicks, the middle button and no-JavaScript visits open Cal.com in a new tab.
 */
export function CalLink({ href, className, children, preload = false }: CalLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const link = ref.current;
    if (!preload || !link) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        preloadCal(href);
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(link);
    return () => observer.disconnect();
  }, [href, preload]);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    if (openCalPopup(href)) event.preventDefault();
  };

  return (
    <a ref={ref} href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {children}
      <span className="sr-only"> (opens Cal.com)</span>
    </a>
  );
}

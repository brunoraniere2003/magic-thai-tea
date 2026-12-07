"use client";

import type { MouseEvent, ReactNode } from "react";
import { openCalPopup } from "@/lib/booking/calLink";

export interface CalLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/**
 * A booking link to Cal.com. A plain click opens the event in Cal.com's popup
 * (its script loads on that first click, never with the page). Cmd/Ctrl/Shift
 * clicks, the middle button and no-JavaScript visits open Cal.com in a new tab.
 */
export function CalLink({ href, className, children }: CalLinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    if (openCalPopup(href)) event.preventDefault();
  };

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {children}
      <span className="sr-only"> (opens Cal.com)</span>
    </a>
  );
}

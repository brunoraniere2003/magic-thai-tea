"use client";

import type { MouseEvent, ReactNode } from "react";
import { scrollToAnchor } from "@/lib/smoothScroll";
import type { EventType } from "@/lib/contact/validateContactForm";

/** The contact form listens for this to preset its "Event type" field. */
export const PRESET_EVENT = "contact:event-type";

export interface PresetEventLinkProps {
  /** One of EVENT_TYPES in lib/contact/validateContactForm.ts. */
  eventType: EventType;
  className?: string;
  children: ReactNode;
}

/** Glides to the contact form with its event type already chosen (spec 039 R11). */
export function PresetEventLink({ eventType, className, children }: PresetEventLinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    window.dispatchEvent(new CustomEvent(PRESET_EVENT, { detail: eventType }));
    scrollToAnchor("#contact");
  };

  return (
    <a href="#contact" className={className} onClick={onClick}>
      {children}
    </a>
  );
}

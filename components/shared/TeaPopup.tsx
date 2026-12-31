"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { HOME } from "@/content/home";
import { buttonClasses } from "@/components/ui/Button";
import { TeaListForm } from "@/components/shared/TeaListForm";
import { readPopupMemory, rememberClosed, shouldShowPopup } from "@/lib/newsletter/popupMemory";

/**
 * The 10%-off popup: opens on arrival, on every page but the privacy page.
 * On/off is HOME.teaPopup.enabled; ?popup=preview shows it while it is off.
 *
 * A native <dialog>: the browser keeps focus inside, closes it on Escape and
 * gives focus back afterwards. Look and movement: .tea-popup in globals.css
 * (a card on desktop, a sheet from the bottom on phones).
 */
export function TeaPopup() {
  const copy = HOME.teaPopup;
  const allowed = usePathname() !== "/privacy";
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const closedRef = useRef(false);
  const [joined, setJoined] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open || closedRef.current) return;
    const preview = new URLSearchParams(window.location.search).get("popup") === "preview";
    if (!copy.enabled && !preview) return;
    if (!shouldShowPopup(readPopupMemory(), Date.now())) return;
    dialog.showModal();
    // The title, not the first field: a phone would open its keyboard over the page.
    titleRef.current?.focus({ preventScroll: true });
  }, [allowed, copy.enabled]);

  // The form is gone once they join: read them the thank-you instead.
  useEffect(() => {
    if (joined) titleRef.current?.focus({ preventScroll: true });
  }, [joined]);

  if (!allowed) return null;

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="tea-popup-title"
      className="tea-popup"
      data-lenis-prevent
      onClose={() => {
        closedRef.current = true;
        rememberClosed();
      }}
      // A click on the dialog element itself is a click on the backdrop.
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="relative px-6 pb-5 pt-6 sm:px-10 sm:pb-8 sm:pt-10">
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute right-2 top-2 flex size-11 items-center justify-center rounded-full text-cream outline-none transition-colors hover:text-gold focus-visible:ring-2 focus-visible:ring-gold"
        >
          <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M4 4l12 12M16 4L4 16" />
          </svg>
        </button>

        <h2
          id="tea-popup-title"
          ref={titleRef}
          tabIndex={-1}
          className="max-w-[13em] pr-8 font-display text-[1.75rem] leading-tight text-cream outline-none sm:text-4xl"
        >
          {joined ? copy.successMessage : copy.title}
        </h2>

        {joined ? (
          <>
            <p className="mt-4 font-sans text-base leading-relaxed text-stone">{copy.alreadyJoined}</p>
            <button type="button" onClick={close} className={buttonClasses("primary", "mt-6")}>
              Close
            </button>
          </>
        ) : (
          <>
            <p className="mb-4 mt-2 font-sans text-base leading-relaxed text-stone sm:mb-7">{copy.body}</p>
            <TeaListForm copy={copy} idPrefix="tea-popup" onJoined={() => setJoined(true)} />
            <button type="button" onClick={close} className="link-lux -mt-3">
              {copy.declineLabel}
            </button>
            <p className="mt-2 font-sans text-xs leading-relaxed text-stone">{copy.smallPrint}</p>
          </>
        )}
      </div>
    </dialog>
  );
}

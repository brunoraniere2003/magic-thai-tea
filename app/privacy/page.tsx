import type { Metadata } from "next";
import { SectionHeading } from "@/components/shared";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${SITE.name} handles what you send.`,
  alternates: { canonical: "/privacy" },
};

/** Meta requires a public privacy policy to run the WhatsApp assistant. */
const SECTIONS = [
  {
    title: "The WhatsApp assistant",
    text: "When you message us on WhatsApp, an automated assistant answers. It receives your message, your WhatsApp ID or phone number, and your profile name. Your messages go through Meta (WhatsApp) and are processed by Anthropic, whose AI writes the replies and may keep them for a limited time under its own policy. Our server keeps the recent chat in memory only, to follow the conversation, and stops using it 24 hours after your last message. Please leave out card numbers and health details.",
  },
  {
    title: "Booking and paying",
    text: "Bookings are made on Cal.com and card payments are handled by its payment provider, Stripe. We receive your name, contact details and what you booked. Your full card number never reaches us.",
  },
  {
    title: "The contact form and the Tea List",
    text: SITE.newsletter.mailerlite
      ? "The contact form is delivered to our inbox by FormSubmit, and we use it to reply to you. The Tea List runs on MailerLite, which stores your email, your name if you gave it, and whether you open or click our emails. Every email has an unsubscribe link at the bottom, and it works right away."
      : "The contact form is delivered to our inbox by FormSubmit. Tea List signups are stored with Netlify. We use them to reply to you and to send the emails you asked for.",
  },
  {
    title: "Your choices",
    text: `We don't sell your information. To see it, correct it, have it deleted or leave the Tea List, write to ${SITE.contact.email}.`,
  },
];

export default function Privacy() {
  return (
    <main id="main" className="relative mx-auto w-full max-w-3xl flex-1 px-6 pb-24 pt-36">
      <SectionHeading as="h1" eyebrow={SITE.name} title="Privacy" intro="What happens to the information you share with us." />
      {SECTIONS.map((section) => (
        <section key={section.title} className="mt-12">
          <h2 className="font-display text-2xl text-cream">{section.title}</h2>
          <p className="mt-3 font-sans text-base leading-relaxed text-stone">{section.text}</p>
        </section>
      ))}
      <p className="mt-12 font-sans text-sm text-stone">Last updated December 24, 2026.</p>
    </main>
  );
}

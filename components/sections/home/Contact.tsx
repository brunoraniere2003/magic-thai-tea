import { Reveal } from "@/components/motion";
import { SectionHeading, ContactForm } from "@/components/shared";
import { HOME } from "@/content/home";

/**
 * Contact: the form, a 15-min call and "Text Ethan". Bespoke events land here
 * with their event type preset ("Plan your event", spec 039 R11); the booking
 * policy now sits in "How it works", next to the prices.
 */
export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-3xl scroll-mt-24 px-6 py-24 sm:py-32">
      <SectionHeading
        eyebrow={HOME.contact.eyebrow}
        title={HOME.contact.title}
        intro={HOME.contact.intro}
        align="center"
        className="mx-auto mb-12 max-w-2xl"
      />
      <Reveal delay={0.05}>
        <ContactForm />
      </Reveal>
    </section>
  );
}

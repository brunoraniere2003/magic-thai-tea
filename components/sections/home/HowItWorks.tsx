import { Reveal, Stagger } from "@/components/motion";
import { SectionHeading } from "@/components/shared";
import { HOME } from "@/content/home";

/** Chinese numerals, as on the old Tea Temple: a real sequence, so numbered. */
const NUMERALS = ["一", "二", "三"];

/** How booking works, and the policy, always open (spec 039 R12). */
export function HowItWorks() {
  const { howItWorks } = HOME;

  return (
    <section id="how" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28">
      <SectionHeading eyebrow={howItWorks.eyebrow} title={howItWorks.title} />

      <Stagger as="ol" className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8">
        {howItWorks.steps.map((step, index) => (
          <li key={step} className="flex flex-col gap-4 border-t border-gold/40 pt-5">
            <span lang="zh-Hant" aria-hidden className="font-display text-3xl text-gold">
              {NUMERALS[index] ?? index + 1}
            </span>
            <span className="sr-only">Step {index + 1}: </span>
            <p className="font-display text-xl leading-snug text-cream">{step}</p>
          </li>
        ))}
      </Stagger>

      <Reveal className="mt-16 grid gap-6 border-t border-stone/20 pt-8 lg:grid-cols-[1fr_2.2fr]">
        <h3 className="label text-cream">{howItWorks.policyTitle}</h3>
        <ul className="gap-x-10 sm:columns-2">
          {howItWorks.policy.map((line) => (
            <li key={line} className="mb-3 break-inside-avoid font-sans text-sm leading-relaxed text-stone">
              {line}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

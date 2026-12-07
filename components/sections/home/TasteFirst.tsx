import { Reveal } from "@/components/motion";
import { buttonClasses } from "@/components/ui/Button";
import { HOME } from "@/content/home";

/** A free way in (spec 039 R15): Instagram and The Third Steep. */
export function TasteFirst() {
  const { tasteFirst } = HOME;

  return (
    <section id="free" className="scroll-mt-24 border-y border-stone/15 bg-ink">
      <Reveal className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl text-cream sm:text-4xl">{tasteFirst.title}</h2>
          <p className="mt-3 font-sans text-base leading-relaxed text-stone sm:text-lg">{tasteFirst.body}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          {tasteFirst.links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClasses(index === 0 ? "primary" : "secondary", "whitespace-nowrap")}
            >
              {link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

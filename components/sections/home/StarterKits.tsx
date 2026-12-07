import Image from "next/image";
import { SectionHeading } from "@/components/shared";
import { buttonClasses } from "@/components/ui/Button";
import { HOME, type StarterKit } from "@/content/home";

/** A kit can be sold once it has a price and a Stripe link. */
export const isReady = (kit: StarterKit) => Boolean(kit.price && kit.stripeUrl);

/**
 * Tea Starter Kits (brief §4.10). Hidden until Ethan flips
 * HOME.starterKits.enabled, and even then only finished kits show.
 */
export function StarterKits() {
  const { starterKits } = HOME;
  const kits = starterKits.kits.filter(isReady);
  if (!starterKits.enabled || kits.length === 0) return null;

  return (
    <section id="kits" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28">
      <SectionHeading eyebrow={starterKits.eyebrow} title={starterKits.title} />
      <ul className="mt-12 flex flex-col divide-y divide-stone/20 border-y border-stone/20">
        {kits.map((kit) => (
          <li key={kit.name} className="grid gap-5 py-8 sm:grid-cols-[auto_1fr_auto] sm:items-center">
            {kit.photo ? (
              <Image src={kit.photo} alt="" width={160} height={120} className="rounded-sm object-cover" />
            ) : null}
            <div>
              <h3 className="font-display text-2xl text-cream">{kit.name}</h3>
              <p className="mt-2 font-sans text-base text-stone">{kit.includes}</p>
              {kit.virtualAddOnPrice ? (
                <p className="label mt-2">+ virtual session {kit.virtualAddOnPrice}</p>
              ) : null}
            </div>
            <div className="flex items-center gap-5">
              <span className="font-display text-2xl text-gold">{kit.price}</span>
              <a href={kit.stripeUrl} className={buttonClasses("primary")}>
                Buy<span className="sr-only"> {kit.name}</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

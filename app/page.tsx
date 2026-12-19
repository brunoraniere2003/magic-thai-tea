import { Hero } from "@/components/sections/home/Hero";
import { Lineage } from "@/components/sections/home/Lineage";
import { Book } from "@/components/sections/home/Book";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { Tales } from "@/components/sections/home/Tales";
import { SilkAndJade } from "@/components/sections/home/SilkAndJade";
import { TasteFirst } from "@/components/sections/home/TasteFirst";
import { StarterKits } from "@/components/sections/home/StarterKits";
import { About } from "@/components/sections/home/About";
import { Contact } from "@/components/sections/home/Contact";
import { TeaList } from "@/components/sections/home/TeaList";
import { SITE } from "@/content/site";

/** For search engines. No street address, on purpose: it is shared on booking. */
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  url: SITE.seo.url,
  description: SITE.seo.description,
  image: `${SITE.seo.url}/og-v3.jpg`,
  email: SITE.contact.email,
  founder: { "@type": "Person", name: "Ethan Holtzman" },
  areaServed: [
    { "@type": "City", name: "San Francisco" },
    { "@type": "Place", name: "San Francisco Bay Area" },
  ],
};

/**
 * One site, one page (spec 039, ADR 0020), in the order of Ethan's brief:
 * Hero > Why me > Book (three tracks; virtual hidden for now) > Reviews >
 * Tales from the tea table (gallery) > Silk & Jade > Taste it first > (Starter kits, off
 * for now) > About > Contact > Tea List.
 */
export default function Home() {
  return (
    <main id="main" className="relative flex flex-1 flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Lineage />
      <Book />
      <Testimonials />
      <Tales />
      <SilkAndJade />
      <TasteFirst />
      <StarterKits />
      <About />
      <Contact />
      <TeaList />
    </main>
  );
}

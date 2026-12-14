import { Hero } from "@/components/sections/home/Hero";
import { Lineage } from "@/components/sections/home/Lineage";
import { Book } from "@/components/sections/home/Book";
import { HowItWorks } from "@/components/sections/home/HowItWorks";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { Tales } from "@/components/sections/home/Tales";
import { SilkAndJade } from "@/components/sections/home/SilkAndJade";
import { TasteFirst } from "@/components/sections/home/TasteFirst";
import { StarterKits } from "@/components/sections/home/StarterKits";
import { About } from "@/components/sections/home/About";
import { ClassSchedule } from "@/components/sections/home/ClassSchedule";
import { Contact } from "@/components/sections/home/Contact";
import { TeaList } from "@/components/sections/home/TeaList";

/**
 * One site, one page (spec 039, ADR 0020), in the order of Ethan's brief:
 * Hero > Why me > Book (three tracks + virtual) > How it works > Reviews >
 * Tales from the tea table (gallery) > Silk & Jade > Taste it first > (Starter kits, off
 * for now) > About > Tai Chi classes >
 * Contact > Tea List.
 */
export default function Home() {
  return (
    <main id="main" className="relative flex flex-1 flex-col">
      <Hero />
      <Lineage />
      <Book />
      <HowItWorks />
      <Testimonials />
      <Tales />
      <SilkAndJade />
      <TasteFirst />
      <StarterKits />
      <About />
      {/* Drawn from the calendar feed, not embedded: Google's iframe would
          republish his private bookings, errands and home address. */}
      <ClassSchedule />
      <Contact />
      <TeaList />
    </main>
  );
}

import { Reveal, Parallax } from "@/components/motion";
import { Figure } from "@/components/shared/Figure";
import { SectionHeading } from "@/components/shared";
import Image from "next/image";
import { HOME } from "@/content/home";

/** Ethan's story in his own words (spec 039 R16), beside him at his tea table. */
export function About() {
  const { about } = HOME;

  return (
    <section
      id="about"
      className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 sm:py-28"
    >
      <div className="flex flex-col gap-10 md:flex-row-reverse md:items-center md:gap-16">
        <Parallax speed={-6} className="mx-auto w-full max-w-sm md:w-[40%] md:max-w-none">
          <Figure
            image={about.image}
            sizes="(min-width: 768px) 40vw, 384px"
            frameClassName="relative aspect-[3/4] w-full overflow-hidden rounded-sm"
          />
        </Parallax>

        <div className="w-full md:w-[60%]">
          {/* the shared cloud line (also on entertheteatemple.com), once per section at most */}
          <Image
            src="/images/cloud.svg"
            alt=""
            aria-hidden
            width={140}
            height={25}
            unoptimized
            className="mb-6 opacity-60"
          />
          <SectionHeading eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-6 flex flex-col gap-5">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal
                key={paragraph.slice(0, 24)}
                as="p"
                delay={0.05 * index}
                className="font-sans text-base leading-relaxed text-stone sm:text-lg"
              >
                {paragraph}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

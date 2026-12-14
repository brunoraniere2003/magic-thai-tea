"use client";

import { PhotoGallery, SectionHeading } from "@/components/shared";
import { HOME } from "@/content/home";

/** "Tales from the tea table": photos of past sessions. */
export function Tales() {
  const { eyebrow, title, intro, photos } = HOME.tales;
  return (
    <section id="tales" className="scroll-mt-24 py-20 sm:py-28">
      <PhotoGallery
        photos={photos}
        label={title}
        header={<SectionHeading eyebrow={eyebrow} title={title} intro={intro} />}
      />
    </section>
  );
}

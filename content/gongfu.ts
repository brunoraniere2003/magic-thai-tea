import { SITE } from "@/content/site";

/**
 * The "Gongfu tea ceremony in San Francisco" page (teardown play 1, 2026-11-19).
 * It answers what people ask on Reddit: where in the Bay Area can someone
 * guide me through gongfu tea? Everything here points back to the home page's
 * booking section (spec 039).
 */
export const GONGFU = {
  path: "/gongfu-tea-san-francisco",
  seoTitle: "Gongfu Tea Ceremony in San Francisco | The Red Flying Dragon",
  seoDescription:
    "A guided Taiwanese gongfu tea ceremony in San Francisco and the Bay Area with Ethan Holtzman. Private tastings for 1-5 guests, executive retreats for 6 or more, and virtual sessions.",
  eyebrow: "San Francisco & the Bay Area",
  title: "A guided gongfu tea ceremony in San Francisco.",
  intro:
    "Gongfu cha is the Chinese way of brewing tea with care: a small pot or gaiwan, a lot of leaf, and many short steepings. Most tea shops in the city sell the leaf. I come to you, brew it in front of you, and explain each step as we go.",
  whatHappens: {
    title: "What happens in a session",
    steps: [
      {
        title: "Warming the teaware",
        text: "Hot water over the pot, the pitcher and the cups, so the tea keeps its heat and its aroma.",
      },
      {
        title: "Waking the leaf",
        text: "A quick first rinse. You smell the dry leaf, then the wet leaf, and notice how it changes.",
      },
      {
        title: "Many short steepings",
        text: "Each infusion lasts only a few seconds. We taste how the same tea opens over six steepings or more.",
      },
      {
        title: "Questions, all the way through",
        text: "Where the tea grew, how it was made, how to brew it at home. Every question is welcome.",
      },
    ],
  },
  forWho: {
    title: "Three ways to sit down for tea",
    options: [
      {
        title: "Just you, or up to five guests",
        text: "A private tasting at my tea room in San Francisco or in your home.",
        cta: { label: "Pick a time", href: "/#book" },
      },
      {
        title: "Teams and groups of six or more",
        text: "I bring the ceremony to your office, offsite or retreat anywhere in the Bay Area, with Tai Chi as an option.",
        /** Shows SITE.gathering, the team price. */
        showGatheringPrice: true,
        cta: { label: "Book a 15-min call", href: SITE.cal.introCall },
      },
      {
        title: "From anywhere",
        text: "A private video session: my oolong is mailed to you first, so we brew the same tea side by side.",
        cta: { label: "Pick a time", href: "/#book" },
      },
    ],
  },
  about:
    "I trained as a gongfu tea apprentice in Taiwan and Los Angeles, and I work with growers and importers to bring single-origin Taiwanese oolongs home to San Francisco.",
} as const;

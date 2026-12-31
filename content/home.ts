/**
 * Landing page copy for The Red Flying Dragon. English (US audience).
 *
 * Since 2026-12-07 (spec 039) this is the one site: the copy comes from
 * Ethan's merge brief, archived in docs/specs/039-site-unico/source-brief.md.
 * Lines marked "verbatim" are his final wording (ADR 0014): edit them only
 * when he asks. Ethan edits this file directly (spec 036).
 *
 * House rules for new copy: sentence case, first person, and say what
 * something IS. The one negative on the site is the footer disclaimer
 * (SITE.disclaimer). content/home.test.ts checks this.
 */
import type { EventType } from "@/lib/contact/validateContactForm";
import { SITE } from "./site";

export interface HeroCta {
  label: string;
  href: string;
}

export interface PracticeImage {
  src: string;
  alt: string;
  /** Crop focus for object-cover (default "center"). */
  position?: "center" | "top";
}

export interface SectionIntro {
  eyebrow: string;
  title: string;
  intro?: string;
}

/** One photo in "Tales from the tea table": a real past session. */
export interface TalePhoto {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface TalesContent extends SectionIntro {
  photos: TalePhoto[];
}

/** One of Silk & Jade's oolongs, as they name it on silkandjade.com. */
export interface PartnerTea {
  name: string;
  /** The Chinese name from their label. */
  zh: string;
  /** The cultivar or origin their Chinese name gives, if any. */
  origin: string;
}

/** The Silk & Jade section: only what they publish about themselves. */
export interface SilkAndJadeContent extends SectionIntro {
  pillars: { term: string; text: string }[];
  teasTitle: string;
  teas: PartnerTea[];
  galleryLabel: string;
  cta: string;
  photos: TalePhoto[];
}

export interface HeroContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: HeroCta;
  /** The second button, beside "Book a session": the free 15-minute call. */
  teamLink: HeroCta;
  /** The page's one bold image: a tea setup, cropped wide. */
  image: PracticeImage;
}

export interface LineageItem {
  term: string;
  text: string;
  /** Shows the Silk & Jade teapot beside it, linking to their section. */
  partner?: boolean;
}

export interface LineageContent extends SectionIntro {
  items: LineageItem[];
  image: PracticeImage;
  caption: string;
}

/** Which Cal.com event a "Pick a time" button opens (SITE.cal). */
export type CalEvent = keyof typeof SITE.cal;

export interface Tasting {
  name: string;
  length: string;
  poured: string;
  /** Whole group, US dollars. */
  price: number;
  cal: CalEvent;
  /** A small mark on one tasting, e.g. "Ethan's pick". Optional. */
  pick?: string;
}

export interface BookContent extends SectionIntro {
  privateResidences: {
    name: string;
    meta: string[];
    body: string;
    /** One line above the tastings: who it's for and what the price covers. */
    helper: string;
    tastings: Tasting[];
    note: string;
    /** Under the tastings, next to the buttons: how paying and moving work. */
    reassurance: string;
  };
  executive: {
    name: string;
    meta: string;
    body: string;
    /** So people can picture a session before they book. */
    feelsLike: { title: string; body: string };
    /** Shown after the terms that come from SITE.gathering. */
    extraTerm: { figure: string; label: string };
    cta: HeroCta;
    /** For planners who would rather write: the contact form, preset. */
    writeLink: { label: string; eventType: EventType };
  };
  bespoke: {
    name: string;
    meta: string;
    body: string;
    price: string;
    /** Opens the 15-minute call. */
    cta: HeroCta;
  };
  virtual: {
    /** Off = hidden here, in the booking policy and in the contact form. */
    enabled: boolean;
    name: string;
    body: string;
    cta: { label: string; cal: CalEvent };
  };
}

/** The booking policy, shown in the footer on every page. */
export interface BookingPolicyContent {
  title: string;
  groups: { title: string; items: string[] }[];
}

/** Experience tags from the brief. Empty = not tagged yet (the tag is hidden). */
export type ExperienceTag =
  | "Private Residence"
  | "Executive"
  | "Event or Wedding"
  | "Virtual"
  | "Travel"
  | "";

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  tag: ExperienceTag;
}

export interface TasteFirstContent {
  title: string;
  body: string;
  links: HeroCta[];
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  image: PracticeImage;
}

export interface ContactContent extends SectionIntro {
  /** Shown after a successful send, in Ethan's voice. */
  successMessage: string;
}

export interface TeaListContent {
  eyebrow: string;
  title: string;
  body: string;
  nameLabel: string;
  emailLabel: string;
  gatheringsLabel: string;
  buttonLabel: string;
  successMessage: string;
  errorMessage: string;
}

/** The 10%-off popup. Same signup as the Tea List form. */
export interface TeaPopupContent {
  /**
   * Off until the welcome email has passed its test. See it on any page with
   * ?popup=preview at the end of the address.
   */
  enabled: boolean;
  title: string;
  body: string;
  nameLabel: string;
  emailLabel: string;
  buttonLabel: string;
  declineLabel: string;
  smallPrint: string;
  successMessage: string;
  /** Under the thank-you: a second signup gets no second welcome email. */
  alreadyJoined: string;
  errorMessage: string;
}

/** One Tea Starter Kit. Every field stays empty until Ethan sends it. */
export interface StarterKit {
  name: string;
  includes: string;
  /** e.g. "$85". Empty = the kit is not shown, even with the flag on. */
  price: string;
  /** /images/... path. Optional. */
  photo: string;
  /** A buy.stripe.com payment link. Empty = the kit is not shown. */
  stripeUrl: string;
  /** Optional "+ virtual session" price, e.g. "$150". */
  virtualAddOnPrice: string;
}

export interface StarterKitsContent extends SectionIntro {
  /** Off until Ethan sends prices, photos and links (brief §4.10). */
  enabled: boolean;
  kits: StarterKit[];
}

export interface HomeContent {
  hero: HeroContent;
  lineage: LineageContent;
  book: BookContent;
  bookingPolicy: BookingPolicyContent;
  testimonialsHeading: SectionIntro;
  testimonials: Testimonial[];
  tales: TalesContent;
  silkAndJade: SilkAndJadeContent;
  tasteFirst: TasteFirstContent;
  starterKits: StarterKitsContent;
  about: AboutContent;
  contact: ContactContent;
  teaList: TeaListContent;
  teaPopup: TeaPopupContent;
}

/**
 * Virtual sessions, hidden for now (Ethan, 2026-12-18). Set to true to bring
 * back the booking strip, its policy lines and the contact form option.
 */
const VIRTUAL_SESSIONS: boolean = false;

export const HOME: HomeContent = {
  hero: {
    eyebrow: "Ethan Holtzman · San Francisco & the Bay Area",
    // verbatim
    title: "Private & Executive Tea and Movement Immersion",
    // Ethan's pick, 2026-12-18
    subtitle:
      "Taiwanese gongfu tea and Yang 37 Tai Chi from a Taipei-trained practitioner. I bring the full ceremony to your home, office or retreat. You leave calmer, with a practice you can keep.",
    cta: { label: "Book a session", href: "#book" },
    teamLink: {
      label: "Book a 15-min call",
      href: SITE.cal.introCall,
    },
    image: {
      src: "/images/hero-ethan-tea.jpg",
      alt: "Ethan pouring tea from a gaiwan over a gongfu tray set with small cups, a glass pitcher and a cast-iron teapot",
    },
  },

  lineage: {
    eyebrow: "Why Me",
    title: "Where my practice comes from",
    // Brief §4.2, checked against the old About: no conflicts. Items 3 and 4
    // were split into term + line for the list; the wording is his.
    items: [
      {
        term: "5th-generation Yang 37 Tai Chi",
        text: 'Yang-style Tai Chi is one of the main family lineages of the art. "5th generation" means I learned it in an unbroken teacher-to-student line. Trained in Taipei under my teacher, Sifu Chen.',
      },
      {
        term: "4th-generation Whooping White Crane",
        text: "A Southern Chinese martial art from Fujian, learned from the same teacher.",
      },
      {
        term: "Gongfu tea apprentice",
        partner: true,
        text: "Trained in Taiwan and Los Angeles. I work directly with growers and importers of high-mountain Taiwanese oolong.",
      },
      {
        term: "East Asian Studies, Occidental College",
        text: "A background that lets me explain the history and culture behind every cup, not just pour it.",
      },
    ],
    image: {
      src: "/images/tai-chi/master-and-ethan.jpg",
      alt: "Ethan Holtzman with his Tai Chi and White Crane teacher, Sifu Chen, in Taipei",
    },
    caption: "With my teacher, Sifu Chen, in Taipei",
  },

  book: {
    eyebrow: "Book",
    title: "Choose your session",
    // verbatim
    intro:
      "I bring the entire ceremonial setup, rare teas and instruction to you. Nothing for you to plan.",
    privateResidences: {
      name: "Private residences",
      meta: [
        "1–5 guests",
        "At my tea room in SF or your home",
        "Tai Chi optional",
      ],
      body: "A gongfu tea ceremony, poured for you and your friends. People put their phones down, talk, and leave calmer than they arrived.",
      // verbatim
      helper:
        "For you and up to 4 friends, at my SF tea room or your home. Prices are for the whole group.",
      tastings: [
        { name: "Quiet Cup", length: "45 min", poured: "One oolong", price: 130, cal: "quietCup" },
        {
          name: "Settle In",
          length: "90 min",
          poured: "Two oolongs, plus 15g of tea to take home",
          price: 220,
          cal: "settleIn",
          pick: "Ethan's pick",
        },
        {
          name: "The Full Temple",
          length: "2 hrs",
          poured: "Unlimited oolongs, rare ones included, plus 15g to take home",
          price: 320,
          cal: "fullTemple",
        },
      ],
      note: "Tea snacks are always on the table.",
      // From the booking policy (in the footer), said where the buttons are.
      reassurance:
        "Pick a time, then pay securely to confirm. With 48 hours' notice, reschedule free or cancel for a full credit.",
    },
    executive: {
      name: "Executive retreats",
      meta: "Groups of 6–40, at your office or a venue",
      body: "An alternative to the usual team dinner or golf day. Rare oolongs, guided Tai Chi and two hours away from screens give your team time to actually talk.",
      feelsLike: {
        title: "What a session feels like",
        // verbatim
        body: "Gongfu tea is a hands-on tasting experience rooted in Taiwanese tradition. I brew high-mountain oolongs and other fine teas live, in many short rounds, and walk guests through how each steep changes. It works well as a calm centerpiece for team offsites, client events, and wellness programs, because it gets people off their screens and into real conversation. No tea knowledge needed. Guests just sit, sip, and enjoy.",
      },
      extraTerm: { figure: "Tai Chi", label: "optional" },
      cta: { label: "Book a 15-min call", href: SITE.cal.introCall },
      writeLink: {
        label: "Or send me the details",
        eventType: "Team / corporate",
      },
    },
    bespoke: {
      name: "Bespoke events",
      meta: "San Francisco & the Bay Area",
      body: "A grounding ritual your guests will talk about for years, paired with rare single-origin teas.",
      price:
        "Weddings, milestone dinners and venue residencies from $1,500. Every event gets a custom quote.",
      cta: { label: "Plan an event", href: SITE.cal.introCall },
    },
    virtual: {
      enabled: VIRTUAL_SESSIONS,
      name: "Virtual sessions",
      // verbatim
      body: "From anywhere: a private video session of 1–2 hours, with a tasting set mailed ahead so we brew the same tea. $210 for up to 5 screens. Book at least 7 days ahead so your tea arrives in time.",
      cta: { label: "Pick a time", cal: "virtual" },
    },
  },

  bookingPolicy: {
    title: "Booking policy",
    // verbatim (2026-12-18). The four paid Cal.com events state the same rules
    // and enforce them in their settings: change both together.
    groups: [
      {
        title: VIRTUAL_SESSIONS
          ? "Private and virtual sessions"
          : "Private sessions",
        items: [
          "Payment is due at booking.",
          "Need to move it? Reschedule free with 48 hours' notice.",
          "Cancel with 48+ hours' notice and you'll get a full credit toward a future session, good for 6 months.",
          "Within 48 hours, sessions are non-refundable and can't be rescheduled. You're welcome to send a friend in your place.",
          "If I have to cancel, you get a full refund.",
          ...(VIRTUAL_SESSIONS
            ? [
                "Virtual sessions: once your tea set has shipped, it's yours to keep either way.",
              ]
            : []),
        ],
      },
      {
        title: "Team sessions, weddings and events",
        items: [
          "A 50% non-refundable deposit holds your date.",
          "The balance is due 14 days before the event.",
          "Reschedule once, free, with 14+ days' notice, subject to availability.",
          "Inside 14 days, the full amount is due.",
          "If I have to cancel, you get a full refund, deposit included.",
        ],
      },
      {
        title: "Travel",
        items: [
          "Beyond 15 miles of SF, $25 + $1 per mile.",
          "Everyone is welcome; tea knowledge is optional.",
        ],
      },
    ],
  },

  testimonialsHeading: {
    eyebrow: "Reviews",
    title: "In their words",
  },

  // Strongest first: the slider opens on the top three.
  // Add a new one by copying a block. Tags: "Private Residence", "Executive",
  // "Event or Wedding", "Virtual", "Travel", or "" to leave it untagged.
  testimonials: [
    {
      quote:
        "Working with Ethan was delightful from beginning to end. He was calm, charismatic, and completely in tune with our guests. The ceremony was educational and entertaining, the tea itself was delicious, and the whole evening flew by. I will absolutely work with him again.",
      name: "Cathy Cao",
      role: "Founder",
      tag: "Executive",
    },
    {
      quote:
        "Thank you Ethan for the most unforgettable birthday experience. I surprised my partner, who loves tea, and both of us left so at peace and grounded, almost reluctant to return to the hustle of reality! Three unique teas, two hours, and countless laughs and stories later, we felt so much more appreciative of the layers, scents and flavors. Can't rave enough.",
      name: "Steph Lee",
      tag: "",
    },
    {
      quote:
        "Ethan creates a warm, intimate atmosphere from the first moment. His knowledge of tea runs deep, and he shares it with genuine passion and humor. Two hours passed like twenty minutes.",
      name: "Lucy Shen",
      role: "Brand Marketing Manager",
      tag: "Executive",
    },
    {
      quote:
        "You will never forget your night with Ethan. He evokes every sense, touch, smell, taste, sight. You need to experience it to believe it.",
      name: "Doug Richard",
      role: "Brand Designer",
      tag: "",
    },
    {
      quote:
        "Ethan gives a meticulous and mesmerizing tea ceremony. I learned so much about tea and how preparation affects the taste. He is funny, engaging, and happy to answer every question.",
      name: "Mary",
      tag: "",
    },
    {
      quote:
        "What made Ethan's tea ceremony so extraordinary was his warmth and engaging personality. Every cup became a truly memorable experience, filled with laughter, thoughtful conversation, and quiet appreciation.",
      name: "Dana",
      tag: "",
    },
    {
      quote:
        "Ethan is charismatic and creates such a warm, inviting space to connect and drink delicious tea. It is an experience unlike anything else.",
      name: "Sydney Devlin",
      role: "Social Media Manager",
      tag: "",
    },
  ],

  // Photos of past sessions, in /public/images/tales/. Add one by copying a
  // line; width and height are the file's own pixels.
  tales: {
    eyebrow: "Gallery",
    title: "Tales from the tea table",
    intro: "Living rooms, long tables and one park bench. Tap a photo to see it large.",
    photos: [
      {
        src: "/images/tales/01-welcome-bay-window.jpg",
        width: 1024,
        height: 768,
        caption: "You're just in time for tea!",
        alt: "Ethan, arms open, behind a round table set with two gongfu trays, persimmons, an apple and a red cloth",
      },
      {
        src: "/images/tales/02-fire-table-evening.jpg",
        width: 768,
        height: 1024,
        caption: "Ooooo...mystical...",
        alt: "Ethan in a red silk jacket behind a carved tea tray, a fire glowing in the table below",
      },
      {
        src: "/images/tales/03-guests-at-the-long-table.jpg",
        width: 1024,
        height: 768,
        caption: "Tea and smiles. What more could we want?",
        alt: "Three guests and Ethan smiling along a long table of teapots and cups, Ethan making a peace sign",
      },
      {
        src: "/images/tales/04-teaching-at-the-tray.jpg",
        width: 768,
        height: 1024,
        caption: "Once the beads are out, you know it's tea time.",
        alt: "Ethan in mala beads pouring at a bamboo tray, cups set out along a painted runner",
      },
      {
        src: "/images/tales/05-table-from-above.jpg",
        width: 768,
        height: 1024,
        caption:
          "A wonderful session with the owner @Millay in Mission Dolores",
        alt: "A tea table from above: a bamboo tray, four cups on wooden saucers and a dragon at the end of the runner",
      },
      {
        src: "/images/tales/06-pouring-and-laughing.jpg",
        width: 768,
        height: 1024,
        caption: "Allow me to demonstrate the special technique.",
        alt: "Ethan laughing as he pours hot water into a glass pitcher, a second flask in his other hand",
      },
      {
        src: "/images/tales/07-cups-around-the-dragon.jpg",
        width: 1200,
        height: 1600,
        caption: "Tea service at a private gathering in Atherton.",
        alt: "Three white cups on wooden saucers before a dragon figure, persimmons, an apple and a gaiwan on a dark round table",
      },
      {
        src: "/images/tales/08-tea-on-a-park-bench.jpg",
        width: 1024,
        height: 768,
        caption: "Nature Tea Time with Pwo Pwo :)",
        alt: "A guest in a red jacket on a park bench beside a small tea setup and two flasks",
      },
      {
        src: "/images/tales/09-tray-fruit-and-leaves.jpg",
        width: 1024,
        height: 768,
        caption: "Whole leaf tea vs. trapped tea dust (which do you prefer?)",
        alt: "A bamboo tray from above with a glass teapot, two cups and a pile of whole tea leaves, beside a dish of fine tea dust, opened tea bags and fruit",
      },
      {
        src: "/images/tales/10-tea-and-lunch.jpg",
        width: 1024,
        height: 768,
        caption: "Nourishment for the mind, body, and spirit!",
        alt: "A round table with teapots, cups and a tray between two plates of lunch",
      },
    ],
  },

  // Silk & Jade, the tea partner. Every fact here is from their own site,
  // silkandjade.com (home and About us): keep it that way.
  silkAndJade: {
    eyebrow: "Official collaboration",
    title: "Every cup I pour comes from Silk & Jade",
    intro:
      "Silk & Jade Teahouse is a small, family-owned boutique tea house specializing in premium teas from Taiwan. Its owners have done so much for me and for this practice, and I am proud to pour their tea at every session.",
    pillars: [
      {
        term: "A family's craft",
        text: "Founded by Joe and Nina, a husband-and-wife team, and run by the family. Joe is a native of Taiwan.",
      },
      {
        term: "Chosen by a Tea Master",
        text: "Joe's mother, Lily, a certified Tea Master who lives in Taiwan, selects their oolongs from boutique farms where the leaves are plucked by hand.",
      },
      {
        term: "Eco-luxury",
        text: "Their ethos: sustainably sourced teas, held to the highest standard of quality.",
      },
    ],
    teasTitle: "Six oolongs from Taiwan",
    teas: [
      { name: "Jade Oolong", zh: "文山包種", origin: "Wenshan Baozhong" },
      { name: "Milky Oolong", zh: "金萱", origin: "Jin Xuan" },
      { name: "Silk Oolong", zh: "阿里山", origin: "Alishan" },
      { name: "Smokey Oolong", zh: "凍頂", origin: "Dong Ding" },
      { name: "Ruby Oolong", zh: "紅寶石", origin: "Hong Bao Shi" },
      { name: "Amber Oolong", zh: "白毫", origin: "Bai Hao" },
    ],
    galleryLabel: "Pouring with Silk & Jade",
    cta: "Visit Silk & Jade",
    photos: [
      { src: "/images/silk-and-jade/01-thumbs-up-behind-the-bar.jpg", width: 1050, height: 1400, caption: "Thumbs up with Joe, behind the bar", alt: "Ethan and Joe, the owner of Silk & Jade, arm in arm behind a tea bar, both giving a thumbs up" },
      { src: "/images/silk-and-jade/02-the-silk-and-jade-team.jpg", width: 933, height: 1400, caption: "With Joe and the Silk\u00a0&\u00a0Jade team", alt: "Ethan with Joe and the Silk & Jade team before their green banner, boxes of their oolongs set out on the table" },
      { src: "/images/silk-and-jade/03-pouring-at-the-counter.jpg", width: 1050, height: 1400, caption: "Pouring at the counter", alt: "Ethan pouring from a glass teapot into a pitcher on a carved tray at a teal tiled counter" },
      { src: "/images/silk-and-jade/04-at-the-bar-together.jpg", width: 1050, height: 1400, caption: "Behind the bar with Joe", alt: "Ethan at the tea bar beside Joe, the owner of Silk & Jade, brass kettles and glass jars on the shelves behind" },
      { src: "/images/silk-and-jade/05-weighing-the-leaves.jpg", width: 1050, height: 1400, caption: "Weighing the leaves", alt: "Ethan weighing tea leaves in a white dish on a scale" },
      { src: "/images/silk-and-jade/06-serving-a-flight.jpg", width: 1050, height: 1400, caption: "Serving a flight", alt: "Ethan holding a wooden tray of four small cups to serve" },
    ],
  },

  tasteFirst: {
    title: "Taste it first.",
    // verbatim
    body: "Sit in on a free session anytime: steep along with me on Instagram, or pull up a chair at The Third Steep.",
    links: [
      { label: "Watch on Instagram", href: SITE.social.instagram },
      { label: "Watch The Third Steep", href: SITE.social.thirdSteep },
    ],
  },

  // Hidden until Ethan switches `enabled` on (brief §4.10). A kit shows only
  // once it has a price and a Stripe link.
  starterKits: {
    enabled: false,
    eyebrow: "Take the practice home",
    title: "Tea starter kits",
    kits: [
      {
        name: "The Daily Practice Kit",
        includes: "A teaware set, curated teas and a brewing card.",
        price: "",
        photo: "",
        stripeUrl: "",
        virtualAddOnPrice: "",
      },
      {
        name: "The Lineage Kit",
        includes: "The premium vessels and bottles I brew with, plus teas.",
        price: "",
        photo: "",
        stripeUrl: "",
        virtualAddOnPrice: "",
      },
      {
        name: "The Turnkey Kit",
        includes:
          "Everything from zero: kettle, gaiwan, cups, tea tray and teas, with a virtual session included.",
        price: "",
        photo: "",
        stripeUrl: "",
        virtualAddOnPrice: "",
      },
    ],
  },

  about: {
    eyebrow: "About",
    title: "About Ethan",
    // Story first, then credentials (Ethan's pick, 2026-12-18). Experience
    // language only: no health or cognitive claims.
    paragraphs: [
      "For a long time my body and my emotions felt out of sync, and peace was hard to find. Tai Chi was the first practice that helped me reconnect. I trained in Taipei under my teacher, Sifu Chen, and martial arts led me to tea.",
      "I'm Ethan Holtzman, a 5th-generation Yang 37 Tai Chi and 4th-generation Whooping White Crane practitioner. I apprenticed in gongfu tea in Taiwan and Los Angeles, and studied East Asian Studies at Occidental College.",
      "When I brought Tai Chi and tea together, I found contentment, community, and a practice I can come back to anywhere. Now I get to share that with other people.",
      "For hosts and teams, a session is time away from screens, with no awkward small talk, rooted in a lineage your guests will remember.",
      "That is why I do this. That is the power of Tai Chi and tea.",
    ],
    image: {
      src: "/images/tea/ethan-serving-tea.jpg",
      alt: "Ethan smiling behind a tea table at home, pouring from a dragon-painted clay teapot and gesturing to a spread of cups, pitchers and teapots",
    },
  },

  contact: {
    eyebrow: "Get in touch",
    title: "Talk to Ethan.",
    intro:
      "Planning a retreat, a wedding, a Tai Chi class or something of your own? Tell me what you have in mind and I'll reply personally within a day.",
    successMessage:
      "Thank you. Ethan is getting the water boiling to 195° as we speak. You'll hear back within a day.",
  },

  // The deploy check and docs look for this title: keep "Join the Tea List".
  teaList: {
    eyebrow: "Newsletter",
    title: "Join the Tea List",
    body: "Upcoming ceremonies, Tai Chi sessions, and the occasional limited release, straight to your inbox. Only the good stuff.",
    nameLabel: "Name",
    emailLabel: "Email",
    gatheringsLabel: "Tell me about upcoming gatherings",
    buttonLabel: "Join the list",
    successMessage: "You're on the list. Watch your inbox.",
    errorMessage: "Something went wrong. Please try again in a moment.",
  },

  // verbatim, except the last two lines
  teaPopup: {
    enabled: false,
    title: "10% off your first tea session*",
    body: "Join the tea list and I'll send you the code, plus a note every two weeks.",
    nameLabel: "First name",
    emailLabel: "Email",
    buttonLabel: "Send me 10% off",
    declineLabel: "No thanks",
    smallPrint: "*Private sessions, 1–5 guests. Unsubscribe anytime.",
    successMessage: "Check your inbox. Your 10% off is on its way.",
    alreadyJoined: "Already on the list? Your code is in the first email I sent you.",
    errorMessage: "That didn't go through. Please try again in a moment.",
  },
};

/**
 * Site-wide content and configuration for The Red Flying Dragon.
 * Single source of truth for copy that lives outside components.
 *
 * Since 2026-12-07 (spec 039, ADR 0020) this is the only site: everything
 * people book is booked here, and entertheteatemple.com redirects here.
 */

export interface SiteNavItem {
  label: string;
  href: string;
}

export interface SiteContact {
  /** Inbox that receives contact-form leads. */
  email: string;
  /** Click-to-text number in E.164 format. */
  sms: string;
  /**
   * The WhatsApp assistant's number, digits only with country code, e.g.
   * "14155550123". Empty = every WhatsApp link is hidden. Fill it in only once
   * the assistant answers (docs/whatsapp-bot.md).
   */
  whatsapp: string;
}

export interface SiteSeo {
  title: string;
  description: string;
  url: string;
}

/** The free 15-minute intro call on Cal.com. */
const INTRO_CALL =
  "https://cal.com/redflyingdragon/intro-call-with-the-red-flying-dragon";

/**
 * Where each "Pick a time" button goes: a PAID Cal.com event, where the guest
 * picks a time and then pays inside Cal.com (ADR 0021).
 *
 * The price, refund rule and booking questions live on each Cal.com event.
 * If one is ever switched off, point its button at INTRO_CALL (brief §5).
 * Never a book.stripe.com link.
 */
export interface SiteCal {
  introCall: string;
  quietCup: string;
  settleIn: string;
  fullTemple: string;
  virtual: string;
}

export interface Site {
  name: string;
  tagline: string;
  /** Header, phone menu and footer: five anchors, in page order. */
  nav: SiteNavItem[];
  /** The header's always-visible button. */
  headerCta: SiteNavItem;
  cal: SiteCal;
  /**
   * Executive retreats: the per-guest anchor. It used to have to match
   * entertheteatemple.com/#gatherings; that site now redirects here.
   */
  gathering: { perGuest: number; minGuests: number; hours: number };
  /**
   * One Tea List: signups go to the Netlify form "tea-list" on the old Tea
   * Temple site. Its /tea-list path is kept out of the domain's 301 redirect,
   * because Netlify drops the body of a redirected POST (ADR 0020).
   *
   * `mailerlite` is MailerLite's hosted form address (not a secret). Paste it in
   * and signups go there instead, and the privacy page says so. Empty = Netlify.
   */
  newsletter: { mailerlite: string; url: string; formName: string };
  social: {
    instagram: string;
    /** The Third Steep, on YouTube. */
    thirdSteep: string;
    /** The guest intake form for the show. */
    guestForm: string;
  };
  /**
   * The tea partner. Written approval from the owner (brief §4.2a). `logo` is
   * their gold teapot mark; `wordmark` their name, black on transparent, drawn
   * in the theme's text color as a mask (so it reads in light and dark).
   */
  partner: {
    name: string;
    badge: string;
    line: string;
    footerLine: string;
    url: string;
    logo: string;
    wordmark: string;
  };
  /** The one allowed negative on the site (brief §4.9). Always visible. */
  disclaimer: string;
  crisisLine: string;
  contact: SiteContact;
  seo: SiteSeo;
}

export const SITE: Site = {
  name: "The Red Flying Dragon",
  tagline:
    "Private gongfu tea and Yang 37 Tai Chi with Ethan Holtzman, in San Francisco and the Bay Area.",
  nav: [
    { label: "Book", href: "#book" },
    { label: "Why Me", href: "#lineage" },
    { label: "Reviews", href: "#reviews" },
    { label: "Gallery", href: "#tales" },
    { label: "Silk & Jade", href: "#silk-and-jade" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  headerCta: { label: "Pick a time", href: "#book" },
  cal: {
    introCall: INTRO_CALL,
    quietCup: "https://cal.com/redflyingdragon/quiet-cup",
    settleIn: "https://cal.com/redflyingdragon/settle-in",
    fullTemple: "https://cal.com/redflyingdragon/the-full-temple",
    virtual: "https://cal.com/redflyingdragon/virtual-session",
  },
  gathering: { perGuest: 125, minGuests: 6, hours: 2 },
  newsletter: {
    // https://assets.mailerlite.com/jsonp/<account>/forms/<form>/subscribe
    mailerlite: "https://assets.mailerlite.com/jsonp/2896168/forms/208354292554269918/subscribe",
    url: "https://entertheteatemple.com/tea-list",
    formName: "tea-list",
  },
  social: {
    instagram: "https://www.instagram.com/theredflyingdragon",
    thirdSteep: "https://www.youtube.com/@TheThirdSteep",
    guestForm: "https://forms.gle/XpMsct5TxJ4aDL8b6",
  },
  partner: {
    name: "Silk & Jade Teahouse",
    badge: "Official collaboration",
    line: "Premium Taiwanese oolong, poured straight from the source.",
    footerLine: "Every cup I pour comes from Silk & Jade, a family-run house of premium Taiwanese oolong.",
    url: "https://www.silkandjade.com/",
    logo: "/images/silk-and-jade-teapot.png",
    wordmark: "/images/silk-and-jade-wordmark.png",
  },
  disclaimer:
    "Sessions are tea, movement and conversation. They aren't psychotherapy, medical treatment or crisis care, and they're not a substitute for a licensed professional.",
  crisisLine:
    "If you're in crisis or thinking about harming yourself, call or text 988 in the US, or your local emergency number.",
  contact: {
    email: "flyingdragontea@gmail.com",
    sms: "+14156991715",
    whatsapp: "",
  },
  seo: {
    title: "The Red Flying Dragon · Private gongfu tea ceremony San Francisco",
    description:
      "Private gongfu tea ceremony San Francisco and the Bay Area, with Ethan Holtzman. Taiwanese oolong and Yang 37 Tai Chi at your home, office or event, from $130.",
    url: "https://theredflyingdragon.com",
  },
};

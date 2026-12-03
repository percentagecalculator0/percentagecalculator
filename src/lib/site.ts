export const SITE = {
  name: "Percentage Increase Calculator",
  shortName: "PercentageIncrease",
  domain: "percentageincreasecalculator.net",
  url: "https://percentageincreasecalculator.net",
  tagline: "Free percentage calculators with the formula and every step shown.",
  // CHANGE THIS to a real inbox you control (see the README notes: Cloudflare Email Routing is free).
  contactEmail: "contact@percentageincreasecalculator.net",
  lastUpdated: "November 22, 2026",
  lastUpdatedIso: "2026-11-22",
  // Year shown in the footer copyright line.
  copyrightYear: 2027,
  themeColor: "#ffffff",
  // Fill these in with the real person or company behind the site. Search engines and AdSense
  // reviewers trust a site more when it says who runs it. Leave "" to hide the section.
  ownerName: "",
  ownerLocation: "",
} as const;

/**
 * Google AdSense. Nothing loads until you set NEXT_PUBLIC_ADSENSE_CLIENT
 * (for example ca-pub-1234567890123456) as a build variable in Cloudflare.
 * Slot ids come from your AdSense account once you create ad units.
 */
export const ADS = {
  client: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "",
  slots: {
    middle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_MIDDLE ?? "",
    bottom: process.env.NEXT_PUBLIC_ADSENSE_SLOT_BOTTOM ?? "",
  },
} as const;

/**
 * Google Analytics 4. Nothing loads until you set NEXT_PUBLIC_GA_MEASUREMENT_ID
 * (it looks like G-XXXXXXXXXX) as a build variable in Cloudflare.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "";
export const gaEnabled = /^G-[A-Z0-9]{4,}$/.test(GA_ID);

/**
 * Google Search Console "HTML tag" verification. Set NEXT_PUBLIC_GSC_VERIFICATION to just the
 * token from the tag (the part inside content="..."). Not needed if you verify with a DNS record.
 */
export const GSC_TOKEN = process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "";

export const adsEnabled = ADS.client.startsWith("ca-pub-");

/**
 * Dates on the site. Both are off, so no page, post or policy shows a date.
 * SHOW_DATES: the "Updated ..." line on calculators and posts, and dates in structured data.
 * SHOW_POLICY_DATES: the "Last updated" line on the Privacy Policy, Terms, Disclaimer and Methodology.
 */
export const SHOW_DATES = false;
export const SHOW_POLICY_DATES = false;

export type NavItem = { href: string; label: string };

/** The homepage is the percentage increase calculator, so it is not repeated in this list. */
export const CALCULATOR_NAV: NavItem[] = [
  { href: "/percentage-decrease-calculator", label: "Percentage Decrease" },
  { href: "/percentage-change-calculator", label: "Percentage Change" },
  { href: "/percentage-difference-calculator", label: "Percentage Difference" },
  { href: "/increase-by-percentage-calculator", label: "Increase a Number by %" },
  { href: "/reverse-percentage-calculator", label: "Reverse Percentage" },
  { href: "/percentage-of-a-number-calculator", label: "Percentage of a Number" },
  { href: "/what-percent-calculator", label: "What Percent Is X of Y" },
  { href: "/growth-rate-calculator", label: "Growth Rate (CAGR)" },
  { href: "/salary-increase-calculator", label: "Salary Increase" },
];

export const BLOG_NAV: NavItem[] = [
  { href: "/how-to-calculate-percentage-increase-in-excel", label: "Percentage Increase in Excel" },
  { href: "/percentage-vs-percentage-points", label: "Percentage vs Percentage Points" },
  { href: "/how-to-calculate-discount-percentage", label: "Discount Percentage" },
  { href: "/percentage-increase-practice-problems", label: "Practice Problems" },
];

export const LEGAL_NAV: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-use", label: "Terms of Use" },
  { href: "/disclaimer", label: "Disclaimer" },
];

/** Footer-only extra link (the header keeps the short AdSense-style list above). */
export const METHODOLOGY_NAV: NavItem = { href: "/methodology", label: "How We Calculate" };

export function absoluteUrl(path: string): string {
  return path === "/" ? SITE.url + "/" : SITE.url + path;
}

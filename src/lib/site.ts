
// Production canonical domain configured through GoDaddy DNS
// and deployed using Cloudflare OpenNext.
const PRODUCTION_DOMAIN = "https://www.mashventures.in";

const resolveSiteUrl = (): string => {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  // Retain Vercel preview support if the project uses it.
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return PRODUCTION_DOMAIN;
};

export const SITE = {
  name: "MASH VENTURES",
  shortName: "MASH",

  // Genuine brand-name variations only.
  alternateNames: [
    "Mash Ventures",
    "MASHVENTURES",
  ],

  url: resolveSiteUrl(),

  taglinePrimary: "Engineered to Impress.",
  taglineSecondary: "Bring Your Brand to Life.",
  headline: "More Than Robots. Experiences That Move Crowds.",

  description:
    "MASH VENTURES provides robotic character appearances and event experiences for corporate events, shopping malls, brand activations, college fests and celebrations across India.",

  email:
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ??
    "mashventuresindia@gmail.com",

  whatsapp: (
    process.env.NEXT_PUBLIC_WHATSAPP ?? "919003490627"
  ).replace(/\D/g, ""),

  linkedin:
    process.env.NEXT_PUBLIC_LINKEDIN ??
    "https://www.linkedin.com/in/mash-ventures-529792446",

  // Fixed intentionally to avoid an outdated Cloudflare environment value.
  instagram: "https://www.instagram.com/mashventuresindia",

  mapsUrl: "https://maps.app.goo.gl/RxDvB7U3QJWpY2fT6",

  address:
    "No. 2/147, Gangai Amman Kovil Street, near Indian Petrol Bunk, J J Nagar, Alathur, Kanchipuram, Tamil Nadu 603110",

  shortAddress: "Alathur, Kanchipuram · Tamil Nadu 603110",

  // Postal address locality.
  locality: "Alathur",

  gaId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ?? "",
  bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION ?? "",

  country: "IN",

  // Broader business/service area.
  city: "Kanchipuram",
  nearbyCity: "Chennai",
  region: "Tamil Nadu",
  postalCode: "603110",

  contentUpdated: "2026-12-29",

  heroVideo: null as string | null,
  heroPoster: null as string | null,
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/characters", label: "Fleet" },
  { href: "/experiences", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export function absoluteUrl(path = "/") {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.url}${cleanPath}`;
}

export const DEFAULT_WHATSAPP_MESSAGE = `🤖 HELLO, MASH VENTURES!

ROBOTIC EXPERIENCE REQUEST INITIATED.
EVENT MODE: ACTIVATED.

Please share your available robot characters, event packages and booking details.

AWAITING TRANSMISSION... ⚡`;

export function whatsappLink(message = DEFAULT_WHATSAPP_MESSAGE) {
  const digits = (SITE.whatsapp || "919003490627").replace(/\D/g, "");

  return `https://api.whatsapp.com/send?phone=${digits}&text=${encodeURIComponent(message)}`;
}

export function sameAsLinks() {
  return [SITE.linkedin, SITE.instagram].filter(Boolean);
}

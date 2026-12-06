import { Building2, Megaphone, PartyPopper, Sparkles, Store, Users, type LucideIcon } from "lucide-react";

export type Experience = {
  slug: string;
  protocolCode: string;
  protocolName: string;
  title: string;
  icon: LucideIcon;
  blurb: string;
  body: string[];
  idealFor: string[];
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
};

export const experiences: Experience[] = [
  {
    slug: "robotic-character-appearances",
    protocolCode: "01 // PRESENCE",
    protocolName: "PRESENCE PROTOCOL",
    title: "Robotic Character Appearances",
    icon: Sparkles,
    blurb: "A robot walks your venue and draws people in.",
    body: [
      "A towering robotic unit anchors your venue and turns passersby into an instant crowd.",
      "Movement, timing, and staging are tuned specifically to your space.",
    ],
    idealFor: ["Venue openings", "Festivals & fairs", "Hotels & resorts", "Campus events"],
    seoTitle: "Robotic Character Appearances | Robot Hire for Events",
    seoDescription:
      "Deploy larger-than-life robotic character appearances for venues, launches and festivals across India.",
    keywords: ["robotic character appearance", "robot character for events", "robot mascot hire India"],
  },
  {
    slug: "meet-and-greet-experiences",
    protocolCode: "02 // INTERACTION",
    protocolName: "INTERACTION PROTOCOL",
    title: "Meet & Greet Experiences",
    icon: Users,
    blurb: "Photos, handshakes and selfies with guests.",
    body: [
      "Guests step up, interact, and capture moments they remember long after the event.",
      "Sessions adapt smoothly from walk-around crowd energy to structured photo queues.",
    ],
    idealFor: ["Family & kids events", "Mall weekends", "College fests", "Private parties"],
    seoTitle: "Robot Meet & Greet | Photo Sessions for Events",
    seoDescription:
      "Interactive robotic meet and greets with live audience engagement and photo opportunities across India.",
    keywords: ["robot meet and greet", "character meet and greet India", "robot photo opportunity"],
  },
  {
    slug: "brand-activations",
    protocolCode: "03 // ACTIVATION",
    protocolName: "BRAND ACTIVATION PROTOCOL",
    title: "Brand Activations",
    icon: Megaphone,
    blurb: "Put your campaign next to the robot people stop for.",
    body: [
      "Turn booths, storefronts, and product launches into live magnets for footfall and social reach.",
      "Custom timing and branded moments built around your campaign goals.",
    ],
    idealFor: ["Consumer brands", "Retail promotions", "Product launches", "Marketing agencies"],
    seoTitle: "Brand Activations | Robot Characters for Launches",
    seoDescription:
      "Character-led robotic brand activations that pull crowds, boost engagement and bring campaigns to life.",
    keywords: ["brand activation robot", "experiential marketing India", "promotional robot characters"],
  },
  {
    slug: "shopping-mall-experiences",
    protocolCode: "04 // ENGAGEMENT",
    protocolName: "CROWD ENGAGEMENT PROTOCOL",
    title: "Shopping Mall Experiences",
    icon: Store,
    blurb: "Weekend and festive footfall drives in your atrium.",
    body: [
      "Give shoppers a reason to pause, gather, film, and stay longer across your retail floors.",
      "Designed for festive campaigns, weekend drives, and flagship mall promotions.",
    ],
    idealFor: ["Mall activations", "Festive campaigns", "Weekend footfall", "Retail launches"],
    seoTitle: "Shopping Mall Experiences | Robot Characters for Malls",
    seoDescription:
      "Robotic experiences for shopping malls across India. Drive footfall, dwell time and shareable moments.",
    keywords: ["mall events robot", "mall activation ideas India", "robot character for mall"],
  },
  {
    slug: "corporate-experiences",
    protocolCode: "05 // CORPORATE",
    protocolName: "CORPORATE PROTOCOL",
    title: "Corporate Experiences",
    icon: Building2,
    blurb: "Stage entries for annual days, keynotes and offsites.",
    body: [
      "Break the predictable corporate agenda with a high-impact robotic stage or floor reveal.",
      "Engineered around your schedule, brand tone, and audience size.",
    ],
    idealFor: ["Annual days", "Conferences & offsites", "Employee engagement", "Client events"],
    seoTitle: "Corporate Experiences | Robot Stage Entries",
    seoDescription:
      "Futuristic robotic character deployments for corporate annual days, conferences and employee engagement.",
    keywords: ["corporate event entertainment robot", "annual day robot", "employee engagement activity India"],
  },
  {
    slug: "special-celebrations",
    protocolCode: "06 // CELEBRATION",
    protocolName: "CELEBRATION PROTOCOL",
    title: "Special Celebrations",
    icon: PartyPopper,
    blurb: "Grand entries for weddings and milestone birthdays.",
    body: [
      "Create a jaw-dropping grand entrance and interactive photo experience for guests of all ages.",
      "Paced seamlessly around your celebration timeline.",
    ],
    idealFor: ["Weddings & receptions", "Birthday milestones", "Private events", "Resort celebrations"],
    seoTitle: "Special Celebrations | Robot Entries for Weddings",
    seoDescription:
      "Robotic character appearances for weddings, birthdays and private celebrations across India.",
    keywords: ["robot for wedding entry", "birthday party robot character", "futuristic wedding entertainment"],
  },
];

export function getExperience(slug: string) {
  return experiences.find((e) => e.slug === slug);
}

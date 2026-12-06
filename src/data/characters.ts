export type Character = {
  slug: string;
  unitId: string;
  name: string;
  displayName: string;
  role: string;
  summary: string;
  description: string[];
  idealFor: string[];
  highlights: string[];
  available: boolean;
  /** True when the unit has a licensed 3D model to show. */
  hasImage: boolean;
  seoTitle: string;
  seoDescription: string;
};

export const characters: Character[] = [
  {
    slug: "striker",
    unitId: "001",
    name: "001 (Bumblebee)",
    displayName: "Bumblebee",
    role: "Our flagship walkaround robot.",
    summary: "A full-size yellow cybernetic robot character that walks your floor, greets guests and poses for photos.",
    description: [
      "Bumblebee arrives in full metallic yellow armour with glowing optics and moves through the crowd with a trained performer inside.",
      "Booked for malls, launches, corporate stages and weddings.",
    ],
    idealFor: ["Mall footfall drives", "Brand launches", "Family & kids events", "Weddings & celebrations"],
    highlights: ["Walkaround and stage entry", "Photo and meet-and-greet sessions", "Branded moments on request"],
    available: true,
    hasImage: true,
    seoTitle: "001 (Bumblebee) | Robot Character for Events",
    seoDescription:
      "Meet 001 (Bumblebee), MASH VENTURES' robot character for mall activations, brand launches and live events across India.",
  },
  {
    slug: "titan",
    unitId: "002",
    name: "002 (Titan)",
    displayName: "Titan",
    role: "Tall stage unit for keynotes.",
    summary: "A towering, authoritative robotic unit currently preparing for field deployment.",
    description: [
      "Unit 002 (Titan) is engineered for corporate stages, keynotes, and flagship reveals.",
    ],
    idealFor: ["Corporate stages", "Product reveals", "Trade expos", "Flagship activations"],
    highlights: ["Commanding silhouette", "Brushed titanium finish", "Stage-ready scale"],
    available: false,
    hasImage: false,
    seoTitle: "002 (Titan) | In Development",
    seoDescription: "Unit 002 (Titan) by MASH VENTURES — commanding robotic presence currently in development.",
  },
  {
    slug: "colossus",
    unitId: "003",
    name: "003 (Colossus)",
    displayName: "Colossus",
    role: "Heavy-armour atrium centrepiece.",
    summary: "Heavy-armour spectacle built for mega venues and large-scale brand centrepieces.",
    description: [
      "Unit 003 (Colossus) is under development for atrium takeovers and festival headline moments.",
    ],
    idealFor: ["Atrium centrepieces", "Mega launches", "Exhibitions", "Festival openers"],
    highlights: ["Heavy-armour silhouette", "High-impact scale", "Built for arenas & atriums"],
    available: false,
    hasImage: false,
    seoTitle: "003 (Colossus) | In Development",
    seoDescription: "Unit 003 (Colossus) by MASH VENTURES — heavy-armour robotic spectacle under development.",
  },
  {
    slug: "coming-soon",
    unitId: "004",
    name: "004 (Next Unit)",
    displayName: "Next Unit",
    role: "Next build, in design.",
    summary: "More robotic units and interactive configurations are currently in engineering.",
    description: ["Fleet expansion in progress."],
    idealFor: [],
    highlights: [],
    available: false,
    hasImage: false,
    seoTitle: "004 (Next Unit) | Fleet Expansion",
    seoDescription: "New robotic units from MASH VENTURES are in development.",
  },
];

/** The unit featured in the home page 3D section. */
export const flagship = characters[0];

export const availableCharacters = characters.filter((c) => c.available);

export function getCharacter(slug: string) {
  return characters.find((c) => c.slug === slug && c.available);
}

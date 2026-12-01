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
  /** Enables interactive 3D showcase + render fallback */
  hasImage: boolean;
  imagePath?: string;
  seoTitle: string;
  seoDescription: string;
};

export const characters: Character[] = [
  {
    slug: "striker",
    unitId: "001",
    name: "001 (Bumblebee)",
    displayName: "Bumblebee",
    role: "Energetic. Bold. Crowd magnet.",
    summary: "High-impact yellow cybernetic unit built to draw crowds, interact live, and own every arrival.",
    description: [
      "Unit 001 (Bumblebee) pairs sculpted metallic-gold armor with electric-cyan optics and responsive movement.",
      "Built for real-world interaction across malls, launches, brand activations, and milestone celebrations.",
    ],
    idealFor: ["Mall footfall drives", "Brand launches", "Family & kids events", "Weddings & celebrations"],
    highlights: ["360° interactive presence", "Metallic gold armor", "Photo & meet-and-greet ready"],
    available: true,
    hasImage: true,
    imagePath: "/hero-robot.jpg",
    seoTitle: "001 (Bumblebee) | Operational Robotic Unit",
    seoDescription:
      "Meet 001 (Bumblebee), MASH VENTURES' operational robotic unit for mall activations, brand launches and live events across India.",
  },
  {
    slug: "titan",
    unitId: "002",
    name: "002 (Titan)",
    displayName: "Titan",
    role: "Power. Presence. Dominance.",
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
    role: "Heavy armour. Maximum impact.",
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
    role: "Future deployment in progress.",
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

export const availableCharacters = characters.filter((c) => c.available);

export function getCharacter(slug: string) {
  return characters.find((c) => c.slug === slug && c.available);
}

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
    slug: "bumblebee",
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
    seoTitle: "Bumblebee Robot for Events in India | Unit 001",
    seoDescription:
      "Book Bumblebee, a full-size walkaround robot with a trained performer inside, for malls, launches, corporate stages and weddings across India.",
  },
  {
    slug: "optimus-prime",
    unitId: "002",
    name: "002 (Optimus Prime)",
    displayName: "Optimus Prime",
    role: "Tall stage unit for keynotes.",
    summary: "A towering, authoritative robotic unit currently preparing for field deployment.",
    description: [
      "Unit 002 (Optimus Prime) is engineered for corporate stages, keynotes, and flagship reveals.",
    ],
    idealFor: ["Corporate stages", "Product reveals", "Trade expos", "Flagship activations"],
    highlights: ["Commanding silhouette", "Stage-ready scale"],
    available: false,
    hasImage: false,
    seoTitle: "002 (Optimus Prime) | In Development",
    seoDescription: "Unit 002 (Optimus Prime) by MASH VENTURES — commanding robotic presence currently in development.",
  },
  {
    slug: "megatron",
    unitId: "003",
    name: "003 (Megatron)",
    displayName: "Megatron",
    role: "Heavy-armour atrium centrepiece.",
    summary: "Heavy-armour spectacle built for mega venues and large-scale brand centrepieces.",
    description: [
      "Unit 003 (Megatron) is under development for atrium takeovers and festival headline moments.",
    ],
    idealFor: ["Atrium centrepieces", "Mega launches", "Exhibitions", "Festival openers"],
    highlights: ["Heavy-armour silhouette", "High-impact scale", "Built for arenas & atriums"],
    available: false,
    hasImage: false,
    seoTitle: "003 (Megatron) | In Development",
    seoDescription: "Unit 003 (Megatron) by MASH VENTURES — heavy-armour robotic spectacle under development.",
  },
  {
    slug: "hulkbuster",
    unitId: "004",
    name: "004 (Hulkbuster)",
    displayName: "Hulkbuster",
    role: "Next build, in design.",
    summary: "A heavy-armour suit in design for our next fleet expansion.",
    description: ["Unit 004 (Hulkbuster) is in design for the next fleet expansion."],
    idealFor: [],
    highlights: [],
    available: false,
    hasImage: false,
    seoTitle: "004 (Hulkbuster) | In Development",
    seoDescription: "Unit 004 (Hulkbuster) by MASH VENTURES, a heavy-armour robot in design.",
  },
];

/** The unit featured in the home page 3D section. */
export const flagship = characters[0];

export const availableCharacters = characters.filter((c) => c.available);

export function getCharacter(slug: string) {
  return characters.find((c) => c.slug === slug && c.available);
}

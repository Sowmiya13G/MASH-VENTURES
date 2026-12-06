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
  /** True when the unit has a 3D model to show. */
  hasImage: boolean;
  /** CC-BY-4.0 models must credit their creator on the site. */
  modelCredit?: { title: string; author: string; authorUrl: string; source: string };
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
    summary: "An 8 ft yellow robot character that walks your floor, greets guests and poses for photos.",
    description: [
      "Bumblebee arrives in full metallic yellow armour with glowing optics and moves through the crowd with a trained performer inside.",
      "Booked for malls, launches, corporate stages and weddings.",
    ],
    idealFor: ["Mall footfall drives", "Brand launches", "Family & kids events", "Weddings & celebrations"],
    highlights: ["8 ft tall", "Walkaround and stage entry", "Photo and meet-and-greet sessions", "Branded moments on request"],
    available: true,
    hasImage: true,
    modelCredit: {
      title: "Bumblebee ROTF With Rig Mixamo",
      author: "Pipogame",
      authorUrl: "https://sketchfab.com/joseclaudio162001",
      source: "https://sketchfab.com/3d-models/bumblebee-rotf-with-rig-mixamo-09c4321ef7ef467c963cb891400d8a7c",
    },
    seoTitle: "8 ft Bumblebee Robot for Events in India",
    seoDescription:
      "Book Bumblebee, an 8 ft walkaround robot with a trained performer inside, for malls, launches, corporate stages and weddings across India.",
  },
  {
    slug: "optimus-prime",
    unitId: "002",
    name: "002 (Optimus Prime)",
    displayName: "Optimus Prime",
    role: "Stage unit for keynotes and reveals.",
    summary: "A commanding robot character for corporate stages, keynotes and flagship reveals.",
    description: [
      "Optimus Prime makes the entry for corporate stages, keynotes and product reveals, with a trained performer inside.",
      "Book it alone or alongside Bumblebee for a two-robot entry.",
    ],
    idealFor: ["Corporate stages", "Product reveals", "Trade expos", "Flagship activations"],
    highlights: ["Stage entry and reveals", "Photo and meet-and-greet sessions", "Pairs with Bumblebee"],
    available: true,
    hasImage: true,
    modelCredit: {
      title: "Optimus prime Tf2",
      author: "bumblebee (bendy3348)",
      authorUrl: "https://sketchfab.com/bendy3348",
      source: "https://sketchfab.com/3d-models/optimus-prime-tf2-2b91f3996282418a9da18a6a51740809",
    },
    seoTitle: "Optimus Prime Robot for Events in India | Unit 002",
    seoDescription:
      "Book Optimus Prime, a robot character with a trained performer inside, for corporate stages, launches and college fests across India.",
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
    // Model added 2026-12-07; creator and source link still to confirm (owner has emailed creators).
    hasImage: true,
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
    hasImage: true,
    modelCredit: {
      title: "Hulk Buster(Textured) (Rigged)",
      author: "CAPTAAINR",
      authorUrl: "https://sketchfab.com/CAPTAAINR",
      source: "https://sketchfab.com/3d-models/hulk-bustertextured-rigged-eb5ac8b70fa941b8b7db7270a18ac7d3",
    },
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

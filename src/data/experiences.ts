import { Building2, GraduationCap, Mail, Megaphone, PartyPopper, QrCode, Sparkles, Store, Users, type LucideIcon } from "lucide-react";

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
  /** Answers use confirmed facts only (see docs/BUSINESS.md). */
  faqs?: { q: string; a: string }[];
  showcaseVideo?: {
    src?: string;
    youtubeId?: string;
    start?: number;
    end?: number;
    caption?: string;
  };
};

export const experiences: Experience[] = [
  {
    slug: "corporate-experiences",
    protocolCode: "05 // CORPORATE",
    protocolName: "CORPORATE PROTOCOL",
    title: "Corporate Experiences",
    icon: Building2,
    blurb: "Stage entries for annual days, keynotes and offsites.",
    body: [
      "Open your annual day, awards night or conference with an 8 ft robot walking on stage. A trained performer is inside the suit, and our crew handles the entry, timing and safety.",
      "After the stage moment, the robot walks the floor so every team can get photos. We plan the appearance around your agenda, venue and audience size.",
      "Bookings start at 4 hours. Send your date, city and venue on WhatsApp and we reply with availability.",
    ],
    idealFor: ["Annual days", "Conferences & offsites", "Employee engagement", "Client events", "Awards nights", "Office launches"],
    seoTitle: "Corporate Event Entertainment: Robot Stage Entry",
    seoDescription:
      "Book an 8 ft robot for your corporate annual day, conference or offsite. Stage entry, floor walkaround and team photos, from 4 hours, across India.",
    keywords: [
      "corporate event entertainment India",
      "corporate event robot",
      "annual day entertainment ideas",
      "robot stage entry",
      "conference entertainment India",
      "employee engagement activity India",
      "corporate event entertainment Chennai",
    ],
    faqs: [
      {
        q: "Can the robot make a stage entry at our annual day?",
        a: "Yes. Stage entries are the most booked corporate format. The robot walks on at your cue, holds the moment for photos, then walks the floor.",
      },
      {
        q: "How tall is the robot?",
        a: "Bumblebee stands 8 ft tall. Share your venue's ceiling and doorway heights when you book, and we'll plan the entry around them.",
      },
      {
        q: "What is the minimum booking?",
        a: "Bookings start at 4 hours. You can also book 8 hours or multiple days for conferences and expos.",
      },
      {
        q: "Do you travel outside Tamil Nadu?",
        a: "Yes. We are based near Chennai and take bookings across India.",
      },
      {
        q: "Can the appearance carry our company branding?",
        a: "Yes. Branded moments are available on request. Tell us what you have in mind when you book.",
      },
      {
        q: "Who is inside the robot?",
        a: "A trained performer from our team, supported by crew who manage movement and set-up on the day.",
      },
    ],
  },
  {
    slug: "college-fests-and-tech-symposiums",
    protocolCode: "02 // CAMPUS",
    protocolName: "CAMPUS PROTOCOL",
    title: "College Fests & Tech Symposiums",
    icon: GraduationCap,
    blurb: "Opening acts for culturals, tech fests and symposiums.",
    body: [
      "Open your cultural, tech fest or symposium with an 8 ft robot walking on stage. Students get photos and the moment travels across every class group.",
      "We fit the entry into your inauguration, keynote or prize distribution, then the robot walks the campus for photos.",
      "Bookings start at 4 hours. Send the fest dates, college and city on WhatsApp and we reply with availability.",
    ],
    idealFor: ["College culturals", "Tech fests", "Symposiums", "Inaugurations", "Department events"],
    seoTitle: "Robot for College Fests & Tech Symposiums in India",
    seoDescription:
      "Book an 8 ft robot for college culturals, tech fests and symposiums. Stage entry and campus photos, from 4 hours, across India.",
    keywords: [
      "robot for college fest",
      "tech fest robot",
      "symposium chief guest entry",
      "college cultural event ideas",
      "robot for tech symposium India",
    ],
  },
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
    seoTitle: "Robot Character Hire for Events in India",
    seoDescription:
      "Hire a full-size robot character for venue openings, festivals, hotels and campus events. A trained performer inside, booked across India.",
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
    seoTitle: "Robot Meet and Greet & Photo Sessions in India",
    seoDescription:
      "Robot meet and greet sessions with photos, selfies and handshakes for family events, mall weekends and college fests across India.",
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
    seoTitle: "Robot Brand Activations & Product Launches in India",
    seoDescription:
      "Robot brand activations for product launches, retail promotions and agency campaigns. Branded moments on request, booked across India.",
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
    seoTitle: "Robot Characters for Shopping Mall Events in India",
    seoDescription:
      "Robot characters for mall atriums, weekend footfall drives and festive campaigns. Walkaround, photos and stage entries across India.",
    keywords: ["mall events robot", "mall activation ideas India", "robot character for mall"],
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
    seoTitle: "Robot Entry for Weddings & Birthday Parties in India",
    seoDescription:
      "Make a grand entry with a full-size robot at weddings, receptions and milestone birthdays. Photos for every guest, booked across India.",
    keywords: ["robot for wedding entry", "birthday party robot character", "futuristic wedding entertainment"],
  },
  {
    slug: "qr-registrations",
    protocolCode: "07 // CHECK-IN",
    protocolName: "QR REGISTRATION PROTOCOL",
    title: "QR Registrations",
    icon: QrCode,
    blurb: "Fast QR-based guest check-in and event registration flows.",
    body: [
      "Streamline guest arrivals with custom QR registration and instant check-in at your venue.",
      "Built for corporate events, college fests, and brand activations to eliminate queues and track attendance smoothly.",
    ],
    idealFor: ["Corporate conferences", "College fests", "Brand activations", "VIP check-ins"],
    seoTitle: "QR Registrations & Event Check-In Solutions",
    seoDescription:
      "Fast QR-based event registration and guest check-in systems for corporate events, college fests, and brand activations.",
    keywords: ["QR registrations", "event QR check-in", "digital event registration India"],
    showcaseVideo: {
      youtubeId: "XafOGXHjpe8",
      start: 0,
      end: 20,
      caption: "QR Registration & Check-in Showcase (20s)",
    },
  },
  {
    slug: "edm-designing-for-registrations",
    protocolCode: "08 // OUTREACH",
    protocolName: "EDM DESIGN PROTOCOL",
    title: "EDM Designing for Registrations",
    icon: Mail,
    blurb: "High-converting emailers designed to drive event sign-ups.",
    body: [
      "Custom-designed Electronic Direct Mail (EDM) campaigns tailored to boost your event registrations and guest turnout.",
      "Clean, responsive layouts with clear calls-to-action that pair seamlessly with your QR registration flow.",
    ],
    idealFor: ["Corporate invites", "Event launches", "Delegate outreach", "Registration campaigns"],
    seoTitle: "EDM Designing for Event Registrations",
    seoDescription:
      "Custom EDM emailer design for event registrations, corporate invites, and delegate outreach campaigns.",
    keywords: ["EDM designing for registrations", "event emailer design", "registration EDM India"],
  },
];

export function getExperience(slug: string) {
  return experiences.find((e) => e.slug === slug);
}

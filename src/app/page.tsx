import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import UnitShowcase from "@/components/sections/UnitShowcase";
import ServicesSection from "@/components/sections/ServicesSection";
import ProcessSection from "@/components/sections/ProcessSection";
import CharactersSection from "@/components/sections/CharactersSection";
import FaqSection from "@/components/sections/FaqSection";
import BookingSection from "@/components/sections/BookingSection";
import JsonLd from "@/components/ui/JsonLd";
import { buildMetadata, faqJsonLd, itemListJsonLd } from "@/lib/seo";
import { faqs } from "@/data/faqs";
import { availableCharacters } from "@/data/characters";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "MASH VENTURES | Robot Characters for Events in Chennai & India",
    description:
      "MASH VENTURES (mashventures.in) — Hire 8 ft robot characters for corporate events, mall activations, brand launches and weddings in Chennai & across India.",
    path: "/",
    keywords: [
      "MASH VENTURES",
      "mashventures",
      "MASH VENTURES Chennai",
      "robot characters Chennai",
      "robot hire Chennai",
    ],
  }),
  title: { absolute: "MASH VENTURES | Robot Characters for Events in Chennai & India" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <UnitShowcase />
      <ServicesSection />
      <ProcessSection />
      <CharactersSection />
      <FaqSection />
      <BookingSection />
      <JsonLd
        data={[
          faqJsonLd(faqs),
          itemListJsonLd(
            "MASH VENTURES robotic characters",
            availableCharacters.map((c) => ({ name: c.name, path: `/characters/${c.slug}` })),
          ),
        ]}
      />
    </>
  );
}

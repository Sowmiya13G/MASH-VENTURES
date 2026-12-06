import type { Metadata } from "next";
import CharactersSection from "@/components/sections/CharactersSection";
import JsonLd from "@/components/ui/JsonLd";
import { container } from "@/components/ui/styles";
import { availableCharacters } from "@/data/characters";
import { breadcrumbJsonLd, buildMetadata, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Robotic Fleet | 001 (Bumblebee), 002 (Optimus Prime), 003 (Megatron)",
  description:
    "Explore MASH VENTURES' robotic fleet including 001 (Bumblebee), 002 (Optimus Prime), 003 (Megatron) and 004 (Hulkbuster) for malls, launches and live events across India.",
  path: "/characters",
  keywords: ["robotic characters India", "robot characters for events", "robot mascot hire"],
});

export default function CharactersPage() {
  return (
    <>
      <header className="bg-charcoal pt-28 sm:pt-36">
        <div className={container}>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-mash-red font-tech">
            ROBOTIC UNIT DATABASE
          </p>
          <h1 className="max-w-4xl text-3xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl break-words">
            Meet the Fleet
          </h1>
          <p className="mt-4 max-w-xl text-sm sm:text-lg leading-relaxed text-chrome/80">
            Rotate any operational unit in 360° and deploy the character built for your mission.
          </p>
        </div>
      </header>
      <CharactersSection asPage />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Characters", path: "/characters" },
          ]),
          itemListJsonLd(
            "Robotic fleet",
            availableCharacters.map((c) => ({ name: c.name, path: `/characters/${c.slug}` })),
          ),
        ]}
      />
    </>
  );
}

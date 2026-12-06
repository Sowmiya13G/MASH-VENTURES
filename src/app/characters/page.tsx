import type { Metadata } from "next";
import CharactersSection from "@/components/sections/CharactersSection";
import JsonLd from "@/components/ui/JsonLd";
import { container } from "@/components/ui/styles";
import { availableCharacters, characters } from "@/data/characters";
import { breadcrumbJsonLd, buildMetadata, itemListJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Robot Fleet for Events | Bumblebee & Optimus Prime",
  description:
    "Meet the MASH VENTURES robot fleet: 001 (Bumblebee) and 002 (Optimus Prime) are live to book for malls, launches, corporate stages and college fests across India.",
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

      {/* CC-BY-4.0 attribution for the 3D models shown above */}
      <section aria-label="3D model credits" className="bg-[#0a0a0c] pb-16">
        <div className={`${container} border-t border-white/10 pt-6`}>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-chrome/40">3D model credits</p>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-chrome/45">
            {characters
              .filter((c) => c.modelCredit)
              .map((c) => (
                <li key={c.slug}>
                  {c.name}:{" "}
                  <a href={c.modelCredit!.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                    &ldquo;{c.modelCredit!.title}&rdquo;
                  </a>{" "}
                  by{" "}
                  <a href={c.modelCredit!.authorUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                    {c.modelCredit!.author}
                  </a>
                  , licensed under{" "}
                  <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2 hover:text-white">
                    CC BY 4.0
                  </a>
                  . Optimised for the web.
                </li>
              ))}
          </ul>
        </div>
      </section>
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

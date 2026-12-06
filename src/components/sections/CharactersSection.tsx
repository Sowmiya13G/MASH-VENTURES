import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { characters } from "@/data/characters";
import { container } from "@/components/ui/styles";
import UnitIllustration from "@/components/ui/UnitIllustration";
import FleetCardModel from "@/components/sections/FleetCardModel";
import { countWord } from "@/lib/words";

const live = characters.filter((c) => c.available).length;
const building = characters.length - live;

/**
 * @param asPage Set on /characters, where the page already has its own <h1> and intro.
 */
export default function CharactersSection({ asPage = false }: { asPage?: boolean }) {
  return (
    <section
      id="characters"
      aria-labelledby={asPage ? undefined : "fleet-title"}
      aria-label={asPage ? "Robot fleet" : undefined}
      className="scroll-mt-20 bg-[#0a0a0c] py-20 sm:py-28"
    >
      <div className={container}>
        {!asPage && (
          <>
            <p className="eyebrow">The fleet</p>
            <h2 data-reveal="lines" id="fleet-title" className="h-display mt-4 text-3xl sm:text-5xl">
              {countWord(live)} live. {countWord(building)} in the workshop.
            </h2>
          </>
        )}

        <ul data-reveal="up" className={`${asPage ? "" : "mt-12"} grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4`}>
          {characters.map((c) => {
            const inner = (
              <>
                <div className="relative aspect-[4/5] overflow-hidden bg-[#08090b]">
                  <UnitIllustration
                    unitId={c.unitId}
                    note={c.available ? (c.hasImage ? "LIVE IN 3D" : "LIVE") : c.hasImage ? "WORKSHOP / 3D" : "IN DESIGN"}
                    figure={!c.hasImage}
                    label={c.hasImage ? `Unit ${c.unitId} turning in 3D${c.available ? "" : ", in development"}` : `Drawing of unit ${c.unitId}${c.available ? "" : ", in development"}`}
                    className={`p-4 transition-colors duration-500 ${c.available ? "group-hover:text-white" : "opacity-80"}`}
                  />
                  {c.hasImage && <FleetCardModel slug={c.slug} />}
                </div>
                <div className="flex flex-1 items-start justify-between gap-3 p-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-chrome/50">
                      {c.available ? (
                        <span className="text-emerald-400">Available</span>
                      ) : (
                        "In development"
                      )}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-white">{c.name}</h3>
                    <p className="mt-1 text-sm text-chrome/60">{c.role}</p>
                  </div>
                  {c.available && (
                    <ArrowUpRight size={20} aria-hidden="true" className="mt-1 shrink-0 text-chrome/50 transition group-hover:text-white" />
                  )}
                </div>
              </>
            );

            return (
              <li key={c.slug}>
                {c.available ? (
                  <Link
                    href={`/characters/${c.slug}`}
                    className="card-lift photo-zoom group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111317] hover:border-white/25"
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.06] bg-[#0e1013]">
                    {inner}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

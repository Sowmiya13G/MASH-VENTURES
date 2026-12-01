import Link from "next/link";
import { characters } from "@/data/characters";
import CharacterVisual from "@/components/ui/CharacterVisual";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { btnGhost, btnPrimary, container } from "@/components/ui/styles";

/**
 * @param asPage Set on /characters, where the page already has its own <h1> and intro.
 */
export default function CharactersSection({ asPage = false }: { asPage?: boolean }) {
  return (
    <section
      id="characters"
      className="scroll-mt-20 bg-charcoal py-16 sm:py-24 lg:py-28 overflow-x-clip"
      aria-labelledby={asPage ? undefined : "characters-title"}
      aria-label={asPage ? "Robotic Unit Database" : undefined}
    >
      <div className={container}>
        {!asPage && (
          <SectionHeading id="characters-title" eyebrow="Robotic Unit Database" title="Meet the Fleet">
            Distinct units. 360° interactive preview. Built to command attention.
          </SectionHeading>
        )}

        <ul className={`${asPage ? "" : "mt-10 sm:mt-12"} grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4`}>
          {characters.map((c, i) => (
            <li key={c.slug}>
              <Reveal delay={i * 0.06} className="h-full">
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border transition duration-500 ${
                    c.available
                      ? "border-mash-red/40 bg-gunmetal shadow-[0_0_30px_rgb(201_0_16/0.15)] hover:border-mash-red/80"
                      : "border-white/5 bg-gunmetal/60 opacity-85 hover:opacity-100 hover:border-white/20"
                  }`}
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <CharacterVisual character={c} default3D={asPage && c.available} imageOnly={false} priority={c.available} />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-gunmetal to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-chrome/60 font-tech">
                        UNIT {c.unitId}
                      </span>
                      {c.available ? (
                        <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-emerald-400 uppercase font-tech">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          OPERATIONAL
                        </span>
                      ) : (
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-chrome/60 uppercase font-tech">
                          IN DEVELOPMENT
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-lg sm:text-xl font-bold uppercase tracking-wide text-white">{c.name}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-chrome/70">{c.role}</p>

                    {c.available ? (
                      <div className="mt-auto pt-5 flex flex-col gap-2.5">
                        <Link href={`/characters/${c.slug}`} className={`${btnGhost} min-h-11 px-4 py-2.5 text-xs`}>
                          Access Unit
                        </Link>
                        <Link
                          href={`/contact?character=${c.slug}#book`}
                          className={`${btnPrimary} min-h-11 px-4 py-2.5 text-xs`}
                        >
                          Initiate Deployment
                        </Link>
                      </div>
                    ) : (
                      <div className="mt-auto pt-5 flex items-center gap-2">
                        <span className="relative flex h-2 w-2">
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-mash-red" />
                        </span>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-mash-red font-tech">
                          Deployment Pending
                        </p>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import CharacterVisual from "@/components/ui/CharacterVisual";
import JsonLd from "@/components/ui/JsonLd";
import BookingSection from "@/components/sections/BookingSection";
import { btnGhost, btnPrimary, container } from "@/components/ui/styles";
import { availableCharacters, getCharacter } from "@/data/characters";
import { breadcrumbJsonLd, buildMetadata, serviceJsonLd } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return availableCharacters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCharacter(slug);
  if (!c) return {};
  return buildMetadata({
    title: c.seoTitle,
    description: c.seoDescription,
    path: `/characters/${c.slug}`,
  });
}

export default async function CharacterPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getCharacter(slug);
  if (!c) notFound();

  const others = availableCharacters.filter((o) => o.slug !== c.slug);

  return (
    <>
      <article className="bg-charcoal pt-28 sm:pt-32 overflow-x-clip">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-widest text-chrome/60 font-tech">
            <Link href="/" className="hover:text-white">Home</Link> /{" "}
            <Link href="/characters" className="hover:text-white">Fleet</Link> /{" "}
            <span className="text-white">{c.name}</span>
          </nav>

          <div className="mt-8 grid items-start gap-10 pb-20 lg:grid-cols-2 lg:gap-12">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 bg-gunmetal">
              <CharacterVisual character={c} priority sizes="(min-width: 1024px) 50vw, 100vw" />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-mash-red font-tech">
                  UNIT {c.unitId}
                </span>
                {c.available && (
                  <span className="flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] font-bold tracking-widest text-emerald-400 uppercase font-tech">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    OPERATIONAL
                  </span>
                )}
              </div>
              <h1 className="mt-3 text-3xl font-bold uppercase tracking-tight sm:text-5xl lg:text-6xl break-words">
                {c.name}
              </h1>
              <p className="mt-4 text-base sm:text-xl leading-relaxed text-chrome">{c.summary}</p>
              <div className="mt-4 space-y-3 text-sm sm:text-base leading-relaxed text-chrome/75">
                {c.description.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-mash-red font-tech">Capabilities</h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                {c.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2.5">
                    <Check size={16} className="text-mash-red shrink-0" /> {h}
                  </li>
                ))}
              </ul>

              <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-mash-red font-tech">Mission Zones</h2>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {c.idealFor.map((i) => (
                  <li key={i} className="rounded-lg border border-white/10 bg-gunmetal/60 px-4 py-2.5 text-xs sm:text-sm">
                    {i}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={`/contact?character=${c.slug}#book`} className={`${btnPrimary} min-h-11 text-xs`}>
                  Initiate Deployment
                </Link>
                <Link href="/characters" className={`${btnGhost} min-h-11 text-xs`}>
                  All Units
                </Link>
              </div>
            </div>
          </div>

          {others.length > 0 && (
            <section aria-labelledby="more-title" className="border-t border-white/10 pb-20 pt-10">
              <h2 id="more-title" className="text-xs font-semibold uppercase tracking-[0.25em] text-mash-red font-tech">
                More units
              </h2>
              <ul className="mt-5 flex flex-wrap gap-3">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link
                      href={`/characters/${o.slug}`}
                      className="inline-block rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition hover:border-mash-red hover:text-mash-red"
                    >
                      {o.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>

      <BookingSection defaultCharacter={c.name} />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Characters", path: "/characters" },
            { name: c.name, path: `/characters/${c.slug}` },
          ]),
          serviceJsonLd({
            name: `${c.name} robotic unit deployment`,
            description: c.seoDescription,
            path: `/characters/${c.slug}`,
            serviceType: "Robotic character appearance",
          }),
        ]}
      />
    </>
  );
}

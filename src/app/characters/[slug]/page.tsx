import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import CharacterVisual from "@/components/ui/CharacterVisual";
import UnitIllustration from "@/components/ui/UnitIllustration";
import JsonLd from "@/components/ui/JsonLd";
import { WhatsAppGlyph } from "@/components/ui/BrandIcons";
import BookingSection from "@/components/sections/BookingSection";
import ProcessSection from "@/components/sections/ProcessSection";
import { btnGhost, btnPrimary, container } from "@/components/ui/styles";
import { availableCharacters, characters, getCharacter } from "@/data/characters";
import { whatsappLink } from "@/lib/site";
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

const sheet =
  "bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:24px_24px]";

export default async function CharacterPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getCharacter(slug);
  if (!c) notFound();

  const rest = characters.filter((o) => o.slug !== c.slug);

  return (
    <>
      <article className="overflow-x-clip bg-[#0a0a0c]">
        {/* Hero: name and actions beside the unit on its stage */}
        <section aria-labelledby="unit-name" className={`${container} pb-20 pt-28 sm:pt-32 lg:pb-28`}>
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.18em] text-chrome/50">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="px-2 text-chrome/30">/</span>
            <Link href="/characters" className="hover:text-white">Fleet</Link>
            <span className="px-2 text-chrome/30">/</span>
            <span className="text-chrome/80">{c.unitId}</span>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
            <div>
              <p data-scramble className="font-mono text-xs uppercase tracking-[0.2em] text-mash-red">
                Unit {c.unitId} / {c.available ? "Available" : "In development"}
              </p>
              <h1 id="unit-name" data-reveal="lines" className="h-display mt-4 text-[clamp(3rem,8vw,6.5rem)] leading-[0.92]">
                {c.displayName}
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-chrome/75 sm:text-lg">{c.summary}</p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <span data-magnetic className="inline-flex w-full sm:w-auto">
                  <Link href={`/contact?character=${c.slug}#book`} className={`${btnPrimary} w-full sm:w-auto`}>
                    Book unit {c.unitId}
                  </Link>
                </span>
                <span data-magnetic className="inline-flex w-full sm:w-auto">
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btnGhost} w-full sm:w-auto`}>
                    <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> Ask on WhatsApp
                  </a>
                </span>
              </div>
            </div>

            <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#08090b] sm:aspect-[5/4] lg:aspect-[4/5] ${sheet}`}>
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid place-items-center">
                <span
                  data-chars
                  data-parallax="10"
                  className="h-display select-none text-[clamp(9rem,30vw,22rem)] leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.07)]"
                >
                  {c.unitId}
                </span>
              </div>
              <CharacterVisual character={c} />
              <div aria-hidden="true" data-wipe className="pointer-events-none absolute inset-0 z-20 origin-top scale-y-0 bg-[#0a0a0c]" />
            </div>
          </div>
        </section>

        {/* Spec sheet */}
        <section aria-labelledby="spec-title" className="border-t border-white/10 bg-[#0c0d10] py-20 sm:py-28">
          <div className={container}>
            <p className="eyebrow">Spec sheet</p>
            <h2 id="spec-title" data-reveal="lines" className="h-display mt-4 max-w-xl text-3xl sm:text-5xl">
              What unit {c.unitId} does on your floor.
            </h2>

            <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <p data-scramble className="font-mono text-[11px] uppercase tracking-[0.2em] text-chrome/45">
                  Capabilities
                </p>
                <ol data-reveal="up" className="mt-4 border-t border-white/10">
                  {c.highlights.map((h, i) => (
                    <li key={h} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-white/10 py-5">
                      <span className="font-mono text-xs text-mash-red">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-lg font-medium text-white sm:text-xl">{h}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <p data-scramble className="font-mono text-[11px] uppercase tracking-[0.2em] text-chrome/45">
                  Booked for
                </p>
                <ul data-reveal="up" className="mt-4 border-t border-white/10">
                  {c.idealFor.map((i) => (
                    <li key={i} className="flex items-center gap-4 border-b border-white/10 py-5 text-lg text-chrome/85 sm:text-xl">
                      <span aria-hidden="true" className="h-2 w-2 shrink-0 rotate-45 bg-mash-red" />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <ProcessSection />

        {/* Rest of the fleet */}
        {rest.length > 0 && (
          <section aria-labelledby="fleet-more" className="py-20 sm:py-28">
            <div className={container}>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <h2 id="fleet-more" data-reveal="lines" className="h-display text-3xl sm:text-5xl">
                  The rest of the fleet.
                </h2>
                <Link href="/characters" className="link-arrow min-h-11 self-start sm:self-auto">
                  All units <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
              <ul data-reveal="up" className="mt-12 grid gap-4 sm:grid-cols-3">
                {rest.map((o) => (
                  <li key={o.slug} className="overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d10]">
                    <div className="relative aspect-[4/5]">
                      <div className="absolute inset-0 p-4">
                        <UnitIllustration
                          unitId={o.unitId}
                          note="IN DESIGN"
                          label={`Concept drawing of unit ${o.unitId}, in development`}
                          className="opacity-80"
                        />
                      </div>
                    </div>
                    <div className="border-t border-white/10 p-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-chrome/45">In development</p>
                      <h3 className="mt-2 text-lg font-semibold text-white">{o.name}</h3>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}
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

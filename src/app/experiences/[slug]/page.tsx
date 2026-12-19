import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Plus } from "lucide-react";
import JsonLd from "@/components/ui/JsonLd";
import { WhatsAppGlyph } from "@/components/ui/BrandIcons";
import BookingSection from "@/components/sections/BookingSection";
import ProcessSection from "@/components/sections/ProcessSection";
import CharacterVisual from "@/components/ui/CharacterVisual";
import { btnGhost, btnPrimary, container } from "@/components/ui/styles";
import { flagship } from "@/data/characters";
import { experiences, getExperience } from "@/data/experiences";
import { whatsappLink } from "@/lib/site";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd, serviceJsonLd } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return experiences.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const e = getExperience(slug);
  if (!e) return {};
  return buildMetadata({
    title: e.seoTitle,
    description: e.seoDescription,
    path: `/experiences/${e.slug}`,
    keywords: e.keywords,
  });
}

const sheet =
  "bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:24px_24px]";

export default async function ExperiencePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const e = getExperience(slug);
  if (!e) notFound();

  const index = experiences.findIndex((x) => x.slug === e.slug);
  const n = String(index + 1).padStart(2, "0");
  const related = experiences.filter((x) => x.slug !== e.slug).slice(0, 3);

  return (
    <>
      <article className="overflow-x-clip bg-[#0a0a0c]">
        {/* Hero */}
        <section aria-labelledby="service-title" className={`${container} pb-20 pt-28 sm:pt-32 lg:pb-28`}>
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.18em] text-chrome/50">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="px-2 text-chrome/30">/</span>
            <Link href="/experiences" className="hover:text-white">Services</Link>
            <span className="px-2 text-chrome/30">/</span>
            <span className="text-chrome/80">{n}</span>
          </nav>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div>
              <div className="flex items-end gap-5">
                <span
                  aria-hidden="true"
                  data-chars
                  className="h-display text-7xl leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(201_0_16/0.9)] sm:text-8xl"
                >
                  {n}
                </span>
                <p data-scramble className="pb-2 font-mono text-xs uppercase tracking-[0.2em] text-chrome/55">
                  Service {n} of {String(experiences.length).padStart(2, "0")}
                </p>
              </div>
              <h1 id="service-title" data-reveal="lines" className="h-display mt-6 text-[clamp(2.6rem,6.4vw,5.5rem)] leading-[0.95]">
                {e.title}
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-chrome/75 sm:text-lg">{e.blurb}</p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <span data-magnetic className="inline-flex w-full sm:w-auto">
                  <Link href={`/contact?type=${encodeURIComponent(e.title)}#book`} className={`${btnPrimary} w-full sm:w-auto`}>
                    Book this service
                  </Link>
                </span>
                <span data-magnetic className="inline-flex w-full sm:w-auto">
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btnGhost} w-full sm:w-auto`}>
                    <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> Ask on WhatsApp
                  </a>
                </span>
              </div>
            </div>

            {/* The unit or showcase video for this service */}
            {e.showcaseVideo ? (
              <figure className="relative">
                <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-[#08090b]">
                  {e.showcaseVideo.src ? (
                    <video
                      src={e.showcaseVideo.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <iframe
                      src={`https://www.youtube.com/embed/${e.showcaseVideo.youtubeId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${e.showcaseVideo.youtubeId}&start=${e.showcaseVideo.start ?? 0}&end=${e.showcaseVideo.end ?? 20}&playsinline=1&rel=0&modestbranding=1`}
                      title={`${e.title} showcase video`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="pointer-events-none h-full w-full scale-[1.02] border-0"
                    />
                  )}
                </div>
                {e.showcaseVideo.caption && (
                  <figcaption className="mt-4 text-sm text-chrome/60">
                    {e.showcaseVideo.caption}
                  </figcaption>
                )}
              </figure>
            ) : (
              <figure className="relative">
                <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#08090b] sm:aspect-[5/4] lg:aspect-[4/5] ${sheet}`}>
                  <CharacterVisual character={flagship} />
                  <div aria-hidden="true" data-wipe className="pointer-events-none absolute inset-0 z-20 origin-top scale-y-0 bg-[#0a0a0c]" />
                </div>
                <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-chrome/60">
                  <span>Performed by unit {flagship.unitId}</span>
                  <Link href={`/characters/${flagship.slug}`} className="link-arrow min-h-11">
                    Meet {flagship.displayName} <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        {/* What happens + where it fits */}
        <section aria-labelledby="about-title" className="border-t border-white/10 bg-[#0c0d10] py-20 sm:py-28">
          <div className={`${container} grid gap-14 lg:grid-cols-2 lg:gap-20`}>
            <div>
              <p className="eyebrow">What happens</p>
              <h2 id="about-title" data-reveal="lines" className="h-display mt-4 text-3xl sm:text-5xl">
                On the day.
              </h2>
              <div data-reveal="up" className="mt-8 space-y-4 text-base leading-relaxed text-chrome/70 sm:text-lg">
                {e.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div>
              <p data-scramble className="font-mono text-[11px] uppercase tracking-[0.2em] text-chrome/45">
                Works for
              </p>
              <ul data-reveal="up" className="mt-4 border-t border-white/10">
                {e.idealFor.map((i, k) => (
                  <li key={i} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-white/10 py-5">
                    <span className="font-mono text-xs text-mash-red">{String(k + 1).padStart(2, "0")}</span>
                    <span className="text-lg font-medium text-white sm:text-xl">{i}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {e.faqs && e.faqs.length > 0 && (
          <section aria-labelledby="faq-title" className="border-t border-white/10 py-20 sm:py-28">
            <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20`}>
              <div>
                <p className="eyebrow">Questions</p>
                <h2 id="faq-title" data-reveal="lines" className="h-display mt-4 text-3xl sm:text-5xl">
                  Before you book.
                </h2>
              </div>
              <div data-reveal="up" className="border-t border-white/10">
                {e.faqs.map((f) => (
                  <details key={f.q} className="group border-b border-white/10">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium text-white sm:text-xl [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <Plus
                        size={20}
                        aria-hidden="true"
                        className="shrink-0 text-chrome/50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45 group-open:text-mash-red"
                      />
                    </summary>
                    <p className="max-w-xl pb-6 text-base leading-relaxed text-chrome/65">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <ProcessSection />

        {/* Other services */}
        <section aria-labelledby="related-title" className="py-20 sm:py-28">
          <div className={container}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 id="related-title" data-reveal="lines" className="h-display text-3xl sm:text-5xl">
                Other ways to book.
              </h2>
              <Link href="/experiences" className="link-arrow min-h-11 self-start sm:self-auto">
                All services <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <ul data-reveal="up" className="mt-12 border-t border-white/10">
              {related.map((r) => {
                const rn = String(experiences.findIndex((x) => x.slug === r.slug) + 1).padStart(2, "0");
                return (
                  <li key={r.slug} className="border-b border-white/10">
                    <Link
                      href={`/experiences/${r.slug}`}
                      className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-6 transition-colors duration-300 hover:bg-white/[0.025] sm:py-8"
                    >
                      <span className="font-mono text-xs text-chrome/45">{rn}</span>
                      <span>
                        <span className="h-display block text-2xl transition-colors duration-300 group-hover:text-mash-red sm:text-4xl">
                          {r.title}
                        </span>
                        <span className="mt-1.5 block text-sm text-chrome/55">{r.blurb}</span>
                      </span>
                      <ArrowUpRight
                        size={24}
                        aria-hidden="true"
                        className="text-chrome/40 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </article>

      <BookingSection defaultExperience={e.title} />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/experiences" },
            { name: e.title, path: `/experiences/${e.slug}` },
          ]),
          serviceJsonLd({
            name: e.title,
            description: e.seoDescription,
            path: `/experiences/${e.slug}`,
            serviceType: e.title,
          }),
          ...(e.faqs?.length ? [faqJsonLd(e.faqs)] : []),
        ]}
      />
    </>
  );
}

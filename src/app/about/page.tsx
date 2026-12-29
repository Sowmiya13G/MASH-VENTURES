import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import JsonLd from "@/components/ui/JsonLd";
import CharactersSection from "@/components/sections/CharactersSection";
import { WhatsAppGlyph } from "@/components/ui/BrandIcons";
import { btnGhost, btnPrimary, container } from "@/components/ui/styles";
import { characters } from "@/data/characters";
import { SITE, whatsappLink } from "@/lib/site";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About MASH VENTURES | Robotic Entertainment Studio near Chennai",
  description:
    "MASH VENTURES (mashventures.in) is a robotic entertainment studio based in Alathur, Kanchipuram near Chennai, putting full-size robot characters on venue floors across India.",
  path: "/about",
  keywords: ["About MASH VENTURES", "MASH VENTURES Chennai", "mashventures"],
});

const live = characters.filter((c) => c.available).length;
const building = characters.length - live;

// Confirmed facts only (see docs/BUSINESS.md).
const facts = [
  { k: "Base", v: "Alathur, Kanchipuram, Tamil Nadu", href: SITE.mapsUrl },
  { k: "We travel", v: "Across India" },
  { k: "Fleet", v: `${live} live, ${building} in the workshop`, href: "/characters" },
  { k: "Fastest contact", v: "WhatsApp", href: whatsappLink() },
];

const split = [
  { k: "We bring", v: "The robot, the trained performer inside it, and the crew that moves and sets it up." },
  { k: "You keep", v: "Your event, your stage and your plan. We fit the robot into it, from entry to photos." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section aria-labelledby="about-title" className="overflow-x-clip bg-[#0a0a0c] pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className={`${container} grid gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:items-end lg:gap-16`}>
          <div>
            <p data-scramble className="font-mono text-xs uppercase tracking-[0.2em] text-mash-red">
              About MASH VENTURES
            </p>
            <h1 id="about-title" data-reveal="lines" className="h-display mt-4 text-[clamp(2.8rem,7.5vw,6.5rem)] leading-[0.92]">
              {SITE.taglinePrimary}
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-chrome/75 sm:text-xl">
              We put full-size robot characters on venue floors across India. A trained performer is inside every suit,
              and our crew handles the rest.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <span data-magnetic className="inline-flex w-full sm:w-auto">
                <Link href="/contact#book" className={`${btnPrimary} w-full sm:w-auto`}>
                  Book a robot
                </Link>
              </span>
              <span data-magnetic className="inline-flex w-full sm:w-auto">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btnGhost} w-full sm:w-auto`}>
                  <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> Chat on WhatsApp
                </a>
              </span>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-sm lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e11]">
              <Image
                src="/founder-portrait.jpg"
                alt="The team lead at MASH VENTURES"
                fill
                priority
                sizes="(min-width: 1024px) 34vw, 90vw"
                className="object-cover object-top"
              />
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
              <div aria-hidden="true" data-wipe className="pointer-events-none absolute inset-0 z-10 origin-top scale-y-0 bg-[#0a0a0c]" />
            </div>
            <figcaption className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-chrome/45">
              Leadership / {SITE.name}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* What we bring vs what you keep */}
      <section aria-labelledby="split-title" className="border-t border-white/10 bg-[#0c0d10] py-20 sm:py-28">
        <div className={container}>
          <p className="eyebrow">How we work</p>
          <h2 id="split-title" data-reveal="lines" className="h-display mt-4 max-w-2xl text-3xl sm:text-5xl">
            We supply the robot. You run the room.
          </h2>
          <div data-reveal="up" className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-2">
            {split.map((s, i) => (
              <div key={s.k} className="bg-[#0c0d10] p-7 sm:p-10">
                <span className="font-mono text-xs text-mash-red">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="h-display mt-6 text-2xl sm:text-3xl">{s.k}</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-chrome/65">{s.v}</p>
              </div>
            ))}
          </div>

          {/* Fact sheet */}
          <ul data-reveal="up" className="mt-16 grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {facts.map((f) => {
              const inner = (
                <>
                  <p data-scramble className="font-mono text-[11px] uppercase tracking-[0.18em] text-chrome/45">
                    {f.k}
                  </p>
                  <p className="mt-3 flex items-start justify-between gap-3 text-lg font-medium text-white">
                    {f.v}
                    {f.href && (
                      <ArrowUpRight size={18} aria-hidden="true" className="mt-1 shrink-0 text-chrome/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                    )}
                  </p>
                </>
              );
              const ext = f.href?.startsWith("http");
              return (
                <li key={f.k} className="border-b border-white/10 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:border-r lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(4n)]:border-r-0">
                  {f.href ? (
                    <a
                      href={f.href}
                      target={ext ? "_blank" : undefined}
                      rel={ext ? "noopener noreferrer" : undefined}
                      className="group block p-6 transition-colors duration-300 hover:bg-white/[0.03] lg:px-8"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="p-6 lg:px-8">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CharactersSection />

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
    </>
  );
}

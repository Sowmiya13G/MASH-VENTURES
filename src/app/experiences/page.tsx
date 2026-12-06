import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import BookingSection from "@/components/sections/BookingSection";
import ProcessSection from "@/components/sections/ProcessSection";
import JsonLd from "@/components/ui/JsonLd";
import { container } from "@/components/ui/styles";
import { breadcrumbJsonLd, buildMetadata, itemListJsonLd } from "@/lib/seo";
import { experiences } from "@/data/experiences";
import { countWord } from "@/lib/words";

export const metadata: Metadata = buildMetadata({
  title: "Robot Hire Services for Events in India",
  description:
    "Robotic character appearances, meet and greets, brand activations, mall experiences, corporate events and celebrations by MASH VENTURES across India.",
  path: "/experiences",
  keywords: ["brand activation robot", "mall experiences", "corporate event entertainment India"],
});

export default function ExperiencesPage() {
  return (
    <>
      <section aria-labelledby="services-title" className="bg-[#0a0a0c] pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className={container}>
          <p data-scramble className="font-mono text-xs uppercase tracking-[0.2em] text-mash-red">
            Services / {String(experiences.length).padStart(2, "0")}
          </p>
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
            <h1 id="services-title" data-reveal="lines" className="h-display text-[clamp(2.8rem,7.5vw,6.5rem)] leading-[0.92]">
              {countWord(experiences.length)} ways to book a robot.
            </h1>
            <p className="max-w-sm text-base leading-relaxed text-chrome/70 sm:text-lg">
              Pick the closest fit. We shape the appearance around your venue.
            </p>
          </div>

          <ol data-reveal="up" className="mt-16 border-t border-white/10 sm:mt-20">
            {experiences.map((e, i) => (
              <li key={e.slug} className="border-b border-white/10">
                <Link
                  href={`/experiences/${e.slug}`}
                  className="group relative grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 gap-y-3 py-8 sm:grid-cols-[4rem_1fr_auto] sm:py-10 lg:grid-cols-[5rem_1.1fr_1fr_auto] lg:items-center lg:gap-x-10"
                >
                  {/* hover sweep: a red rule draws across the row */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-mash-red transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                  <span className="pt-2 font-mono text-xs text-chrome/45 transition-colors duration-300 group-hover:text-mash-red lg:pt-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-display text-[clamp(1.7rem,3.6vw,3.2rem)] leading-[1] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2">
                    {e.title}
                  </span>
                  <span className="col-start-2 text-sm leading-relaxed text-chrome/60 sm:text-base lg:col-start-3 lg:row-start-1">
                    {e.blurb}
                    <span className="mt-3 hidden flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-chrome/40 sm:flex">
                      {e.idealFor.slice(0, 3).map((f) => (
                        <span key={f}>{f}</span>
                      ))}
                    </span>
                  </span>
                  <span className="col-start-3 row-start-1 grid h-12 w-12 place-items-center rounded-full border border-white/15 transition-[background-color,border-color] duration-500 group-hover:border-mash-red group-hover:bg-mash-red lg:col-start-4">
                    <ArrowUpRight
                      size={20}
                      aria-hidden="true"
                      className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ProcessSection />
      <BookingSection />

      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/experiences" },
          ]),
          itemListJsonLd(
            "MASH VENTURES services",
            experiences.map((e) => ({ name: e.title, path: `/experiences/${e.slug}` })),
          ),
        ]}
      />
    </>
  );
}

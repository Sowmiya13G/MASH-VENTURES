import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/ui/JsonLd";
import WhyMash from "@/components/sections/WhyMash";
import TaglineBand from "@/components/sections/TaglineBand";
import { btnPrimary, container } from "@/components/ui/styles";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About MASH VENTURES | Robotic Entertainment Studio",
  description:
    "MASH VENTURES engineers larger-than-life robotic character experiences for malls, brand activations, corporate events and celebrations across India.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <section className="bg-charcoal pb-16 pt-28 sm:pb-24 sm:pt-36 overflow-x-clip">
        <div className={container}>
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-mash-red font-tech">
                ORIGIN // MASH VENTURES
              </p>
              <h1 className="max-w-4xl text-3xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl break-words">
                We Engineer Experiences.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-chrome/80 sm:text-lg">
                Larger-than-life robotic units deployed into real-world spaces to spark instant surprise, crowds, and human connection.
              </p>

              <p className="mt-8 border-l-4 border-mash-red pl-4 text-base sm:text-xl font-semibold">
                We don&apos;t organise events. We engineer extraordinary experiences.
              </p>

              <Link href="/contact#book" className={`${btnPrimary} mt-8 min-h-11 text-xs`}>
                Initiate Booking
              </Link>
            </div>

            <div className="mx-auto w-full max-w-sm">
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-gunmetal/70 shadow-2xl">
                <div className="relative aspect-[4/4.3] w-full">
                  <Image
                    src="/founder-portrait.jpg"
                    alt="MASH VENTURES Leadership"
                    fill
                    sizes="(max-width: 1024px) 90vw, 384px"
                    className="object-cover object-top"
                    priority
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
                </div>
                <div className="relative z-10 -mt-12 px-5 pb-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-cyber-gold backdrop-blur-md font-tech">
                    COMMAND // LEADERSHIP
                  </span>
                  <p className="mt-2 text-xs text-chrome/80">
                    Directing mechanical deployment and live experiential production across India.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-gunmetal/60 p-5 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-mash-red font-tech">
                01 // MISSION DIRECTIVE
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-chrome/80">
                Turn ordinary venues into unforgettable spectacles through interactive robotic units.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-gunmetal/60 p-5 sm:p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-cyber-gold font-tech">
                02 // FUTURE VISION
              </p>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-chrome/80">
                Build a scalable robotic entertainment fleet where technology and live storytelling meet.
              </p>
            </div>
          </div>

        </div>
      </section>
      <WhyMash />
      <TaglineBand />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
    </>
  );
}

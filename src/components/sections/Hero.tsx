import Link from "next/link";
import type { CSSProperties } from "react";
import { ChevronDown } from "lucide-react";
import { SITE } from "@/lib/site";
import { btnGhost, btnPrimary, container } from "@/components/ui/styles";
import HeroTransformationWrapper from "@/components/three/TransformationHero/HeroTransformationWrapper";

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export default function Hero() {
  return (
    <section
      className="relative flex flex-col justify-between min-h-svh overflow-x-clip bg-charcoal"
      aria-labelledby="hero-title"
    >
      {/* Architectural Atmosphere & Radial Studio Glows */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="animate-pulse-glow absolute right-[4%] top-[14%] h-[34rem] w-[34rem] rounded-full bg-mash-red/20 blur-[140px]" />
        <div className="absolute right-[14%] bottom-[12%] h-[22rem] w-[22rem] rounded-full bg-cyber-gold/10 blur-[120px]" />
        <div className="hidden lg:block absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-charcoal via-charcoal/85 to-transparent" />
      </div>

      {/* Single Shared GSAP Transform Illustration Stage */}
      <div className="relative z-10 h-[380px] sm:h-[460px] w-full lg:absolute lg:inset-0 lg:h-full">
        <HeroTransformationWrapper />
      </div>

      {/* Foreground Editorial Copy Overlay */}
      <div
        className={`${container} order-first lg:order-none relative z-20 pt-20 pb-2 sm:pt-26 sm:pb-4 lg:my-auto lg:py-28 lg:pointer-events-none`}
      >
        <div className="max-w-lg">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-chrome/90 backdrop-blur-md font-tech sm:mb-5">
            <span className="h-1.5 w-1.5 rounded-full bg-mash-red animate-pulse" aria-hidden="true" />
            <span>SYSTEM ONLINE // UNIT 001</span>
          </div>

          <h1
            id="hero-title"
            style={delay(0.04)}
            className="fade-up max-w-2xl text-3xl font-extrabold uppercase leading-[0.98] tracking-tight sm:text-5xl lg:text-[3.25rem] xl:text-[3.65rem] font-display"
          >
            <span className="text-chrome-gradient lg:whitespace-nowrap">Engineered</span>
            <br />
            <span className="text-mash-red lg:whitespace-nowrap">To Impress.</span>
          </h1>

          <div style={delay(0.12)} className="fade-up">
            <p className="mt-3 sm:mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-base lg:text-lg font-tech">
              {SITE.headline}
            </p>

            <p className="mt-2.5 max-w-md text-xs sm:text-base leading-relaxed text-chrome/75">
              Autonomous interactive units built to command venues, activate brands, and move crowds.
            </p>
          </div>

          <div
            style={delay(0.18)}
            className="fade-up pointer-events-auto mt-5 sm:mt-7 flex flex-col gap-2.5 sm:flex-row sm:gap-4"
          >
            <Link href="/characters" className={`${btnPrimary} min-h-11 w-full sm:w-auto text-center text-xs`}>
              Explore the Fleet
            </Link>
            <Link href="/contact#book" className={`${btnGhost} min-h-11 w-full sm:w-auto text-center text-xs`}>
              Initiate Booking
            </Link>
          </div>
        </div>
      </div>

      <a
        href="#characters"
        aria-label="Scroll to fleet"
        className="pointer-events-auto absolute bottom-8 left-8 hidden z-20 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-chrome/55 transition hover:text-white lg:inline-flex font-tech"
      >
        <ChevronDown size={16} className="animate-bounce text-mash-red" aria-hidden="true" />
        <span>Scroll to Fleet</span>
      </a>
    </section>
  );
}

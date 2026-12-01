import Link from "next/link";
import type { CSSProperties } from "react";
import { ChevronDown } from "lucide-react";
import { SITE } from "@/lib/site";
import { btnGhost, btnPrimary, container } from "@/components/ui/styles";

const delay = (seconds: number) => ({ "--d": `${seconds}s` }) as CSSProperties;

export default function Hero() {
  return (
    <section className="relative flex min-h-svh items-center overflow-x-clip" aria-labelledby="hero-title">
      <div className="absolute inset-0 -z-10 bg-charcoal" aria-hidden="true">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-pulse-glow absolute right-[-10%] top-[10%] h-[30rem] w-[30rem] rounded-full bg-mash-red/25 blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] h-[26rem] w-[26rem] rounded-full bg-chrome/10 blur-[120px]" />
        <div className="animate-scan absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-mash-red/10 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-charcoal/30" />
      </div>

      <div className={`${container} pb-14 pt-24 sm:pb-20 sm:pt-32 lg:py-28`}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-6">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-mash-red/35 bg-mash-red/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-mash-red font-tech sm:mb-5">
              <span className="h-1.5 w-1.5 rounded-full bg-mash-red animate-pulse" aria-hidden="true" />
              <span>SYSTEM ONLINE // ROBOTIC ENTERTAINMENT</span>
            </div>

            <h1
              id="hero-title"
              style={delay(0.1)}
              className="fade-up max-w-4xl text-3xl font-extrabold uppercase leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl font-display break-words"
            >
              <span className="text-chrome-gradient">Engineered</span>
              <br />
              <span className="text-mash-red">To Impress.</span>
            </h1>

            <p
              style={delay(0.25)}
              className="fade-up mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-white/90 sm:text-base lg:text-lg font-tech"
            >
              {SITE.headline}
            </p>

            <p style={delay(0.4)} className="fade-up mt-3 max-w-lg text-sm leading-relaxed text-chrome/75 sm:text-base">
              Deploying interactive robotic units to transform venues, activate brands, and move crowds.
            </p>

            <div style={delay(0.5)} className="fade-up mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link href="/characters" className={`${btnPrimary} min-h-11 w-full sm:w-auto text-center text-xs`}>
                Explore the Fleet
              </Link>
              <Link href="/contact#book" className={`${btnGhost} min-h-11 w-full sm:w-auto text-center text-xs`}>
                Initiate Booking
              </Link>
            </div>
          </div>
          {/* 
          <div
            style={delay(0.2)}
            className="fade-up flex w-full justify-center lg:col-span-6 lg:justify-end"
          >
            <HeroTransformationWrapper />
          </div> */}
        </div>
      </div>

      <a
        href="#characters"
        aria-label="Scroll to fleet"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 text-chrome/60 transition hover:text-white sm:block"
      >
        <ChevronDown size={26} className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}

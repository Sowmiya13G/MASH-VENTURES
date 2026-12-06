import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowDown } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import { btnGhost, btnPrimary, container } from "@/components/ui/styles";
import { WhatsAppGlyph } from "@/components/ui/BrandIcons";
import HeroBackdrop from "@/components/sections/HeroBackdrop";

const d = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

const lines = ["The robot your", "crowd will queue for"];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      data-kinetic-hero
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-[#0a0a0c]"
    >
      {/* Showcase: unit 001 turning slowly behind the type */}
      <div data-kinetic-bg aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="backdrop-in absolute inset-x-0 top-[6%] bottom-[18%] sm:inset-y-0 lg:left-[38%] lg:-right-[4%]">
          <HeroBackdrop />
        </div>
        {/* scrims keep the headline readable over the model */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_70%_45%,transparent_0%,rgb(10_10_12/0.35)_60%,#0a0a0c_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/75 to-transparent" />
        <div className="absolute inset-y-0 left-0 hidden w-[45%] bg-gradient-to-r from-[#0a0a0c]/80 to-transparent lg:block" />
      </div>

      <div className={`${container} pb-10 pt-36 sm:pb-14 lg:pb-16`}>
        {/* Plain-language line for search engines and first-time visitors */}
        <p style={d(0.05)} className="line-rise mb-5 font-mono text-xs uppercase tracking-[0.2em] text-mash-red">
          8 ft robot characters for events in India
        </p>
        <h1
          id="hero-title"
          className="h-display text-[clamp(2.75rem,6.6vw,6.5rem)] leading-[0.95]"
        >
          {lines.map((line, i) => (
            <span key={line} data-kinetic className="line-mask">
              <span
                style={d(0.1 + i * 0.09)}
                className={`line-rise lg:whitespace-nowrap ${i === 1 ? "text-chrome/55" : ""}`}
              >
                {line}
                {i < lines.length - 1 ? " " : ""}
              </span>
            </span>
          ))}
        </h1>

        <div
          style={d(0.32)}
          aria-hidden="true"
          className="rule-draw mt-10 h-px origin-left bg-white/15 sm:mt-14"
        />

        <div
          data-kinetic-row
          className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_auto_auto] lg:gap-12"
        >
          <p
            style={d(0.4)}
            className="fade-up max-w-sm text-base text-chrome/80 sm:text-lg"
          >
            Robot appearances for malls, launches, corporate stages and
            weddings.
          </p>

          <div
            style={d(0.48)}
            className="fade-up flex flex-col gap-3 sm:flex-row"
          >
            <span data-magnetic className="inline-flex w-full sm:w-auto">
              <Link
                href="/contact#book"
                className={`${btnPrimary} w-full sm:w-auto`}
              >
                Book a robot
              </Link>
            </span>
            <span data-magnetic className="inline-flex w-full sm:w-auto">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnGhost} w-full sm:w-auto`}
              >
                <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> Chat on
                WhatsApp
              </a>
            </span>
          </div>

          <a
            href="#unit"
            style={d(0.6)}
            className="fade-up group hidden items-center gap-3 text-sm text-chrome/75 transition-colors hover:text-white lg:inline-flex"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full border border-white/25 transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0.5 group-hover:border-white/60">
              <ArrowDown size={16} aria-hidden="true" />
            </span>
            See unit 001 in 3D
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useId } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Sparkles, Filter, ChevronRight } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";
import { experiences } from "@/data/experiences";
import SectionHeading from "@/components/ui/SectionHeading";
import { container, btnPrimary, btnGhost } from "@/components/ui/styles";

type CategoryId = "all" | "brand-retail" | "corporate-venue" | "celebrations";

interface CategoryFilter {
  id: CategoryId;
  label: string;
}

const CATEGORIES: readonly CategoryFilter[] = [
  { id: "all", label: "All Protocols" },
  { id: "brand-retail", label: "Brand & Retail" },
  { id: "corporate-venue", label: "Corporate & Venues" },
  { id: "celebrations", label: "Celebrations" },
] as const;

const categoryMap: Record<string, Exclude<CategoryId, "all">> = {
  "brand-activations": "brand-retail",
  "shopping-mall-experiences": "brand-retail",
  "corporate-experiences": "corporate-venue",
  "robotic-character-appearances": "corporate-venue",
  "special-celebrations": "celebrations",
  "meet-and-greet-experiences": "celebrations",
};

export default function ExperiencesSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("all");
  const baseLayoutId = useId();

  const filteredExperiences = experiences.filter((e) => {
    if (activeCategory === "all") return true;
    return categoryMap[e.slug] === activeCategory;
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="experiences"
      className="relative scroll-mt-20 overflow-x-clip bg-black py-16 sm:py-24 lg:py-28"
      aria-labelledby="experiences-title"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
      <div className="pointer-events-none absolute -top-40 -left-40 h-[460px] w-[460px] rounded-full bg-mash-red/10 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[460px] w-[460px] rounded-full bg-cyber-gold/8 blur-[150px]" />

      <div className={`relative ${container}`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            id="experiences-title"
            eyebrow="Experience Protocols"
            title="Choose Your Mission"
            as={headingLevel}
          >
            Six modular deployments built to command attention and spark live interaction.
          </SectionHeading>

          <div className="hidden lg:flex items-center gap-2.5 rounded-full border border-white/10 bg-gunmetal/60 px-4 py-2 backdrop-blur-md shrink-0">
            <span className="h-2 w-2 rounded-full bg-mash-red animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-chrome/80 font-tech">
              6 Protocols Active
            </span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2" role="tablist" aria-label="Experience Protocols">
          <div className="mr-2 hidden sm:flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-chrome/50 font-tech">
            <Filter size={14} className="text-mash-red" aria-hidden="true" />
            <span>Filter:</span>
          </div>
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`relative min-h-11 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-200 font-tech ${
                  isActive ? "text-white" : "text-chrome/65 hover:text-white"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId={`${baseLayoutId}-active-filter`}
                    className="absolute inset-0 rounded-full border border-mash-red/50 bg-mash-red/15 shadow-[0_0_20px_rgba(201,0,16,0.25)]"
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Experience Cards Grid */}
        <m.ul layout className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3" role="list">
          <AnimatePresence mode="popLayout">
            {filteredExperiences.map((e) => {
              const Icon = e.icon;
              return (
                <m.li
                  key={e.slug}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <div
                    onMouseMove={handleMouseMove}
                    className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-charcoal/90 p-5 sm:p-6 lg:p-7 backdrop-blur-sm transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-mash-red/60 hover:-translate-y-1"
                  >
                    <div
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(201, 0, 16, 0.14), transparent 70%)",
                      }}
                      aria-hidden="true"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-3.5">
                        <span className="font-tech text-xs font-bold tracking-widest text-chrome/60 group-hover:text-mash-red transition-colors">
                          {e.protocolCode}
                        </span>
                        <span className="rounded-md border border-cyber-gold/25 bg-cyber-gold/10 px-2 py-0.5 text-[10px] font-bold tracking-widest text-cyber-gold font-tech">
                          {e.protocolName}
                        </span>
                      </div>

                      <div className="mt-5 flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gunmetal/80 text-mash-red">
                          <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold uppercase tracking-wide text-white">{e.title}</h3>
                      </div>

                      <p className="mt-3.5 text-sm leading-relaxed text-chrome/70">{e.blurb}</p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {e.idealFor.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded border border-white/5 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium font-tech tracking-wider text-chrome/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-white/10 pt-4 flex items-center justify-between gap-3">
                      <Link
                        href={`/experiences/${e.slug}`}
                        className="inline-flex min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white transition hover:text-mash-red font-tech"
                      >
                        <span>Explore Protocol</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>

                      <Link
                        href={`/contact?type=${encodeURIComponent(e.title)}#book`}
                        className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-chrome/85 transition hover:border-mash-red/50 hover:bg-mash-red hover:text-white font-tech"
                      >
                        <Calendar size={12} aria-hidden="true" />
                        <span>Deploy Now</span>
                      </Link>
                    </div>
                  </div>
                </m.li>
              );
            })}
          </AnimatePresence>
        </m.ul>

        {/* Bottom Custom Mission Banner */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-gradient-to-r from-gunmetal via-charcoal to-gunmetal p-5 sm:p-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyber-gold font-tech">
                <Sparkles size={14} aria-hidden="true" />
                <span>Custom Mission Development</span>
              </div>
              <h4 className="mt-2 text-lg sm:text-2xl font-bold uppercase tracking-wide text-white">
                Have Something Different in Mind?
              </h4>
              <p className="mt-1.5 text-sm text-chrome/70">
                Custom entrances, branded reveals, and multi-city tours built around your brief.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link href="/contact#book" className={`${btnPrimary} min-h-11 text-xs py-3 px-6`}>
                <span>Discuss Your Mission</span>
                <ChevronRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/characters" className={`${btnGhost} min-h-11 text-xs py-3 px-6`}>
                <span>View Fleet</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

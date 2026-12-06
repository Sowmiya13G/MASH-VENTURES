import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/data/experiences";
import { container } from "@/components/ui/styles";

export default function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="bg-[#0a0a0c] py-20 sm:py-28">
      <div className={container}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 data-reveal="lines" id="services-title" className="h-display mt-4 text-3xl sm:text-5xl">
              Six ways to book a robot.
            </h2>
          </div>
          <Link href="/experiences" className="link-arrow min-h-11 self-start sm:self-auto">
            All services <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <ul data-reveal="up" className="mt-12 grid border-t border-white/10 md:grid-cols-2 md:gap-x-10">
          {experiences.map((e, i) => (
            <li key={e.slug} className="border-b border-white/10">
              <Link
                href={`/experiences/${e.slug}`}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 py-6 transition-colors duration-300 hover:bg-white/[0.025] sm:py-7"
              >
                <span className="pt-1 font-mono text-xs text-chrome/45">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block text-lg font-semibold text-white transition-colors duration-300 group-hover:text-mash-red sm:text-xl">
                    {e.title}
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-chrome/60">{e.blurb}</span>
                </span>
                <ArrowUpRight
                  size={20}
                  aria-hidden="true"
                  className="mt-1 text-chrome/40 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { experiences } from "@/data/experiences";
import { container } from "@/components/ui/styles";
import { countWord } from "@/lib/words";

const ease = "transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none";

export default function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="bg-[#0a0a0c] py-20 sm:py-28">
      <div className={container}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">What we do</p>
            <h2 data-reveal="lines" id="services-title" className="h-display mt-4 text-3xl sm:text-5xl">
              {countWord(experiences.length)} ways to book a robot.
            </h2>
          </div>
          <Link href="/experiences" className="link-arrow min-h-11 self-start sm:self-auto">
            All services <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <ul data-reveal="up" className="mt-12 grid border-t border-white/10 md:grid-cols-2 md:gap-x-10">
          {experiences.map((e, i) => (
            <li key={e.slug} className="relative border-b border-white/10">
              <Link
                href={`/experiences/${e.slug}`}
                className="group/row relative isolate grid grid-cols-[2.5rem_1fr_auto] items-start gap-4 overflow-hidden py-6 outline-none sm:py-7"
              >
                {/* red rule draws along the bottom edge */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-mash-red ${ease} delay-75 group-hover/row:scale-x-100 group-focus-visible/row:scale-x-100`}
                />
                {/* panel rises from the bottom */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 -z-10 origin-bottom scale-y-0 bg-[#121317] ${ease} group-hover/row:scale-y-100 group-focus-visible/row:scale-y-100`}
                />
                <span
                  className={`pt-1 font-mono text-xs text-chrome/45 transition-[transform,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none group-hover/row:translate-x-3 group-hover/row:text-mash-red group-focus-visible/row:translate-x-3 group-focus-visible/row:text-mash-red`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={`${ease} group-hover/row:translate-x-3 group-focus-visible/row:translate-x-3`}>
                  {/* title rolls: white copy slides up, red copy slides in from below */}
                  <span className="relative block overflow-hidden pb-0.5 text-lg font-semibold sm:text-xl">
                    <span className={`block text-white ${ease} group-hover/row:-translate-y-full group-focus-visible/row:-translate-y-full`}>
                      {e.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 top-0 block translate-y-full text-mash-red ${ease} group-hover/row:translate-y-0 group-focus-visible/row:translate-y-0`}
                    >
                      {e.title}
                    </span>
                  </span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-chrome/60 transition-colors duration-500 group-hover/row:text-chrome/85">
                    {e.blurb}
                  </span>
                </span>
                <span
                  className={`mr-1 grid h-10 w-10 place-items-center rounded-full border border-white/15 text-chrome/50 transition-[transform,background-color,border-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/row:rotate-45 group-hover/row:border-mash-red group-hover/row:bg-mash-red group-hover/row:text-white group-focus-visible/row:rotate-45 group-focus-visible/row:bg-mash-red group-focus-visible/row:text-white`}
                >
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

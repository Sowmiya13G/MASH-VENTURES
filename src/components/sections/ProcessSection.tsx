import { whatsappLink } from "@/lib/site";
import { WhatsAppGlyph } from "@/components/ui/BrandIcons";
import { btnGhost, container } from "@/components/ui/styles";
import StepIllustration from "@/components/ui/StepIllustration";

const steps = [
  { n: "01", t: "Send your date", d: "Venue, city, timing and the kind of event." },
  { n: "02", t: "We plan the set", d: "Entry, walkaround or stage, matched to your floor." },
  { n: "03", t: "The robot arrives", d: "Our crew handles transport, setup and the performer." },
];

const venues = ["Malls", "Product launches", "Corporate stages", "Exhibitions", "College fests", "Weddings"];

function VenueRow({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      aria-label={hidden ? undefined : "Where we perform"}
      className="flex shrink-0 items-center"
    >
      {venues.map((v) => (
        <li key={v} className="flex items-center whitespace-nowrap">
          <span className="h-display px-6 text-5xl text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.35)] sm:text-7xl lg:text-8xl">
            {v}
          </span>
          <span className="h-2.5 w-2.5 shrink-0 rotate-45 bg-mash-red" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function ProcessSection() {
  return (
    <section aria-labelledby="process-title" className="overflow-hidden border-y border-white/10 bg-[#111317] py-20 sm:py-28">
      <div className={container}>
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">How booking works</p>
            <h2 data-reveal="lines" id="process-title" className="h-display mt-4 max-w-xl text-3xl sm:text-5xl">
              Three steps from message to appearance.
            </h2>
          </div>
          <span data-magnetic className="inline-flex w-full shrink-0 sm:w-auto">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${btnGhost} w-full sm:w-auto`}>
              <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> Start on WhatsApp
            </a>
          </span>
        </div>

        <div className="relative mt-12 sm:mt-16">
          {/* progress rail: vertical on phones, horizontal from tablet up; fills with scroll */}
          <div aria-hidden="true" className="absolute bottom-0 left-[2.75rem] top-0 w-px bg-white/10 sm:hidden" />
          <div aria-hidden="true" data-progress="y" className="absolute bottom-0 left-[2.75rem] top-0 w-px origin-top bg-mash-red sm:hidden" />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 hidden h-px bg-white/10 sm:block" />
          <div aria-hidden="true" data-progress className="absolute inset-x-0 top-0 hidden h-px origin-left bg-mash-red sm:block" />

          <ol data-reveal="up" className="grid gap-8 sm:grid-cols-3 sm:gap-0">
            {steps.map((s, i) => (
              <li
                key={s.n}
                className="group relative grid grid-cols-[5.5rem_1fr] items-start gap-5 sm:block sm:border-l sm:border-white/10 sm:px-6 sm:pt-8 first:sm:border-l-0 first:sm:pl-0 lg:px-10 first:lg:pl-0"
              >
                {/* drawing in a framed sheet */}
                <div className="relative grid aspect-square place-items-center overflow-hidden rounded-xl border border-white/10 bg-[#0c0d10] bg-[linear-gradient(rgb(255_255_255/0.035)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.035)_1px,transparent_1px)] bg-[size:14px_14px] transition-colors duration-500 group-hover:border-white/25 sm:aspect-[16/10]">
                  <StepIllustration
                    index={i}
                    className="w-[78%] transition-colors duration-500 group-hover:text-white sm:w-[62%]"
                  />
                  <span className="absolute left-2 top-1.5 font-mono text-[9px] tracking-[0.2em] text-chrome/40 sm:left-3 sm:top-2.5">
                    {s.n}/03
                  </span>
                </div>

                <div className="pt-1 sm:pt-0">
                  <span
                    aria-hidden="true"
                    className="font-display block text-5xl font-extrabold leading-none text-transparent [-webkit-text-stroke:1px_rgb(201_0_16/0.9)] transition-colors duration-500 group-hover:text-mash-red sm:mt-8 sm:text-6xl lg:text-7xl"
                  >
                    {s.n}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-white sm:mt-5 sm:text-xl">{s.t}</h3>
                  <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-chrome/60">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* kinetic venue band: loops, and leans into the scroll direction */}
      <div className="mt-20 flex select-none sm:mt-28" data-marquee>
        <div className="flex will-change-transform" data-marquee-track>
          <VenueRow />
          <VenueRow hidden />
        </div>
      </div>
    </section>
  );
}

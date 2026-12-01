import Link from "next/link";
import { Briefcase, Building2, Cpu, Heart, Lock, Music, Rocket, Store } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";

const places = [
  { label: "Brands & Corporates", icon: Briefcase, type: "Corporate Experiences" },
  { label: "Shopping Malls", icon: Store, type: "Shopping Mall Experiences" },
  { label: "Tech Symposia", icon: Cpu, type: "Robotic Character Appearances" },
  { label: "College Culturals", icon: Music, type: "Meet & Greet Experiences" },
  { label: "Product Launches", icon: Rocket, type: "Brand Activations" },
  { label: "Exhibitions", icon: Building2, type: "Brand Activations" },
  { label: "Weddings & Celebrations", icon: Heart, type: "Special Celebrations" },
  { label: "Private Experiences", icon: Lock, type: "Robotic Character Appearances" },
] as const;

export default function WhereWeCreate() {
  return (
    <section className="bg-charcoal py-16 sm:py-24 lg:py-28 overflow-x-clip" aria-labelledby="where-title">
      <div className={container}>
        <SectionHeading id="where-title" eyebrow="Deployment Zones" title="No Boundaries. Just Possibilities.">
          Malls. Corporate stages. Exhibitions. Launches. Weddings. Nationwide.
        </SectionHeading>
        <ul className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          {places.map((p, i) => {
            const Icon = p.icon;
            return (
              <li key={p.label}>
                <Reveal delay={(i % 4) * 0.05} className="h-full">
                  <Link
                    href={`/contact?type=${encodeURIComponent(p.type)}#book`}
                    className="group flex h-full min-h-32 sm:min-h-36 flex-col justify-between rounded-2xl border border-white/10 bg-gunmetal/60 p-5 sm:p-6 transition hover:border-mash-red/70 hover:bg-gunmetal"
                  >
                    <Icon
                      className="text-chrome/60 transition group-hover:text-mash-red"
                      size={26}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <span className="mt-6 text-sm sm:text-base font-bold uppercase tracking-wide">{p.label}</span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

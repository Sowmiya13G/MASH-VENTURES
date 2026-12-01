import { Cpu, Eye, Gauge, Rocket, Wrench } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";

const reasons = [
  {
    code: "01",
    icon: Gauge,
    title: "High-Impact Presence",
    text: "Larger-than-life robotic units that command every room.",
  },
  {
    code: "02",
    icon: Cpu,
    title: "Human Interaction",
    text: "Technology built for real smiles, photos, and crowd connection.",
  },
  {
    code: "03",
    icon: Eye,
    title: "Brand Activation",
    text: "Turn footfall and attention into memorable brand visibility.",
  },
  {
    code: "04",
    icon: Wrench,
    title: "Custom Deployments",
    text: "Timed and staged specifically around your venue and goals.",
  },
  {
    code: "05",
    icon: Rocket,
    title: "Future-Ready Fleet",
    text: "An expanding robotic lineup redefining live entertainment.",
  },
] as const;

export default function WhyMash() {
  return (
    <section className="bg-black py-16 sm:py-24 lg:py-28 overflow-x-clip" aria-labelledby="why-title">
      <div className={container}>
        <SectionHeading id="why-title" eyebrow="Why MASH" title="Not Just an Appearance. An Experience." />
        <ul className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {reasons.map((r, i) => {
            const Icon = r.icon;
            return (
              <li key={r.title}>
                <Reveal delay={i * 0.05} className="h-full">
                  <div className="h-full border-t-2 border-mash-red pt-5">
                    <div className="flex items-center justify-between">
                      <Icon className="text-chrome" size={24} strokeWidth={1.5} aria-hidden="true" />
                      <span className="font-tech text-xs font-bold tracking-widest text-mash-red">{r.code}</span>
                    </div>
                    <h3 className="mt-4 text-base sm:text-lg font-bold uppercase leading-tight tracking-wide">{r.title}</h3>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-chrome/70">{r.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

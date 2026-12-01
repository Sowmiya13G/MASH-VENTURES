import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import SectionHeading from "@/components/ui/SectionHeading";
import { container } from "@/components/ui/styles";

export default function FaqSection() {
  return (
    <section className="bg-charcoal py-16 sm:py-24 lg:py-28 overflow-x-clip" aria-labelledby="faq-title">
      <div className={`${container} grid gap-8 sm:gap-12 lg:grid-cols-[1fr_1.4fr]`}>
        <SectionHeading id="faq-title" eyebrow="System Knowledge Base" title="Frequently Asked Questions" />
        <div className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f, idx) => (
            <details key={f.q} className="group py-4 sm:py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-sm sm:text-base font-semibold">
                <span>
                  <span className="mr-2.5 font-tech text-xs font-bold tracking-widest text-mash-red">
                    {String(idx + 1).padStart(2, "0")} {"//"}
                  </span>
                  {f.q}
                </span>
                <Plus className="shrink-0 text-mash-red transition group-open:rotate-45" size={18} aria-hidden="true" />
              </summary>
              <p className="mt-2.5 max-w-2xl text-xs sm:text-sm leading-relaxed text-chrome/75">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { container } from "@/components/ui/styles";

export default function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="bg-[#0a0a0c] py-20 sm:py-28">
      <div className={`${container} grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <div>
          <p className="eyebrow">Questions</p>
          <h2 data-reveal="lines" id="faq-title" className="h-display mt-4 text-3xl sm:text-5xl">
            Before you book.
          </h2>
        </div>
        <div data-reveal="up" className="divide-y divide-white/10 border-y border-white/10">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-medium text-white transition-colors hover:text-mash-red [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus
                  size={18}
                  aria-hidden="true"
                  className="shrink-0 text-chrome/60 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45"
                />
              </summary>
              <p className="max-w-2xl pb-6 text-sm leading-relaxed text-chrome/65 sm:text-base">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

import { MessageCircle } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import SectionHeading from "@/components/ui/SectionHeading";
import { btnGhost, container } from "@/components/ui/styles";
import { whatsappLink } from "@/lib/site";

type BookingSectionProps = {
  defaultCharacter?: string;
  defaultExperience?: string;
  asPage?: boolean;
};

export default function BookingSection({ defaultCharacter = "", defaultExperience = "", asPage = false }: BookingSectionProps) {
  const wa = whatsappLink();
  return (
    <section id="book" className="scroll-mt-20 bg-black py-16 sm:py-24 lg:py-28 overflow-x-clip" aria-labelledby="book-title">
      <div className={`${container} grid gap-10 lg:gap-14 lg:grid-cols-[0.8fr_1.2fr]`}>
        <div>
          <SectionHeading id="book-title" eyebrow="Transmission Open" title="Initiate Your Experience" as={asPage ? "h1" : "h2"}>
            Choose your unit and share your venue, date, and mission brief.
          </SectionHeading>
          {wa && (
            <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btnGhost} mt-6 min-h-11 sm:mt-8 text-xs`}>
              <MessageCircle size={17} aria-hidden="true" /> Instant WhatsApp Transmission
            </a>
          )}
        </div>
        <div className="rounded-2xl border border-white/10 bg-gunmetal/60 p-4 sm:p-7 lg:p-9">
          <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.25em] text-mash-red font-tech">
            MISSION REQUEST // FORM TERMINAL
          </p>
          <BookingForm defaultCharacter={defaultCharacter} defaultExperience={defaultExperience} whatsappHref={wa} />
        </div>
      </div>
    </section>
  );
}

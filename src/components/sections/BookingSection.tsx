import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import { InstagramGlyph, LinkedInGlyph, WhatsAppGlyph } from "@/components/ui/BrandIcons";
import { container } from "@/components/ui/styles";
import { SITE, whatsappLink } from "@/lib/site";

type BookingSectionProps = {
  defaultCharacter?: string;
  defaultExperience?: string;
  asPage?: boolean;
};

const sheet =
  "bg-[linear-gradient(rgb(255_255_255/0.03)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.03)_1px,transparent_1px)] bg-[size:24px_24px]";

export default function BookingSection({ defaultCharacter = "", defaultExperience = "", asPage = false }: BookingSectionProps) {
  const wa = whatsappLink();
  const Heading = asPage ? "h1" : "h2";

  // Brand colours so each channel is recognisable at a glance.
  const channels = [
    { label: "Email", value: SITE.email, href: `mailto:${SITE.email}`, icon: <Mail size={18} aria-hidden="true" />, ext: false, tone: "bg-[#EA4335]" },
    { label: "Instagram", value: "@mashventuresindia", href: SITE.instagram, icon: <InstagramGlyph className="h-[18px] w-[18px]" />, ext: true, tone: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]" },
    { label: "LinkedIn", value: "MASH VENTURES", href: SITE.linkedin, icon: <LinkedInGlyph className="h-[18px] w-[18px]" />, ext: true, tone: "bg-[#0A66C2]" },
    { label: "Studio", value: "Alathur, Kanchipuram", href: SITE.mapsUrl, icon: <MapPin size={18} aria-hidden="true" />, ext: true, tone: "bg-[#34A853]" },
  ];

  return (
    <section
      id="book"
      aria-labelledby="book-title"
      className={`scroll-mt-20 border-t border-white/10 bg-[#0a0a0c] ${asPage ? "pb-20 pt-32 sm:pb-28 sm:pt-40" : "py-20 sm:py-28"}`}
    >
      <div className={container}>
        <p data-scramble className="font-mono text-xs uppercase tracking-[0.2em] text-mash-red">
          Book a robot
        </p>
        <Heading id="book-title" data-reveal="lines" className="h-display mt-4 max-w-4xl text-[clamp(2.4rem,6vw,5rem)] leading-[0.95]">
          Tell us the date. We&apos;ll bring the robot.
        </Heading>

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">
          {/* Fast lane + other channels */}
          <div className="flex flex-col gap-6">
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-64 flex-col justify-between overflow-hidden rounded-2xl bg-[#25D366] p-6 text-[#062b14] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#062b14]/70">Fastest reply</span>
                <ArrowUpRight
                  size={28}
                  aria-hidden="true"
                  className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </div>
              <WhatsAppGlyph className="pointer-events-none absolute -bottom-10 -right-8 h-52 w-52 text-[#062b14]/10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-105" />
              <div className="relative">
                <span className="h-display block text-3xl sm:text-4xl">Message us on WhatsApp</span>
                <span className="mt-2 block max-w-xs text-sm text-[#062b14]/75">
                  Send your date and city. We reply with availability and a quote.
                </span>
              </div>
            </a>

            <ul data-reveal="up" className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {channels.map((c) => (
                <li key={c.label} className="bg-[#0d0e11]">
                  <a
                    href={c.href}
                    target={c.ext ? "_blank" : undefined}
                    rel={c.ext ? "noopener noreferrer" : undefined}
                    className="group flex min-h-20 items-center gap-4 p-5 transition-colors duration-300 hover:bg-white/[0.03]"
                  >
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 ${c.tone}`}>
                      {c.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-chrome/45">{c.label}</span>
                      <span className="mt-0.5 block truncate text-sm text-white">{c.value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Request sheet */}
          <div className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0e11] ${sheet}`}>
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 sm:px-8">
              <span data-scramble className="font-mono text-[11px] uppercase tracking-[0.2em] text-chrome/55">
                Booking request
              </span>
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-chrome/40">
                <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-mash-red" /> Form 01
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <BookingForm defaultCharacter={defaultCharacter} defaultExperience={defaultExperience} whatsappHref={wa} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

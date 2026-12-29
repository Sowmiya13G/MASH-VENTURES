import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUp, Mail, MapPin } from "lucide-react";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/site";
import { experiences } from "@/data/experiences";
import { btnGhost, btnPrimary, container } from "@/components/ui/styles";
import MashLogo from "@/components/ui/MashLogo";
import { InstagramGlyph, LinkedInGlyph, WhatsAppGlyph } from "@/components/ui/BrandIcons";

const head = "font-mono text-[11px] uppercase tracking-[0.2em] text-chrome/40";
const linkCls =
  "inline-flex min-h-9 items-center text-sm text-chrome/65 transition-colors duration-300 hover:text-white";
// Hover: a short red rule draws in and the label slides over to make room.
function Label({ children }: { children: ReactNode }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute left-0 top-1/2 h-px w-3 origin-left scale-x-0 bg-mash-red transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
      />
      <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-5 group-focus-visible:translate-x-5">
        {children}
      </span>
    </>
  );
}
const navLink = `group relative ${linkCls}`;

const social =
  "grid h-11 w-11 place-items-center rounded-full text-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:scale-105";

export default function Footer() {
  const wa = whatsappLink();

  return (
    <footer className="relative border-t border-white/10 bg-black">
      <div className={`${container} pb-8 pt-16 sm:pt-20`}>
        {/* Closing call: one line, two actions */}
        <div className="flex flex-col gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p data-scramble className={head}>
              Have a date in mind?
            </p>
            <p className="h-display mt-3 text-[clamp(2rem,4.6vw,3.5rem)] leading-none text-white">Book a robot.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <span data-magnetic className="inline-flex w-full sm:w-auto">
              <Link href="/contact#book" className={`${btnPrimary} w-full sm:w-auto`}>
                Send a request
              </Link>
            </span>
            <span data-magnetic className="inline-flex w-full sm:w-auto">
              <a href={wa} target="_blank" rel="noopener noreferrer" className={`${btnGhost} w-full sm:w-auto`}>
                <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> WhatsApp
              </a>
            </span>
          </div>
        </div>

        {/* Brand + index */}
        <div className="grid gap-12 py-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <MashLogo variant="full" size="sm" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-chrome/55">
              8 ft robot characters for malls, brands and events across India.
            </p>
            <ul className="mt-6 space-y-1">
              <li>
                <a href={`mailto:${SITE.email}`} className={`${linkCls} gap-2.5 break-all`}>
                  <Mail size={15} aria-hidden="true" className="shrink-0 text-chrome/40" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={`${linkCls} gap-2.5`}>
                  <MapPin size={15} aria-hidden="true" className="shrink-0 text-chrome/40" />
                  Alathur, Kanchipuram · Near Chennai
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={`${social} bg-[#25D366]`}>
                <WhatsAppGlyph className="h-[18px] w-[18px]" />
              </a>
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={`${social} bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]`}>
                <InstagramGlyph className="h-[18px] w-[18px]" />
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={`${social} bg-[#0A66C2]`}>
                <LinkedInGlyph className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-[0.8fr_1.2fr] gap-6 md:col-span-7 md:grid-cols-[1fr_1.6fr]">
            <nav aria-label="Footer">
              <h2 className={head}>Pages</h2>
              <ul data-reveal="up" className="mt-3">
                {NAV_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={navLink}>
                      <Label>{l.label}</Label>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label="Services">
              <h2 className={head}>Services</h2>
              <ul data-reveal="up" className="mt-3">
                {experiences.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/experiences/${e.slug}`} className={`${navLink} py-1 leading-snug`}>
                      <Label>{e.title}</Label>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Base */}
        <div className="flex flex-col gap-3 border-t border-white/10 pt-6 pr-16 text-xs text-chrome/45 sm:flex-row sm:items-center sm:justify-between sm:pr-20">
          <span>
            © {new Date().getFullYear()} {SITE.name} (mashventures.in). Chennai &amp; across India.
          </span>
          <a href="#main" className="group inline-flex min-h-10 items-center gap-2 hover:text-white">
            Back to top
            <ArrowUp size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

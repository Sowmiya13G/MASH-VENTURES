import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/site";
import { experiences } from "@/data/experiences";
import { container } from "@/components/ui/styles";
import MashLogo from "@/components/ui/MashLogo";
import { WhatsAppGlyph } from "@/components/ui/BrandIcons";

const head = "font-mono text-[11px] uppercase tracking-[0.2em] text-chrome/40";
const linkCls =
  "group inline-flex min-h-10 items-center gap-1.5 text-sm text-chrome/70 transition-colors duration-300 hover:text-white";

export default function Footer() {
  const follow = [
    { label: "WhatsApp", href: whatsappLink() },
    { label: "Instagram", href: SITE.instagram },
    { label: "LinkedIn", href: SITE.linkedin },
  ];

  return (
    <footer className="relative bg-black">
      <div className={`${container} pb-8 pt-20 sm:pt-24`}>
        {/* Closing call */}
        <div className="flex flex-col gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p data-scramble className={head}>
              Have a date in mind?
            </p>
            <Link
              href="/contact#book"
              className="group mt-4 inline-flex items-center gap-4 text-white"
            >
              <span className="h-display text-[clamp(2.6rem,7vw,6rem)] leading-none transition-colors duration-500 group-hover:text-mash-red">
                Book a robot
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="h-10 w-10 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:translate-x-2 group-hover:text-mash-red sm:h-14 sm:w-14"
              />
            </Link>
          </div>
          <span data-magnetic className="inline-flex w-full sm:w-auto">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition-colors duration-300 hover:border-[#25D366] hover:text-[#25D366] sm:w-auto"
            >
              <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> Chat on WhatsApp
            </a>
          </span>
        </div>

        {/* Index */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-14 md:grid-cols-4">
          <nav aria-label="Footer">
            <h2 className={head}>Pages</h2>
            <ul className="mt-4">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={linkCls}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className={head}>Services</h2>
            <ul className="mt-4">
              {experiences.map((e) => (
                <li key={e.slug}>
                  <Link href={`/experiences/${e.slug}`} className={linkCls}>
                    {e.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={head}>Studio</h2>
            <ul className="mt-4">
              <li>
                <a href={`mailto:${SITE.email}`} className={`${linkCls} break-all`}>
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  Alathur, Kanchipuram
                  <ArrowUpRight size={13} aria-hidden="true" className="opacity-50 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
              <li className="pt-1 text-sm text-chrome/45">Booking across India</li>
            </ul>
          </div>

          <div>
            <h2 className={head}>Follow</h2>
            <ul className="mt-4">
              {follow.map((f) => (
                <li key={f.label}>
                  <a href={f.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                    {f.label}
                    <ArrowUpRight size={13} aria-hidden="true" className="opacity-50 transition-[opacity,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Wordmark */}
        <div aria-hidden="true" className="select-none overflow-hidden border-t border-white/10 pt-6">
          <span
            data-chars
            className="h-display block whitespace-nowrap text-center text-[23vw] leading-[0.8] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.14)] lg:text-[21vw] 2xl:text-[19rem]"
          >
            MASH
          </span>
        </div>

        {/* Base */}
        <div className="mt-6 flex flex-col gap-4 pr-16 text-xs text-chrome/45 sm:flex-row sm:items-center sm:justify-between sm:pr-20">
          <div className="flex items-center gap-4">
            <MashLogo variant="full" size="sm" />
            <span>
              © {new Date().getFullYear()} {SITE.name}. {SITE.taglinePrimary}
            </span>
          </div>
          <a href="#main" className="group inline-flex min-h-10 items-center gap-2 hover:text-white">
            Back to top
            <ArrowUp size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

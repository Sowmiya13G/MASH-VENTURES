"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, m } from "framer-motion";
import clsx from "clsx";
import { NAV_LINKS, SITE, whatsappLink } from "@/lib/site";
import { btnPrimary } from "@/components/ui/styles";
import { WhatsAppGlyph } from "@/components/ui/BrandIcons";
import MashLogo from "@/components/ui/MashLogo";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    queueMicrotask(() => setOpen(false));
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    root.dataset.menu = "open"; // lets floating buttons step aside
    return () => {
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
      delete root.dataset.menu;
    };
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        open ? "bg-transparent" : scrolled ? "border-b border-white/10 bg-charcoal/90 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <nav aria-label="Main navigation" className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label={`${SITE.name} home`}>
          <MashLogo variant="full" size="sm" priority />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href} className="relative py-1">
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-200 hover:text-white font-tech",
                    active ? "text-white" : "text-chrome/70",
                  )}
                >
                  {link.label}
                </Link>
                {active && (
                  <m.span
                    layoutId="nav-active-bar"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-mash-red"
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/contact#book"
            className="hidden lg:inline-flex items-center justify-center whitespace-nowrap rounded-full bg-mash-red px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-mash-red-dark active:scale-[0.98]"
          >
            Book a robot
          </Link>
          <button
            type="button"
            className="group relative grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/15 bg-black/30 backdrop-blur-md transition-colors duration-300 hover:border-white/40 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {/* two rules that cross into an X */}
            <span aria-hidden="true" className="relative block h-3 w-[18px]">
              <span
                className={clsx(
                  "absolute left-0 block h-[1.5px] w-full rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0",
                )}
              />
              <span
                className={clsx(
                  "absolute left-0 block h-[1.5px] rounded-full bg-white transition-[transform,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  open ? "top-1/2 w-full -translate-y-1/2 -rotate-45" : "bottom-0 w-2/3 group-hover:w-full",
                )}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 flex flex-col bg-[#0a0a0c] px-4 pb-8 pt-24 sm:px-6 lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.03)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.03)_1px,transparent_1px)] bg-[size:28px_28px]"
            />
            <ul className="relative flex flex-1 flex-col justify-center">
              {NAV_LINKS.map((link, i) => {
                const active = pathname === link.href;
                return (
                  <li key={link.href} className="overflow-hidden border-b border-white/10">
                    <m.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-110%" }}
                      transition={{ duration: 0.6, delay: 0.05 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className="group flex items-baseline gap-4 py-4"
                      >
                        <span className={clsx("w-7 font-mono text-xs", active ? "text-mash-red" : "text-chrome/40")}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={clsx(
                            "h-display text-[clamp(2.4rem,11vw,4rem)] leading-none transition-colors duration-300",
                            active ? "text-mash-red" : "text-white group-hover:text-mash-red",
                          )}
                        >
                          {link.label}
                        </span>
                      </Link>
                    </m.div>
                  </li>
                );
              })}
            </ul>
            <m.div
              className="relative mt-8 grid gap-3 sm:grid-cols-2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link href="/contact#book" className={`${btnPrimary} w-full`}>
                Book a robot
              </Link>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-white"
              >
                <WhatsAppGlyph className="h-4 w-4 text-[#25D366]" /> WhatsApp
                <ArrowUpRight size={14} aria-hidden="true" className="text-chrome/50" />
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

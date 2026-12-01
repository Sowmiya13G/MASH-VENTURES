"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, m } from "framer-motion";
import clsx from "clsx";
import { NAV_LINKS, SITE } from "@/lib/site";
import { btnPrimary } from "@/components/ui/styles";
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
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
        scrolled || open ? "border-b border-white/10 bg-charcoal/90 backdrop-blur-xl" : "bg-transparent",
      )}
    >
      <nav aria-label="Main navigation" className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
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
            Initiate Booking
          </Link>
          <button
            type="button"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-white/20 bg-black/40 text-white transition-colors duration-200 hover:border-mash-red lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-white/10 bg-charcoal/98 px-4 pb-6 pt-2 backdrop-blur-xl lg:hidden sm:px-6"
          >
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={pathname === link.href ? "page" : undefined}
                    className={clsx(
                      "flex min-h-11 items-center justify-between border-b border-white/5 py-3.5 text-base font-semibold uppercase tracking-wider font-tech",
                      pathname === link.href ? "text-mash-red" : "text-white",
                    )}
                  >
                    <span>{link.label}</span>
                    {pathname === link.href && <span className="h-1.5 w-1.5 rounded-full bg-mash-red" aria-hidden="true" />}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact#book" className={`${btnPrimary} min-h-11 mt-5 w-full text-center text-xs`}>
              Initiate Booking
            </Link>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, Menu, Phone, X } from "lucide-react";
import { navLinks, school } from "../data/schoolData";
import { Logo } from "./Logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll + close on Escape while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/80 py-2 pl-3 pr-2 transition-all duration-300 sm:pl-4 ${
          scrolled ? "bg-white/75 shadow-lg shadow-orange-900/5 backdrop-blur-md" : "bg-white/50 backdrop-blur-sm"
        }`}
      >
        <a href="#top" aria-label={`${school.name} — home`} className="rounded-2xl">
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-full px-3 py-2 text-[15px] font-semibold text-ink-soft xl:px-4 transition-colors hover:bg-white/80 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <a href="#book-tour" className="btn-primary min-h-[44px]! px-5! text-sm">
              <CalendarCheck className="h-4 w-4" aria-hidden="true" /> Book a Visit
            </a>
          </span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            className="grid h-12 w-12 place-items-center rounded-full bg-white/80 text-ink ring-1 ring-white transition active:scale-95 lg:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              className="fixed inset-0 z-50 bg-slate-900/25"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              key="drawer"
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              className="glass-strong fixed bottom-3 right-3 top-3 z-50 flex w-[min(20rem,calc(100vw-1.5rem))] flex-col p-5"
              initial={{ x: "110%" }}
              animate={{ x: 0 }}
              exit={{ x: "110%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="flex items-center justify-between">
                <Logo compact />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  autoFocus
                  className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink ring-1 ring-orange-100 active:scale-95"
                >
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <ul className="mt-8 flex flex-col gap-1">
                {navLinks.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.1 }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-[52px] items-center rounded-2xl px-4 font-display text-xl font-medium text-ink transition-colors hover:bg-orange-50 active:bg-orange-100"
                    >
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-auto flex flex-col gap-3">
                <a href="#book-tour" onClick={() => setOpen(false)} className="btn-primary w-full">
                  <CalendarCheck className="h-5 w-5" aria-hidden="true" /> Book a Visit
                </a>
                <a href={school.phoneHref} className="btn-ghost w-full">
                  <Phone className="h-5 w-5" aria-hidden="true" /> {school.phone}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

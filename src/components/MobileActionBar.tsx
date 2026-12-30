import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { school } from "../data/schoolData";

/** Floating bottom glass bar with thumb-friendly CTAs — phones & small tablets only. */
export function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.5;
      const form = document.getElementById("book-tour");
      const r = form?.getBoundingClientRect();
      // Hide while the booking form itself is on screen so it never covers inputs.
      const formOnScreen = r ? r.top < window.innerHeight * 0.75 && r.bottom > window.innerHeight * 0.25 : false;
      setVisible(pastHero && !formOnScreen);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 lg:hidden"
        >
          <div className="glass-strong mx-auto flex max-w-md items-center gap-1.5 rounded-full! p-1.5">
            <a href="#book-tour" className="btn-primary min-w-0 flex-1 gap-1.5! px-3! text-[15px]">
              <CalendarCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="truncate">Book a Visit</span>
            </a>
            <a href={school.phoneHref} aria-label={`Call ${school.phone}`} className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-sky-100 text-sky-700 active:scale-95">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={school.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn min-w-0 flex-1 gap-1.5! bg-emerald-500 px-3! text-[15px] text-white shadow-lg shadow-emerald-500/30"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="truncate">WhatsApp</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

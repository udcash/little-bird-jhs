import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, school } from "../data/schoolData";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcons";
import { WaveDivider } from "./WaveDivider";

export function Footer() {
  return (
    <footer className="relative mt-10 text-ink">
      <WaveDivider className="text-orange-100" />
      <div className="bg-orange-100 pb-32 pt-6 lg:pb-12">
        <div className="container-page grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-ink-soft">
              A warm, safe and joyful school in Roorkee where children from Playgroup to Class 8 discover the joy of learning.
            </p>
            <div className="mt-5 flex gap-2">
              {school.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="grid h-12 w-12 place-items-center rounded-full bg-white/80 text-ink transition hover:-translate-y-0.5 hover:bg-white hover:text-orange-600"
                >
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold">School timings</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              {school.timings.map((t) => (
                <li key={t.label} className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange-700" aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">{t.label}</span>
                    <span className="text-ink-soft">{t.value}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold">Quick links</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-[15px] sm:grid-cols-1">
              {[...navLinks, { label: "Book a Tour", href: "#book-tour" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-flex min-h-[40px] items-center text-ink-soft transition-colors hover:text-ink">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-lg font-semibold">Find us</h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li>
                <a href={school.mapsHref} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-ink-soft hover:text-ink">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink-500" aria-hidden="true" />
                  <span>
                    {school.address.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </span>
                </a>
              </li>
              <li>
                <a href={school.phoneHref} className="flex items-center gap-2.5 text-ink-soft hover:text-ink">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" /> {school.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${school.email}`} className="flex items-center gap-2.5 break-all text-ink-soft hover:text-ink">
                  <Mail className="h-4 w-4 shrink-0 text-sky-600" aria-hidden="true" /> {school.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container-page mt-12 flex flex-col items-center justify-between gap-2 border-t border-orange-900/10 pt-6 text-sm text-ink-soft sm:flex-row">
          <p>© {new Date().getFullYear()} {school.name}. All rights reserved.</p>
          <p>Made with love for little learners.</p>
        </div>
      </div>
    </footer>
  );
}

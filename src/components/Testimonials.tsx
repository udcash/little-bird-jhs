import { Quote, Star } from "lucide-react";
import { testimonials } from "../data/schoolData";
import { useSnapCarousel } from "../hooks/useSnapCarousel";
import { accent } from "./accents";
import { CarouselControls } from "./CarouselControls";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Testimonials() {
  const { ref, index, scrollTo } = useSnapCarousel(testimonials.length);

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading id="testimonials-title" eyebrow="Kind words" title="Loved by little ones & their grown-ups" />

        <Reveal>
          <div
            ref={ref}
            role="region"
            aria-roledescription="carousel"
            aria-label="Parent testimonials"
            tabIndex={0}
            className="no-scrollbar relative -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:gap-6 sm:px-0"
          >
            {testimonials.map((t) => {
              const a = accent[t.accent];
              return (
                <figure
                  key={t.name}
                  className="glass relative flex w-[85vw] max-w-md shrink-0 snap-center flex-col p-7 sm:w-[26rem] sm:snap-start"
                >
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${a.soft}`}>
                    <Quote className={`h-6 w-6 ${a.text}`} aria-hidden="true" />
                  </span>
                  <div className="mt-4 flex gap-0.5" aria-label="5 out of 5 stars" role="img">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className="h-4 w-4 fill-orange-400 text-orange-400" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="mt-3 flex-1 text-lg leading-relaxed text-ink">“{t.quote}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className={`grid h-11 w-11 place-items-center rounded-full font-display text-lg font-semibold text-white ${a.bg}`} aria-hidden="true">
                      {t.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-display font-semibold text-ink">{t.name}</span>
                      <span className="block text-sm text-ink-soft">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
          <CarouselControls count={testimonials.length} index={index} onGo={scrollTo} label="testimonial" />
        </Reveal>
      </div>
    </section>
  );
}

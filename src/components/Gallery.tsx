import { asset } from "../data/asset";
import { gallery } from "../data/schoolData";
import { useSnapCarousel } from "../hooks/useSnapCarousel";
import { accent } from "./accents";
import { CarouselControls } from "./CarouselControls";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Gallery() {
  const { ref, index, scrollTo } = useSnapCarousel(gallery.length);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          id="gallery-title"
          eyebrow="Peek inside"
          title="Spaces made for little explorers"
          body="Sunlit classrooms, soft play corners and a shaded garden — swipe to take a look around."
        />
      </div>

      <Reveal>
        <div
          ref={ref}
          role="region"
          aria-roledescription="carousel"
          aria-label="Campus photos"
          tabIndex={0}
          className="no-scrollbar relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 sm:gap-6 sm:px-[max(1.5rem,calc((100vw-72rem)/2+2rem))]"
        >
          {gallery.map((g, i) => (
            <figure
              key={g.src}
              aria-label={`${i + 1} of ${gallery.length}`}
              className="glass w-[78vw] max-w-sm shrink-0 snap-center p-2.5 sm:w-80 lg:w-96"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-[1.4rem] bg-orange-50">
                <img
                  src={asset(g.src)}
                  alt={g.alt}
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={1000}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <figcaption className="flex items-center gap-2 px-2 pb-1.5 pt-3 font-display text-base font-semibold text-ink">
                <span className={`h-2.5 w-2.5 rounded-full ${accent[g.accent].bg}`} aria-hidden="true" />
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <CarouselControls count={gallery.length} index={index} onGo={scrollTo} label="photo" />
      </Reveal>
    </section>
  );
}

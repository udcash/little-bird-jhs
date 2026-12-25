import { Reveal } from "./Reveal";

type Props = { eyebrow: string; title: string; body?: string; id?: string };

export function SectionHeading({ eyebrow, title, body, id }: Props) {
  return (
    <Reveal className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
      <span className="inline-block rounded-full bg-white/70 px-4 py-1.5 font-display text-sm font-semibold text-orange-700 ring-1 ring-orange-200">
        {eyebrow}
      </span>
      <h2 id={id} className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {body && <p className="mt-4 text-base leading-relaxed text-ink-soft sm:text-lg">{body}</p>}
    </Reveal>
  );
}

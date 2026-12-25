type Props = { className?: string; fill?: string; flip?: boolean };

/** Curved SVG wave used between sections. */
export function WaveDivider({ className = "", fill = "currentColor", flip = false }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`block h-12 w-full sm:h-20 ${flip ? "rotate-180" : ""} ${className}`}
    >
      <path
        fill={fill}
        d="M0,64 C180,112 360,120 540,96 C720,72 840,16 1020,16 C1200,16 1320,56 1440,80 L1440,120 L0,120 Z"
      />
    </svg>
  );
}

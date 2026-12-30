import type { KeyboardEvent, MouseEvent } from "react";
import { motion, useAnimationControls, useReducedMotion } from "framer-motion";

/**
 * Vector redraw of the Little Bird logo (public/logo.png), split into parts so
 * each can move: the house outline draws itself, the bird hops in, the tail
 * feathers fan, the wing flaps and the eye blinks. Tapping makes it chirp-hop.
 *
 * Colours are the exact brand colours sampled from the logo.
 */
export const brand = {
  orange: "#FF6800",
  beak: "#DC6002",
  blue: "#0FA3E6",
  green: "#13B37D",
  purple: "#7837EC",
  pink: "#EB4595",
  ink: "#000000",
};

type Props = {
  className?: string;
  /** Play the draw-in entrance (house strokes in, bird hops in). */
  intro?: boolean;
  /** Keep gentle idle motion going (tail, wing, blink, occasional hop). */
  idle?: boolean;
  /** Hop + flutter when clicked/tapped. */
  interactive?: boolean;
  /** Extra callback when tapped (e.g. confetti). */
  onTap?: (el: SVGSVGElement) => void;
  label?: string;
};

export function AnimatedLogo({
  className = "",
  intro = true,
  idle = true,
  interactive = true,
  onTap,
  label = "The Little Bird Junior High School logo",
}: Props) {
  const reduce = useReducedMotion();
  const hop = useAnimationControls();
  const flutter = useAnimationControls();
  const still = !!reduce;
  const playIntro = intro && !still;
  const playIdle = idle && !still;

  // Delays so idle motion starts after the entrance has finished.
  const d = playIntro ? 1.5 : 0;

  const handleTap = (el: SVGSVGElement) => {
    onTap?.(el);
    if (still) return;
    hop.start({ y: [0, -90, 0, -24, 0], rotate: [0, -6, 4, 0, 0], transition: { duration: 0.75, ease: "easeOut" } });
    flutter.start({ rotate: [0, -14, 10, -6, 0], transition: { duration: 0.7 } });
  };

  return (
    <motion.svg
      viewBox="216 50 1720 1720"
      className={`${interactive ? "cursor-pointer select-none" : ""} ${className}`}
      role={interactive ? "button" : "img"}
      aria-label={interactive ? `${label} — tap to make the bird hop` : label}
      tabIndex={interactive ? 0 : undefined}
      onClick={interactive ? (e: MouseEvent<SVGSVGElement>) => handleTap(e.currentTarget) : undefined}
      onKeyDown={
        interactive
          ? (e: KeyboardEvent<SVGSVGElement>) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleTap(e.currentTarget);
              }
            }
          : undefined
      }
      whileHover={interactive && !still ? { scale: 1.02 } : undefined}
      fill="none"
      stroke={brand.ink}
      strokeWidth={48}
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {/* House outline — draws itself in */}
      <motion.path
        d="M1540 545 L1050 132 Q950 50 850 132 L370 530 Q285 605 285 720 L285 1530 Q285 1720 470 1720 L1430 1720 Q1615 1720 1615 1530 L1615 1200"
        initial={playIntro ? { pathLength: 0, opacity: 0 } : false}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ pathLength: { duration: 1.3, ease: [0.65, 0, 0.35, 1] }, opacity: { duration: 0.2 } }}
      />

      {/* Bird — entrance wrapper */}
      <motion.g
        initial={playIntro ? { y: -320, opacity: 0, scale: 0.85 } : false}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ delay: playIntro ? 0.7 : 0, type: "spring", stiffness: 170, damping: 13 }}
        style={{ originX: 0.5, originY: 1 }}
      >
        {/* tap hop */}
        <motion.g animate={hop} style={{ originX: 0.5, originY: 1 }}>
          {/* occasional idle hop */}
          <motion.g
            animate={playIdle ? { y: [0, 0, -36, 0, -10, 0] } : undefined}
            transition={{ duration: 1.1, times: [0, 0.3, 0.5, 0.7, 0.85, 1], repeat: Infinity, repeatDelay: 4.5, delay: d + 2 }}
          >
            {/* legs */}
            <path d="M925 1520 L878 1715" />
            <path d="M1040 1520 L1000 1715" />

            {/* Tail feathers — fan out on entrance, sway while idle */}
            <motion.g animate={flutter} style={{ originX: 0.05, originY: 0.95 }}>
              <motion.path
                d="M1305 640 L1688 640 L1335 1320 L1297 1290 Z"
                fill={brand.purple}
                style={{ originX: 0.06, originY: 1 }}
                initial={playIntro ? { rotate: 38, opacity: 0 } : false}
                animate={playIdle ? { rotate: [0, -5, 0], opacity: 1 } : { rotate: 0, opacity: 1 }}
                transition={
                  playIdle
                    ? { rotate: { duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: d }, opacity: { delay: 1.05, duration: 0.2 } }
                    : { delay: 1.05, type: "spring", stiffness: 160, damping: 12 }
                }
              />
              <motion.path
                d="M1625 805 L1868 884 L1342 1345 Z"
                fill={brand.pink}
                style={{ originX: 0, originY: 1 }}
                initial={playIntro ? { rotate: -48, opacity: 0 } : false}
                animate={playIdle ? { rotate: [0, 7, 0], opacity: 1 } : { rotate: 0, opacity: 1 }}
                transition={
                  playIdle
                    ? { rotate: { duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: d + 0.3 }, opacity: { delay: 1.2, duration: 0.2 } }
                    : { delay: 1.2, type: "spring", stiffness: 160, damping: 12 }
                }
              />
            </motion.g>

            {/* Body */}
            <path
              d="M500 905 C560 710 645 672 705 672 C800 672 880 750 960 860 L1305 1310 C1245 1455 1140 1530 1005 1530 C800 1530 515 1300 500 905 Z"
              fill={brand.ink}
            />
            <path
              d="M535 852 C575 1050 680 1190 815 1280 C960 1350 1170 1345 1300 1305 L1332 1345 C1265 1460 1150 1528 1005 1528 C860 1528 720 1455 620 1335 C540 1235 500 1080 535 852 Z"
              fill={brand.green}
            />

            {/* Wing — gentle flap */}
            <motion.g
              style={{ originX: 0.32, originY: 0.05 }}
              animate={playIdle ? { rotate: [0, -7, 0, -7, 0] } : undefined}
              transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 2.6, ease: "easeInOut", delay: d + 0.8 }}
            >
              <path
                d="M940 838 C1010 905 1160 1120 1280 1288 C1180 1325 1075 1342 990 1338 C935 1335 895 1318 870 1302 C805 1250 778 1180 780 1110 C783 1010 830 910 940 838 Z"
                fill={brand.blue}
              />
              <path d="M910 1010 L1140 1305" />
            </motion.g>

            {/* Head */}
            <path
              d="M535 852 C575 730 640 672 705 672 C785 672 865 735 940 838 C825 915 775 1010 780 1115 C782 1180 795 1230 815 1280 C680 1190 575 1050 535 852 Z"
              fill={brand.orange}
            />
            <path d="M398 920 L512 835 C498 890 492 960 496 1022 Z" fill={brand.beak} />
            {/* Eye — blinks */}
            <motion.ellipse
              cx={692}
              cy={822}
              rx={50}
              ry={56}
              fill={brand.ink}
              stroke="none"
              style={{ originX: 0.5, originY: 0.5 }}
              animate={playIdle ? { scaleY: [1, 0.12, 1] } : undefined}
              transition={{ duration: 0.28, repeat: Infinity, repeatDelay: 3.6, delay: d + 1.2 }}
            />
          </motion.g>
        </motion.g>
      </motion.g>
    </motion.svg>
  );
}

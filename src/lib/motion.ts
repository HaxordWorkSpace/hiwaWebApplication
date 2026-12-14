export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_DURATION = {
  fast: 0.25,
  base: 0.55,
  slow: 0.75,
} as const;

export const VIEWPORT_ONCE = {
  once: true,
  margin: "-10% 0px -10% 0px",
} as const;

/**
 * Opacity-only page transition (no vertical or horizontal slide)
 * so route switches never appear to fly in from below.
 */
export const pageTransitionVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.2, ease: "easeOut" as const },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.14, ease: "easeIn" as const },
  },
};

export const reducedPageTransitionVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.12 } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
};

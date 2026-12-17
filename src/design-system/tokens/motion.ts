export const motion = {
  duration: {
    instant: 100,
    fast: 180,
    normal: 280,
    slow: 400,
    ambient: 12000,
  },
  spring: {
    snappy: { damping: 18, stiffness: 280, mass: 0.8 },
    gentle: { damping: 20, stiffness: 160, mass: 1 },
    squash: { damping: 12, stiffness: 320, mass: 0.7 },
  },
  /** Stagger between list/header children (ms). */
  stagger: {
    tight: 40,
    item: 56,
    section: 100,
  },
  pressScale: 0.97,
  pressOpacity: 0.85,
  entranceOffset: 14,
} as const;

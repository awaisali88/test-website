// Uraan AI — Animation Tokens
// Import these everywhere for consistent motion

export const EASING = {
  smooth: [0.25, 0.1, 0.25, 1] as const,
  out: [0.0, 0, 0.2, 1] as const,
  sharp: [0.4, 0, 0.6, 1] as const,
}

export const DURATION = {
  fast: 0.2,
  normal: 0.4,
  slow: 0.7,
  xslow: 1.0,
}

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASING.out },
  },
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: EASING.smooth },
  },
}

export const slideRight = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASING.out },
  },
}

export const slideLeft = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASING.out },
  },
}

export const scaleUp = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASING.out },
  },
}

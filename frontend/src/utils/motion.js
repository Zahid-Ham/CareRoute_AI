/**
 * CareRoute AI — Shared Motion for React animation tokens and variants.
 * Prefers opacity and transform; respects prefers-reduced-motion via MotionConfig.
 */

export const MOTION_DURATION = Object.freeze({
  instant: 0.1,
  standard: 0.16,
  component: 0.22,
  layout: 0.3,
});

export const MOTION_EASE = Object.freeze({
  standard: [0.2, 0, 0, 1],
  exit: [0.4, 0, 1, 1],
});

export const buttonTapProps = {
  whileTap: { scale: 0.98 },
  transition: { duration: MOTION_DURATION.instant, ease: MOTION_EASE.standard },
};

export const fadeVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.standard },
  },
  exit: { opacity: 0, transition: { duration: MOTION_DURATION.instant, ease: MOTION_EASE.exit } },
};

export const pageVariants = {
  initial: { opacity: 0, y: 6 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.component, ease: MOTION_EASE.standard },
  },
  exit: {
    opacity: 0,
    y: -4,
    transition: { duration: MOTION_DURATION.instant, ease: MOTION_EASE.exit },
  },
};

export const expandVariants = {
  initial: { opacity: 0, scaleY: 0.96, transformOrigin: 'top' },
  animate: {
    opacity: 1,
    scaleY: 1,
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.standard },
  },
  exit: {
    opacity: 0,
    scaleY: 0.96,
    transition: { duration: MOTION_DURATION.instant, ease: MOTION_EASE.exit },
  },
};

export const modalVariants = {
  initial: { opacity: 0, scale: 0.97, y: 8 },
  animate: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.component, ease: MOTION_EASE.standard },
  },
  exit: {
    opacity: 0,
    scale: 0.98,
    y: 4,
    transition: { duration: MOTION_DURATION.instant, ease: MOTION_EASE.exit },
  },
};

export const bottomSheetVariants = {
  initial: { opacity: 0, y: '100%' },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.layout, ease: MOTION_EASE.standard },
  },
  exit: {
    opacity: 0,
    y: '100%',
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.exit },
  },
};

export const sidebarVariants = {
  initial: { opacity: 0, x: -16 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: MOTION_DURATION.layout, ease: MOTION_EASE.standard },
  },
  exit: {
    opacity: 0,
    x: -16,
    transition: { duration: MOTION_DURATION.standard, ease: MOTION_EASE.exit },
  },
};

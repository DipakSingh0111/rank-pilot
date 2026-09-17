import type { Transition, Variants } from "framer-motion";

/** Shared smooth easing used across the site */
export const easeOutSmooth: Transition["ease"] = [0.22, 1, 0.36, 1];

export const smoothTransition: Transition = {
  duration: 0.65,
  ease: easeOutSmooth,
};

export const viewportOnce = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -60px 0px",
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1 },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -28 },
  show: { opacity: 1, x: 0 },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: 28 },
  show: { opacity: 1, x: 0 },
};

export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1 },
};

"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import {
  fadeUp,
  fadeLeft,
  fadeRight,
  fadeIn,
  scaleIn,
  viewportOnce,
  smoothTransition,
} from "../../lib/motion";

const variantsMap = {
  up: fadeUp,
  left: fadeLeft,
  right: fadeRight,
  in: fadeIn,
  scale: scaleIn,
} as const;

type RevealProps = Omit<HTMLMotionProps<"div">, "initial" | "whileInView" | "viewport" | "variants"> & {
  direction?: keyof typeof variantsMap;
  delay?: number;
};

export default function Reveal({
  children,
  className,
  direction = "up",
  delay = 0,
  ...rest
}: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variantsMap[direction]}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      transition={{ ...smoothTransition, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

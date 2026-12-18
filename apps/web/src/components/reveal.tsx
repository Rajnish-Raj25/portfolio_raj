"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28, scale: 0.985 }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.72, delay, ease: [0.2, 0.75, 0.3, 1] }
      }
      viewport={{ once: true, amount: 0.15 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
    >
      {children}
    </motion.div>
  );
}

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
      initial={false}
      whileInView={reduceMotion ? undefined : { y: [9, 0] }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay }}
    >
      {children}
    </motion.div>
  );
}

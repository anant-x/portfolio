"use client";

import { motion, useReducedMotion } from "motion/react";

import { achievementHighlights } from "@/data/achievements";

export function AnimatedStats() {
  const reduceMotion = useReducedMotion();
  return (
    <div className="grid grid-cols-2 border border-border/70 md:grid-cols-4">
      {achievementHighlights.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{
            duration: 0.35,
            delay: reduceMotion ? 0 : index * 0.07,
          }}
          className="border-r border-b border-border/70 p-5 last:border-r-0 even:border-r-0 md:border-b-0 md:even:border-r md:last:border-r-0 sm:p-6"
        >
          <p className="text-3xl font-semibold tracking-[-0.05em] text-foreground sm:text-4xl">
            {stat.value}
          </p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

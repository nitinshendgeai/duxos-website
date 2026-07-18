"use client";

import { motion, useReducedMotion } from "motion/react";

export function AnimatedBars({ heights }: { heights: number[] }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-12 items-end gap-1.5 p-5 pt-3">
      {heights.map((height, i) => (
        <div key={i} style={{ height: `${height * 0.6}px` }}>
          <motion.div
            className="from-brand/20 to-brand h-full origin-bottom rounded-t-sm bg-gradient-to-t"
            initial={shouldReduceMotion ? undefined : { scaleY: 0, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{
              duration: 0.7,
              delay: shouldReduceMotion ? 0 : 0.4 + i * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          />
        </div>
      ))}
    </div>
  );
}

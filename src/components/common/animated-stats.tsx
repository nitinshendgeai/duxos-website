"use client";

import { Building2, IndianRupee, ShieldCheck, Truck } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const stats = [
  { label: "Fleet", value: "142 vehicles", trend: "98% uptime", icon: Truck },
  { label: "Construction", value: "18 active sites", trend: "On schedule", icon: Building2 },
  { label: "Finance", value: "₹2.4Cr", trend: "Reconciled", icon: IndianRupee },
  { label: "Compliance", value: "100%", trend: "Audit ready", icon: ShieldCheck },
];

export function AnimatedStats() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="grid grid-cols-1 gap-px sm:grid-cols-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          className="bg-card flex flex-col gap-2 p-5 text-left"
          initial={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.15 + i * 0.08 }}
        >
          <div className="text-muted-foreground flex items-center gap-2 text-xs font-medium">
            <stat.icon className="size-3.5" />
            {stat.label}
          </div>
          <div className="text-xl font-semibold tracking-tight">{stat.value}</div>
          <div className="text-highlight font-mono text-xs">{stat.trend}</div>
        </motion.div>
      ))}
    </div>
  );
}

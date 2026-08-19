"use client";

import { motion } from "framer-motion";

export function SkillGauge({ name, level }: { name: string; level: number }) {
  const clamped = Math.max(0, Math.min(100, level));

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-navy">{name}</span>
        <span className="font-mono text-[0.78rem] text-text-muted">{clamped}%</span>
      </div>
      <div className="h-[6px] w-full overflow-hidden rounded-full bg-cream-2">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${clamped}%` }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="h-full rounded-full bg-yellow"
        />
      </div>
    </div>
  );
}

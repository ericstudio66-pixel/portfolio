"use client";

import { useEffect, useState } from "react";

export function SkillGauge({ name, level }: { name: string; level: number }) {
  const clamped = Math.max(0, Math.min(100, level));
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-navy">{name}</span>
        <span className="font-mono text-[0.78rem] text-text-muted">{clamped}%</span>
      </div>
      <div className="h-[6px] w-full overflow-hidden rounded-full bg-cream-2">
        <div
          style={{ width: visible ? `${clamped}%` : "0%" }}
          className="h-full rounded-full bg-yellow transition-[width] duration-[900ms] ease-out"
        />
      </div>
    </div>
  );
}

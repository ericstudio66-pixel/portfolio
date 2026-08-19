"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectImage } from "@/lib/supabase/types";

export function Gallery({ items }: { items: ProjectImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") setActiveIndex((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft") setActiveIndex((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, items.length]);

  if (items.length === 0) return null;

  const active = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item, i) => (
          <button
            key={item.id}
            onClick={() => setActiveIndex(i)}
            className="group relative aspect-[4/3] overflow-hidden rounded-[2px] bg-cream-2 text-left"
          >
            {item.file_type === "pdf" ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-text-muted transition-colors group-hover:bg-cream">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6" />
                </svg>
                <span className="max-w-[80%] truncate text-[0.75rem] uppercase tracking-[0.08em]">
                  {item.caption || "PDF"}
                </span>
              </div>
            ) : (
              <Image
                src={item.url}
                alt={item.caption ?? ""}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] flex flex-col bg-navy/95 p-4 sm:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <div className="flex items-center justify-between text-white">
              <span className="text-[0.85rem] text-white/70">
                {activeIndex! + 1} / {items.length}
              </span>
              <button
                onClick={() => setActiveIndex(null)}
                aria-label="Fermer"
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-white/10"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <div
              className="relative mt-4 flex-1"
              onClick={(e) => e.stopPropagation()}
            >
              {active.file_type === "pdf" ? (
                <iframe src={active.url} title={active.caption ?? "PDF"} className="h-full w-full rounded-[2px] bg-white" />
              ) : (
                <Image
                  src={active.url}
                  alt={active.caption ?? ""}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              )}
            </div>

            {active.caption && (
              <p className="mt-4 text-center text-[0.9rem] text-white/80">{active.caption}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/parcours", label: "Parcours" },
  { href: "/projets", label: "Projets" },
  { href: "/contact", label: "Contact" },
];

export function Header({ logoUrl }: { logoUrl?: string | null }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5 sm:px-10">
          <Link href="/" className="flex items-center gap-6 text-navy" onClick={() => setOpen(false)}>
            <Logo className="h-6 w-9" src={logoUrl} />
            <span className="hidden font-heading text-[0.8rem] font-semibold uppercase tracking-[0.14em] sm:inline">
              Architecture, Urbanisme, Design.
            </span>
          </Link>

          <button
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen((v) => !v)}
            className="relative z-[60] flex h-9 w-9 flex-col items-center justify-center gap-[5px]"
          >
            <span className={`h-[2px] w-6 bg-navy transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-[2px] w-6 bg-navy transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
            <span className={`h-[2px] w-6 bg-navy transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 flex flex-col bg-cream"
          >
            <div className="flex items-center justify-between px-6 py-5 sm:px-10">
              <Logo className="h-6 w-9 text-navy" />
              <div className="h-9 w-9" />
            </div>

            <nav className="flex flex-1 flex-col items-center justify-center gap-2 px-6 text-center">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.08 * i, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-heading text-[2.4rem] font-extrabold uppercase leading-tight text-navy transition-colors hover:text-yellow-dark sm:text-[3.2rem]"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex items-center justify-between px-6 py-6 text-[0.78rem] uppercase tracking-[0.1em] text-text-muted sm:px-10">
              <span>Eric Towanou</span>
              <span>Paris, France</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

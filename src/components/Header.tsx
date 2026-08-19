"use client";

import Link from "next/link";
import { useState } from "react";

const NAV = [
  { href: "/", label: "Accueil" },
  { href: "/parcours", label: "Parcours" },
  { href: "/projets", label: "Projets" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5 sm:px-10">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex-shrink-0">
            <svg
              viewBox="0 0 100 90"
              className="h-6 w-7"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4 4 L26 86 L50 30 L74 86 L96 4"
                stroke="#0d2846"
                strokeWidth="9"
                strokeLinejoin="round"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </Link>
          <span className="hidden font-heading text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-navy sm:inline">
            Architecture, Urbanisme, Design.
          </span>
        </div>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-heading text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-navy hover:text-yellow-dark"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="relative h-[18px] w-[26px] md:hidden"
        >
          <span
            className={`absolute left-0 right-0 h-0.5 bg-navy transition-transform ${open ? "top-2 rotate-45" : "top-0"}`}
          />
          <span
            className={`absolute left-0 right-0 top-2 h-0.5 bg-navy transition-opacity ${open ? "opacity-0" : "opacity-100"}`}
          />
          <span
            className={`absolute left-0 right-0 h-0.5 bg-navy transition-transform ${open ? "top-2 -rotate-45" : "top-4"}`}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-line px-6 py-4 md:hidden">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-3 font-heading text-[0.8rem] font-semibold uppercase tracking-[0.1em] text-navy"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

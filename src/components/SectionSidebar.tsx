"use client";

import { useState } from "react";

type SidebarItem = { id: string; label: string };

export function SectionSidebar({ items }: { items: SidebarItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  return (
    <nav className="flex max-w-[230px] flex-col">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          onClick={() => setActive(item.id)}
          className={`relative border-b border-line py-4 font-heading text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-navy ${
            active === item.id
              ? "after:absolute after:bottom-[-1.5px] after:left-0 after:h-[3px] after:w-full after:bg-yellow"
              : ""
          }`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

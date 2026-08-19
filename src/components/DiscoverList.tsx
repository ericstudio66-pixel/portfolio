import Link from "next/link";

type DiscoverItem = {
  href: string;
  label: string;
};

export function DiscoverList({ items }: { items: DiscoverItem[] }) {
  return (
    <ul className="flex flex-col">
      {items.map((item) => (
        <li key={item.href} className="border-b border-line">
          <Link
            href={item.href}
            className="group flex items-center justify-between py-6 font-heading text-[1.8rem] font-extrabold text-navy"
          >
            {item.label}
            <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-cream transition-colors duration-200 group-hover:bg-yellow">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

import Link from "next/link";
import { signOut } from "@/lib/supabase/auth-actions";

const NAV = [
  { href: "/admin", label: "Vue d'ensemble" },
  { href: "/admin/profile", label: "Profil" },
  { href: "/admin/projects", label: "Projets" },
  { href: "/admin/experiences", label: "Expériences" },
  { href: "/admin/workshops", label: "Workshops" },
  { href: "/admin/posts", label: "Actus" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="flex w-[240px] flex-shrink-0 flex-col justify-between border-r border-line bg-white px-6 py-8">
        <div>
          <p className="mb-8 font-heading text-[0.95rem] font-bold text-navy">
            Dashboard
          </p>
          <nav className="flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-[2px] px-3 py-2 text-[0.9rem] text-navy-2 hover:bg-cream-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <form action={signOut}>
          <button
            type="submit"
            className="text-[0.85rem] text-text-muted hover:text-navy"
          >
            Se déconnecter
          </button>
        </form>
      </aside>
      <main className="flex-1 bg-cream px-8 py-10 sm:px-12">{children}</main>
    </div>
  );
}

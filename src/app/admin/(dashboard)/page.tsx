import Link from "next/link";
import { getExperiences, getPosts, getProfile, getProjects, getWorkshops } from "@/lib/supabase/queries";

export default async function AdminOverviewPage() {
  const [profile, projects, experiences, workshops, posts] = await Promise.all([
    getProfile(),
    getProjects(),
    getExperiences(),
    getWorkshops(),
    getPosts(),
  ]);

  const cards = [
    { href: "/admin/profile", label: "Profil", value: profile ? "Renseigné" : "À compléter" },
    { href: "/admin/projects", label: "Projets", value: `${projects.length} publié(s)` },
    { href: "/admin/experiences", label: "Expériences", value: `${experiences.length}` },
    { href: "/admin/workshops", label: "Workshops", value: `${workshops.length}` },
    { href: "/admin/posts", label: "Actus", value: `${posts.length} publiée(s)` },
  ];

  return (
    <div>
      <h1 className="mb-8 text-[1.8rem]">Vue d&apos;ensemble</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-[2px] border border-line bg-white p-6 hover:border-navy"
          >
            <p className="text-[0.78rem] uppercase tracking-[0.08em] text-text-muted">
              {card.label}
            </p>
            <p className="mt-2 text-[1.3rem] text-navy">{card.value}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

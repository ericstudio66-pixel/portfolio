import { Hero } from "@/components/Hero";
import { DiscoverList } from "@/components/DiscoverList";
import { ProjectCard } from "@/components/ProjectCard";
import { PostCard } from "@/components/PostCard";
import { SkillGauge } from "@/components/SkillGauge";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { getPosts, getProfile, getProjects } from "@/lib/supabase/queries";

const DEFAULT_SOFTWARE = [
  { name: "ArchiCAD", level: 85 },
  { name: "SketchUp", level: 80 },
  { name: "InDesign", level: 75 },
];

export default async function HomePage() {
  const [profile, projects, posts] = await Promise.all([getProfile(), getProjects(), getPosts()]);

  const name = profile?.name ?? "Eric Towanou";
  const tagline = profile?.tagline ?? "Architecture, Urbanisme, Design.";
  const bio =
    profile?.bio ??
    "Étudiant en architecture en 5e année à l'ENSAPLV, je développe une pratique à la croisée de l'analyse urbaine, du logement collectif et des workshops internationaux.";
  const featured = projects.slice(0, 3);
  const software = profile?.skills_software?.length ? profile.skills_software.slice(0, 3) : DEFAULT_SOFTWARE;

  return (
    <>
      <Hero tagline={tagline} name={name} bio={bio} cvUrl={profile?.cv_url ?? null} />

      {featured.length > 0 && (
        <section className="px-6 py-20 sm:px-10">
          <div className="mx-auto max-w-[1200px]">
            <Reveal className="mb-10 flex items-baseline justify-between">
              <h2 className="text-[1.9rem]">Projets récents</h2>
            </Reveal>
            <RevealGroup className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((project) => (
                <RevealItem key={project.id}>
                  <ProjectCard project={project} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <section className="bg-cream-2 px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-16 lg:grid-cols-2">
            <Reveal>
              <p className="mb-4 font-heading text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-yellow-dark">
                Compétences
              </p>
              <h2 className="mb-8 max-w-[420px] text-[1.9rem]">
                Des outils au service du projet
              </h2>
            </Reveal>
            <RevealGroup className="space-y-6">
              {software.map((s) => (
                <RevealItem key={s.name}>
                  <SkillGauge name={s.name} level={s.level} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="px-6 py-20 sm:px-10">
          <div className="mx-auto max-w-[1200px]">
            <Reveal className="mb-10">
              <h2 className="text-[1.9rem]">Actualités</h2>
            </Reveal>
            <RevealGroup className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <RevealItem key={post.id}>
                  <PostCard post={post} />
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      <section className="px-6 py-20 sm:px-10">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <h2 className="mb-8 text-[1.9rem]">Découvrir aussi</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <DiscoverList
              items={[
                { href: "/parcours", label: "Parcours" },
                { href: "/projets", label: "Projets" },
                { href: "/contact", label: "Contact" },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}

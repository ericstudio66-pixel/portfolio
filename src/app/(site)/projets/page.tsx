import { PageHeader } from "@/components/PageHeader";
import { ProjectCard } from "@/components/ProjectCard";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import { getProjects } from "@/lib/supabase/queries";

export const metadata = { title: "Projets — Eric Towanou" };

export default async function ProjetsPage() {
  const projects = await getProjects();

  return (
    <>
      <PageHeader
        eyebrow="Projets"
        title="Projets urbains & architecturaux"
        intro="Une sélection de travaux réalisés au cours de mon parcours en architecture."
      />

      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10">
        {projects.length > 0 ? (
          <RevealGroup className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <RevealItem key={project.id}>
                <ProjectCard project={project} />
              </RevealItem>
            ))}
          </RevealGroup>
        ) : (
          <p className="text-text-muted">
            Les projets seront bientôt disponibles ici — à ajouter depuis le dashboard.
          </p>
        )}
      </div>
    </>
  );
}

import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ButtonLink } from "@/components/Button";
import { DeleteProjectButton } from "./DeleteButton";

export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("order", { ascending: true });

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-[1.8rem]">Projets</h1>
        <ButtonLink href="/admin/projects/new" variant="solid">
          Nouveau projet
        </ButtonLink>
      </div>

      <div className="space-y-3">
        {(projects ?? []).map((project) => (
          <div
            key={project.id}
            className="flex items-center justify-between rounded-[2px] border border-line bg-white px-5 py-4"
          >
            <div>
              <p className="text-navy">
                {project.title}{" "}
                <span className="text-[0.78rem] uppercase tracking-[0.06em] text-text-muted">
                  {project.published ? "· publié" : "· brouillon"}
                </span>
              </p>
              <p className="text-[0.8rem] text-text-muted">
                {project.location} — {project.year_label}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href={`/admin/projects/${project.id}`}
                className="text-[0.8rem] text-navy hover:underline"
              >
                Modifier
              </Link>
              <DeleteProjectButton id={project.id} />
            </div>
          </div>
        ))}
        {(!projects || projects.length === 0) && (
          <p className="text-text-muted">Aucun projet pour l&apos;instant.</p>
        )}
      </div>
    </div>
  );
}

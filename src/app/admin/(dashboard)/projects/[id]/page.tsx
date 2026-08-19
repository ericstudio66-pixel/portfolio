import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProjectForm } from "../ProjectForm";
import { ImageManager } from "./ImageManager";

export default async function EditProjectPage(
  props: PageProps<"/admin/projects/[id]">,
) {
  const { id } = await props.params;
  const supabase = await createClient();

  const [{ data: project }, { data: images }] = await Promise.all([
    supabase.from("projects").select("*").eq("id", id).maybeSingle(),
    supabase
      .from("project_images")
      .select("*")
      .eq("project_id", id)
      .order("order", { ascending: true }),
  ]);

  if (!project) notFound();

  return (
    <div className="space-y-12">
      <div>
        <h1 className="mb-8 text-[1.8rem]">Modifier le projet</h1>
        <ProjectForm project={project} />
      </div>

      <div>
        <h2 className="mb-4 text-[1.2rem]">Images</h2>
        <ImageManager projectId={project.id} images={images ?? []} />
      </div>
    </div>
  );
}

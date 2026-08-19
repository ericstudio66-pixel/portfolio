import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ExperienceForm } from "../ExperienceForm";

export default async function EditExperiencePage(
  props: PageProps<"/admin/experiences/[id]">,
) {
  const { id } = await props.params;
  const supabase = await createClient();
  const { data: experience } = await supabase
    .from("experiences")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!experience) notFound();

  return (
    <div>
      <h1 className="mb-8 text-[1.8rem]">Modifier l&apos;expérience</h1>
      <ExperienceForm experience={experience} />
    </div>
  );
}

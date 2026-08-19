import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { WorkshopForm } from "../WorkshopForm";

export default async function EditWorkshopPage(
  props: PageProps<"/admin/workshops/[id]">,
) {
  const { id } = await props.params;
  const supabase = await createClient();
  const { data: workshop } = await supabase
    .from("workshops")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!workshop) notFound();

  return (
    <div>
      <h1 className="mb-8 text-[1.8rem]">Modifier le workshop</h1>
      <WorkshopForm workshop={workshop} />
    </div>
  );
}

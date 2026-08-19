import Link from "next/link";
import { getExperiences } from "@/lib/supabase/queries";
import { ExperienceForm } from "./ExperienceForm";
import { DeleteExperienceButton } from "./DeleteButton";

export default async function AdminExperiencesPage() {
  const experiences = await getExperiences();

  return (
    <div>
      <h1 className="mb-8 text-[1.8rem]">Expériences</h1>

      <div className="mb-10 space-y-3">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="flex items-center justify-between rounded-[2px] border border-line bg-white px-5 py-4"
          >
            <div>
              <p className="text-navy">
                {exp.title} — <span className="text-text-muted">{exp.organization}</span>
              </p>
              <p className="text-[0.8rem] text-text-muted">
                {exp.start_date} {exp.end_date ? `– ${exp.end_date}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link href={`/admin/experiences/${exp.id}`} className="text-[0.8rem] text-navy hover:underline">
                Modifier
              </Link>
              <DeleteExperienceButton id={exp.id} />
            </div>
          </div>
        ))}
        {experiences.length === 0 && (
          <p className="text-text-muted">Aucune expérience pour l&apos;instant.</p>
        )}
      </div>

      <h2 className="mb-4 text-[1.2rem]">Ajouter une expérience</h2>
      <ExperienceForm />
    </div>
  );
}

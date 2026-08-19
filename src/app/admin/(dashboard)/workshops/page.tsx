import Link from "next/link";
import { getWorkshops } from "@/lib/supabase/queries";
import { WorkshopForm } from "./WorkshopForm";
import { DeleteWorkshopButton } from "./DeleteButton";

export default async function AdminWorkshopsPage() {
  const workshops = await getWorkshops();

  return (
    <div>
      <h1 className="mb-8 text-[1.8rem]">Workshops</h1>

      <div className="mb-10 space-y-3">
        {workshops.map((w) => (
          <div
            key={w.id}
            className="flex items-center justify-between rounded-[2px] border border-line bg-white px-5 py-4"
          >
            <div>
              <p className="text-navy">
                {w.title} — <span className="text-text-muted">{w.location}</span>
              </p>
              <p className="text-[0.8rem] text-text-muted">
                {w.start_date} {w.end_date ? `– ${w.end_date}` : ""}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <Link href={`/admin/workshops/${w.id}`} className="text-[0.8rem] text-navy hover:underline">
                Modifier
              </Link>
              <DeleteWorkshopButton id={w.id} />
            </div>
          </div>
        ))}
        {workshops.length === 0 && (
          <p className="text-text-muted">Aucun workshop pour l&apos;instant.</p>
        )}
      </div>

      <h2 className="mb-4 text-[1.2rem]">Ajouter un workshop</h2>
      <WorkshopForm />
    </div>
  );
}

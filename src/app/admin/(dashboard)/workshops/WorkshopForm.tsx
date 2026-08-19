"use client";

import { useActionState } from "react";
import { upsertWorkshop } from "../actions";
import { Button } from "@/components/Button";
import type { Workshop } from "@/lib/supabase/types";

const inputClass =
  "w-full rounded-[2px] border border-line bg-white px-4 py-3 text-navy outline-none focus:border-navy";
const labelClass = "mb-1.5 block text-[0.78rem] uppercase tracking-[0.08em] text-text-muted";

export function WorkshopForm({ workshop }: { workshop?: Workshop }) {
  const [state, formAction, pending] = useActionState(upsertWorkshop, null);

  return (
    <form action={formAction} className="max-w-[560px] space-y-4 rounded-[2px] border border-line bg-white p-6">
      {workshop && <input type="hidden" name="id" value={workshop.id} />}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Titre</label>
          <input name="title" defaultValue={workshop?.title} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Lieu</label>
          <input name="location" defaultValue={workshop?.location} required className={inputClass} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Début</label>
          <input name="start_date" defaultValue={workshop?.start_date ?? ""} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Fin</label>
          <input name="end_date" defaultValue={workshop?.end_date ?? ""} className={inputClass} />
        </div>
      </div>
      <div>
        <label className={labelClass}>Description</label>
        <textarea
          name="description"
          defaultValue={workshop?.description}
          rows={4}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Ordre d&apos;affichage</label>
        <input name="order" type="number" defaultValue={workshop?.order ?? 0} className={inputClass} />
      </div>

      {state?.error && <p className="text-[0.85rem] text-red-600">{state.error}</p>}

      <Button type="submit" variant="solid" disabled={pending}>
        {pending ? "Enregistrement…" : "Enregistrer"}
      </Button>
    </form>
  );
}

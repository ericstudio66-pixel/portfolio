"use client";

import { useActionState } from "react";
import { upsertExperience } from "../actions";
import { Button } from "@/components/Button";
import type { Experience } from "@/lib/supabase/types";

const inputClass =
  "w-full rounded-[2px] border border-line bg-white px-4 py-3 text-navy outline-none focus:border-navy";
const labelClass = "mb-1.5 block text-[0.78rem] uppercase tracking-[0.08em] text-text-muted";

export function ExperienceForm({ experience }: { experience?: Experience }) {
  const [state, formAction, pending] = useActionState(upsertExperience, null);

  return (
    <form action={formAction} className="max-w-[560px] space-y-4 rounded-[2px] border border-line bg-white p-6">
      {experience && <input type="hidden" name="id" value={experience.id} />}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Titre</label>
          <input name="title" defaultValue={experience?.title} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Organisation</label>
          <input
            name="organization"
            defaultValue={experience?.organization}
            required
            className={inputClass}
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Type</label>
          <select name="kind" defaultValue={experience?.kind ?? "stage"} className={inputClass}>
            <option value="stage">Stage</option>
            <option value="professionnelle">Professionnelle</option>
          </select>
        </div>
        <div>
          <label className={labelClass}>Début</label>
          <input name="start_date" defaultValue={experience?.start_date ?? ""} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Fin</label>
          <input name="end_date" defaultValue={experience?.end_date ?? ""} className={inputClass} />
        </div>
      </div>
      <div>
        <label className={labelClass}>Missions (une par ligne)</label>
        <textarea
          name="bullets"
          defaultValue={experience?.bullets?.join("\n")}
          rows={4}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Ordre d&apos;affichage</label>
        <input
          name="order"
          type="number"
          defaultValue={experience?.order ?? 0}
          className={inputClass}
        />
      </div>

      {state?.error && <p className="text-[0.85rem] text-red-600">{state.error}</p>}

      <Button type="submit" variant="solid" disabled={pending}>
        {pending ? "Enregistrement…" : "Enregistrer"}
      </Button>
    </form>
  );
}

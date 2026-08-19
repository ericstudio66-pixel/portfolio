"use client";

import { useActionState } from "react";
import { upsertProject } from "../actions";
import { Button } from "@/components/Button";
import type { Project } from "@/lib/supabase/types";

const inputClass =
  "w-full rounded-[2px] border border-line bg-white px-4 py-3 text-navy outline-none focus:border-navy";
const labelClass = "mb-1.5 block text-[0.78rem] uppercase tracking-[0.08em] text-text-muted";

export function ProjectForm({ project }: { project?: Project }) {
  const [state, formAction, pending] = useActionState(upsertProject, null);

  return (
    <form action={formAction} className="max-w-[640px] space-y-4">
      {project && <input type="hidden" name="id" value={project.id} />}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Titre</label>
          <input name="title" defaultValue={project?.title} required className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Slug (URL)</label>
          <input
            name="slug"
            defaultValue={project?.slug}
            required
            pattern="[a-z0-9-]+"
            placeholder="montreuil"
            className={inputClass}
          />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className={labelClass}>Lieu</label>
          <input name="location" defaultValue={project?.location} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Année</label>
          <input name="year_label" defaultValue={project?.year_label} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Catégorie</label>
          <input
            name="category"
            defaultValue={project?.category}
            placeholder="Projet urbain"
            className={inputClass}
          />
        </div>
      </div>
      <div>
        <label className={labelClass}>Résumé (carte projet)</label>
        <textarea name="summary" defaultValue={project?.summary} rows={2} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Corps de texte (page détail, paragraphes séparés par une ligne vide)</label>
        <textarea name="body" defaultValue={project?.body} rows={8} className={inputClass} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Ordre d&apos;affichage</label>
          <input name="order" type="number" defaultValue={project?.order ?? 0} className={inputClass} />
        </div>
        <div className="flex items-center gap-2 pt-6">
          <input
            id="published"
            name="published"
            type="checkbox"
            defaultChecked={project?.published ?? false}
          />
          <label htmlFor="published" className="text-navy">
            Publié (visible sur le site)
          </label>
        </div>
      </div>

      {state?.error && <p className="text-[0.85rem] text-red-600">{state.error}</p>}

      <Button type="submit" variant="solid" disabled={pending}>
        {pending ? "Enregistrement…" : "Enregistrer"}
      </Button>
    </form>
  );
}

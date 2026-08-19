"use client";

import Image from "next/image";
import { useActionState } from "react";
import { addProjectImage, deleteProjectImage } from "../../actions";
import { Button } from "@/components/Button";
import type { ProjectImage } from "@/lib/supabase/types";

export function ImageManager({
  projectId,
  images,
}: {
  projectId: string;
  images: ProjectImage[];
}) {
  const [state, formAction, pending] = useActionState(addProjectImage, null);

  return (
    <div>
      {images.length > 0 && (
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {images.map((image) => (
            <div key={image.id} className="group relative overflow-hidden rounded-[2px] border border-line">
              <div className="relative aspect-[4/3] w-full">
                <Image src={image.url} alt={image.caption ?? ""} fill className="object-cover" />
              </div>
              <button
                onClick={() => deleteProjectImage(image.id, projectId)}
                className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-1 text-[0.7rem] text-red-600 opacity-0 transition-opacity group-hover:opacity-100"
              >
                Supprimer
              </button>
              {image.caption && (
                <p className="px-2 py-1.5 text-[0.75rem] text-text-muted">{image.caption}</p>
              )}
            </div>
          ))}
        </div>
      )}

      <form action={formAction} className="flex flex-wrap items-end gap-3 rounded-[2px] border border-line bg-white p-4">
        <input type="hidden" name="project_id" value={projectId} />
        <div>
          <label className="mb-1.5 block text-[0.72rem] uppercase tracking-[0.08em] text-text-muted">
            Image
          </label>
          <input name="file" type="file" accept="image/*" required />
        </div>
        <div>
          <label className="mb-1.5 block text-[0.72rem] uppercase tracking-[0.08em] text-text-muted">
            Légende (optionnel)
          </label>
          <input
            name="caption"
            className="rounded-[2px] border border-line px-3 py-2 text-navy outline-none focus:border-navy"
          />
        </div>
        <Button type="submit" disabled={pending}>
          {pending ? "Envoi…" : "Ajouter l'image"}
        </Button>
      </form>
      {state?.error && <p className="mt-2 text-[0.85rem] text-red-600">{state.error}</p>}
    </div>
  );
}

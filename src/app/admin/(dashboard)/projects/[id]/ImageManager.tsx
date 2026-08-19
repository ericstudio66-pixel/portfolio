"use client";

import Image from "next/image";
import { useActionState, useState } from "react";
import { addProjectImage, deleteProjectImage } from "../../actions";
import { Button } from "@/components/Button";
import type { ProjectImage } from "@/lib/supabase/types";

const MAX_FILE_SIZE = 4 * 1024 * 1024;

export function ImageManager({
  projectId,
  images,
}: {
  projectId: string;
  images: ProjectImage[];
}) {
  const [state, formAction, pending] = useActionState(addProjectImage, null);
  const [sizeError, setSizeError] = useState<string | null>(null);

  return (
    <div>
      {images.length > 0 && (
        <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {images.map((image) => (
            <div key={image.id} className="group relative overflow-hidden rounded-[2px] border border-line">
              <div className="relative aspect-[4/3] w-full">
                {image.file_type === "pdf" ? (
                  <a
                    href={image.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex h-full w-full flex-col items-center justify-center gap-2 bg-cream-2 text-text-muted"
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" />
                    </svg>
                    <span className="text-[0.72rem] uppercase tracking-[0.08em]">PDF</span>
                  </a>
                ) : (
                  <Image src={image.url} alt={image.caption ?? ""} fill className="object-cover" />
                )}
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

      <form
        action={formAction}
        onSubmit={(e) => {
          const input = e.currentTarget.elements.namedItem("file") as HTMLInputElement;
          const file = input?.files?.[0];
          if (file && file.size > MAX_FILE_SIZE) {
            e.preventDefault();
            setSizeError(
              `Ce fichier fait ${(file.size / 1024 / 1024).toFixed(1)} Mo — la limite est de 4 Mo. Compresse-le avant de réessayer.`,
            );
            return;
          }
          setSizeError(null);
        }}
        className="flex flex-wrap items-end gap-3 rounded-[2px] border border-line bg-white p-4"
      >
        <input type="hidden" name="project_id" value={projectId} />
        <div>
          <label className="mb-1.5 block text-[0.72rem] uppercase tracking-[0.08em] text-text-muted">
            Image ou PDF (4 Mo max)
          </label>
          <input name="file" type="file" accept="image/*,application/pdf" required />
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
          {pending ? "Envoi…" : "Ajouter"}
        </Button>
      </form>
      {sizeError && <p className="mt-2 text-[0.85rem] text-red-600">{sizeError}</p>}
      {state?.error && <p className="mt-2 text-[0.85rem] text-red-600">{state.error}</p>}
    </div>
  );
}

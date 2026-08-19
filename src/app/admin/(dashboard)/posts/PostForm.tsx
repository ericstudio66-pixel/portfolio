"use client";

import Image from "next/image";
import { useActionState } from "react";
import { upsertPost } from "../actions";
import { Button } from "@/components/Button";
import type { Post } from "@/lib/supabase/types";

const inputClass =
  "w-full rounded-[2px] border border-line bg-white px-4 py-3 text-navy outline-none focus:border-navy";
const labelClass = "mb-1.5 block text-[0.78rem] uppercase tracking-[0.08em] text-text-muted";

export function PostForm({ post }: { post?: Post }) {
  const [state, formAction, pending] = useActionState(upsertPost, null);

  return (
    <form action={formAction} className="max-w-[560px] space-y-4 rounded-[2px] border border-line bg-white p-6">
      {post && <input type="hidden" name="id" value={post.id} />}
      {post?.cover_url && <input type="hidden" name="existing_cover_url" value={post.cover_url} />}

      <div>
        <label className={labelClass}>Titre</label>
        <input name="title" defaultValue={post?.title} required className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Description courte</label>
        <textarea name="excerpt" defaultValue={post?.excerpt ?? ""} rows={2} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Lien (optionnel — vers un post Instagram/LinkedIn par ex.)</label>
        <input name="link_url" defaultValue={post?.link_url ?? ""} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>
          Image de couverture (4 Mo max{post?.cover_url ? " — laisse vide pour garder l'actuelle" : ""})
        </label>
        {post?.cover_url && (
          <div className="relative mb-2 h-24 w-24 overflow-hidden rounded-[2px] border border-line">
            <Image src={post.cover_url} alt="" fill className="object-cover" />
          </div>
        )}
        <input name="file" type="file" accept="image/*" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Ordre d&apos;affichage</label>
          <input name="order" type="number" defaultValue={post?.order ?? 0} className={inputClass} />
        </div>
        <div className="flex items-center gap-2 pt-6">
          <input id="published" name="published" type="checkbox" defaultChecked={post?.published ?? false} />
          <label htmlFor="published" className="text-navy">
            Publié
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

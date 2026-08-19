"use client";

import { useActionState } from "react";
import { updateProfile } from "../actions";
import { Button } from "@/components/Button";
import type { Profile } from "@/lib/supabase/types";

const inputClass =
  "w-full rounded-[2px] border border-line bg-white px-4 py-3 text-navy outline-none focus:border-navy";
const labelClass = "mb-1.5 block text-[0.78rem] uppercase tracking-[0.08em] text-text-muted";

export function ProfileForm({ profile }: { profile: Profile | null }) {
  const [state, formAction, pending] = useActionState(updateProfile, null);

  return (
    <form action={formAction} className="max-w-[640px] space-y-5">
      <div>
        <label className={labelClass}>Nom</label>
        <input name="name" defaultValue={profile?.name} required className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Tagline</label>
        <input
          name="tagline"
          defaultValue={profile?.tagline ?? "Architecture, Urbanisme, Design."}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Bio (page d&apos;accueil)</label>
        <textarea name="bio" defaultValue={profile?.bio} rows={4} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Formation (texte libre, page Parcours)</label>
        <textarea
          name="education"
          defaultValue={profile?.education ?? ""}
          rows={3}
          className={inputClass}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Email de contact</label>
          <input
            name="contact_email"
            type="email"
            defaultValue={profile?.contact_email}
            required
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Téléphone</label>
          <input name="phone" defaultValue={profile?.phone ?? ""} className={inputClass} />
        </div>
      </div>
      <div>
        <label className={labelClass}>Localisation</label>
        <input name="location" defaultValue={profile?.location ?? ""} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Lien vers le CV (PDF hébergé)</label>
        <input name="cv_url" defaultValue={profile?.cv_url ?? ""} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>
          Réseaux sociaux — un par ligne, format &quot;Nom, URL&quot;
        </label>
        <textarea
          name="social_links"
          defaultValue={profile?.social_links?.map((s) => `${s.platform}, ${s.url}`).join("\n")}
          rows={3}
          placeholder={"Instagram, https://instagram.com/...\nLinkedIn, https://linkedin.com/in/..."}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>
          Logiciels — un par ligne, format &quot;Nom, niveau%&quot; (contrôle la jauge affichée sur le site)
        </label>
        <textarea
          name="skills_software"
          defaultValue={profile?.skills_software
            ?.map((s) => `${s.name}, ${s.level}`)
            .join("\n")}
          rows={4}
          placeholder={"ArchiCAD, 85\nSketchUp, 80"}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>Compétences pro (une par ligne)</label>
        <textarea
          name="skills_soft"
          defaultValue={profile?.skills_soft?.join("\n")}
          rows={3}
          className={inputClass}
        />
      </div>
      <div>
        <label className={labelClass}>
          Langues — une par ligne, format &quot;Nom, niveau%&quot;
        </label>
        <textarea
          name="languages"
          defaultValue={profile?.languages
            ?.map((l) => `${l.name}, ${l.level}`)
            .join("\n")}
          rows={3}
          placeholder={"Français, 100\nAnglais, 75"}
          className={inputClass}
        />
      </div>

      {state?.error && <p className="text-[0.85rem] text-red-600">{state.error}</p>}
      {state?.success && <p className="text-[0.85rem] text-green-700">Profil mis à jour.</p>}

      <Button type="submit" variant="solid" disabled={pending}>
        {pending ? "Enregistrement…" : "Enregistrer"}
      </Button>
    </form>
  );
}

"use client";

import Image from "next/image";
import { useActionState } from "react";
import { uploadLogo } from "../actions";
import { Button } from "@/components/Button";

export function LogoUploader({ logoUrl }: { logoUrl: string | null }) {
  const [state, formAction, pending] = useActionState(uploadLogo, null);

  return (
    <div className="max-w-[640px] rounded-[2px] border border-line bg-white p-6">
      <p className="mb-1.5 text-[0.78rem] uppercase tracking-[0.08em] text-text-muted">Logo</p>
      <p className="mb-4 text-[0.85rem] text-text-muted">
        Remplace le monogramme &quot;ET&quot; par défaut dans le header du site.
      </p>
      <div className="mb-4 flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-[2px] border border-line bg-cream">
          {logoUrl ? (
            <Image src={logoUrl} alt="Logo actuel" width={40} height={40} className="object-contain" />
          ) : (
            <span className="text-[0.7rem] text-text-muted">ET</span>
          )}
        </div>
        <form action={formAction} className="flex items-end gap-3">
          <input name="file" type="file" accept="image/*" required />
          <Button type="submit" disabled={pending}>
            {pending ? "Envoi…" : "Changer le logo"}
          </Button>
        </form>
      </div>
      {state?.error && <p className="text-[0.85rem] text-red-600">{state.error}</p>}
      {state?.success && <p className="text-[0.85rem] text-green-700">Logo mis à jour.</p>}
    </div>
  );
}

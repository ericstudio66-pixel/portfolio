"use client";

import { useActionState } from "react";
import { signUpFirstAdmin } from "@/lib/supabase/auth-actions";
import { Button } from "@/components/Button";

export default function AdminSetupPage() {
  const [state, formAction, pending] = useActionState(signUpFirstAdmin, null);

  return (
    <div className="mx-auto flex min-h-screen max-w-[460px] flex-col justify-center px-6">
      <h1 className="mb-2 text-[1.8rem]">Créer le compte admin</h1>
      <p className="mb-8 text-text-muted">
        Cette page ne sert qu'une fois : elle crée le compte administrateur du site (Eric). Une
        fois le compte créé, supprime ou ignore cette page — la connexion se fait ensuite via{" "}
        <code className="rounded bg-cream-2 px-1.5 py-0.5">/admin/login</code>.
      </p>

      <form action={formAction} className="space-y-4">
        <div>
          <label className="mb-1.5 block text-[0.78rem] uppercase tracking-[0.08em] text-text-muted">
            Email
          </label>
          <input
            name="email"
            type="email"
            required
            className="w-full rounded-[2px] border border-line bg-white px-4 py-3 text-navy outline-none focus:border-navy"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[0.78rem] uppercase tracking-[0.08em] text-text-muted">
            Mot de passe
          </label>
          <input
            name="password"
            type="password"
            minLength={8}
            required
            className="w-full rounded-[2px] border border-line bg-white px-4 py-3 text-navy outline-none focus:border-navy"
          />
        </div>

        {state?.error && <p className="text-[0.85rem] text-red-600">{state.error}</p>}
        {state?.message && <p className="text-[0.85rem] text-navy-2">{state.message}</p>}

        <Button type="submit" variant="solid" disabled={pending} className="w-full justify-center">
          {pending ? "Création…" : "Créer le compte"}
        </Button>
      </form>
    </div>
  );
}

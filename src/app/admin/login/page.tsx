"use client";

import { useActionState } from "react";
import { signIn } from "@/lib/supabase/auth-actions";
import { Button } from "@/components/Button";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(signIn, null);

  return (
    <div className="mx-auto flex min-h-screen max-w-[420px] flex-col justify-center px-6">
      <h1 className="mb-2 text-[1.8rem]">Espace admin</h1>
      <p className="mb-8 text-text-muted">Connecte-toi pour gérer le contenu du site.</p>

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
            required
            className="w-full rounded-[2px] border border-line bg-white px-4 py-3 text-navy outline-none focus:border-navy"
          />
        </div>

        {state?.error && <p className="text-[0.85rem] text-red-600">{state.error}</p>}

        <Button type="submit" variant="solid" disabled={pending} className="w-full justify-center">
          {pending ? "Connexion…" : "Se connecter"}
        </Button>
      </form>
    </div>
  );
}

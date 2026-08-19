"use client";

import { useRouter } from "next/navigation";
import { deleteProject } from "../actions";

export function DeleteProjectButton({ id }: { id: string }) {
  const router = useRouter();

  return (
    <button
      onClick={async () => {
        if (confirm("Supprimer ce projet ?")) {
          await deleteProject(id);
          router.refresh();
        }
      }}
      className="text-[0.8rem] text-red-600 hover:underline"
    >
      Supprimer
    </button>
  );
}

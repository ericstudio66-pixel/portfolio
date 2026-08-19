"use client";

import { deleteExperience } from "../actions";

export function DeleteExperienceButton({ id }: { id: string }) {
  return (
    <button
      onClick={() => {
        if (confirm("Supprimer cette expérience ?")) deleteExperience(id);
      }}
      className="text-[0.8rem] text-red-600 hover:underline"
    >
      Supprimer
    </button>
  );
}

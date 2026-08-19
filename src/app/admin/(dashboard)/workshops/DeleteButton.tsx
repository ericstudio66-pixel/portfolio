"use client";

import { deleteWorkshop } from "../actions";

export function DeleteWorkshopButton({ id }: { id: string }) {
  return (
    <button
      onClick={() => {
        if (confirm("Supprimer ce workshop ?")) deleteWorkshop(id);
      }}
      className="text-[0.8rem] text-red-600 hover:underline"
    >
      Supprimer
    </button>
  );
}

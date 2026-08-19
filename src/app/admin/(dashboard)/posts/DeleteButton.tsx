"use client";

import { deletePost } from "../actions";

export function DeletePostButton({ id }: { id: string }) {
  return (
    <button
      onClick={() => {
        if (confirm("Supprimer cette actu ?")) deletePost(id);
      }}
      className="text-[0.8rem] text-red-600 hover:underline"
    >
      Supprimer
    </button>
  );
}

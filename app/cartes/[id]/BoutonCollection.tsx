"use client";

import { useCollection } from "@/lib/useCollection";
import type { CarteResume } from "@/lib/types";

interface Props {
  carte: CarteResume;
}

export default function BoutonCollection({ carte }: Props) {
  const { possede, ajouter, retirer } = useCollection();
  const dejaPossedee = possede(carte.id);

  return (
    <button
      onClick={() => (dejaPossedee ? retirer(carte.id) : ajouter(carte))}
      className={`mt-6 rounded px-4 py-2 text-white ${dejaPossedee ? "bg-red-600" : "bg-green-600"}`}
    >
      {dejaPossedee ? "Retirer de ma collection" : "Ajouter à ma collection"}
    </button>
  );
}
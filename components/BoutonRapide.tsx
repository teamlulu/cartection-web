"use client";

import { useCollection } from "@/lib/useCollection";
import type { CarteResume } from "@/lib/types";

interface Props {
  carte: CarteResume;
}

export default function BoutonRapide({ carte }: Props) {
  const { possede, ajouter, retirer } = useCollection();
  const dejaPossedee = possede(carte.id);

  return (
    <button
      onClick={() => (dejaPossedee ? retirer(carte.id) : ajouter(carte))}
      title={dejaPossedee ? "Retirer de ma collection" : "Ajouter à ma collection"}
      className={`absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full text-lg font-bold text-white shadow ${
        dejaPossedee ? "bg-green-600" : "bg-gray-800/70"
      }`}
    >
      {dejaPossedee ? "✓" : "+"}
    </button>
  );
}
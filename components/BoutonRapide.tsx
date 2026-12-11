"use client";

import { useTransition } from "react";
import { ajouterCarte, retirerCarte } from "@/lib/actionsCollection";
import type { CarteResume } from "@/lib/types";

interface Props {
  carte: CarteResume;
  possedee: boolean;
}

export default function BoutonRapide({ carte, possedee }: Props) {
  const [enCours, demarrer] = useTransition();

  function basculer() {
    demarrer(async () => {
      if (possedee) await retirerCarte(carte.id);
      else await ajouterCarte(carte);
    });
  }

  return (
    <button
      onClick={basculer}
      disabled={enCours}
      title={possedee ? "Retirer de ma collection" : "Ajouter à ma collection"}
      className={`absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full text-lg font-bold text-white shadow ${
        possedee ? "bg-green-600" : "bg-gray-800/70"
      } ${enCours ? "opacity-50" : ""}`}
    >
      {possedee ? "✓" : "+"}
    </button>
  );
}
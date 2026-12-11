"use client";

import { useTransition } from "react";
import { ajouterCarte, retirerCarte } from "@/lib/actionsCollection";
import type { CarteResume } from "@/lib/types";

interface Props {
  carte: CarteResume;
  possedee: boolean;
}

export default function BoutonCollection({ carte, possedee }: Props) {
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
      className={`mt-6 rounded px-4 py-2 text-white ${possedee ? "bg-red-600" : "bg-green-600"} ${
        enCours ? "opacity-50" : ""
      }`}
    >
      {enCours ? "Un instant…" : possedee ? "Retirer de ma collection" : "Ajouter à ma collection"}
    </button>
  );
}
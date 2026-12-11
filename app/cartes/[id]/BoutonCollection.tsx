"use client";

import { useTransition } from "react";
import { ajouterCarte, changerQuantite, retirerCarte } from "@/lib/actionsCollection";
import type { CarteResume } from "@/lib/types";

interface Props {
  carte: CarteResume;
  quantite: number;
}

export default function BoutonCollection({ carte, quantite }: Props) {
  const [enCours, demarrer] = useTransition();

  if (quantite === 0) {
    return (
      <button
        onClick={() => demarrer(() => ajouterCarte(carte))}
        disabled={enCours}
        className={`mt-6 rounded bg-green-600 px-4 py-2 text-white ${enCours ? "opacity-50" : ""}`}
      >
        {enCours ? "Un instant…" : "Ajouter à ma collection"}
      </button>
    );
  }

  return (
    <div className={`mt-6 ${enCours ? "opacity-50" : ""}`}>
      <div className="flex items-center gap-3">
        <button
          onClick={() => demarrer(() => changerQuantite(carte.id, quantite - 1))}
          disabled={enCours || quantite === 1}
          className="h-9 w-9 rounded border text-lg disabled:opacity-30"
        >
          −
        </button>
        <span>
          {quantite} exemplaire{quantite > 1 && "s"}
        </span>
        <button
          onClick={() => demarrer(() => changerQuantite(carte.id, quantite + 1))}
          disabled={enCours}
          className="h-9 w-9 rounded border text-lg"
        >
          +
        </button>
      </div>

      <button
        onClick={() => demarrer(() => retirerCarte(carte.id))}
        disabled={enCours}
        className="mt-3 text-sm text-red-600 hover:underline"
      >
        Retirer de ma collection
      </button>
    </div>
  );
}
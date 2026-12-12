"use client";

import { useTransition } from "react";
import { ajouterCarte, retirerCarte } from "@/lib/actionsCollection";
import { useEnLigne } from "@/lib/useEnLigne";
import type { CarteResume } from "@/lib/types";

interface Props {
  carte: CarteResume;
  possedee: boolean;
}

export default function BoutonRapide({ carte, possedee }: Props) {
  const [enCours, demarrer] = useTransition();
  const enLigne = useEnLigne();
  const libelle = possedee
    ? `Retirer ${carte.name} de ma collection`
    : `Ajouter ${carte.name} à ma collection`;

  function basculer() {
    demarrer(async () => {
      if (possedee) await retirerCarte(carte.id);
      else await ajouterCarte(carte);
    });
  }

  return (
    <button
      onClick={basculer}
      disabled={enCours || !enLigne}
      aria-label={libelle}
      title={libelle}
      className={`absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full text-lg font-bold shadow transition disabled:opacity-50 ${
        possedee ? "bg-succes text-succes-texte" : "bg-texte/75 text-fond"
      }`}
    >
      <span aria-hidden="true">{possedee ? "✓" : "+"}</span>
    </button>
  );
}

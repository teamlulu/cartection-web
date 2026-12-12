"use client";

import { useTransition } from "react";
import { ajouterCarte, retirerCarte } from "@/lib/actionsCollection";
import {
  memoriserModification,
  useModificationsEnAttente,
  usePeutMemoriser,
} from "@/lib/fileAttente";
import { useEnLigne } from "@/lib/useEnLigne";
import type { CarteResume } from "@/lib/types";

interface Props {
  carte: CarteResume;
  possedee: boolean;
}

export default function BoutonRapide({ carte, possedee }: Props) {
  const [enCours, demarrer] = useTransition();
  const enLigne = useEnLigne();
  const peutMemoriser = usePeutMemoriser();
  const modification = useModificationsEnAttente()[carte.id];

  // Une modification en attente prime sur ce que la page affichait.
  const possedeeActuelle = modification ? modification.quantite > 0 : possedee;
  const libelle = possedeeActuelle
    ? `Retirer ${carte.name} de ma collection`
    : `Ajouter ${carte.name} à ma collection`;

  function basculer() {
    // Hors connexion, ou modification déjà en attente : on passe par la file pour garder l'ordre.
    if (!enLigne || modification) {
      memoriserModification(carte, possedeeActuelle ? 0 : 1);
      return;
    }
    demarrer(async () => {
      if (possedee) await retirerCarte(carte.id);
      else await ajouterCarte(carte);
    });
  }

  return (
    <button
      onClick={basculer}
      disabled={enCours || (!enLigne && !peutMemoriser)}
      aria-label={libelle}
      title={libelle}
      className={`absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full text-lg font-bold shadow transition disabled:opacity-50 ${
        possedeeActuelle ? "bg-succes text-succes-texte" : "bg-texte/75 text-fond"
      }`}
    >
      <span aria-hidden="true">{possedeeActuelle ? "✓" : "+"}</span>
    </button>
  );
}

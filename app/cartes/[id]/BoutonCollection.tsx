"use client";

import { useTransition } from "react";
import { ajouterCarte, changerQuantite, retirerCarte } from "@/lib/actionsCollection";
import type { CarteResume } from "@/lib/types";
import Bouton from "@/components/ui/Bouton";
import { useEnLigne } from "@/lib/useEnLigne";

interface Props {
  carte: CarteResume;
  quantite: number;
}

export default function BoutonCollection({ carte, quantite }: Props) {
  const [enCours, demarrer] = useTransition();
  const enLigne = useEnLigne();
  const occupe = enCours || !enLigne;

  if (quantite === 0) {
    return (
      <Bouton
        variante="succes"
        className="mt-6"
        onClick={() => demarrer(() => ajouterCarte(carte))}
        disabled={occupe}
      >
        {enCours ? "Un instant…" : "Ajouter à ma collection"}
      </Bouton>
    );
  }

  function retirer() {
    const message =
      quantite > 1
        ? `Retirer les ${quantite} exemplaires de ${carte.name} de votre collection ?`
        : `Retirer ${carte.name} de votre collection ?`;
    if (!window.confirm(message)) return;
    demarrer(() => retirerCarte(carte.id));
  }

  return (
    <div className="mt-6" aria-busy={enCours}>
      <div className="flex items-center gap-3">
        <Bouton
          variante="secondaire"
          className="w-11 px-0 text-lg"
          aria-label="Retirer un exemplaire"
          onClick={() => demarrer(() => changerQuantite(carte.id, quantite - 1))}
          disabled={occupe || quantite === 1}
        >
          <span aria-hidden="true">−</span>
        </Bouton>
        <span aria-live="polite">
          {quantite} exemplaire{quantite > 1 && "s"}
        </span>
        <Bouton
          variante="secondaire"
          className="w-11 px-0 text-lg"
          aria-label="Ajouter un exemplaire"
          onClick={() => demarrer(() => changerQuantite(carte.id, quantite + 1))}
          disabled={occupe}
        >
          <span aria-hidden="true">+</span>
        </Bouton>
      </div>

      <Bouton variante="dangerDiscret" className="mt-2 text-sm" onClick={retirer} disabled={occupe}>
        Retirer de ma collection
      </Bouton>
    </div>
  );
}

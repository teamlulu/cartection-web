"use client";

import { useTransition } from "react";
import { ajouterCarte, changerQuantite, retirerCarte } from "@/lib/actionsCollection";
import type { CarteResume } from "@/lib/types";
import Bouton from "@/components/ui/Bouton";
import {
  memoriserModification,
  useModificationsEnAttente,
  usePeutMemoriser,
} from "@/lib/fileAttente";
import { useEnLigne } from "@/lib/useEnLigne";

const QUANTITE_MAX = 999;

interface Props {
  carte: CarteResume;
  quantite: number;
}

export default function BoutonCollection({ carte, quantite }: Props) {
  const [enCours, demarrer] = useTransition();
  const enLigne = useEnLigne();
  const peutMemoriser = usePeutMemoriser();
  const modification = useModificationsEnAttente()[carte.id];

  // Une modification en attente prime sur ce que la page affichait.
  const quantiteActuelle = modification ? modification.quantite : quantite;
  const occupe = enCours || (!enLigne && !peutMemoriser);

  function definir(nouvelle: number) {
    // Hors connexion, ou modification déjà en attente : on passe par la file pour garder l'ordre.
    if (!enLigne || modification) {
      memoriserModification(carte, nouvelle);
      return;
    }
    demarrer(() => {
      if (nouvelle <= 0) return retirerCarte(carte.id);
      if (quantiteActuelle === 0) return ajouterCarte(carte);
      return changerQuantite(carte.id, nouvelle);
    });
  }

  const attente = modification && (
    <p className="mt-2 text-sm text-texte-doux">En attente de synchronisation…</p>
  );

  if (quantiteActuelle === 0) {
    return (
      <div className="mt-6">
        <Bouton variante="succes" onClick={() => definir(1)} disabled={occupe}>
          {enCours ? "Un instant…" : "Ajouter à ma collection"}
        </Bouton>
        {attente}
      </div>
    );
  }

  function retirer() {
    const message =
      quantiteActuelle > 1
        ? `Retirer les ${quantiteActuelle} exemplaires de ${carte.name} de votre collection ?`
        : `Retirer ${carte.name} de votre collection ?`;
    if (!window.confirm(message)) return;
    definir(0);
  }

  return (
    <div className="mt-6" aria-busy={enCours}>
      <div className="flex items-center gap-3">
        <Bouton
          variante="secondaire"
          className="w-11 px-0 text-lg"
          aria-label="Retirer un exemplaire"
          onClick={() => definir(quantiteActuelle - 1)}
          disabled={occupe || quantiteActuelle === 1}
        >
          <span aria-hidden="true">−</span>
        </Bouton>
        <span aria-live="polite">
          {quantiteActuelle} exemplaire{quantiteActuelle > 1 && "s"}
        </span>
        <Bouton
          variante="secondaire"
          className="w-11 px-0 text-lg"
          aria-label="Ajouter un exemplaire"
          onClick={() => definir(quantiteActuelle + 1)}
          disabled={occupe || quantiteActuelle >= QUANTITE_MAX}
        >
          <span aria-hidden="true">+</span>
        </Bouton>
      </div>

      <Bouton variante="dangerDiscret" className="mt-2 text-sm" onClick={retirer} disabled={occupe}>
        Retirer de ma collection
      </Bouton>
      {attente}
    </div>
  );
}

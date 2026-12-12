"use client";

import { useState, useTransition } from "react";
import Alerte from "@/components/ui/Alerte";
import Bouton from "@/components/ui/Bouton";
import { classesChamp } from "@/components/ui/Champ";
import { viderFile } from "@/lib/fileAttente";
import { useEnLigne } from "@/lib/useEnLigne";
import { supprimerCompte } from "./actions";

export default function ZoneDanger() {
  const [texte, setTexte] = useState("");
  const [erreur, setErreur] = useState<string | null>(null);
  const [enCours, demarrer] = useTransition();
  const enLigne = useEnLigne();

  function supprimer() {
    setErreur(null);
    demarrer(async () => {
      viderFile();
      if ("caches" in window) await caches.delete("cartection-pages-v1");
      const resultat = await supprimerCompte(texte);
      if (resultat?.erreur) setErreur(resultat.erreur);
    });
  }

  return (
    <section className="mt-10 rounded-lg border border-danger p-4">
      <h2 className="mb-2 text-lg font-semibold text-danger">Supprimer mon compte</h2>
      <p className="mb-3 text-sm">
        Cette action est <strong>définitive</strong> : votre compte et toute votre collection sont effacés
        immédiatement. Pensez à télécharger vos données avant.
      </p>

      {erreur && <Alerte type="erreur">{erreur}</Alerte>}

      <label className="mb-3 flex flex-col gap-1 text-sm font-medium">
        Pour confirmer, tapez SUPPRIMER
        <input
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
          autoComplete="off"
          className={`${classesChamp} font-normal`}
        />
      </label>

      <Bouton
        variante="danger"
        onClick={supprimer}
        disabled={enCours || !enLigne || texte.trim() !== "SUPPRIMER"}
      >
        {enCours ? "Suppression…" : "Supprimer définitivement mon compte"}
      </Bouton>
    </section>
  );
}

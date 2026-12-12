"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import {
  ecrireFile,
  lireFile,
  memoriserUid,
  useModificationsEnAttente,
  viderFile,
} from "@/lib/fileAttente";
import { synchroniser } from "@/lib/synchro";
import { useEnLigne } from "@/lib/useEnLigne";

// Envoie les modifications faites hors connexion dès que le réseau revient.
export default function SynchroCollection() {
  const enLigne = useEnLigne();
  const pathname = usePathname();
  const enAttente = useModificationsEnAttente();
  const nombre = Object.keys(enAttente).length;
  const [erreur, setErreur] = useState(false);

  useEffect(() => {
    if (!enLigne) return;
    let annule = false;

    (async () => {
      // Lit la session enregistrée dans le navigateur pour savoir qui est connecté.
      const { data } = await createClient().auth.getSession();
      const uid = data.session?.user.id ?? null;
      memoriserUid(uid);

      const fichier = lireFile();
      if (!fichier || !uid) return;

      // La file appartient à quelqu'un d'autre : on ne l'envoie surtout pas sur ce compte.
      if (fichier.uid !== uid) {
        ecrireFile(null);
        return;
      }

      if (!annule) setErreur(false);
      const resultat = await synchroniser();
      if (!annule) setErreur(resultat === "erreur");
    })();

    return () => {
      annule = true;
    };
  }, [enLigne, pathname, enAttente]);

  if (!enLigne || nombre === 0) return null;

  return (
    <div role="status" className="bg-accent px-4 py-2 text-center text-sm text-accent-texte">
      {erreur ? (
        <>
          La synchronisation a échoué, nouvel essai au prochain changement.{" "}
          <button type="button" onClick={viderFile} className="min-h-11 underline">
            Abandonner mes {nombre} modification{nombre > 1 && "s"}
          </button>
        </>
      ) : (
        `Synchronisation de ${nombre} modification${nombre > 1 ? "s" : ""} en cours…`
      )}
    </div>
  );
}

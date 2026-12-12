"use client";

import { useEffect, useState } from "react";
import { useModificationsEnAttente } from "@/lib/fileAttente";
import { useEnLigne } from "@/lib/useEnLigne";

export default function BandeauHorsLigne() {
  const enLigne = useEnLigne();
  const nombre = Object.keys(useModificationsEnAttente()).length;
  const [date, setDate] = useState<string | null>(null);

  useEffect(() => {
    if (enLigne || !("caches" in window)) return;
    let annule = false;
    caches.match(window.location.href).then((reponse) => {
      const horodatage = reponse?.headers.get("sw-cached-at");
      if (!annule && horodatage) {
        setDate(new Date(horodatage).toLocaleString("fr-FR", { dateStyle: "short", timeStyle: "short" }));
      }
    });
    return () => {
      annule = true;
    };
  }, [enLigne]);

  if (enLigne) return null;

  return (
    <div role="status" className="bg-texte px-4 py-2 text-center text-sm text-fond">
      Mode hors connexion
      {date ? ` · données enregistrées le ${date}` : ""} · vos ajouts et retraits seront envoyés au retour de la
      connexion{nombre > 0 ? ` (${nombre} en attente)` : ""}.
    </div>
  );
}

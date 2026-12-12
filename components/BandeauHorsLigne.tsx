"use client";

import { useEffect, useState } from "react";
import { useEnLigne } from "@/lib/useEnLigne";

export default function BandeauHorsLigne() {
  const enLigne = useEnLigne();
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
      {date ? ` · données enregistrées le ${date}` : ""} · l&apos;ajout et le retrait de cartes sont désactivés.
    </div>
  );
}

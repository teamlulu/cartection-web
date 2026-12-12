"use client";

import { deconnexion } from "../connexion/actions";
import Bouton from "@/components/ui/Bouton";

export default function BoutonDeconnexion() {
  return (
    <form
      action={deconnexion}
      onSubmit={() => {
        // Efface les pages mémorisées : votre collection ne reste pas sur l'appareil.
        if ("caches" in window) void caches.delete("cartection-pages-v1");
      }}
    >
      <Bouton variante="secondaire">Se déconnecter</Bouton>
    </form>
  );
}

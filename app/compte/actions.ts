"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function supprimerCompte(confirmation: string): Promise<{ erreur: string } | void> {
  if (confirmation.trim() !== "SUPPRIMER") {
    return { erreur: "Tapez exactement SUPPRIMER pour confirmer." };
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) redirect("/connexion");

  // Fonction SQL sécurisée : elle ne peut supprimer que le compte de la personne connectée.
  const { error } = await supabase.rpc("supprimer_mon_compte");
  if (error) {
    console.log("Erreur suppression compte :", error);
    return { erreur: "La suppression a échoué. Réessayez, ou contactez-nous." };
  }

  await supabase.auth.signOut();
  redirect("/compte-supprime");
}

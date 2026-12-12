"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const CHEMIN = "/compte/nouveau-mot-de-passe";

function erreur(message: string): never {
  redirect(`${CHEMIN}?erreur=${encodeURIComponent(message)}`);
}

export async function changerMotDePasse(formData: FormData) {
  const motDePasse = String(formData.get("password"));
  const confirmation = String(formData.get("confirmation"));

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) redirect("/connexion");

  if (motDePasse.length < 6) erreur("Le mot de passe doit contenir au moins 6 caractères.");
  if (motDePasse !== confirmation) erreur("Les deux mots de passe ne sont pas identiques.");

  const { error } = await supabase.auth.updateUser({ password: motDePasse });
  if (error) {
    console.log("Erreur changement de mot de passe :", error);
    erreur("Le changement a échoué. Réessayez, ou refaites une demande de réinitialisation.");
  }

  redirect(`${CHEMIN}?ok=1`);
}

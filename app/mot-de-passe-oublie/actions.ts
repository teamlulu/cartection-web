"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function demanderReinitialisation(formData: FormData) {
  const email = String(formData.get("email")).trim();
  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email);

  if (error) {
    console.log("Erreur réinitialisation :", error);
    redirect(
      `/mot-de-passe-oublie?erreur=${encodeURIComponent("L'envoi a échoué. Réessayez dans quelques minutes.")}`,
    );
  }

  // Même réponse que l'adresse existe ou non : on ne révèle pas qui a un compte.
  redirect("/mot-de-passe-oublie?envoye=1");
}

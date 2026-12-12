"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

function lireFormulaire(formData: FormData) {
  return {
    email: String(formData.get("email")),
    password: String(formData.get("password")),
  };
}

export async function connexion(formData: FormData) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(lireFormulaire(formData));

  if (error) redirect("/connexion?erreur=Email ou mot de passe incorrect");
  redirect("/compte");
}

export async function inscription(formData: FormData) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp(lireFormulaire(formData));

  if (error) redirect(`/connexion?erreur=${encodeURIComponent(error.message)}`);

  // Pas de session = la confirmation par e-mail est activée : il faut cliquer sur le lien reçu.
  if (!data.session) redirect("/inscription-envoyee");
  redirect("/compte");
}

export async function deconnexion() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
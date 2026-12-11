"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { CarteResume } from "./types";

async function clientConnecte() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data) redirect("/connexion");
  return supabase;
}

export async function ajouterCarte(carte: CarteResume) {
  const supabase = await clientConnecte();
  const { error } = await supabase.from("collection").insert({
    carte_id: carte.id,
    local_id: carte.localId,
    nom: carte.name,
    image: carte.image ?? null,
  });
  if (error) {
    console.log("Erreur Supabase :", error);
    throw new Error("Impossible d'ajouter la carte");
  }
  revalidatePath("/", "layout");
}

export async function retirerCarte(id: string) {
  const supabase = await clientConnecte();
  const { error } = await supabase.from("collection").delete().eq("carte_id", id);
  if (error) {
    console.log("Erreur Supabase :", error);
    throw new Error("Impossible de retirer la carte");
  }
  revalidatePath("/", "layout");
}

export async function changerQuantite(id: string, quantite: number) {
  if (!Number.isInteger(quantite)) throw new Error("Quantité invalide");
  if (quantite <= 0) return retirerCarte(id);

  const supabase = await clientConnecte();
  const { error } = await supabase.from("collection").update({ quantite }).eq("carte_id", id);
  if (error) {
    console.log("Erreur Supabase :", error);
    throw new Error("Impossible de modifier la quantité");
  }
  revalidatePath("/", "layout");
}
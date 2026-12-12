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

// Utilisée par la synchronisation hors ligne : fixe la quantité voulue, que la carte
// soit déjà dans la collection ou non (rejouer deux fois donne le même résultat).
export async function definirQuantite(carte: CarteResume, quantite: number) {
  if (!Number.isInteger(quantite) || quantite < 0 || quantite > 999) throw new Error("Quantité invalide");
  if (typeof carte?.id !== "string" || typeof carte.localId !== "string" || typeof carte.name !== "string") {
    throw new Error("Carte invalide");
  }
  if (quantite === 0) return retirerCarte(carte.id);

  const supabase = await clientConnecte();
  const { error } = await supabase.from("collection").insert({
    carte_id: carte.id,
    local_id: carte.localId,
    nom: carte.name,
    image: carte.image ?? null,
    quantite,
  });

  if (error?.code === "23505") {
    // La carte est déjà dans la collection : on ne change que la quantité.
    const { error: erreurMaj } = await supabase.from("collection").update({ quantite }).eq("carte_id", carte.id);
    if (erreurMaj) {
      console.log("Erreur Supabase :", erreurMaj);
      throw new Error("Impossible de modifier la quantité");
    }
  } else if (error) {
    console.log("Erreur Supabase :", error);
    throw new Error("Impossible d'enregistrer la carte");
  }
  revalidatePath("/", "layout");
}

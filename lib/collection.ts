import { createClient } from "@/lib/supabase/server";
import type { CartePossedee } from "./types";

export async function getCollection(): Promise<CartePossedee[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("collection")
    .select("carte_id, local_id, nom, image, quantite")
    .order("ajoute_le", { ascending: false });

  return (data ?? []).map((ligne) => ({
    id: ligne.carte_id,
    localId: ligne.local_id,
    name: ligne.nom,
    image: ligne.image ?? undefined,
    quantite: ligne.quantite,
  }));
}

export async function getQuantites(): Promise<Record<string, number>> {
  const cartes = await getCollection();
  const quantites: Record<string, number> = {};

  for (const carte of cartes) {
    quantites[carte.id] = carte.quantite;
  }

  return quantites;
}

export async function getNbParExtension(): Promise<Record<string, number>> {
  const cartes = await getCollection();
  const compteur: Record<string, number> = {};

  for (const carte of cartes) {
    const extensionId = carte.id.slice(0, -(carte.localId.length + 1));
    compteur[extensionId] = (compteur[extensionId] ?? 0) + 1;
  }

  return compteur;
}
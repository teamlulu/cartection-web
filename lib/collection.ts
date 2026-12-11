import { createClient } from "@/lib/supabase/server";
import type { CarteResume } from "./types";

export async function getCollection(): Promise<CarteResume[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("collection")
    .select("carte_id, local_id, nom, image")
    .order("ajoute_le", { ascending: false });

  return (data ?? []).map((ligne) => ({
    id: ligne.carte_id,
    localId: ligne.local_id,
    name: ligne.nom,
    image: ligne.image ?? undefined,
  }));
}

export async function getIdsPossedes(): Promise<string[]> {
  const cartes = await getCollection();
  return cartes.map((carte) => carte.id);
}
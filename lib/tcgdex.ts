import type { Extension, ExtensionDetail } from "./types";

const API = "https://api.tcgdex.net/v2/fr";

export async function getExtensions(): Promise<Extension[]> {
  "use cache";

  const reponse = await fetch(`${API}/sets`);

  if (!reponse.ok) {
    throw new Error("Impossible de charger les extensions");
  }

  return reponse.json();
}
export async function getExtension(id: string): Promise<ExtensionDetail | null> {
  "use cache";

  const reponse = await fetch(`${API}/sets/${id}`);

  if (reponse.status === 404) {
    return null;
  }

  if (!reponse.ok) {
    throw new Error(`Impossible de charger l'extension ${id}`);
  }

  return reponse.json();
}
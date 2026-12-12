import type { Extension, ExtensionDetail, CarteResume, CarteDetail } from "./types";

const API = "https://api.tcgdex.net/v2/fr";
const API_EN = "https://api.tcgdex.net/v2/en";

export async function getExtensions(): Promise<Extension[]> {
  "use cache";
  const [reponse, reponseEn] = await Promise.all([fetch(`${API}/sets`), fetch(`${API_EN}/sets`)]);
  if (!reponse.ok) throw new Error("Impossible de charger les extensions");
  const extensions: Extension[] = await reponse.json();

  // Les logos sont stockés par langue : si le logo français manque, on prend l'anglais.
  const logosEn = new Map<string, string>();
  if (reponseEn.ok) {
    const extensionsEn: Extension[] = await reponseEn.json();
    for (const e of extensionsEn) if (e.logo) logosEn.set(e.id, e.logo);
  }

  return extensions.map((e) => ({ ...e, logo: e.logo || logosEn.get(e.id) }));
}

export async function getExtension(id: string): Promise<ExtensionDetail | null> {
  "use cache";
  const reponse = await fetch(`${API}/sets/${id}`);
  if (reponse.status === 404) return null;
  if (!reponse.ok) throw new Error(`Impossible de charger l'extension ${id}`);
  return reponse.json();
}

export async function rechercherCartes(nom: string): Promise<CarteResume[]> {
  "use cache";
  const reponse = await fetch(`${API}/cards?name=${encodeURIComponent(nom)}`);
  if (!reponse.ok) throw new Error("Impossible de rechercher les cartes");
  return reponse.json();
}

export async function getCarte(id: string): Promise<CarteDetail | null> {
  "use cache";
  const reponse = await fetch(`${API}/cards/${id}`);
  if (reponse.status === 404) return null;
  if (!reponse.ok) throw new Error(`Impossible de charger la carte ${id}`);
  return reponse.json();
}
import { useMemo, useSyncExternalStore } from "react";
import type { CarteResume } from "./types";

// File d'attente des modifications faites hors connexion, gardée dans le navigateur.
// Elle retient l'état voulu de chaque carte (quantité 0 = retirer), pas la liste des clics :
// plusieurs clics sur la même carte se réduisent à une seule modification.

const CLE_FILE = "cartection-file-attente";
const CLE_UID = "cartection-uid";

export interface Modification {
  carte: CarteResume;
  quantite: number;
}

interface Fichier {
  uid: string; // la file appartient à une seule personne
  modifications: Record<string, Modification>;
}

const VIDE: Record<string, Modification> = {};
const ecouteurs = new Set<() => void>();

function notifier() {
  ecouteurs.forEach((rappel) => rappel());
}

function abonner(rappel: () => void) {
  ecouteurs.add(rappel);
  window.addEventListener("storage", rappel);
  return () => {
    ecouteurs.delete(rappel);
    window.removeEventListener("storage", rappel);
  };
}

function lire(cle: string): string {
  try {
    return localStorage.getItem(cle) ?? "";
  } catch {
    return ""; // stockage indisponible (navigation privée, par exemple)
  }
}

function ecrire(cle: string, valeur: string | null) {
  try {
    if (valeur === null) localStorage.removeItem(cle);
    else localStorage.setItem(cle, valeur);
  } catch {
    // stockage indisponible : la modification ne sera simplement pas gardée
  }
  notifier();
}

function analyser(brut: string): Fichier | null {
  if (!brut) return null;
  try {
    const fichier = JSON.parse(brut);
    if (typeof fichier?.uid !== "string") return null;
    if (typeof fichier.modifications !== "object" || fichier.modifications === null) return null;
    return fichier as Fichier;
  } catch {
    return null;
  }
}

export function lireFile(): Fichier | null {
  return analyser(lire(CLE_FILE));
}

export function ecrireFile(fichier: Fichier | null) {
  const vide = !fichier || Object.keys(fichier.modifications).length === 0;
  ecrire(CLE_FILE, vide ? null : JSON.stringify(fichier));
}

export function lireUid(): string | null {
  return lire(CLE_UID) || null;
}

// Retient qui est connecté. Appelé quand on a du réseau, pour pouvoir
// mémoriser des modifications ensuite si la connexion disparaît.
export function memoriserUid(uid: string | null) {
  if (lire(CLE_UID) === (uid ?? "")) return;
  ecrire(CLE_UID, uid);
}

// Renvoie false si on ne sait pas qui est connecté (rien n'est alors mémorisé).
export function memoriserModification(carte: CarteResume, quantite: number): boolean {
  const uid = lireUid();
  if (!uid) return false;

  let fichier = lireFile();
  if (!fichier || fichier.uid !== uid) fichier = { uid, modifications: {} };
  fichier.modifications[carte.id] = { carte, quantite };
  ecrireFile(fichier);
  return true;
}

// Après un envoi réussi : on retire la modification, sauf si elle a changé entre-temps.
export function retirerSiInchangee(carteId: string, quantiteEnvoyee: number) {
  const fichier = lireFile();
  if (!fichier || fichier.modifications[carteId]?.quantite !== quantiteEnvoyee) return;
  delete fichier.modifications[carteId];
  ecrireFile(fichier);
}

// À appeler à la déconnexion ou à la suppression du compte.
export function viderFile() {
  ecrire(CLE_FILE, null);
  ecrire(CLE_UID, null);
}

export function useModificationsEnAttente(): Record<string, Modification> {
  const brut = useSyncExternalStore(abonner, () => lire(CLE_FILE), () => "");
  return useMemo(() => analyser(brut)?.modifications ?? VIDE, [brut]);
}

export function usePeutMemoriser(): boolean {
  return useSyncExternalStore(abonner, () => lire(CLE_UID) !== "", () => false);
}

import { useSyncExternalStore } from "react";
import type { CarteResume } from "./types";

const CLE = "cartection-collection";

function abonner(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("collection-modifiee", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("collection-modifiee", callback);
  };
}

function lireTexte() {
  return localStorage.getItem(CLE) ?? "[]";
}

function enregistrer(cartes: CarteResume[]) {
  localStorage.setItem(CLE, JSON.stringify(cartes));
  window.dispatchEvent(new Event("collection-modifiee"));
}

export function useCollection() {
  const texte = useSyncExternalStore(abonner, lireTexte, () => "[]");
  const cartes: CarteResume[] = JSON.parse(texte);

  function possede(id: string) {
    return cartes.some((carte) => carte.id === id);
  }

  function ajouter(carte: CarteResume) {
    if (!possede(carte.id)) enregistrer([...cartes, carte]);
  }

  function retirer(id: string) {
    enregistrer(cartes.filter((carte) => carte.id !== id));
  }

  return { cartes, possede, ajouter, retirer };
}
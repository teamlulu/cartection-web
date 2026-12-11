"use client";

import { useEffect, useState } from "react";
import Form from "next/form";
import Link from "next/link";
import Bouton from "@/components/ui/Bouton";
import { classesChamp } from "@/components/ui/Champ";

interface Props {
  valeurInitiale: string;
}

export default function RechercheAutocomplete({ valeurInitiale }: Props) {
  const [texte, setTexte] = useState(valeurInitiale);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [ouvert, setOuvert] = useState(false);

  useEffect(() => {
    const recherche = texte.trim();
    if (recherche.length < 2) return;

    let annule = false;

    const minuteur = setTimeout(async () => {
      const reponse = await fetch(
        `https://api.tcgdex.net/v2/fr/cards?name=${encodeURIComponent(recherche)}`
      );
      if (!reponse.ok || annule) return;

      const cartes: { name: string }[] = await reponse.json();
      if (annule) return;

      const nomsUniques = [...new Set(cartes.map((carte) => carte.name))];
      setSuggestions(nomsUniques.slice(0, 8));
    }, 300);

    return () => {
      annule = true;
      clearTimeout(minuteur);
    };
  }, [texte]);

  const affichees = ouvert && texte.trim().length >= 2 ? suggestions : [];

  return (
    <div className="relative mb-6 w-full max-w-md">
      <Form action="/recherche" role="search" className="flex gap-2">
        <input
          name="q"
          value={texte}
          onChange={(e) => {
            setTexte(e.target.value);
            setOuvert(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") setOuvert(false);
          }}
          aria-label="Nom de la carte"
          placeholder="Ex : Pikachu"
          autoComplete="off"
          className={`${classesChamp} min-w-0 flex-1`}
        />
        <Bouton type="submit">Rechercher</Bouton>
      </Form>

      {affichees.length > 0 && (
        <ul
          aria-label="Suggestions"
          className="absolute z-10 mt-1 w-full overflow-hidden rounded-lg border border-bordure bg-surface shadow-lg"
        >
          {affichees.map((nomCarte) => (
            <li key={nomCarte}>
              <Link
                href={`/recherche?q=${encodeURIComponent(nomCarte)}`}
                className="block min-h-11 px-3 py-2 hover:bg-fond"
              >
                {nomCarte}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

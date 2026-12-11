"use client";

import { useEffect, useState } from "react";
import Form from "next/form";
import Link from "next/link";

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
    <div className="relative mb-6 w-fit">
      <Form action="/recherche" className="flex gap-2">
        <input
          name="q"
          value={texte}
          onChange={(e) => {
            setTexte(e.target.value);
            setOuvert(true);
          }}
          placeholder="Ex : Pikachu"
          autoComplete="off"
          className="rounded border px-3 py-2"
        />
        <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white">
          Rechercher
        </button>
      </Form>

      {affichees.length > 0 && (
        <ul className="absolute z-10 mt-1 w-full rounded border border-bordure bg-surface shadow">
          {affichees.map((nomCarte) => (
            <li key={nomCarte}>
              <Link
                href={`/recherche?q=${encodeURIComponent(nomCarte)}`}
                className="block px-3 py-2 hover:bg-gray-100"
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
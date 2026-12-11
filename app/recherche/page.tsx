import RechercheAutocomplete from "./RechercheAutocomplete";
import Link from "next/link";
import { rechercherCartes } from "@/lib/tcgdex";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function Recherche({ searchParams }: Props) {
  const { q } = await searchParams;
  const nom = q?.trim() ?? "";
  const cartes = nom ? await rechercherCartes(nom) : [];

  return (
    <main className="p-8">
      <Link href="/" className="text-blue-600 hover:underline">
        ← Retour aux extensions
      </Link>

      <h1 className="my-4 text-2xl font-bold">Rechercher une carte</h1>

      <RechercheAutocomplete key={nom} valeurInitiale={nom} />

      {nom && (
        <p className="mb-4 text-gray-600">
          {cartes.length} résultat(s) pour « {nom} »
        </p>
      )}

      <ul className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {cartes.slice(0, 60).map((carte) => (
          <li key={carte.id}>
            {carte.image ? (
              <img src={`${carte.image}/low.webp`} alt={carte.name} loading="lazy" className="rounded-lg" />
            ) : (
              <div className="flex aspect-5/7 items-center justify-center rounded-lg bg-gray-200 text-sm text-gray-500">
                Pas d'image
              </div>
            )}
            <p className="mt-1 text-sm">{carte.name}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
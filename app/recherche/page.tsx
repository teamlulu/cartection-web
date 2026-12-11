import RechercheAutocomplete from "./RechercheAutocomplete";
import { rechercherCartes } from "@/lib/tcgdex";
import CarteVignette from "@/components/CarteVignette";
import LienRetour from "@/components/ui/LienRetour";

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export default async function Recherche({ searchParams }: Props) {
  const { q } = await searchParams;
  const nom = q?.trim() ?? "";
  const cartes = nom ? await rechercherCartes(nom) : [];

  return (
    <main className="p-4 md:p-8">
      <LienRetour href="/">Toutes les extensions</LienRetour>

      <h1 className="my-4 text-2xl font-bold">Rechercher une carte</h1>

      <RechercheAutocomplete key={nom} valeurInitiale={nom} />

      {nom && (
        <p role="status" className="mb-4 text-texte-doux">
          {cartes.length === 0
            ? `Aucune carte trouvée pour « ${nom} ». Vérifiez l'orthographe ou essayez le nom français.`
            : `${cartes.length} résultat(s) pour « ${nom} »${cartes.length > 60 ? " (60 premiers affichés)" : ""}`}
        </p>
      )}

      <ul className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {cartes.slice(0, 60).map((carte) => (
          <li key={carte.id}>
            <CarteVignette carte={carte} />
          </li>
        ))}
      </ul>
    </main>
  );
}

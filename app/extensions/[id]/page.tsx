import { notFound } from "next/navigation";
import { getExtension } from "@/lib/tcgdex";
import { getQuantites } from "@/lib/collection";
import CarteVignette from "@/components/CarteVignette";
import Progression from "@/components/Progression";
import LienRetour from "@/components/ui/LienRetour";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PageExtension({ params }: Props) {
  const { id } = await params;
  const extension = await getExtension(id);

  if (!extension) {
    notFound();
  }

  const quantites = await getQuantites();
  const nbPossedees = extension.cards.filter((carte) => (quantites[carte.id] ?? 0) > 0).length;

  return (
    <main className="p-4 md:p-8">
      <LienRetour href="/">Toutes les extensions</LienRetour>

      <h1 className="mt-4 mb-2 text-3xl font-bold">{extension.name}</h1>
      <p className="mb-6 text-texte-doux">{extension.cards.length} cartes</p>
      <Progression total={extension.cards.length} possedees={nbPossedees} />

      <ul className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {extension.cards.map((carte) => (
          <li key={carte.id}>
            <CarteVignette
              carte={carte}
              afficherNumero
              boutonRapide
              griserSiAbsente
              quantite={quantites[carte.id] ?? 0}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { getExtension } from "@/lib/tcgdex";
import { getIdsPossedes } from "@/lib/collection";
import CarteVignette from "@/components/CarteVignette";
import Progression from "@/components/Progression";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PageExtension({ params }: Props) {
  const { id } = await params;
  const extension = await getExtension(id);

  if (!extension) {
    notFound();
  }

  const idsPossedes = await getIdsPossedes();
  const nbPossedees = extension.cards.filter((carte) => idsPossedes.includes(carte.id)).length;

  return (
    <main className="p-8">
      <Link href="/" className="text-sm text-gray-500 hover:underline">
        ← Toutes les extensions
      </Link>

      <h1 className="mt-4 mb-2 text-3xl font-bold">{extension.name}</h1>
      <p className="mb-6 text-gray-500">{extension.cards.length} cartes</p>
      <Progression total={extension.cards.length} possedees={nbPossedees} />
      <ul className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {extension.cards.map((carte) => (
          <li key={carte.id}>
            <CarteVignette
              carte={carte}
              afficherNumero
              boutonRapide
              griserSiAbsente
              possedee={idsPossedes.includes(carte.id)}
            />
          </li>
        ))}
      </ul>
    </main>
  );
}
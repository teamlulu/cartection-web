import Link from "next/link";
import { getExtensions } from "@/lib/tcgdex";
import { getNbParExtension } from "@/lib/collection";
import Progression from "@/components/Progression";

export default async function Accueil() {
  const extensions = await getExtensions();
  const nbParExtension = await getNbParExtension();

  return (
    <main className="p-8">
      <h1 className="mb-6 text-3xl font-bold">Toutes les extensions</h1>

      <nav className="mb-6 flex gap-4">
        <Link href="/recherche" className="text-blue-600 hover:underline">
          🔍 Rechercher une carte
        </Link>
        <Link href="/collection" className="text-blue-600 hover:underline">
          📚 Ma collection
        </Link>
        <Link href="/compte" className="text-blue-600 hover:underline">
          👤 Mon compte
        </Link>
      </nav>

      <p className="mb-6">{extensions.length} extensions</p>

      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {extensions.map((extension) => {
          const possedees = nbParExtension[extension.id] ?? 0;

          return (
            <li key={extension.id} className="rounded-lg border p-4 hover:bg-gray-50">
              <Link href={`/extensions/${extension.id}`}>
                {extension.logo && (
                  <img
                    src={`${extension.logo}.webp`}
                    alt={extension.name}
                    className="mb-2 h-16 object-contain"
                  />
                )}
                <p className="font-semibold">{extension.name}</p>
                <p className="text-sm text-gray-500">{extension.cardCount.total} cartes</p>

                {possedees > 0 && (
                  <Progression total={extension.cardCount.total} possedees={possedees} compact />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
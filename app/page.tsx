import Link from "next/link";
import { getExtensions } from "@/lib/tcgdex";
import { getNbParExtension } from "@/lib/collection";
import Progression from "@/components/Progression";

export default async function Accueil() {
  const extensions = await getExtensions();
  const nbParExtension = await getNbParExtension();

  return (
    <main className="p-4 md:p-8">
      <h1 className="mb-2 text-3xl font-bold">Toutes les extensions</h1>
      <p className="mb-6 text-texte-doux">{extensions.length} extensions</p>

      <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {extensions.map((extension) => {
          const possedees = nbParExtension[extension.id] ?? 0;

          return (
            <li key={extension.id}>
              <Link
                href={`/extensions/${extension.id}`}
                className="block h-full rounded-lg border border-bordure bg-surface p-4 transition hover:border-accent"
              >
                {extension.logo && (
                  <img src={`${extension.logo}.webp`} alt="" className="mb-2 h-16 object-contain" />
                )}
                <p className="font-semibold">{extension.name}</p>
                <p className="text-sm text-texte-doux">{extension.cardCount.total} cartes</p>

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

import Link from "next/link";
import { notFound } from "next/navigation";
import { getExtension } from "@/lib/tcgdex";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PageExtension({ params }: Props) {
  const { id } = await params;
  const extension = await getExtension(id);

  if (!extension) {
    notFound();
  }

  return (
    <main className="p-8">
      <Link href="/" className="text-sm text-gray-500 hover:underline">
        ← Toutes les extensions
      </Link>

      <h1 className="mt-4 mb-2 text-3xl font-bold">{extension.name}</h1>
      <p className="mb-6 text-gray-500">{extension.cards.length} cartes</p>

      <ul className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {extension.cards.map((carte) => (
          <li key={carte.id}>
            {carte.image ? (
              <img
                src={`${carte.image}/low.webp`}
                alt={carte.name}
                loading="lazy"
                className="rounded-lg"
              />
            ) : (
              <div className="flex aspect-5/7 items-center justify-center rounded-lg bg-gray-200 text-sm">
                Pas d'image
              </div>
            )}
            <p className="mt-1 text-sm">
              {carte.localId} · {carte.name}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
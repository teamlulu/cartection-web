import Link from "next/link";
import { notFound } from "next/navigation";
import { getCarte } from "@/lib/tcgdex";
import BoutonCollection from "./BoutonCollection";
import { getIdsPossedes } from "@/lib/collection";
interface Props {
  params: Promise<{ id: string }>;
}

export default async function PageCarte({ params }: Props) {
  const { id } = await params;
  const carte = await getCarte(id);

  if (!carte) notFound();
  const idsPossedes = await getIdsPossedes();

  return (
    <main className="p-8">
      <Link href={`/extensions/${carte.set.id}`} className="text-blue-600 hover:underline">
        ← {carte.set.name}
      </Link>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        {carte.image ? (
          <img src={`${carte.image}/high.webp`} alt={carte.name} className="w-full max-w-sm rounded-xl" />
        ) : (
          <div className="flex aspect-5/7 max-w-sm items-center justify-center rounded-xl bg-gray-200 text-gray-500">
            Pas d'image
          </div>
        )}

        <div>
          <h1 className="text-3xl font-bold">{carte.name}</h1>
          <p className="mb-4 text-gray-500">
            {carte.set.name} · n° {carte.localId}
          </p>

          <ul className="space-y-1">
            <li>Catégorie : {carte.category}</li>
            {carte.rarity && <li>Rareté : {carte.rarity}</li>}
            {carte.hp !== undefined && <li>PV : {carte.hp}</li>}
            {carte.types && <li>Type : {carte.types.join(", ")}</li>}
            {carte.illustrator && <li>Illustrateur : {carte.illustrator}</li>}
          </ul>

          <BoutonCollection
            carte={{ id: carte.id, localId: carte.localId, name: carte.name, image: carte.image }}
            possedee={idsPossedes.includes(carte.id)}
          />

          {carte.attacks && (
            <section className="mt-6">
              <h2 className="mb-2 text-xl font-semibold">Attaques</h2>
              <ul className="space-y-3">
                {carte.attacks.map((attaque) => (
                  <li key={attaque.name} className="rounded-lg border p-3">
                    <p className="font-semibold">
                      {attaque.name}
                      {attaque.damage && <span className="float-right">{attaque.damage}</span>}
                    </p>
                    {attaque.effect && <p className="text-sm text-gray-600">{attaque.effect}</p>}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
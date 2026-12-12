import Image from "next/image";
import { notFound } from "next/navigation";
import { getCarte } from "@/lib/tcgdex";
import { getQuantites } from "@/lib/collection";
import LienRetour from "@/components/ui/LienRetour";
import BoutonCollection from "./BoutonCollection";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function PageCarte({ params }: Props) {
  const { id } = await params;
  const carte = await getCarte(id);

  if (!carte) notFound();
  const quantites = await getQuantites();

  return (
    <main className="p-4 md:p-8">
      <LienRetour href={`/extensions/${carte.set.id}`}>{carte.set.name}</LienRetour>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        {carte.image ? (
          <Image
            src={`${carte.image}/high.webp`}
            alt={`Carte ${carte.name}`}
            width={500}
            height={700}
            unoptimized
            priority
            className="w-full max-w-sm rounded-xl"
          />
        ) : (
          <div className="flex aspect-5/7 max-w-sm items-center justify-center rounded-xl border border-bordure bg-surface text-texte-doux">
            Pas d&apos;image
          </div>
        )}

        <div>
          <h1 className="text-3xl font-bold">{carte.name}</h1>
          <p className="mb-4 text-texte-doux">
            {carte.set.name} · n° {carte.localId}
          </p>

          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
            <dt className="text-texte-doux">Catégorie</dt>
            <dd>{carte.category}</dd>
            {carte.rarity && (
              <>
                <dt className="text-texte-doux">Rareté</dt>
                <dd>{carte.rarity}</dd>
              </>
            )}
            {carte.hp !== undefined && (
              <>
                <dt className="text-texte-doux">PV</dt>
                <dd>{carte.hp}</dd>
              </>
            )}
            {carte.types && (
              <>
                <dt className="text-texte-doux">Type</dt>
                <dd>{carte.types.join(", ")}</dd>
              </>
            )}
            {carte.illustrator && (
              <>
                <dt className="text-texte-doux">Illustrateur</dt>
                <dd>{carte.illustrator}</dd>
              </>
            )}
          </dl>

          <BoutonCollection
            carte={{ id: carte.id, localId: carte.localId, name: carte.name, image: carte.image }}
            quantite={quantites[carte.id] ?? 0}
          />

          {carte.attacks && (
            <section className="mt-6">
              <h2 className="mb-2 text-xl font-semibold">Attaques</h2>
              <ul className="space-y-3">
                {carte.attacks.map((attaque) => (
                  <li key={attaque.name} className="rounded-lg border border-bordure bg-surface p-3">
                    <p className="flex justify-between gap-4 font-semibold">
                      <span>{attaque.name}</span>
                      {attaque.damage && <span>{attaque.damage}</span>}
                    </p>
                    {attaque.effect && <p className="mt-1 text-sm text-texte-doux">{attaque.effect}</p>}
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

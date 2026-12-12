import type { CarteResume } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";
import BoutonRapide from "./BoutonRapide";

interface Props {
  carte: CarteResume;
  afficherNumero?: boolean;
  boutonRapide?: boolean;
  griserSiAbsente?: boolean;
  quantite?: number;
}

export default function CarteVignette({
  carte,
  afficherNumero = false,
  boutonRapide = false,
  griserSiAbsente = false,
  quantite = 0,
}: Props) {
  const possedee = quantite > 0;
  const grisee = griserSiAbsente && !possedee;

  return (
    <div>
      <div className="relative">
        <div className={grisee ? "opacity-40 grayscale transition hover:opacity-100 hover:grayscale-0" : ""}>
          <Link href={`/cartes/${carte.id}`} className="block rounded-lg hover:opacity-80" tabIndex={-1}>
            {carte.image ? (
              <Image
                src={`${carte.image}/low.webp`}
                alt=""
                width={500}
                height={700}
                unoptimized
                className="rounded-lg"
              />
            ) : (
              <div className="flex aspect-5/7 items-center justify-center rounded-lg border border-bordure bg-surface text-sm text-texte-doux">
                Pas d&apos;image
              </div>
            )}
          </Link>
        </div>

        {quantite > 1 && (
          <span className="absolute left-2 top-2 rounded-full bg-accent px-2 text-xs font-bold text-accent-texte shadow">
            <span aria-hidden="true">×{quantite}</span>
            <span className="sr-only">{quantite} exemplaires</span>
          </span>
        )}

        {boutonRapide && <BoutonRapide carte={carte} possedee={possedee} />}
      </div>

      <Link href={`/cartes/${carte.id}`} className="mt-1 block text-sm hover:underline">
        {afficherNumero && `${carte.localId} · `}
        {carte.name}
        {grisee && <span className="sr-only"> (non possédée)</span>}
      </Link>
    </div>
  );
}

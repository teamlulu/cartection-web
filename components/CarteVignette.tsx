import type { CarteResume } from "@/lib/types";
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
          <Link href={`/cartes/${carte.id}`} className="block hover:opacity-80">
            {carte.image ? (
              <img
                src={`${carte.image}/low.webp`}
                alt={carte.name}
                loading="lazy"
                className="rounded-lg"
              />
            ) : (
              <div className="flex aspect-5/7 items-center justify-center rounded-lg bg-gray-200 text-sm text-gray-500">
                Pas d'image
              </div>
            )}
          </Link>
        </div>

        {quantite > 1 && (
          <span className="absolute left-2 top-2 rounded-full bg-blue-600 px-2 text-xs font-bold text-white shadow">
            ×{quantite}
          </span>
        )}

        {boutonRapide && <BoutonRapide carte={carte} possedee={possedee} />}
      </div>

      <Link href={`/cartes/${carte.id}`} className="mt-1 block text-sm hover:underline">
        {afficherNumero && `${carte.localId} · `}
        {carte.name}
      </Link>
    </div>
  );
}
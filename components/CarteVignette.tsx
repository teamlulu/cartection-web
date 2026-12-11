import type { CarteResume } from "@/lib/types";
import Link from "next/link";
import BoutonRapide from "./BoutonRapide";

interface Props {
  carte: CarteResume;
  afficherNumero?: boolean;
  boutonRapide?: boolean;
  griserSiAbsente?: boolean;
  possedee?: boolean;
}

export default function CarteVignette({
  carte,
  afficherNumero = false,
  boutonRapide = false,
  griserSiAbsente = false,
  possedee = false,
}: Props) {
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
        {boutonRapide && <BoutonRapide carte={carte} possedee={possedee} />}
      </div>

      <Link href={`/cartes/${carte.id}`} className="mt-1 block text-sm hover:underline">
        {afficherNumero && `${carte.localId} · `}
        {carte.name}
      </Link>
    </div>
  );
}
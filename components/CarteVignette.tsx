import type { CarteResume } from "@/lib/types";
import Link from "next/link";
import BoutonRapide from "./BoutonRapide";
import Grisage from "./Grisage";

interface Props {
  carte: CarteResume;
  afficherNumero?: boolean;
  boutonRapide?: boolean;
  griserSiAbsente?: boolean;
}

export default function CarteVignette({
  carte,
  afficherNumero = false,
  boutonRapide = false,
  griserSiAbsente = false,
}: Props) {
  const image = (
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
  );

  return (
    <div>
      <div className="relative">
        {griserSiAbsente ? <Grisage id={carte.id}>{image}</Grisage> : image}
        {boutonRapide && <BoutonRapide carte={carte} />}
      </div>

      <Link href={`/cartes/${carte.id}`} className="mt-1 block text-sm hover:underline">
        {afficherNumero && `${carte.localId} · `}
        {carte.name}
      </Link>
    </div>
  );
}
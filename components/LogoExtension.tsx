"use client";

import Image from "next/image";
import { useState } from "react";

interface Props {
  src: string;
}

// Certains logos annoncés par l'API n'existent pas (404) : on affiche un pictogramme à la place.
export default function LogoExtension({ src }: Props) {
  const [erreur, setErreur] = useState(false);

  if (erreur) {
    return (
      <div className="mb-2 flex h-16 items-center" aria-hidden="true">
        <svg viewBox="0 0 40 56" className="h-14 w-auto text-texte-doux" fill="none">
          <rect x="2" y="2" width="36" height="52" rx="5" stroke="currentColor" strokeWidth="3" />
          <path d="M11 29l6 6 12-14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt=""
      width={200}
      height={64}
      unoptimized
      onError={() => setErreur(true)}
      className="mb-2 h-16 w-auto object-contain"
    />
  );
}

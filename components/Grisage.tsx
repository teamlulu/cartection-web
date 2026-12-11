"use client";

import type { ReactNode } from "react";
import { useCollection } from "@/lib/useCollection";

interface Props {
  id: string;
  children: ReactNode;
}

export default function Grisage({ id, children }: Props) {
  const { possede } = useCollection();

  return (
    <div
      className={
        possede(id)
          ? ""
          : "opacity-40 grayscale transition hover:opacity-100 hover:grayscale-0"
      }
    >
      {children}
    </div>
  );
}
"use client";

import { useCollection } from "@/lib/useCollection";

interface Props {
  ids: string[];
}

export default function Progression({ ids }: Props) {
  const { possede } = useCollection();
  const possedees = ids.filter((id) => possede(id)).length;
  const pourcentage = ids.length === 0 ? 0 : Math.round((possedees / ids.length) * 100);

  return (
    <div className="mb-6 max-w-md">
      <p className="mb-1 text-sm">
        {possedees} / {ids.length} cartes possédées ({pourcentage} %)
      </p>
      <div className="h-3 overflow-hidden rounded-full bg-gray-200">
        <div className="h-full bg-green-600 transition-all" style={{ width: `${pourcentage}%` }} />
      </div>
    </div>
  );
}
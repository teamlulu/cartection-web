interface Props {
  total: number;
  possedees: number;
  compact?: boolean;
}

export default function Progression({ total, possedees, compact = false }: Props) {
  const pourcentage = total === 0 ? 0 : Math.round((possedees / total) * 100);
  const texte = `${possedees} / ${total} cartes possédées (${pourcentage} %)`;

  return (
    <div className={compact ? "mt-2" : "mb-6 max-w-md"}>
      <p className={compact ? "mb-1 text-xs text-texte-doux" : "mb-1 text-sm"}>
        {possedees} / {total} {!compact && "cartes possédées "}({pourcentage} %)
      </p>
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={possedees}
        aria-valuetext={texte}
        aria-label="Progression de la série"
        className={`${compact ? "h-1.5" : "h-3"} overflow-hidden rounded-full bg-bordure`}
      >
        <div className="h-full bg-succes transition-all" style={{ width: `${pourcentage}%` }} />
      </div>
    </div>
  );
}

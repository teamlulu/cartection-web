interface Props {
  total: number;
  possedees: number;
  compact?: boolean;
}

export default function Progression({ total, possedees, compact = false }: Props) {
  const pourcentage = total === 0 ? 0 : Math.round((possedees / total) * 100);

  return (
    <div className={compact ? "mt-2" : "mb-6 max-w-md"}>
      <p className={compact ? "mb-1 text-xs text-gray-500" : "mb-1 text-sm"}>
        {possedees} / {total} {!compact && "cartes possédées "}({pourcentage} %)
      </p>
      <div className={`${compact ? "h-1.5" : "h-3"} overflow-hidden rounded-full bg-gray-200`}>
        <div className="h-full bg-green-600 transition-all" style={{ width: `${pourcentage}%` }} />
      </div>
    </div>
  );
}
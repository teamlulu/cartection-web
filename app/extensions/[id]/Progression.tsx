interface Props {
  total: number;
  possedees: number;
}

export default function Progression({ total, possedees }: Props) {
  const pourcentage = total === 0 ? 0 : Math.round((possedees / total) * 100);

  return (
    <div className="mb-6 max-w-md">
      <p className="mb-1 text-sm">
        {possedees} / {total} cartes possédées ({pourcentage} %)
      </p>
      <div className="h-3 overflow-hidden rounded-full bg-gray-200">
        <div className="h-full bg-green-600 transition-all" style={{ width: `${pourcentage}%` }} />
      </div>
    </div>
  );
}
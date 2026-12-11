import type { InputHTMLAttributes } from "react";

export const classesChamp =
  "min-h-11 rounded-lg border border-champ bg-surface px-3 py-2 text-texte placeholder:text-texte-doux";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export default function Champ({ label, className = "", ...reste }: Props) {
  return (
    <label className="flex flex-col gap-1 font-medium">
      {label}
      <input className={`${classesChamp} font-normal ${className}`} {...reste} />
    </label>
  );
}

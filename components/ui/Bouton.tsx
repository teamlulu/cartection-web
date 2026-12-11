import type { ButtonHTMLAttributes } from "react";

type Variante = "primaire" | "secondaire" | "succes" | "danger" | "dangerDiscret";

const styles: Record<Variante, string> = {
  primaire: "rounded-lg bg-accent px-4 text-accent-texte hover:opacity-90",
  secondaire: "rounded-lg border border-champ bg-surface px-4 text-texte hover:bg-fond",
  succes: "rounded-lg bg-succes px-4 text-succes-texte hover:opacity-90",
  danger: "rounded-lg bg-danger px-4 text-danger-texte hover:opacity-90",
  dangerDiscret: "text-danger underline-offset-4 hover:underline",
};

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variante?: Variante;
}

export default function Bouton({ variante = "primaire", className = "", ...reste }: Props) {
  return (
    <button
      className={`inline-flex min-h-11 items-center justify-center gap-2 font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variante]} ${className}`}
      {...reste}
    />
  );
}

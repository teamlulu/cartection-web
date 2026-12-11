import type { ReactNode } from "react";

type TypeAlerte = "erreur" | "succes" | "info";

const config: Record<TypeAlerte, { icone: string; titre: string; classes: string }> = {
  erreur: { icone: "⚠", titre: "Erreur", classes: "border-danger text-danger" },
  succes: { icone: "✓", titre: "C'est fait", classes: "border-succes text-succes" },
  info: { icone: "ℹ", titre: "Information", classes: "border-accent text-accent" },
};

interface Props {
  type?: TypeAlerte;
  children: ReactNode;
}

export default function Alerte({ type = "info", children }: Props) {
  const { icone, titre, classes } = config[type];

  return (
    <div
      role={type === "erreur" ? "alert" : "status"}
      className={`mb-4 flex gap-2 rounded-lg border-l-4 bg-surface p-3 ${classes}`}
    >
      <span aria-hidden="true">{icone}</span>
      <p>
        <strong>{titre} : </strong>
        <span className="text-texte">{children}</span>
      </p>
    </div>
  );
}

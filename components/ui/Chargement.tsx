interface Props {
  texte?: string;
}

export default function Chargement({ texte = "Chargement…" }: Props) {
  return (
    <p role="status" className="p-4 text-texte-doux md:p-8">
      {texte}
    </p>
  );
}

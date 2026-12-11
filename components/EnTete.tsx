import Link from "next/link";

const liens = [
  { href: "/recherche", texte: "Rechercher" },
  { href: "/collection", texte: "Ma collection" },
  { href: "/compte", texte: "Mon compte" },
];

export default function EnTete() {
  return (
    <header className="border-b border-bordure bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 py-2">
        <Link href="/" className="inline-flex min-h-11 items-center text-xl font-bold text-accent">
          Cartection
        </Link>

        <nav aria-label="Navigation principale">
          <ul className="flex flex-wrap gap-x-4">
            {liens.map((lien) => (
              <li key={lien.href}>
                <Link href={lien.href} className="inline-flex min-h-11 items-center hover:underline">
                  {lien.texte}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

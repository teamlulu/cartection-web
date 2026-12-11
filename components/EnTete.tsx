import Link from "next/link";

export default function EnTete() {
  return (
    <header className="border-b border-bordure bg-surface">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="text-xl font-bold text-accent">
          Cartection
        </Link>

        <nav aria-label="Navigation principale">
          <ul className="flex flex-wrap gap-4">
            <li>
              <Link href="/recherche" className="hover:underline">
                Rechercher
              </Link>
            </li>
            <li>
              <Link href="/collection" className="hover:underline">
                Ma collection
              </Link>
            </li>
            <li>
              <Link href="/compte" className="hover:underline">
                Mon compte
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
import Link from "next/link";

export default function PiedDePage() {
  return (
    <footer className="mt-8 border-t border-bordure bg-surface">
      <nav
        aria-label="Informations légales"
        className="mx-auto flex max-w-6xl flex-wrap gap-x-4 px-4 py-2 text-sm text-texte-doux"
      >
        <Link href="/mentions-legales" className="inline-flex min-h-11 items-center hover:underline">
          Mentions légales
        </Link>
        <Link href="/confidentialite" className="inline-flex min-h-11 items-center hover:underline">
          Politique de confidentialité
        </Link>
      </nav>
    </footer>
  );
}

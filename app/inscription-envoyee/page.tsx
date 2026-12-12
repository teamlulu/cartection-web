import Link from "next/link";

export const metadata = { title: "Vérifiez votre boîte mail – Cartection" };

export default function InscriptionEnvoyee() {
  return (
    <main className="mx-auto max-w-md space-y-4 p-4 md:p-8">
      <h1 className="text-2xl font-bold">Vérifiez votre boîte mail</h1>
      <p>
        Si l&apos;adresse saisie est valide, un message contenant un lien de confirmation vient de lui être
        envoyé. Cliquez sur ce lien pour activer votre compte.
      </p>
      <p className="text-sm text-texte-doux">
        Rien reçu au bout de quelques minutes ? Regardez dans vos courriers indésirables.
      </p>
      <Link href="/connexion" className="inline-flex min-h-11 items-center text-accent underline">
        Retour à la connexion
      </Link>
    </main>
  );
}

import LienRetour from "@/components/ui/LienRetour";
import { SITE } from "@/lib/siteInfo";

export const metadata = { title: "Mentions légales – Cartection" };

export default function MentionsLegales() {
  return (
    <main className="mx-auto max-w-3xl space-y-4 p-4 md:p-8">
      <LienRetour href="/">Accueil</LienRetour>
      <h1 className="text-3xl font-bold">Mentions légales</h1>
      <p className="text-sm text-texte-doux">Dernière mise à jour : {SITE.miseAJour}</p>

      <h2 className="pt-2 text-xl font-semibold">Éditeur du site</h2>
      <p>
        {SITE.nom} est un site personnel, non commercial, édité à titre non professionnel. Conformément à la
        loi, l&apos;identité de l&apos;éditeur a été communiquée à l&apos;hébergeur.
      </p>
      <p>
        Contact : <a href={`mailto:${SITE.contact}`} className="text-accent underline">{SITE.contact}</a>
      </p>

      <h2 className="pt-2 text-xl font-semibold">Hébergement</h2>
      <p>
        Le site est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis
        (vercel.com).
      </p>
      <p>
        Les données des comptes sont stockées par Supabase, dans une région située dans l&apos;Union
        européenne (supabase.com).
      </p>

      <h2 className="pt-2 text-xl font-semibold">Propriété intellectuelle et sources</h2>
      <p>
        Les données et les images des cartes proviennent de la base collaborative TCGdex (tcgdex.net).
        Pokémon et les noms de cartes sont des marques de leurs propriétaires respectifs. {SITE.nom} est un
        projet de fans, sans lien avec The Pokémon Company, Nintendo, Creatures ou Game Freak.
      </p>

      <h2 className="pt-2 text-xl font-semibold">Données personnelles</h2>
      <p>
        Le traitement de vos données est détaillé dans la{" "}
        <a href="/confidentialite" className="text-accent underline">
          politique de confidentialité
        </a>
        .
      </p>
    </main>
  );
}

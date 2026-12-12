import type { EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";

// Types de liens acceptés. Rien d'autre n'est traité.
const TYPES_ACCEPTES: EmailOtpType[] = ["signup", "email", "recovery"];

// Page ouverte quand la personne clique sur le lien reçu par e-mail.
export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type") as EmailOtpType | null;

  if (tokenHash && type && TYPES_ACCEPTES.includes(type)) {
    const supabase = await createClient();
    const { error } = await supabase.auth.verifyOtp({ type, token_hash: tokenHash });
    if (!error) {
      // Après une réinitialisation, on envoie directement choisir un nouveau mot de passe.
      const destination = type === "recovery" ? "/compte/nouveau-mot-de-passe" : "/compte";
      return NextResponse.redirect(new URL(destination, origin));
    }
  }

  const message = "Lien invalide ou expiré. Recommencez l'inscription.";
  return NextResponse.redirect(new URL(`/connexion?erreur=${encodeURIComponent(message)}`, origin));
}

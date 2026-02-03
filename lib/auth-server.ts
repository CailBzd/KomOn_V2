import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

/**
 * Récupère la session côté serveur. Redirige vers /login si non connecté.
 * À utiliser dans les pages et layouts des routes privées.
 */
export async function requireSession() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) {
    redirect("/login");
  }
  return session;
}

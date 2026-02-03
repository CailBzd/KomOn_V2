import { SignOutButton } from "@/components/SignOutButton";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session) return null; // layout already redirected

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            Tableau de bord
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-600 dark:text-zinc-400">{session.user.email}</span>
            <SignOutButton />
          </div>
        </header>
        <main className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <p className="text-zinc-600 dark:text-zinc-400">
            Bienvenue, <strong>{session.user.name}</strong>. Vous êtes connecté.
          </p>
          <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-500">
            Cette page est protégée : seuls les utilisateurs connectés y ont accès.
          </p>
        </main>
        <p className="mt-6 text-center text-sm">
          <Link href="/" className="font-medium text-zinc-600 hover:underline dark:text-zinc-400">
            ← Retour à l&apos;accueil
          </Link>
        </p>
      </div>
    </div>
  );
}

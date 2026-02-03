import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 px-4 font-sans dark:bg-zinc-950">
      <main className="flex max-w-md flex-col items-center gap-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">KomOn</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          PWA sportive communautaire. Créez et rejoignez des séances de sport.
        </p>
        <div className="flex w-full flex-col gap-3">
          <Link
            href="/login"
            className="flex h-12 items-center justify-center rounded-xl bg-zinc-900 font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Se connecter
          </Link>
          <Link
            href="/signup"
            className="flex h-12 items-center justify-center rounded-xl border border-zinc-300 font-medium text-zinc-900 transition-colors hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            S&apos;inscrire
          </Link>
          <Link
            href="/dashboard"
            className="mt-2 text-sm font-medium text-zinc-500 hover:underline dark:text-zinc-400"
          >
            Tableau de bord (protégé)
          </Link>
        </div>
      </main>
    </div>
  );
}

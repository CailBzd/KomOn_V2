# KomOn

PWA sportive communautaire — Next.js (TypeScript), PostgreSQL, Better-Auth, Stripe.

## Stack

- **Framework** : Next.js 16 (App Router) + TypeScript
- **Style** : Tailwind CSS
- **Qualité** : ESLint, Prettier, Husky (hooks Git)

## Workflow Git (GitFlow)

- **master** : branche de production
- **develop** : branche d’intégration pour le développement

Les feature branches se créent à partir de `develop` et sont mergées dans `develop`. Les releases partent de `develop` vers `master`.

## Scripts

| Commande               | Description                               |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Serveur de développement                  |
| `npm run build`        | Build de production                       |
| `npm run start`        | Démarrer en production                    |
| `npm run lint`         | Lancer ESLint                             |
| `npm run lint:fix`     | ESLint + corrections auto                 |
| `npm run format`       | Formater le code (Prettier)               |
| `npm run format:check` | Vérifier le format (CI)                   |
| `npm run db:migrate`   | Créer les tables Better-Auth (PostgreSQL) |

Un hook **pre-commit** (Husky) exécute `lint` et `format:check` avant chaque commit.

## Authentification (Better-Auth)

- **Inscription / Connexion** : email + mot de passe (Better-Auth).
- **Pages** : `/login`, `/signup`, `/dashboard` (protégée).
- **Protection** : les routes sous `/dashboard` vérifient la session côté serveur (`requireSession()` dans le layout) et redirigent vers `/login` si non connecté.

### Configuration

1. Copier `.env.example` vers `.env`.
2. Renseigner `BETTER_AUTH_SECRET` (ex. `npx @better-auth/cli secret`).
3. Renseigner `DATABASE_URL` (PostgreSQL, ex. Supabase).
4. Lancer les migrations : `npm run db:migrate`.

Sans `DATABASE_URL`, l’inscription et la connexion ne fonctionneront pas.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

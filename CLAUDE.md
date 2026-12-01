@AGENTS.md

# Drivega — site d'auto-école

Site vitrine one-page, bilingue FR/EN, en Next.js. Il a été migré depuis un site PHP/jQuery selon [docs/MIGRATION_NEXTJS.md](docs/MIGRATION_NEXTJS.md) ; le code PHP n'existe plus que dans l'historique git (référence visuelle si besoin : `git show <commit>:partials/…`). Le `README.md` décrit la structure et les variables d'environnement.

Décisions actées : **portage fidèle** du thème Bootstrap 4 (pas de Tailwind/shadcn ; toute refonte visuelle est un chantier à part), déploiement **Render en Docker**, formulaire de réservation en Server Action + **Resend**.

## Commandes

```bash
npm run dev        # serveur de dev (Turbopack)
npm run build      # build de production
npm run lint       # ESLint (flat config, eslint-config-next)
npm run typecheck  # next typegen && tsc --noEmit
npm test           # Vitest (tests/unit)
npm run test:e2e   # build + Playwright (tests/e2e), Chromium requis : npx playwright install chromium
docker build --build-arg SITE_URL=https://… -t drivega . && docker run -e PORT=10000 -p 10000:10000 drivega
```

Avant de considérer une tâche terminée : `lint`, `typecheck`, `test` et `build` doivent passer (c'est le job `check` de `.github/workflows/ci.yml`). Toute nouvelle clé de message va dans **les deux** fichiers de langue, la parité est testée.

## Stack et conventions

- Next.js 16 (App Router, Turbopack, `cacheComponents` activé), React 19, TypeScript strict, Node ≥ 20.9. Alias `@/*` → `src/*`.
- **Next 16 diffère de Next 14/15** : `proxy.ts` remplace `middleware.ts`, `params`/`searchParams` sont des Promises, `LayoutProps<"/">`/`PageProps` sont des types globaux générés. En cas de doute, lire `node_modules/next/dist/docs/` et utiliser le skill `next-best-practices`.
- Server Components par défaut. `"use client"` uniquement pour de petits îlots interactifs dans `src/components/client/`.
- Comportements partagés dans `src/lib/hooks.ts` (`useScrolledPast`, `useInViewOnce`, `usePrefersReducedMotion`, `useHydrated`). Toute animation respecte `prefers-reduced-motion` et le HTML serveur doit rester lisible sans JS.
- Swiper (seule lib de carrousel) lit l'horloge au rendu, ce qui casse le prérendu Cache Components : ne le monter qu'après `useHydrated()`, avec un équivalent statique côté serveur (voir `BannerSlider`, `Carousel`).
- **Aucune dépendance jQuery** ni script du thème : toute interaction est un composant React.
- Une section de la page = un composant dans `src/components/sections/`, avec **les classes CSS du thème** (le style en dépend).
- Images via `<ThemeImage src="/images/…">` (`src/components/ui/`), qui passe à `next/image` la taille réelle tirée de `src/content/image-sizes.ts`. Après ajout d'une image dans `public/images` : `node scripts/gen-image-sizes.mjs`. Polices via `next/font`.
- CSS du thème : `src/styles/theme/*.css` (chemins en `/images` et `/fonts`, servis depuis `public/`), chargés par `src/styles/theme.css` dans un ordre qui compte. Ajustements propres au projet dans `src/app/globals.css`, pas dans les fichiers du thème.
- Pas de texte en dur dans les composants : tout passe par les messages i18n (FR = langue par défaut).
- i18n (next-intl) : routes sous `src/app/[locale]/`, clés plates en snake_case dans `messages/{fr,en}.json` (mêmes clés dans les deux fichiers, typées via `src/global.d.ts`). Chaque layout/page sous `[locale]` appelle `setRequestLocale(locale)` pour rester statique. HTML dans un message → balise appairée (`<br></br>`) + `t.rich`, jamais `dangerouslySetInnerHTML`. Liens internes via `Link` de `@/i18n/navigation`.
- SEO : métadonnées de page via `src/lib/metadata.ts` (une nouvelle page doit fournir `canonical` et `languageAlternates()`). URL absolue : `siteUrl` (`SITE_URL` / `RENDER_EXTERNAL_URL`), lue au build.
- Code et noms en anglais ; contenu, docs et messages de commit peuvent être en français.

## Sécurité

- L'ancien `assets/inc/` (PHPMailer, **identifiants SMTP en clair**) est supprimé mais reste dans l'historique git : ne jamais le restaurer ni en afficher le contenu.
- Secrets uniquement via variables d'environnement, documentées dans `.env.example` (seul fichier `.env*` commité).
- Formulaire : en local, `MAIL_TRANSPORT=log` dans `.env.local` affiche les e-mails au lieu de les envoyer. Les erreurs de validation sont des clés `form_error_*` (définies dans `src/lib/booking.ts`), jamais du texte.

## Git

- Branches : `main` (production), `dev` (intégration) ; travail sur des branches de fonctionnalité qui partent de `dev`.
- La CI (`.github/workflows/ci.yml`) tourne sur les push et PR vers `main` et `dev`.

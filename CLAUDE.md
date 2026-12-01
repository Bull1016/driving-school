@AGENTS.md

# Drivega — site d'auto-école

Site vitrine one-page, bilingue FR/EN, en cours de **migration PHP → Next.js**. Le plan de référence est [docs/MIGRATION_NEXTJS.md](docs/MIGRATION_NEXTJS.md) : le suivre phase par phase, cocher les cases au fur et à mesure, et ne pas anticiper les phases suivantes sans le dire.

Décisions actées (cf. §2 du plan) : **portage fidèle** (on garde le CSS du thème Bootstrap 4, pas de Tailwind/shadcn), déploiement **Render en Docker**. Formulaire de réservation : Server Action + **Resend**.

## État actuel — deux sites cohabitent

| | Legacy PHP (à supprimer en Phase 9) | Next.js (cible) |
|---|---|---|
| Entrée | `index.php` + `partials/*.php` | `src/app/` |
| i18n | `i18n.php`, `lang/{fr,en}.php`, fonction `__()` | `next-intl` + `messages/*.json` ✅ |
| Données | `variables/informations.php` | `src/content/site.ts` ✅ |
| Assets | `assets/{css,js,fonts,images}` | `public/` + `src/styles/theme/` ✅ |
| Tests / CI | PHPUnit (`tests/I18nTest.php`, plus lancé en CI) | Vitest + Playwright, `ci.yml` ✅ |
| Déploiement | (ancien Dockerfile php:8.3-apache, remplacé) | `Dockerfile` Node standalone ✅ (déploiement Render à faire) |

Le code PHP sert de **référence visuelle et de contenu** : le lire pour porter une section, ne pas le modifier (sauf suppression prévue par le plan).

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
- **Aucune dépendance jQuery** ni copie de `assets/js/*` dans `public/` (Phase 4 terminée : plus aucun script du thème).
- Une section PHP = un composant dans `src/components/sections/`, en conservant **les mêmes classes CSS** que le partial (le thème en dépend).
- Images via `<ThemeImage src="/images/…">` (`src/components/ui/`), qui passe à `next/image` la taille réelle tirée de `src/content/image-sizes.ts`. Après ajout d'une image dans `public/images` : `node scripts/gen-image-sizes.mjs`. Polices via `next/font`.
- CSS du thème : `src/styles/theme/*.css` (copies de `assets/css`, chemins réécrits en `/images` et `/fonts`), chargés par `src/styles/theme.css` dans un ordre qui compte. Ajustements propres au projet dans `src/app/globals.css`, pas dans les fichiers du thème.
- Pas de texte en dur dans les composants : tout passe par les messages i18n (FR = langue par défaut).
- i18n (next-intl) : routes sous `src/app/[locale]/`, clés plates en snake_case dans `messages/{fr,en}.json` (mêmes clés dans les deux fichiers, typées via `src/global.d.ts`). Chaque layout/page sous `[locale]` appelle `setRequestLocale(locale)` pour rester statique. HTML dans un message → balise appairée (`<br></br>`) + `t.rich`, jamais `dangerouslySetInnerHTML`. Liens internes via `Link` de `@/i18n/navigation`.
- SEO : métadonnées de page via `src/lib/metadata.ts` (une nouvelle page doit fournir `canonical` et `languageAlternates()`). URL absolue : `siteUrl` (`SITE_URL` / `RENDER_EXTERNAL_URL`), lue au build.
- Code et noms en anglais ; contenu, docs et messages de commit peuvent être en français.

## Sécurité

- L'ancien `assets/inc/` (PHPMailer, **identifiants SMTP en clair**) est supprimé mais reste dans l'historique git : ne jamais le restaurer ni en afficher le contenu.
- Secrets uniquement via variables d'environnement, documentées dans `.env.example` (seul fichier `.env*` commité).
- Formulaire : en local, `MAIL_TRANSPORT=log` dans `.env.local` affiche les e-mails au lieu de les envoyer. Les erreurs de validation sont des clés `form_error_*` (définies dans `src/lib/booking.ts`), jamais du texte.

## Git

- Travail de migration sur `feat/nextjs` (issue de `dev`). Flux : `feat/nextjs` → `dev` → `main`.
- L'ancienne branche `feat/nextjs-migration-1739465702513421718` n'est qu'une source de fichiers à reprendre (i18n, constants) — ne pas la merger.
- `vendor/` est encore suivi par git pour le site PHP ; il sera retiré en Phase 9.

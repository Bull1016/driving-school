# Drivega — Site web d'auto-école

Site vitrine d'une auto-école : services, cours, témoignages et formulaire de réservation. Bilingue français/anglais (`/fr`, `/en`), la langue du navigateur choisit la page d'arrivée.

## Stack

- **Next.js 16** (App Router, Cache Components, sortie `standalone`), **React 19**, **TypeScript**
- **next-intl** pour l'internationalisation
- Thème Bootstrap 4 d'origine (CSS dans `src/styles/theme/`), interactions en composants React (Swiper pour les carrousels)
- Formulaire : Server Action + **zod** + **Resend**
- Tests : **Vitest** (unitaires) et **Playwright** (smoke tests)
- Déploiement : image **Docker** sur **Render**

## Démarrage

Prérequis : Node.js 22 (≥ 20.9) et npm.

```bash
npm install
cp .env.example .env.local   # puis ajuster (MAIL_TRANSPORT=log suffit en local)
npm run dev                  # http://localhost:3000
```

### Variables d'environnement

| Variable | Rôle |
|---|---|
| `SITE_URL` | URL publique du site (métadonnées, `hreflang`, sitemap). Lue **au build**. Sur Render, `RENDER_EXTERNAL_URL` sert de valeur par défaut. |
| `RESEND_API_KEY` | Clé API Resend pour les e-mails du formulaire. |
| `CONTACT_FROM` | Expéditeur, sur un domaine vérifié chez Resend (ex. `Drivega <reservation@example.com>`). |
| `CONTACT_TO` | Destinataire(s) des demandes, séparés par des virgules. |
| `MAIL_TRANSPORT` | `log` : affiche les e-mails dans la console au lieu de les envoyer (développement, tests). |

Les secrets ne sont jamais commités : seul `.env.example` est suivi par git.

## Scripts

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement (Turbopack) |
| `npm run build` / `npm start` | Build de production / serveur de production |
| `npm run lint` | ESLint |
| `npm run typecheck` | Types de routes Next + `tsc --noEmit` |
| `npm test` | Tests unitaires Vitest (`tests/unit`) |
| `npm run test:e2e` | Build puis Playwright (`tests/e2e`) ; nécessite `npx playwright install chromium` |
| `node scripts/gen-image-sizes.mjs` | Régénère `src/content/image-sizes.ts` après ajout d'une image dans `public/images` |

## Structure

```
messages/{fr,en}.json        textes traduits (mêmes clés, vérifié par les tests)
public/                      images et polices du thème
src/
  app/
    [locale]/                layout (Header/Footer), page d'accueil, 404
    actions/contact.ts       Server Action du formulaire
    sitemap.ts, robots.ts, icon.png
  components/
    sections/                une section de la page = un Server Component
    client/                  îlots interactifs (carrousels, menu mobile, formulaire…)
    ui/                      petits composants partagés (ThemeImage, SocialLinks…)
  content/site.ts            coordonnées, cours, chiffres clés, témoignages
  i18n/                      routing next-intl, config de requête, navigation
  lib/                       hooks, schéma du formulaire, envoi d'e-mail, métadonnées
  proxy.ts                   redirection vers /fr ou /en
  styles/                    CSS du thème
tests/unit, tests/e2e        Vitest, Playwright
```

Pour modifier le contenu : les coordonnées, cours et témoignages sont dans `src/content/site.ts`, les textes dans `messages/*.json` (toujours dans les deux langues).

## Déploiement

L'image se construit avec le `Dockerfile` (Node 22 Alpine, serveur `standalone`, utilisateur non-root) :

```bash
docker build --build-arg SITE_URL=https://example.com -t drivega .
docker run -e PORT=10000 -e MAIL_TRANSPORT=log -p 10000:10000 drivega
```

Sur Render : service web en runtime Docker, variables ci-dessus définies dans le dashboard (sans `MAIL_TRANSPORT`), health check sur `/fr`. Render fournit `PORT`.

La CI GitHub Actions (`.github/workflows/ci.yml`) lance lint, typecheck, tests unitaires et build, puis les tests Playwright, sur chaque push ou PR vers `main` et `dev`.

## Historique

Le site était à l'origine en PHP (`index.php`, partials, jQuery). Il a été migré vers Next.js en suivant [docs/MIGRATION_NEXTJS.md](docs/MIGRATION_NEXTJS.md) ; l'ancienne version reste consultable dans l'historique git.

# Drivega — Driving School Website

A bilingual (**EN / FR**) driving-school website currently being migrated from a legacy PHP stack to **Next.js 16** with the App Router.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend framework | [Next.js 16](https://nextjs.org) (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| UI components | [shadcn/ui](https://ui.shadcn.com) + Base UI |
| Internationalisation | [next-intl](https://next-intl-docs.vercel.app) (EN / FR) |
| Icons | [Lucide React](https://lucide.dev) |
| Carousel | Embla Carousel |
| Legacy backend | PHP ≥ 7.4 |
| Tests (PHP) | PHPUnit 9 |

---

## Project Structure

```
driving-school/
├── src/
│   ├── app/
│   │   └── [locale]/          # Internationalised App Router root
│   │       ├── layout.tsx
│   │       ├── page.tsx        # Home page
│   │       └── contact/        # Contact page
│   ├── components/             # React page-sections
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Services.tsx
│   │   ├── Courses.tsx
│   │   ├── FunFacts.tsx
│   │   ├── Testimonials.tsx
│   │   ├── ContactForm.tsx
│   │   ├── Footer.tsx
│   │   ├── MainLayout.tsx
│   │   └── ui/                 # shadcn/ui primitives
│   ├── i18n/
│   │   ├── routing.ts          # Locale routing config (en | fr)
│   │   └── request.ts
│   ├── lib/
│   ├── constants/
│   └── middleware.ts           # next-intl middleware
├── messages/
│   ├── en.json                 # English translations
│   └── fr.json                 # French translations
├── public/                     # Static assets
├── assets/                     # Legacy static assets
├── lang/                       # Legacy PHP translations (en.php / fr.php)
├── partials/                   # Legacy PHP partials
├── variables/                  # Legacy PHP config
├── index.php                   # Legacy entry point (kept during migration)
├── contact.php                 # Legacy contact handler
├── 404.php                     # Legacy 404 page
├── tests/                      # PHPUnit test suite
├── next.config.ts
├── package.json
├── composer.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9 (or pnpm / yarn / bun)
- **PHP** ≥ 7.4 + **Composer** *(only needed for the legacy PHP layer)*

### Install dependencies

```bash
# JavaScript dependencies
npm install

# PHP dependencies (optional — legacy layer only)
composer install
```

### Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

The app will redirect automatically to `/en` or `/fr` based on the browser locale.

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start the Next.js dev server |
| `npm run build` | Build for production |
| `npm start` | Start the production server |
| `npm run lint` | Run ESLint |
| `composer test` | Run the PHPUnit test suite |

---

## Internationalisation (i18n)

Supported locales: **`en`** and **`fr`**.

- Translation files live in `messages/en.json` and `messages/fr.json`.
- Routing is handled by `next-intl` via `src/middleware.ts` and `src/i18n/routing.ts`.
- All pages are under `src/app/[locale]/`.

---

## Migration Status

This project is in the process of being migrated from a legacy PHP site to Next.js.

- ✅ Next.js 16 App Router scaffold
- ✅ Bilingual routing (EN / FR) with next-intl
- ✅ Core page sections: Header, Hero, Services, Courses, FunFacts, Testimonials, Contact, Footer
- ✅ shadcn/ui component library integrated
- 🔄 Legacy PHP files (`index.php`, `contact.php`, `404.php`, `partials/`) kept during transition
- 🔄 Legacy PHP translations (`lang/`) being replaced by `messages/*.json`

---

## Deployment

The Next.js application can be deployed to [Vercel](https://vercel.com) with zero configuration:

```bash
npm run build
```

Or connect the repository directly to Vercel for automatic deployments on every push.

---

## License

Proprietary — © Bull1016. All rights reserved.

# Plan de migration PHP → Next.js — Drivega

> Statut : phases 0 à 9 réalisées sur `feat/nextjs` (déploiement Render et merges en attente) · Cible : Next.js 16 (App Router) + React 19 + TypeScript

## 1. État des lieux

| Élément actuel | Rôle | Remarques |
|---|---|---|
| `index.php` | Page unique (one-page) qui inclut 12 partials | Charge ~16 scripts jQuery + 4 CSS |
| `partials/*.php` | Sections : header, banner, services, about, courses, feature-banner, driving-info, funfacts, info-form, working-process, testimonials, footer, social | ~650 lignes de HTML/PHP |
| `i18n.php` + `lang/{fr,en}.php` | Langue détectée via `Accept-Language`, défaut `fr`, fonction `__()` | Pas d'URL par langue → mauvais pour le SEO |
| `variables/informations.php` | Données du site (contact, cours, funfacts, témoignages) | Mélange données et appels `__()` ; clé `title` manquante dans les témoignages |
| `404.php` | Page d'erreur | Encore le HTML brut du template, non traduit |
| `contact.php` | Cible du formulaire | **Fichier vide** : le formulaire ne fonctionne pas (inputs sans `name`) |
| `assets/inc/*.php` + PHPMailer | Envoi de mails du template | **Identifiants SMTP en clair dans le dépôt**, non utilisés → à supprimer, pas à migrer |
| `assets/css`, `assets/js`, `assets/fonts`, `assets/images` | Thème Bootstrap 4 + plugins jQuery (Swiper, Owl, WOW, appear, parallax, fancybox, isotope…) | Beaucoup de fichiers inutilisés |
| `tests/I18nTest.php`, `.github/workflows/php.yml` | PHPUnit + CI Composer | |
| `Dockerfile` | `php:8.3-apache` pour Render (`$PORT`) | |

Restes d'une tentative précédente sur `dev` : `next-env.d.ts`, `.next/`, `node_modules/` (Next 16.2.6) **sans** `package.json`.

### La branche `feat/nextjs-migration-1739465702513421718`
Elle contient déjà un essai (next-intl, `[locale]`, `proxy.ts`, shadcn/Tailwind, composants `Header`, `Hero`, `Courses`…). Points à retenir :
- **Réutilisable** : config next-intl (`src/i18n/routing.ts`, `request.ts`, `proxy.ts`), `src/constants/informations.ts`.
- **À ne pas reprendre tel quel** : elle mélange une refonte shadcn/Tailwind *et* une copie de `script.js` jQuery dans `public/js` ; elle commite `vendor/` (287 fichiers, +116k lignes) ; le `package.json` s'appelle `temp-next-app`.

**Recommandation** : repartir de `dev` sur une nouvelle branche et y reporter (cherry-pick ou copie) uniquement les fichiers i18n et constants de l'ancienne branche.

## 2. Décisions à prendre

1. **Portage fidèle ou refonte ?**
   - **A — Portage fidèle (recommandé)** : on garde `style.css`/`bootstrap.css` du thème, le rendu reste identique ; on remplace les plugins jQuery par des équivalents React. Risque faible, livrable rapidement.
   - **B — Refonte Tailwind/shadcn** : ce que faisait l'ancienne branche. Plus propre à terme mais c'est un nouveau design, à faire *après* le portage.
2. **Envoi des mails du formulaire** : Resend (simple, API key) ou SMTP via `nodemailer`. Les secrets passent en variables d'environnement.
3. **Hébergement** : rester sur Render en Docker (`output: "standalone"`) ou passer sur Vercel (Dockerfile alors inutile).

Le reste du plan suppose **A + Render/Docker**.

## 3. Architecture cible

```
src/
  app/
    [locale]/
      layout.tsx          # <html lang>, fonts, CSS globaux, Header/Footer
      page.tsx            # assemble les sections (Server Component)
      not-found.tsx       # remplace 404.php
    actions/contact.ts    # Server Action du formulaire
    sitemap.ts, robots.ts
  components/
    sections/             # 1 fichier par partial PHP
    client/               # composants "use client" : sliders, compteurs, menu mobile…
  content/site.ts         # ex variables/informations.php (typé)
  i18n/routing.ts, request.ts
  proxy.ts                # détection de langue (Next 16 : remplace middleware.ts)
messages/fr.json, en.json # ex lang/*.php
public/                   # ex assets/images, assets/fonts (élagués)
```

Principes : tout est **Server Component** par défaut ; seules les parties interactives passent en `"use client"` et restent petites (îlots). Aucune dépendance à jQuery.

## 4. Plan par phases

### Phase 0 — Préparation
- [x] Nouvelle branche `feat/nextjs` depuis `dev`.
- [x] Supprimer les restes orphelins (`.next/`, `node_modules/`, `next-env.d.ts`) puis `create-next-app` (TS, App Router, ESLint, `src/`, sans Tailwind si option A).
- [x] `package.json` : nom `drivega`, `engines.node >= 20`, scripts `dev/build/start/lint/typecheck/test`.
- [x] Mettre à jour `.gitignore` (`.next/`, `node_modules/`, `.env*.local`, `vendor/`).
- **Fin de phase** : `npm run dev` affiche une page vide, `npm run build` passe. ✅ Fait (Next 16.4.6, React 19.3) ; `lint` et `typecheck` passent aussi. `.gitignore` ignore tous les `.env*` sauf `.env.example`.

### Phase 1 — Internationalisation
- [x] Installer `next-intl`, reprendre `routing.ts` (`locales: ['fr','en']`, `defaultLocale: 'fr'`), `request.ts`, `proxy.ts` de l'ancienne branche.
- [x] Convertir `lang/fr.php` et `lang/en.php` en `messages/*.json` (script ponctuel `php -r 'echo json_encode(include "lang/fr.php", JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE);'`).
- [x] Traiter les valeurs contenant du HTML (`<br>`) avec `t.rich()` au lieu de `dangerouslySetInnerHTML`.
- [x] Corriger au passage : `first_name`/`last_name` inversés en FR (« Nom »/« Prénom »), clé `massage` → `message`.
- **Fin de phase** : `/` redirige vers `/fr` ou `/en` selon le navigateur ; `/en` et `/fr` affichent un texte traduit.
  ✅ Fait (next-intl 4.16) : `/` → 307 vers `/en` ou `/fr` (défaut `fr` pour les autres langues) ; `/fr` et `/en` prérendus en statique (`generateStaticParams` + `setRequestLocale`). Écarts par rapport à l'ancienne branche : `request.ts` utilise `requestLocale` (l'argument `locale` est obsolète en v4), le matcher du proxy couvre toutes les routes hors fichiers/`_next`, `Link`/`redirect` sont dans `src/i18n/navigation.ts`. Les clés sont typées via `src/global.d.ts`. Corrigé aussi : la valeur anglaise de `massage` était « Massage ». `<br>` devient `<br></br>` dans les JSON, rendu avec `t.rich(key, { br: () => <br /> })`.

### Phase 2 — Contenu et assets
- [x] `variables/informations.php` → `src/content/site.ts` avec types (`Course`, `Testimonial`…). Les textes traduisibles deviennent des **clés** (`titleKey`) résolues au rendu, plus d'appel `__()` dans les données.
- [x] Traduire les cours encore en anglais en dur, ajouter le `title` manquant des témoignages.
- [x] Déplacer `assets/images` et `assets/fonts` vers `public/` ; ne garder que les fichiers réellement référencés (lister via `grep` sur partials + CSS).
- [x] CSS : importer `bootstrap.css`, `style.css`, `responsive.css`, `color.css`, `fontawesome-all.css`, `flaticon.css`, `pe-icon-7-stroke.css` dans `layout.tsx` ; corriger les chemins `url(../images/…)`.
- [x] Police Barlow via `next/font/google` (supprime le `<link>` Google Fonts).
- ✅ Fait. Notes :
  - `site.ts` exporte `site`, `courses`, `funFacts`, `testimonials` ; les clés sont typées (`MessageKey`). Les horaires sont structurés (`openingHours`) et seront formatés au rendu.
  - Nouveaux messages : `automatic_car_lessons(_description)`, `international_drivers(_description)` (les descriptions lorem ont été remplacées par un vrai texte, à relire).
  - Témoignages : ce sont des avis clients, donc cités dans leur langue (non traduits). Le `title` est ajouté, mais les trois avis restent des **placeholders du template** à remplacer par de vrais avis.
  - CSS : copiés dans `src/styles/theme/` et chargés via `src/styles/theme.css` dans l'ordre de l'ancienne page. On garde aussi `animate`, `custom-animate`, `owl`, `swiper.min` jusqu'à la Phase 4. Les plugins absents du markup (jquery-ui, fancybox, scrollbar, hover, touchspin, bootstrap-select, rtl, polyglot, stroke-gap) sont abandonnés.
  - `public/` : 45 images et 29 polices réellement référencées (sur ~200 + 45). `images/shape/shape-2.jpg` est référencé par `style.css` mais n'existe pas, déjà cassé côté PHP.

### Phase 3 — Sections statiques (Server Components)
Une section = un composant, dans l'ordre de `index.php` :

| Partial | Composant | Interactivité à prévoir |
|---|---|---|
| header.php + social.php | `Header`, `SocialLinks` | menu mobile, header sticky → `client/MobileMenu`, `client/StickyHeader` |
| banner.php | `Banner` | slider Swiper → `client/BannerSlider` |
| services.php, about.php | `Services`, `About` | — |
| courses.php | `Courses` | carrousel Owl → `client/Carousel` |
| feature-banner.php, working-process.php | `FeatureBanner`, `WorkingProcess` | — |
| driving-info.php, info-form.php | `DrivingInfo`, `InfoForm` | parallaxe (`data-parallax`) → `client/Parallax` ou suppression |
| funfacts.php | `FunFacts` | compteurs animés → `client/CountUp` |
| testimonials.php | `Testimonials` | carrousel → `client/Carousel` |
| footer.php | `Footer` | — |

- Remplacer `<img>` par `next/image` (dimensions explicites, `priority` sur la bannière).
- Liens `tel:`/`mailto:`/Maps générés depuis `site.ts`.
- ✅ Fait. 12 composants dans `src/components/sections/` (mêmes classes CSS que les partials), Header/Footer dans `[locale]/layout.tsx`, sections dans `[locale]/page.tsx`, `/fr` et `/en` toujours statiques.
  - Images : `ThemeImage` (`src/components/ui/`) = `next/image` avec la taille réelle, tirée de `src/content/image-sizes.ts`, généré par `node scripts/gen-image-sizes.mjs` (à relancer quand on ajoute une image). `img { height: auto }` dans `globals.css` garde les proportions.
  - Les messages `helps_clients_to_pass_test` et `countless_benefits_of` prennent `{name}` ; nouveau message `opening_hours`.
  - État temporaire jusqu'à la Phase 4 : les carrousels (cours, témoignages) sont des grilles Bootstrap statiques, la bannière n'affiche que la 1re slide (`swiper-slide-active` en dur), les compteurs affichent leur valeur finale, le préchargeur n'est pas porté. Le formulaire reste du markup statique jusqu'à la Phase 5.
  - Vérifié contre le site PHP à 1400 px : hauteurs de section identiques en `/en`, sauf les cours (+8 px, nouvelles descriptions) et les témoignages (grille au lieu du carrousel). Pas d'erreur console, pas de débordement horizontal en 375 px.
  - Constat : dans le PHP, une `</div>` en trop dans `courses.php` fermait `.page-wrapper` trop tôt ; le markup React est équilibré.

### Phase 4 — Remplacer jQuery (`script.js`, 750 lignes)
Seules les fonctions réellement utilisées par la page sont portées :

| Fonction jQuery | Remplacement |
|---|---|
| Preloader | état CSS + petit composant client, ou suppression (gain LCP) |
| Header sticky / scroll-to-top | hook `useScrollY` |
| Menu mobile (copie du menu dans `.menu-outer`) | composant React qui reçoit la même liste de liens |
| Swiper bannière | `swiper/react` |
| Owl Carousel (cours, témoignages) | `embla-carousel-react` (ou Swiper, une seule lib) |
| WOW.js / animate.css | `IntersectionObserver` + classes CSS existantes |
| `appear` + compteurs | `CountUp` avec `IntersectionObserver` |
| parallax-scroll | hook léger sur `scroll` ou suppression |
| Curseur personnalisé (`.cursor`) | à garder seulement si voulu ; sinon supprimer |
| fancybox, isotope, countdown, touchspin, ajaxchimp, polyglot, gmaps, mixitup, jquery-ui | **non utilisés** → ne pas migrer |

- **Fin de phase** : plus aucun `<script src="/js/…">`, rendu visuellement identique à la version PHP (comparer captures desktop/mobile).
- ✅ Fait. Composants client dans `src/components/client/`, hooks dans `src/lib/hooks.ts` :
  | Fonction jQuery | Remplacement retenu |
  |---|---|
  | Preloader | **supprimé** (retardait l'affichage d'~1,5 s ; message `close_preloader` retiré) |
  | Header sticky / scroll-to-top | `HeaderShell`, `ScrollToTop` (`useScrolledPast(100)`) |
  | Menu mobile | `MobileMenuButton` (classe `mobile-menu-visible` sur `<body>`, + touche Échap). Le menu principal est vide dans le PHP, il l'est donc aussi ici |
  | Swiper bannière | `BannerSlider` (`swiper/react` 14) |
  | Owl Carousel | `Carousel`, **Swiper aussi** (une seule lib) ; réutilise le markup `.owl-theme .owl-nav/.owl-dots` pour garder le style du thème. Les items sont dupliqués (`aria-hidden`) pour que la boucle fonctionne, comme les clones d'Owl |
  | WOW.js | `Reveal` (IntersectionObserver + classes animate.css) |
  | appear + compteurs | `CountUp` (le HTML serveur contient la valeur finale) |
  | parallax-scroll | `Parallax` (transform au scroll, via rAF) |
  | Curseur personnalisé + `.nav-overlay` | **supprimé** (ne servait qu'à une sidebar cachée absente de la page) |
  Toutes les animations respectent `prefers-reduced-motion`.
  - **Piège Next 16** : Swiper React lit l'horloge pendant le rendu, ce que le prérendu Cache Components interdit. `useHydrated()` fait rendre au serveur un markup statique équivalent (1re slide active, colonnes Bootstrap pour les carrousels), puis Swiper prend le relais après l'hydratation. Les pages restent entièrement statiques.
  - `swiper.min.css` (thème, Swiper v4) est remplacé par `swiper/css`. Comme les boutons de navigation sont maintenant de vrais `<button>`, leurs styles par défaut sont neutralisés dans `globals.css`.
  - Vérifié contre le PHP à 1400 px en `/en` : hauteurs de section identiques (±1 px), styles calculés identiques pour les flèches et le scroll-to-top. Testés : navigation et autoplay de la bannière, flèches des cours, points des témoignages, header sticky, scroll-to-top, compteurs, révélation, parallaxe, ouverture/fermeture du menu mobile (375 px). Aucune erreur console, aucun `<script>` jQuery.
  - Écart restant : les témoignages ont 3 points (1 par avis) contre 2 chez Owl (1 par page).

### Phase 5 — Formulaire de réservation
- [x] Composant client `BookingForm` avec `useActionState`, champs nommés (`firstName`, `lastName`, `email`, `phone`, `course`, `message`).
- [x] Server Action `actions/contact.ts` : validation `zod`, honeypot anti-bot, envoi Resend/nodemailer, messages traduits.
- [x] Secrets en env (`RESEND_API_KEY` ou `SMTP_*`, `CONTACT_TO`), documentés dans `.env.example`.
- [x] Supprimer `assets/inc/` (PHPMailer + identifiants en clair) et `contact.php`. Si ces identifiants ont servi un jour, les considérer comme compromis.
- ✅ Fait, avec **Resend** (décision du 2026-12-01).
  - `src/lib/booking.ts` : liste des champs, schéma zod (prénom, nom, e-mail obligatoires ; téléphone `0-9 + ( ) . -` ; pas de retour à la ligne dans les champs d'une ligne, contre l'injection d'en-têtes). Les erreurs sont des **clés de messages** traduites côté client (`form_error_*`).
  - `src/app/actions/contact.ts` (`submitBooking`) : honeypot `website` (réponse « succès » sans envoi), validation, envoi via `src/lib/mailer.ts` (`server-only`), `replyTo` = e-mail du client, texte brut uniquement.
  - `src/components/client/BookingForm.tsx` : `useActionState`, bouton désactivé pendant l'envoi, erreurs sous chaque champ (`aria-invalid`, `aria-describedby`), message global dans une zone `role="status"`, valeurs restaurées après une erreur.
  - `MAIL_TRANSPORT=log` affiche l'e-mail dans la console au lieu de l'envoyer (dev, futurs tests Playwright). Sans configuration, le formulaire affiche « momentanément indisponible » et le serveur journalise la cause.
  - Supprimés : `assets/inc/` (PHPMailer) et `contact.php`. ⚠️ Ces fichiers restent dans l'historique git : si les identifiants SMTP qu'ils contenaient ont servi un jour, il faut les changer chez le fournisseur.
  - Testé (build de prod, `/fr` et `/en`) : formulaire vide, e-mail/téléphone invalides, envoi valide (e-mail journalisé correct), honeypot (rien n'est envoyé), configuration absente. **Pas testé** : un vrai envoi Resend (aucune clé disponible).

### Phase 6 — SEO, 404, métadonnées
- [x] `generateMetadata` par langue (title, description, Open Graph), `alternates.languages` pour les `hreflang`.
- [x] `not-found.tsx` traduit, réutilisant Header/Footer.
- [x] `sitemap.ts`, `robots.ts`, favicon dans `app/`.
- [x] `generateStaticParams` sur `[locale]` → page entièrement statique.
- ✅ Fait.
  - `src/lib/metadata.ts` (`homeMetadata`) : titre et description traduits (`meta_title`, `meta_description`), `canonical`, `hreflang` fr/en/x-default (→ `/fr`), Open Graph (`fr_FR`/`en_US`, image de la bannière) et carte Twitter.
  - URL absolue : `SITE_URL`, sinon `RENDER_EXTERNAL_URL` (fourni par Render), sinon `http://localhost:3000` (`src/lib/site-url.ts`). **Lue au build** : la définir dans l'environnement de build Render. Documentée dans `.env.example`.
  - `sitemap.xml` (les 2 langues avec leurs alternates), `robots.txt`, `app/icon.png` (le favicon du thème remplace celui de Next).
  - 404 : `[locale]/not-found.tsx` traduit, avec Header/Footer, et `[locale]/[...rest]/page.tsx` qui appelle `notFound()` pour toute URL inconnue sous `/fr` ou `/en`. Une autre langue (`/de`) redirige vers `/fr/de`, puis 404.
  - `generateStaticParams` était déjà en place (Phase 1).
  - Vérifié sur le build de prod avec `SITE_URL=https://drivega.example` : balises `<head>` attendues sur `/fr` et `/en`, sitemap et robots corrects, statut 404 + `noindex` sur les URL inconnues, page 404 affichée en FR/EN.
  - **Limite connue** : avec Cache Components, la 404 d'une URL inconnue est une coquille vide que le navigateur complète en JS. Les robots reçoivent bien un 404 + `noindex`, mais un visiteur sans JS voit une page blanche. `global-not-found` (expérimental, sans langue) ne vaut pas mieux pour l'instant.

### Phase 7 — Tests et CI
- [x] Vitest : parité des clés `fr.json`/`en.json` (remplace `I18nTest.php`), validation du schéma du formulaire.
- [x] Playwright (smoke) : `/fr` et `/en` s'affichent, redirection selon `Accept-Language`, soumission du formulaire (transport mail mocké), 404.
- [x] Remplacer `.github/workflows/php.yml` par `ci.yml` : `npm ci` → `lint` → `typecheck` → `test` → `build`.
- ✅ Fait.
  - **Vitest** (`npm test`, `tests/unit/`, 106 tests) : parité des clés fr/en, aucun message vide, mêmes `{placeholders}` et balises dans les deux langues (remplace `I18nTest.php`) ; schéma du formulaire (champs obligatoires, e-mail, téléphone, injection d'en-têtes, longueurs, codes d'erreur existants) ; Server Action `submitBooking` (succès, erreurs + valeurs renvoyées, honeypot, Resend non configuré). `server-only` est remplacé par un module vide dans `vitest.config.mts`.
  - **Playwright** (`npm run test:e2e` = build + tests, `tests/e2e/smoke.spec.ts`) : 9 scénarios × 2 projets (Desktop Chrome, Pixel 7) = 18 tests. Redirection selon `Accept-Language`, `/fr` et `/en`, absence de scripts jQuery, erreurs et envoi du formulaire (`MAIL_TRANSPORT=log`), 404 traduite. Le serveur de test est `next start` sur le port 3100.
  - **CI** : `.github/workflows/ci.yml` remplace `php.yml`. Job `check` (`npm ci` → lint → typecheck → test → build) et job `e2e` (installe Chromium, build, Playwright ; rapport en artefact en cas d'échec). Node 22, sur push et PR vers `main`/`dev`.
  - `@types/node` passe en `^22` (exigé par Vitest 5, cohérent avec Node 22).
  - Vérifié localement : le job `check` complet depuis un `npm ci` propre, et un test unitaire volontairement cassé qui échoue bien. **Les tests Playwright n'ont pas été exécutés localement** (choix de ne pas télécharger Chromium) : leur premier passage se fera en CI. Leurs hypothèses (redirections, libellés, titre, unicité des titres) ont été contrôlées à la main sur le build de prod.

### Phase 8 — Déploiement
- [x] `next.config.ts` : `output: "standalone"`.
- [x] Nouveau `Dockerfile` multi-étapes (`node:22-alpine` : deps → build → runner non-root), `CMD ["node", "server.js"]`, `PORT`/`HOSTNAME=0.0.0.0` lus depuis l'env (Render injecte `PORT`).
- [x] Mettre à jour `.dockerignore` (retirer les entrées PHP, ajouter `.env*`).
- [ ] Déployer sur un service Render de preview, vérifier, puis basculer le service principal.
- ✅ Fait, sauf le déploiement (à faire sur Render, voir ci-dessous).
  - `Dockerfile` : `node:22-alpine`, 3 étapes (`npm ci` → `next build` → runtime avec seulement `.next/standalone`, `.next/static` et `public`), utilisateur `node` (non-root), `HOSTNAME=0.0.0.0`, `PORT` lu depuis l'environnement. `ARG SITE_URL` / `ARG RENDER_EXTERNAL_URL` pour l'URL absolue au build. `siteUrl` ignore désormais une valeur vide (`||`).
  - `.dockerignore` réécrit : pas de `.env*`, ni de `node_modules`/`.next`, ni de tests, docs ou fichiers PHP. Contexte de build : 11,7 Mo.
  - Testé localement (image de 353 Mo) avec `PORT=10000` comme sur Render : `/` → 307 selon la langue, `/fr` `/en` 200, CSS, polices, images et `next/image` (WebP via sharp, cache écrit par `node`), `robots.txt`, `sitemap.xml`, 404, canonical issu du `SITE_URL` de build, envoi du formulaire (e-mail journalisé), Swiper monté, aucune erreur console.
  - **Reste à faire sur Render** (non fait : je n'ai pas accès au compte) :
    1. Créer un service web de preview, runtime **Docker**, sur la branche `feat/nextjs`.
    2. Variables d'environnement : `SITE_URL` (URL publique, utile au build), `RESEND_API_KEY`, `CONTACT_FROM`, `CONTACT_TO`. Ne **pas** définir `MAIL_TRANSPORT`.
    3. Health check : `/fr`.
    4. Vérifier le rendu, puis tester un vrai envoi du formulaire (premier envoi Resend réel).
    5. Basculer le service principal sur cette configuration.
    Hypothèse à confirmer au premier build : Render transmet les variables d'environnement comme build args Docker (sinon `SITE_URL` vaudra `RENDER_EXTERNAL_URL` ou `localhost` dans les métadonnées ; à vérifier dans le `<link rel="canonical">`).

### Phase 9 — Nettoyage
- [x] Supprimer : `*.php`, `partials/`, `lang/`, `variables/`, `tests/*.php`, `composer.*`, `phpunit.xml`, `.phpunit.result.cache`, `vendor/`, `assets/` (après déplacement).
- [x] Réécrire le `README.md` (stack, `npm run dev`, variables d'env, déploiement).
- [ ] Merge `feat/nextjs` → `dev` → `main` ; supprimer l'ancienne branche de migration.
- Fichiers supprimés (1 402 suivis par git) : tout le PHP, `vendor/`, `assets/`, `composer.*`, `phpunit.xml`. Les entrées « legacy » ont été retirées de `.gitignore`, `tsconfig.json`, `eslint.config.mjs` et `.dockerignore`. `CLAUDE.md` décrit l'état final.
- Vérifié après suppression : lint, typecheck, 106 tests unitaires, build, image Docker reconstruite et servie (`/fr`, `/en`, assets, sitemap, 404).
- Restent : les merges `feat/nextjs` → `dev` → `main` et la suppression de l'ancienne branche (décision et push par le propriétaire du dépôt), ainsi que le déploiement Render de la Phase 8.

## 5. Risques

| Risque | Parade |
|---|---|
| CSS du thème qui dépend du DOM généré par jQuery (menu mobile cloné, classes ajoutées au scroll) | reproduire les mêmes classes depuis React ; comparer les captures |
| Hydratation : plugins qui touchent le DOM | aucun plugin jQuery conservé ; tout passe par des composants client |
| SEO : changement d'URL (`/` → `/fr`) | redirection 307 depuis `/` via `proxy.ts`, `hreflang` |
| Régression visuelle | captures avant/après sur 3 tailles d'écran pour chaque section |
| Secrets du template déjà commités | suppression + rotation si utilisés ; ne jamais committer `.env` |

## 6. Estimation

| Phase | Charge indicative |
|---|---|
| 0–2 Préparation, i18n, contenu | 1 j |
| 3 Sections | 1–1,5 j |
| 4 Remplacement jQuery | 1–1,5 j |
| 5 Formulaire | 0,5 j |
| 6–7 SEO, tests, CI | 1 j |
| 8–9 Déploiement, nettoyage | 0,5 j |
| **Total** | **~5–6 jours** |

## 7. Ressources

Skills déjà disponibles dans cet environnement, utiles pendant l'implémentation :
- `next-best-practices` — conventions App Router, frontières RSC/client, métadonnées, `next/image`, `next/font`.
- `vercel-react-best-practices` — performance React/Next.js.
